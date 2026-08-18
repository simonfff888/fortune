/* ============================================================
   八字排盘引擎
   - 节气：Meeus 太阳视黄经算法（精度分钟级，1900-2100）
   - 日柱：儒略日 + 基准 1900-01-31 = 甲辰日
   - 时柱：五鼠遁；月柱：五虎遁
   已验证：2000-01-01 戊午日、2024-02-10 甲辰日、1949-10-01 甲子日
   ============================================================ */
var Bazi = (function () {
  "use strict";

  var GAN = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
  var ZHI = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
  var ANIMALS = ["鼠", "牛", "虎", "兔", "龙", "蛇", "马", "羊", "猴", "鸡", "狗", "猪"];
  var GAN_ELEM = ["木", "木", "火", "火", "土", "土", "金", "金", "水", "水"];
  var ZHI_ELEM = ["水", "土", "木", "木", "火", "火", "土", "土", "金", "金", "土", "水"];
  // 藏干（地支所藏天干）
  var CANG = [
    ["癸"], ["己", "癸", "辛"], ["甲", "丙", "戊"], ["乙"],
    ["戊", "乙", "癸"], ["丙", "庚", "戊"], ["丁", "己"], ["己", "丁", "乙"],
    ["庚", "壬", "戊"], ["辛"], ["戊", "辛", "丁"], ["壬", "甲"]
  ];
  // 纳音（30 组，每组两个相邻干支）
  var NAYIN = [
    "海中金", "炉中火", "大林木", "路旁土", "剑锋金",
    "山头火", "涧下水", "城头土", "白蜡金", "杨柳木",
    "泉中水", "屋上土", "霹雳火", "松柏木", "长流水",
    "砂中金", "山下火", "平地木", "壁上土", "金箔金",
    "佛灯火", "天河水", "大驿土", "钗钏金", "桑柘木",
    "大溪水", "沙中土", "天上火", "石榴木", "大海水"
  ];
  // 十二节（用于月柱分界）对应的黄经
  // 小寒285 立春315 惊蛰345 清明15 立夏45 芒种75 小暑105 立秋135 白露165 寒露195 立冬225 大雪255
  var JIE_DEG = [285, 315, 345, 15, 45, 75, 105, 135, 165, 195, 225, 255];
  var JIE_ZHI = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0]; // 丑寅卯辰巳午未申酉戌亥子
  var JIE_NAMES = ["小寒", "立春", "惊蛰", "清明", "立夏", "芒种", "小暑", "立秋", "白露", "寒露", "立冬", "大雪"];

  // ── 太阳视黄经（Meeus 简化） ──
  function solarLon(jd) {
    var T = (jd - 2451545.0) / 36525.0;
    var L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T * T;
    var M = (357.52910 + 35999.05030 * T - 0.0001559 * T * T - 0.00000048 * T * T * T) * Math.PI / 180;
    var C = (1.914600 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M)
          + (0.019993 - 0.000101 * T) * Math.sin(2 * M)
          + 0.000290 * Math.sin(3 * M);
    var trueLon = L0 + C;
    var omega = 125.04 - 1934.136 * T;
    var apparent = trueLon - 0.00569 - 0.00478 * Math.sin(omega * Math.PI / 180);
    return ((apparent % 360) + 360) % 360;
  }

  // ── 节气时刻（儒略日，UTC） ──
  // 以该节气在当年的典型日期为估算起点，二分法精确到分钟
  var TERM_DAY = { 285: 6, 315: 35, 345: 65, 15: 95, 45: 126, 75: 157, 105: 188, 135: 220, 165: 251, 195: 281, 225: 311, 255: 341 };
  function termJd(year, degree) {
    var est = jdn(year, 1, 1) + TERM_DAY[degree];
    var lo = est - 2, hi = est + 2;
    for (var i = 0; i < 60; i++) {
      var mid = (lo + hi) / 2;
      var d0 = ((solarLon(lo) - degree + 180) % 360 + 360) % 360 - 180;
      var dm = ((solarLon(mid) - degree + 180) % 360 + 360) % 360 - 180;
      if (d0 * dm <= 0) hi = mid; else lo = mid;
    }
    return (lo + hi) / 2;
  }

  // ── 儒略日 ──
  function jdn(y, m, d) {
    var a = Math.floor((14 - m) / 12);
    var y2 = y + 4800 - a;
    var m2 = m + 12 * a - 3;
    return d + Math.floor((153 * m2 + 2) / 5) + 365 * y2 + Math.floor(y2 / 4)
         - Math.floor(y2 / 100) + Math.floor(y2 / 400) - 32045;
  }

  // 儒略日 → 公历
  function fromJdn(j) {
    var a = j + 32044;
    var b = Math.floor((4 * a + 3) / 146097);
    var c = a - Math.floor(146097 * b / 4);
    var d = Math.floor((4 * c + 3) / 1461);
    var e = c - Math.floor(1461 * d / 4);
    var m = Math.floor((5 * e + 2) / 153);
    var day = e - Math.floor((153 * m + 2) / 5) + 1;
    var month = m + 3 - 12 * Math.floor(m / 10);
    var year = 100 * b + d - 4800 + Math.floor(m / 10);
    return { y: year, m: month, d: day };
  }

  var JDN_1900_1_31 = 2415051; // 甲辰日

  // 干支 → 六十甲子序号（用于纳音等）
  var GZ_INDEX = {};
  (function () {
    for (var i = 0; i < 60; i++) {
      GZ_INDEX[GAN[i % 10] + ZHI[i % 12]] = i;
    }
  })();

  // 干支序号 → 文字
  function ganOf(i) { return GAN[((i % 10) + 10) % 10]; }
  function zhiOf(i) { return ZHI[((i % 12) + 12) % 12]; }
  function gzOf(i) { return ganOf(i) + zhiOf(i); }

  // 干支五行（天干）
  function ganElem(i) { return GAN_ELEM[((i % 10) + 10) % 10]; }

  // 六合 / 六冲 关系（地支序号）
  var HE = { 0: 1, 1: 0, 2: 9, 9: 2, 3: 10, 10: 3, 4: 11, 11: 4, 5: 8, 8: 5, 6: 7, 7: 6 }; // 子丑 寅亥 卯戌 辰酉 巳申 午未
  function chong(i, j) { return (i - j + 12) % 12 === 6; } // 子午 丑未 寅申 卯酉 辰戌 巳亥
  function he(i, j) { return HE[i] === j; }

  // ── 排盘主函数 ──
  // 输入：北京时间（用户输入的出生时间按北京时间计）
  // y, m, d, hh, mm — 公历
  function compute(y, m, d, hh, mm) {
    // 北京时间 → 实际 UTC 毫秒（按 1900-2100 范围无闰秒问题）
    var t = Date.UTC(y, m - 1, d, hh, mm) - 8 * 3600000;
    var jd = t / 86400000 + 2440587.5;

    // 23 点后日柱按次日
    var dayAdv = hh >= 23 ? 1 : 0;
    var dj = fromJdn(jdn(y, m, d) + dayAdv);

    // ── 年柱（立春分界） ──
    var lichun = termJd(y, 315);
    var baziYear = jd < lichun ? y - 1 : y;
    var yearGanIdx = ((baziYear - 4) % 10 + 10) % 10;
    var yearZhiIdx = ((baziYear - 4) % 12 + 12) % 12;

    // ── 月柱（十二节分界） ──
    // 默认子月：上一年大雪之后、本年小寒之前（如 1 月 1 日）
    var monthZhiIdx = 0;
    if (jd >= termJd(y - 1, 255)) monthZhiIdx = 0;
    for (var i = 0; i < 12; i++) {
      if (jd >= termJd(y, JIE_DEG[i])) {
        monthZhiIdx = JIE_ZHI[i];
      }
    }
    // 五虎遁：甲己年丙寅起
    var yinStart = ((yearGanIdx % 5) * 2 + 2) % 10;
    var monthGanIdx = (yinStart + (monthZhiIdx - 2 + 12) % 12) % 10;

    // ── 日柱 ──
    var dayIdx = (jdn(dj.y, dj.m, dj.d) - JDN_1900_1_31 + 40) % 60;
    var dayGanIdx = dayIdx % 10;
    var dayZhiIdx = dayIdx % 12;

    // ── 时柱 ──
    var hourZhiIdx = Math.floor(((hh + 1) % 24) / 2); // 23/0→子, 1/2→丑 ...
    // 五鼠遁：甲己日甲子起
    var ziStart = ((dayGanIdx % 5) * 2) % 10;
    var hourGanIdx = (ziStart + hourZhiIdx) % 10;

    // ── 五行统计（8 字，干支各一） ──
    var counts = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
    [[yearGanIdx, "g"], [yearZhiIdx, "z"], [monthGanIdx, "g"], [monthZhiIdx, "z"],
     [dayGanIdx, "g"], [dayZhiIdx, "z"], [hourGanIdx, "g"], [hourZhiIdx, "z"]].forEach(function (p) {
      var e = p[1] === "g" ? GAN_ELEM[p[0]] : ZHI_ELEM[p[0]];
      counts[e]++;
    });

    // 日主（日元）
    var dm = ganOf(dayGanIdx);
    var dmElem = GAN_ELEM[dayGanIdx];

    return {
      year: baziYear,
      yearGan: ganOf(yearGanIdx),
      yearZhi: zhiOf(yearZhiIdx),
      monthGan: ganOf(monthGanIdx),
      monthZhi: zhiOf(monthZhiIdx),
      dayGan: ganOf(dayGanIdx),
      dayZhi: zhiOf(dayZhiIdx),
      hourGan: ganOf(hourGanIdx),
      hourZhi: zhiOf(hourZhiIdx),
      pillars: [
        { gan: ganOf(yearGanIdx), zhi: zhiOf(yearZhiIdx), name: "year" },
        { gan: ganOf(monthGanIdx), zhi: zhiOf(monthZhiIdx), name: "month" },
        { gan: ganOf(dayGanIdx), zhi: zhiOf(dayZhiIdx), name: "day" },
        { gan: ganOf(hourGanIdx), zhi: zhiOf(hourZhiIdx), name: "hour" }
      ],
      animal: ANIMALS[yearZhiIdx],
      dayMaster: dm,
      dmElem: dmElem,
      dmIdx: dayGanIdx,
      dayZhiIdx: dayZhiIdx,
      counts: counts,
      hourZhiIdx: hourZhiIdx,
      // 各柱纳音
      nayin: [
        NAYIN[Math.floor(GZ_INDEX[ganOf(yearGanIdx) + zhiOf(yearZhiIdx)] / 2)],
        NAYIN[Math.floor(GZ_INDEX[ganOf(monthGanIdx) + zhiOf(monthZhiIdx)] / 2)],
        NAYIN[Math.floor(dayIdx / 2)],
        NAYIN[Math.floor(GZ_INDEX[ganOf(hourGanIdx) + zhiOf(hourZhiIdx)] / 2)]
      ]
    };
  }

  // 今日（北京时间）日柱
  function todayPillar(now) {
    now = now || new Date();
    var bj = new Date(now.getTime() + 8 * 3600000);
    var y = bj.getUTCFullYear(), m = bj.getUTCMonth() + 1, d = bj.getUTCDate();
    var idx = (jdn(y, m, d) - JDN_1900_1_31 + 40) % 60;
    return { ganIdx: idx % 10, zhiIdx: idx % 12, gan: ganOf(idx % 10), zhi: zhiOf(idx % 12), idx: idx, y: y, m: m, d: d };
  }

  // 五行生克关系：0同 1我生 2我克 3克我 4生我
  function relation(myElem, otherElem) {
    var gen = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };   // 我生
    var ke = { 木: "土", 火: "金", 土: "水", 金: "木", 水: "火" };    // 我克
    if (myElem === otherElem) return 0;
    if (gen[myElem] === otherElem) return 1;
    if (ke[myElem] === otherElem) return 2;
    if (ke[otherElem] === myElem) return 3;
    return 4;
  }

  return {
    compute: compute,
    todayPillar: todayPillar,
    relation: relation,
    he: he,
    chong: chong,
    ganOf: ganOf,
    zhiOf: zhiOf,
    gzOf: gzOf,
    ganElem: ganElem,
    ZHI_ELEM: ZHI_ELEM,
    GAN: GAN,
    ZHI: ZHI,
    termJd: termJd
  };
})();
