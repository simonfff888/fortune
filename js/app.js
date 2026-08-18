/* 页面逻辑 — 支付验证版
   解锁流程：PayPal 付款 → 拿到订单号 → POST /api/pay 服务器验证订单
   （校验签名 + 向 PayPal 官方 API 确认已付款）→ 返回付费解读 */
(function () {
  "use strict";

  // 本地存储安全封装：隐私模式/部分内嵌浏览器会禁用 localStorage，
  // 禁用时静默降级（语言和已购内容不跨会话保存，但页面功能完全正常）
  function storageGet(key) {
    try { return window.localStorage.getItem(key); }
    catch (e) { return null; }
  }
  function storageSet(key, val) {
    try { window.localStorage.setItem(key, val); }
    catch (e) { /* 忽略 */ }
  }
  function storageRemove(key) {
    try { window.localStorage.removeItem(key); }
    catch (e) { /* 忽略 */ }
  }

  var lang = storageGet("fortuna_lang") || "zh";
  var currentResult = null;
  var currentBirth = null;
  var unlocked = false;         // 服务器确认后才为 true
  var paidHtml = null;          // 服务器返回的付费解读
  var purchase = (function () {
    try { return JSON.parse(storageGet("fortuna_purchase") || "null"); }
    catch (e) { return null; }
  })();

  var EG = ReadingGen; // 共用模块

  function t() { return TEXT[lang]; }

  function birthKey(b) {
    return [b.y, b.m, b.d, b.hh, b.mm].join("-");
  }

  // ── 服务器验证 ──────────────────────────────────────────
  function verifyPurchase(orderId, birth, token) {
    return fetch("/api/pay", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId: orderId, birth: birth, token: token, lang: lang })
    }).then(function (r) { return r.json(); })
      .catch(function () { return null; });
  }

  function unlockWith(resp, orderId, birth) {
    unlocked = true;
    paidHtml = resp.reading;
    purchase = { orderId: orderId, birth: birth, token: resp.token };
    storageSet("fortuna_purchase", JSON.stringify(purchase));
    renderLocked();
    if (currentResult) renderReading(currentResult);
  }

  // 页面重新打开时：恢复已购内容（每次恢复都重新向 PayPal 验证订单）
  function maybeRestore() {
    if (!purchase || !purchase.orderId || !purchase.birth) return;
    if (birthKey(purchase.birth) !== birthKey(currentBirth)) return;
    verifyPurchase(purchase.orderId, purchase.birth, purchase.token).then(function (resp) {
      if (resp && resp.ok) {
        unlockWith(resp, purchase.orderId, purchase.birth);
      } else {
        storageRemove("fortuna_purchase");
        purchase = null;
      }
    });
  }

  // ── 语言切换 ────────────────────────────────────────────
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t().ui[el.getAttribute("data-i18n")];
      if (v !== undefined) el.textContent = v;
    });
    document.getElementById("lang-toggle").textContent = lang === "zh" ? "EN" : "中";
    document.getElementById("price-note").textContent =
      "US $" + CONFIG.unlockPrice.toFixed(2) + " · " +
      (lang === "zh" ? "每个命盘解锁一次，每次验证订单" : "Per chart · every unlock is verified");

    buildHourOptions();
    if (currentResult) {
      renderChart(currentResult);
      renderSummary(currentResult);
      renderPersonality(currentResult);
      renderReading(currentResult);
      renderLocked();
    }
  }

  document.getElementById("lang-toggle").addEventListener("click", function () {
    lang = lang === "zh" ? "en" : "zh";
    storageSet("fortuna_lang", lang);
    applyLang();
  });

  // ── 表单 ────────────────────────────────────────────────
  var yearSel = document.getElementById("year");
  var monthSel = document.getElementById("month");
  var daySel = document.getElementById("day");
  var hourSel = document.getElementById("hour");
  var minuteSel = document.getElementById("minute");

  for (var y = 2100; y >= 1900; y--) {
    var opt = document.createElement("option");
    opt.value = y;
    opt.textContent = y;
    yearSel.appendChild(opt);
  }
  yearSel.value = "1995";
  for (var m = 1; m <= 12; m++) monthSel.appendChild(new Option(m, m));
  for (var d = 1; d <= 31; d++) daySel.appendChild(new Option(d, d));
  [0, 15, 30, 45].forEach(function (mi) {
    minuteSel.appendChild(new Option(String(mi), mi));
  });

  function buildHourOptions() {
    var cur = hourSel.value;
    hourSel.innerHTML = "";
    var unknown = document.createElement("option");
    unknown.value = "-1";
    unknown.textContent = t().ui.unknownHour;
    hourSel.appendChild(unknown);
    t().ui.hourOptions.forEach(function (label, i) {
      var o = document.createElement("option");
      o.value = i;
      o.textContent = label;
      hourSel.appendChild(o);
    });
    hourSel.value = cur === "" ? "-1" : cur;
  }
  buildHourOptions();

  document.getElementById("birth-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var errBox = document.getElementById("form-error");
    var yy = Number(yearSel.value);
    var mm = Number(monthSel.value);
    var dd = Number(daySel.value);
    var daysInMonth = new Date(Date.UTC(yy, mm, 0)).getUTCDate();
    if (dd > daysInMonth) {
      errBox.textContent = t().ui.errDate;
      errBox.hidden = false;
      return;
    }
    errBox.hidden = true;

    var hv = Number(hourSel.value);
    // 子时按 23 点计（23:00 后日柱按次日，符合通行排盘惯例）
    var hh = hv === -1 ? 0 : (hv === 0 ? 23 : hv * 2);
    var mi = Number(minuteSel.value);

    currentBirth = { y: yy, m: mm, d: dd, hh: hh, mi: mi };
    currentResult = Bazi.compute(yy, mm, dd, hh, mi);

    // 换命盘时重置解锁状态（每单绑定一个命盘）
    unlocked = false;
    paidHtml = null;

    document.getElementById("result-panel").hidden = false;
    renderChart(currentResult);
    renderSummary(currentResult);
    renderPersonality(currentResult);
    renderLocked();
    renderReading(currentResult);
    maybeRestore();
    var resultPanel = document.getElementById("result-panel");
    if (resultPanel.scrollIntoView) {
      resultPanel.scrollIntoView({ behavior: "smooth" });
    }
  });

  // ── 命盘渲染 ────────────────────────────────────────────
  function zhiIndex(ch) { return Bazi.ZHI.indexOf(ch); }

  function renderChart(r) {
    r.lucky = r.lucky || EG.findLucky(r);
    var frame = document.getElementById("chart-frame");
    var ui = t().ui;
    var head = ui.pillarNames.map(function (n) { return "<div class='chart-head-cell'>" + n + "</div>"; }).join("");
    var cols = r.pillars.map(function (p, i) {
      var isDay = p.name === "day";
      var cang = CANG_TEXT[p.zhi];
      return "<div class='chart-col" + (isDay ? " chart-col-day" : "") + "'>" +
        "<div class='chart-gan elem-" + EG.ELEM_KEY[Bazi.ganElem(Bazi.GAN.indexOf(p.gan))] + "'>" + p.gan + "</div>" +
        "<div class='chart-zhi elem-" + EG.ELEM_KEY[Bazi.ZHI_ELEM[zhiIndex(p.zhi)]] + "'>" + p.zhi + "</div>" +
        "<div class='chart-cang'>" + ui.cangLabel + " " + cang.join(" · ") + "</div>" +
        "<div class='chart-nayin'>" + r.nayin[i] + "</div>" +
      "</div>";
    }).join("");
    frame.innerHTML =
      "<div class='chart-head'>" + head + "</div>" +
      "<div class='chart-cols'>" + cols + "</div>";

    var box = document.getElementById("elements-block");
    var items = ["木", "火", "土", "金", "水"].map(function (e) {
      var c = r.counts[e];
      var lucky = r.lucky.indexOf(e) !== -1;
      return "<div class='elem-row'>" +
        "<span class='elem-name'>" + ui[EG.ELEM_UI[e]] + " " + c + "</span>" +
        "<span class='elem-bar'><span class='elem-fill elem-" + EG.ELEM_KEY[e] + "' style='width:" + (c / 8 * 100) + "%'></span></span>" +
        (lucky ? "<span class='elem-lucky'>" + ui.luckyMark + "</span>" : "") +
      "</div>";
    }).join("");
    box.innerHTML = "<p class='block-label'>" + ui.elemStrength + "</p>" + items;
  }

  var CANG_TEXT = {
    "子": ["癸"], "丑": ["己", "癸", "辛"], "寅": ["甲", "丙", "戊"], "卯": ["乙"],
    "辰": ["戊", "乙", "癸"], "巳": ["丙", "庚", "戊"], "午": ["丁", "己"], "未": ["己", "丁", "乙"],
    "申": ["庚", "壬", "戊"], "酉": ["辛"], "戌": ["戊", "辛", "丁"], "亥": ["壬", "甲"]
  };

  function renderSummary(r) {
    var ui = t().ui;
    document.getElementById("summary-grid").innerHTML =
      "<div class='summary-cell'><span class='summary-label'>" + ui.zodiac + "</span><span class='summary-value'>" + r.animal + "</span></div>" +
      "<div class='summary-cell'><span class='summary-label'>" + ui.dayMaster + "</span><span class='summary-value'>" +
        dmLabel(r) + "</span></div>" +
      "<div class='summary-cell'><span class='summary-label'>" + ui.nayin + "</span><span class='summary-value'>" + r.nayin[2] + "</span></div>" +
      "<div class='summary-cell'><span class='summary-label'>" + ui.elemStrength + "</span><span class='summary-value'>" +
        r.counts[r.dmElem] + " " + ui[EG.ELEM_UI[r.dmElem]] + "</span></div>";
  }

  function dmLabel(r) {
    var ui = t().ui;
    if (lang === "zh") {
      return r.dayMaster + "（" + ui[EG.ELEM_UI[r.dmElem]] + "）";
    }
    return r.dayMaster + " · " + ui[EG.ELEM_UI[r.dmElem]];
  }

  // ── 免费：性格分析 ──────────────────────────────────────
  function renderPersonality(r) {
    var dm = t().dm[EG.GAN_KEY[r.dayMaster]];
    var bal = [];
    ["木", "火", "土", "金", "水"].forEach(function (e) {
      var c = r.counts[e];
      if (c >= 3) bal.push(t().balance[EG.ELEM_KEY[e] + "Strong"]);
      else if (c <= 1) bal.push(t().balance[EG.ELEM_KEY[e] + "Weak"]);
    });
    var html = "<p>" + dm.personality + "</p>";
    bal.slice(0, 2).forEach(function (b) {
      html += "<p class='reading-sub'>" + b + "</p>";
    });
    document.getElementById("sec-personality").innerHTML = html;
  }

  // ── 付费解读渲染 ────────────────────────────────────────
  function renderReading(r) {
    if (!unlocked) return;
    document.getElementById("reading").hidden = false;

    if (paidHtml) {
      document.getElementById("sec-career").innerHTML = paidHtml.career;
      document.getElementById("sec-love").innerHTML = paidHtml.love;
      document.getElementById("sec-wealth").innerHTML = paidHtml.wealth;
      document.getElementById("sec-lucky").innerHTML = paidHtml.lucky;
    }

    // 今日 + 本周运势（客户端实时推算，每天变化）
    var today = Bazi.todayPillar();
    var todayScore = dayScore(today.ganIdx, today.zhiIdx, r);
    document.getElementById("sec-daily").innerHTML = renderDaily(today, todayScore, r);

    var total = 0;
    for (var i = 0; i < 7; i++) {
      var idx = (today.idx + i) % 60;
      total += dayScore(idx % 10, idx % 12, r).score;
    }
    var wkKey = total >= 3 ? "good" : (total >= -2 ? "even" : "caution");
    document.getElementById("sec-weekly").innerHTML = "<p>" + t().weekly[wkKey] + "</p>";
  }

  function renderDaily(today, s, r) {
    var ui = t().ui;
    var dateStr = today.y + "-" + String(today.m).padStart(2, "0") + "-" + String(today.d).padStart(2, "0");
    var html = "<p class='daily-date'>" + dateStr + " · " + today.gan + today.zhi + "</p>";
    html += "<p>" + t().daily.tones[toneOf(s.score)] + "</p>";
    html += "<p class='reading-sub'>" + t().daily.relations[String(Bazi.relation(r.dmElem, Bazi.ganElem(today.ganIdx)))] + "</p>";
    if (s.chong) html += "<p class='reading-sub'>" + t().daily.clash + "</p>";
    if (s.he) html += "<p class='reading-sub'>" + t().daily.harmony + "</p>";
    return html;
  }

  function toneOf(score) {
    if (score >= 2) return 0;
    if (score === 1) return 1;
    if (score === 0) return 2;
    if (score === -1) return 3;
    return 4;
  }

  function dayScore(gIdx, zIdx, r) {
    var rel = Bazi.relation(r.dmElem, Bazi.ganElem(gIdx));
    var scoreMap = { 0: 1, 1: 0, 2: 1, 3: -1, 4: 1 };
    var score = scoreMap[rel];
    var heFlag = false, chongFlag = false;
    r.pillars.forEach(function (p) {
      var zi = zhiIndex(p.zhi);
      if (Bazi.he(zIdx, zi)) heFlag = true;
      if (Bazi.chong(zIdx, zi)) chongFlag = true;
    });
    if (heFlag) score += 2;
    if (chongFlag) score -= 2;
    return { score: score, he: heFlag, chong: chongFlag };
  }

  // ── 解锁区状态 ──────────────────────────────────────────
  function renderLocked() {
    var box = document.getElementById("locked-box");
    var reading = document.getElementById("reading");
    if (unlocked) {
      box.hidden = true;
      reading.hidden = false;
    } else {
      box.hidden = false;
      reading.hidden = true;
    }
  }

  // ── PayPal ──────────────────────────────────────────────
  function initPaypal() {
    var container = document.getElementById("paypal-button-container");
    var hasId = CONFIG.paypalClientId && CONFIG.paypalClientId.indexOf("YOUR_") !== 0;
    if (!hasId) {
      container.innerHTML = "<p class='paypal-missing'>" + t().ui.paypalMissing + "</p>";
      return;
    }
    var s = document.createElement("script");
    s.src = "https://www.paypal.com/sdk/js?client-id=" + CONFIG.paypalClientId +
      "&currency=" + CONFIG.currency;
    s.onload = function () {
      paypal.Buttons({
        style: { layout: "vertical", color: "gold", shape: "rect", label: "paypal", height: 44 },
        createOrder: function (data, actions) {
          return actions.order.create({
            purchase_units: [{
              description: CONFIG.siteName + " — Full Reading Unlock",
              amount: {
                currency_code: CONFIG.currency,
                value: CONFIG.unlockPrice.toFixed(2)
              }
            }]
          });
        },
        onApprove: function (data, actions) {
          return actions.order.capture().then(function (details) {
            var orderId = details.id;
            // 拿到订单号 → 交给服务器验证（每单验证）
            return verifyPurchase(orderId, currentBirth, null).then(function (resp) {
              if (resp && resp.ok) {
                unlockWith(resp, orderId, currentBirth);
              } else {
                container.innerHTML =
                  "<div class='order-error'>" +
                  (lang === "zh"
                    ? "验证未通过，请刷新页面重试；若已扣款请联系我们处理。"
                    : "Verification failed. Please refresh and try again — if you were charged, contact us.") +
                  "</div>";
              }
            });
          });
        }
      }).render(container);
    };
    s.onerror = function () {
      container.innerHTML = "<p class='paypal-missing'>" + t().ui.paypalMissing + "</p>";
    };
    document.body.appendChild(s);
  }

  // ── 初始化 ──────────────────────────────────────────────
  document.getElementById("footer-year").textContent = new Date().getFullYear();
  applyLang();
  initPaypal();
})();
