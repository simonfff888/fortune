/* ============================================================
   Vercel Serverless Function — /api/pay
   每次解锁都向 PayPal 官方 API 验证订单：
   1. 校验订单签名（HMAC，绑定 订单号 + 出生信息）
   2. 查询 PayPal：订单存在、已付款、金额一致
   3. 通过后在服务器上生成付费解读并返回

   环境变量（在 Vercel 项目设置里配置，不进代码库）：
     PAYPAL_CLIENT_ID        PayPal 应用 Client ID
     PAYPAL_CLIENT_SECRET    PayPal 应用 Client Secret（保密）
     UNLOCK_PRICE            解锁价格，默认 "1.00"
     UNLOCK_CURRENCY         货币，默认 "USD"
   ============================================================ */
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

// 加载排盘引擎与文案（纯数据/算法，无 DOM 依赖）
eval(fs.readFileSync(path.join(__dirname, "..", "js", "bazi.js"), "utf8"));
eval(fs.readFileSync(path.join(__dirname, "..", "js", "text.js"), "utf8"));
eval(fs.readFileSync(path.join(__dirname, "..", "js", "reading-gen.js"), "utf8"));

const CLIENT_ID = process.env.PAYPAL_CLIENT_ID || "";
const CLIENT_SECRET = process.env.PAYPAL_CLIENT_SECRET || "";
const PRICE = process.env.UNLOCK_PRICE || "1.00";
const CURRENCY = process.env.UNLOCK_CURRENCY || "USD";
const PAYPAL_API = "https://api-m.paypal.com";

// 已验证订单的内存缓存（5 分钟），减少重复查询 PayPal
const VERIFIED = new Map(); // orderId -> expiresAt

function birthKey(b) {
  return [b.y, b.m, b.d, b.hh, b.mi].join("-");
}

function signToken(orderId, key) {
  return crypto.createHmac("sha256", CLIENT_SECRET).update(orderId + "|" + key).digest("hex");
}

function validBirth(b) {
  if (!b || typeof b !== "object") return false;
  var y = Number(b.y), m = Number(b.m), d = Number(b.d), hh = Number(b.hh), mi = Number(b.mi);
  if (!isFinite(y) || !isFinite(m) || !isFinite(d) || !isFinite(hh) || !isFinite(mi)) return false;
  if (y < 1900 || y > 2100) return false;
  if (m < 1 || m > 12 || d < 1 || d > 31) return false;
  if (hh < 0 || hh > 23 || mi < 0 || mi > 59) return false;
  return true;
}

async function getPayPalToken() {
  const auth = Buffer.from(CLIENT_ID + ":" + CLIENT_SECRET).toString("base64");
  const res = await fetch(PAYPAL_API + "/v1/oauth2/token", {
    method: "POST",
    headers: {
      "Authorization": "Basic " + auth,
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: "grant_type=client_credentials"
  });
  if (!res.ok) throw new Error("paypal auth failed: " + res.status);
  const data = await res.json();
  return data.access_token;
}

async function getOrder(orderId, token) {
  const res = await fetch(PAYPAL_API + "/v2/checkout/orders/" + encodeURIComponent(orderId), {
    headers: { "Authorization": "Bearer " + token }
  });
  return { status: res.status, data: await res.json().catch(function () { return null; }) };
}

function validateOrder(order) {
  if (!order || order.status !== "COMPLETED") return "payment not completed";
  var unit = order.purchase_units && order.purchase_units[0];
  var amt = unit && unit.amount;
  if (!amt) return "missing amount";
  if (amt.currency_code !== CURRENCY) return "currency mismatch";
  // PayPal 返回的金额带两位小数
  if (Number(amt.value).toFixed(2) !== Number(PRICE).toFixed(2)) return "amount mismatch";
  return null;
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "method not allowed" });
    return;
  }
  if (!CLIENT_ID || !CLIENT_SECRET) {
    res.status(503).json({ ok: false, error: "payment service not configured" });
    return;
  }

  var body = req.body || {};
  var orderId = String(body.orderId || "").slice(0, 128);
  var lang = body.lang === "en" ? "en" : "zh";
  var token = body.token ? String(body.token) : null;

  if (!/^[A-Z0-9-]+$/i.test(orderId)) {
    res.status(400).json({ ok: false, error: "invalid order id" });
    return;
  }
  if (!validBirth(body.birth)) {
    res.status(400).json({ ok: false, error: "invalid birth data" });
    return;
  }

  var key = birthKey(body.birth);
  var expected = signToken(orderId, key);

  // 令牌校验：订单号必须与出生信息绑定
  if (token !== null) {
    if (token !== expected) {
      res.status(403).json({ ok: false, error: "invalid token" });
      return;
    }
  } else {
    // 首次验证（无令牌）：若该订单近期已绑定过其他命盘，拒绝换绑
    var bound = VERIFIED.get(orderId);
    if (bound && bound.key !== key && bound.expires > Date.now()) {
      res.status(403).json({ ok: false, error: "order bound to another chart" });
      return;
    }
  }

  // 缓存命中：5 分钟内同一订单+同一命盘直接返回，减少重复查询 PayPal
  var cached = VERIFIED.get(orderId);
  if (cached && cached.key === key && cached.expires > Date.now()) {
    return sendReading(req, res, orderId, body.birth, lang);
  }

  try {
    var paypalToken = await getPayPalToken();
    var got = await getOrder(orderId, paypalToken);
    if (got.status !== 200) {
      res.status(402).json({ ok: false, error: "order not found" });
      return;
    }
    var err = validateOrder(got.data);
    if (err) {
      res.status(402).json({ ok: false, error: err });
      return;
    }
  } catch (e) {
    res.status(502).json({ ok: false, error: "verification service error" });
    return;
  }

  VERIFIED.set(orderId, { key: key, expires: Date.now() + 5 * 60 * 1000 });
  return sendReading(req, res, orderId, body.birth, lang);
};

function sendReading(req, res, orderId, birth, lang) {
  var key = birthKey(birth);
  var result = Bazi.compute(birth.y, birth.m, birth.d, birth.hh, birth.mi);
  var reading = ReadingGen.generateReading(result, lang);
  res.status(200).json({
    ok: true,
    token: signToken(orderId, key),
    reading: reading
  });
}
