/* ============================================================
   解读生成模块（前后端共用，无 DOM 依赖）
   前端：免费部分的喜用五行标记
   后端：付费解读（事业/感情/财运/幸运指南）在服务器上生成
   ============================================================ */
var ReadingGen = (function () {
  "use strict";

  var ELEM_KEY = { "木": "wood", "火": "fire", "土": "earth", "金": "metal", "水": "water" };
  var ELEM_UI = { "木": "elemWood", "火": "elemFire", "土": "elemEarth", "金": "elemMetal", "水": "elemWater" };
  var GAN_KEY = { "甲": "jia", "乙": "yi", "丙": "bing", "丁": "ding", "戊": "wu", "己": "ji", "庚": "geng", "辛": "xin", "壬": "ren", "癸": "gui" };

  // 喜用五行：除日主外出现最少的五行（最多取两个）
  function findLucky(r) {
    var cands = ["木", "火", "土", "金", "水"].filter(function (e) { return e !== r.dmElem; });
    var minC = Math.min.apply(null, cands.map(function (e) { return r.counts[e]; }));
    var lucky = cands.filter(function (e) { return r.counts[e] === minC; });
    return lucky.slice(0, 2);
  }

  // 生成付费解读 HTML（性格为免费内容，不在这里）
  function generateReading(r, lang) {
    var T = TEXT[lang];
    var dm = T.dm[GAN_KEY[r.dayMaster]];
    var ui = T.ui;
    r.lucky = r.lucky || findLucky(r);

    var luckyHtml = "<p>" + ui.luckyElementOf + " <strong>" +
      r.lucky.map(function (e) { return ui[ELEM_UI[e]]; }).join(" · ") + "</strong>。</p>";
    r.lucky.forEach(function (e) {
      var g = T.lucky[ELEM_KEY[e]];
      luckyHtml +=
        "<div class='lucky-card elem-border-" + ELEM_KEY[e] + "'>" +
        "<p class='lucky-card-title'>" + ui[ELEM_UI[e]] + "</p>" +
        "<table class='lucky-table'>" +
        "<tr><td>" + ui.luckyColors + "</td><td>" + g.colors + "</td></tr>" +
        "<tr><td>" + ui.luckyNumbers + "</td><td>" + g.numbers + "</td></tr>" +
        "<tr><td>" + ui.luckyDirections + "</td><td>" + g.directions + "</td></tr>" +
        "<tr><td>" + ui.luckyIndustries + "</td><td>" + g.industries + "</td></tr>" +
        "</table>" +
        "<p class='lucky-advice'>" + g.advice + "</p>" +
        "</div>";
    });

    return {
      career: "<p>" + dm.career + "</p>",
      love: "<p>" + dm.love + "</p>",
      wealth: "<p>" + dm.wealth + "</p>",
      lucky: luckyHtml
    };
  }

  return {
    ELEM_KEY: ELEM_KEY,
    ELEM_UI: ELEM_UI,
    GAN_KEY: GAN_KEY,
    findLucky: findLucky,
    generateReading: generateReading
  };
})();
