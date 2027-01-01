/* Kavita Patidar — Vedic Numerology calculations.
   Pure functions with no DOM access, so the same code runs in the browser and in Node tests. */
(function (root, factory) {
  var core = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = core;
  root.KP_CORE = core;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  var YEAR_DAYS = 365.25, DAY_MS = 86400000;

  /* Vedic grid square (4-9-2 / 3-5-7 / 8-1-6): each number keeps its fixed planetary place in the 3x3 Vedic grid. */
  var VEDIC_GRID = [[4, 9, 2], [3, 5, 7], [8, 1, 6]];
  var LO_SHU = VEDIC_GRID;

  /* Grid types the dashboard can create. To add a future type: add its flags here and its
     labels/descriptions in numerology-data.js `gridTypes` — the form options, badge, hints
     and saved profiles pick it up automatically.
     addDriver/addDestiny: also place the Basic (Mulank) / Destiny (Bhagyank) number in its cell. */
  var GRID_TYPES = {
    vedic: { id: "vedic", addDriver: true, addDestiny: true },
    loshu: { id: "loshu", addDriver: false, addDestiny: false }
  };
  function gridTypeDef(type) { return GRID_TYPES[type] || GRID_TYPES.vedic; }

  /* Vimshottari year lengths (total 120 years) used for the Dasha timelines. */
  var VIM_ORDER = ["Ketu", "Venus", "Sun", "Moon", "Mars", "Rahu", "Jupiter", "Saturn", "Mercury"];
  var VIM_YEARS = { Ketu: 7, Venus: 20, Sun: 6, Moon: 10, Mars: 7, Rahu: 18, Jupiter: 16, Saturn: 19, Mercury: 17 };
  var PLANET_NUM = { Sun: 1, Moon: 2, Jupiter: 3, Rahu: 4, Mercury: 5, Venus: 6, Ketu: 7, Saturn: 8, Mars: 9 };
  var NUM_PLANET = ["", "Sun", "Moon", "Jupiter", "Rahu", "Mercury", "Venus", "Ketu", "Saturn", "Mars"];

  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  function reduce(n) {
    n = Math.abs(Math.trunc(Number(n) || 0));
    while (n > 9) n = digitSum(n);
    return n;
  }
  function digitSum(n) {
    return String(Math.abs(Math.trunc(Number(n) || 0))).split("").reduce(function (a, c) { return a + (+c); }, 0);
  }
  function pad(n, len) { return String(n).padStart(len, "0"); }
  function daysInMonth(y, m) { return new Date(y, m, 0).getDate(); }
  function formatDMY(d, m, y) { return pad(d, 2) + "-" + pad(m, 2) + "-" + y; }
  function formatDate(dt) { return formatDMY(dt.getDate(), dt.getMonth() + 1, dt.getFullYear()); }

  /* Parses "DD-MM-YYYY" and rejects dates that do not exist (31-02-2020 etc.). */
  function parseDMY(str) {
    if (typeof str !== "string") return null;
    var m = str.trim().match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/);
    if (!m) return null;
    var d = +m[1], mo = +m[2], y = +m[3];
    if (y < 1900 || y > 2100 || mo < 1 || mo > 12 || d < 1 || d > 31) return null;
    var dt = new Date(y, mo - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
    return { d: d, m: mo, y: y };
  }

  /* Basic / Driver (Mulank) number = reduced day of birth. */
  function basicNumber(day) { return reduce(day); }

  /* Destiny / Conductor (Bhagyank) number = reduced sum of every digit of the birth date. */
  function destinyNumber(d, m, y) { return reduce(digitSum(d) + digitSum(m) + digitSum(y)); }

  /* Personal year number for any calendar year, keeping the birth day and month. */
  function personalYear(d, m, year) { return destinyNumber(d, m, year); }

  /* Chaldean name total: raw sum of letter values and the reduced single digit. */
  function nameTotal(name, chaldean) {
    var total = 0, clean = String(name || "").toUpperCase().replace(/[^A-Z]/g, "");
    for (var i = 0; i < clean.length; i++) { var v = chaldean[clean[i]]; if (v) total += v; }
    return { total: total, number: reduce(total), letters: clean.length };
  }

  /* Counts of each digit 1-9 in DDMMYYYY, plus the Basic and Destiny numbers.
     A Vedic grid is built from the digits of the date (zeroes ignored) plus the Basic (Mulank) and Destiny (Bhagyank) numbers placed in their cells.
     birthCounts keeps the pure birth-date digits; counts is the selected grid type's total,
     including the added Basic/Destiny digits. */
  function countsForDate(d, m, y, type) {
    var str = pad(d, 2) + pad(m, 2) + pad(y, 4), counts = {}, birthCounts = {}, dateDigits = [];
    function add(n) { if (n >= 1 && n <= 9) { birthCounts[n] = (birthCounts[n] || 0) + 1; counts[n] = birthCounts[n]; dateDigits.push(n); } }
    for (var i = 0; i < str.length; i++) add(+str[i]);
    var driver = basicNumber(d), destiny = destinyNumber(d, m, y);
    var def = gridTypeDef(type);
    if (def.addDriver) counts[driver] = (counts[driver] || 0) + 1;
    if (def.addDestiny) counts[destiny] = (counts[destiny] || 0) + 1;
    return { driver: driver, destiny: destiny, type: def.id, counts: counts, birthCounts: birthCounts, dateDigits: dateDigits };
  }

  /* 3x3 Vedic grid for a date: birth-date digits plus Basic/Destiny placements. Empty cells have count 0; repeats show as "22", "888" and so on. */
  function buildGrid(d, m, y, type) {
    var info = countsForDate(d, m, y, type);
    var cells = VEDIC_GRID.map(function (row) {
      return row.map(function (n) {
        var c = info.counts[n] || 0;
        var bc = info.birthCounts[n] || 0, added = c - bc;
        return { n: n, count: c, birthCount: bc, added: added, text: c ? String(n).repeat(c) : "", birthText: bc ? String(n).repeat(bc) : "", basic: n === info.driver, destiny: n === info.destiny };
      });
    });
    return { driver: info.driver, destiny: info.destiny, type: info.type, counts: info.counts, birthCounts: info.birthCounts, dateDigits: info.dateDigits, cells: cells };
  }

  /* ---------- Dasha timelines ----------
     A Vimshottari-style cycle of 120 years that starts from the planet of the Basic number.
     Antar Dasha and Pratyantar Dasha are proportional sub-periods of their parent period. */

  function lordOf(num) { return NUM_PLANET[num] || "Sun"; }
  function numberOf(lord) { return PLANET_NUM[lord] || 1; }

  function subPeriods(startDate, totalYears, startLord) {
    var out = [], idx = VIM_ORDER.indexOf(startLord), cur = startDate.getTime();
    for (var k = 0; k < 9; k++) {
      var lord = VIM_ORDER[(idx + k) % 9];
      var yrs = totalYears * VIM_YEARS[lord] / 120, ms = yrs * YEAR_DAYS * DAY_MS;
      out.push({ index: k, lord: lord, num: PLANET_NUM[lord], years: yrs, start: new Date(cur), end: new Date(cur + ms) });
      cur += ms;
    }
    return out;
  }

  /* 18 Maha Dashas = two full 120-year cycles, which covers every real birth date. */
  function buildTimeline(birthDate, startNum, periods) {
    periods = periods || 18;
    var idx = VIM_ORDER.indexOf(lordOf(startNum)), cur = birthDate.getTime(), out = [];
    for (var k = 0; k < periods; k++) {
      var lord = VIM_ORDER[(idx + k) % 9], yrs = VIM_YEARS[lord], ms = yrs * YEAR_DAYS * DAY_MS;
      out.push({ index: k, lord: lord, num: PLANET_NUM[lord], years: yrs, start: new Date(cur), end: new Date(cur + ms), ads: null });
      cur += ms;
    }
    return out;
  }
  function getAntar(md) {
    if (!md.ads) md.ads = subPeriods(md.start, md.years, md.lord);
    return md.ads;
  }
  function getPratyantar(ad) {
    if (!ad.pds) ad.pds = subPeriods(ad.start, ad.years, ad.lord);
    return ad.pds;
  }
  /* Finds the running Maha, Antar and Pratyantar Dasha for a given moment. */
  function currentDasha(mds, now) {
    var t = (now || new Date()).getTime();
    var mi = mds.findIndex(function (p) { return t >= p.start.getTime() && t < p.end.getTime(); });
    if (mi < 0) mi = t < mds[0].start.getTime() ? 0 : mds.length - 1;
    var md = mds[mi], ads = getAntar(md);
    var ai = ads.findIndex(function (p) { return t >= p.start.getTime() && t < p.end.getTime(); });
    if (ai < 0) ai = t < md.start.getTime() ? 0 : ads.length - 1;
    var ad = ads[ai], pds = getPratyantar(ad);
    var pi = pds.findIndex(function (p) { return t >= p.start.getTime() && t < p.end.getTime(); });
    if (pi < 0) pi = t < ad.start.getTime() ? 0 : pds.length - 1;
    return { mdIndex: mi, adIndex: ai, pdIndex: pi, md: md, ad: ad, pd: pds[pi] };
  }

  /* ---------- Calendar helpers for yearly, monthly and daily grids ---------- */
  function clampDay(d, m, y) { return Math.min(d, daysInMonth(y, m)); }

  /* Daily rows for a month: Date (DD/MM/YYYY), Day (Sat), Total (day number: the day-of-month digits reduced to one digit,
     e.g. 14 -> 5, 28 -> 1). */
  function monthDays(year, month) {
    var out = [], n = daysInMonth(year, month);
    for (var d = 1; d <= n; d++) {
      var dt = new Date(year, month - 1, d);
      out.push({ d: d, date: pad(d, 2) + "/" + pad(month, 2) + "/" + year, day: WEEKDAYS[dt.getDay()], total: basicNumber(d) });
    }
    return out;
  }

  function ageOn(birth, when) {
    var a = when.getFullYear() - birth.getFullYear();
    var m = when.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && when.getDate() < birth.getDate())) a--;
    return a;
  }

  return {
    YEAR_DAYS: YEAR_DAYS, DAY_MS: DAY_MS, LO_SHU: LO_SHU, VEDIC_GRID: VEDIC_GRID, GRID_TYPES: GRID_TYPES, gridTypeDef: gridTypeDef, VIM_ORDER: VIM_ORDER, VIM_YEARS: VIM_YEARS,
    PLANET_NUM: PLANET_NUM, NUM_PLANET: NUM_PLANET, MONTHS: MONTHS, WEEKDAYS: WEEKDAYS,
    reduce: reduce, digitSum: digitSum, pad: pad, daysInMonth: daysInMonth, formatDMY: formatDMY, formatDate: formatDate,
    parseDMY: parseDMY, basicNumber: basicNumber, destinyNumber: destinyNumber, personalYear: personalYear,
    nameTotal: nameTotal, countsForDate: countsForDate, buildGrid: buildGrid,
    lordOf: lordOf, numberOf: numberOf, subPeriods: subPeriods, buildTimeline: buildTimeline,
    getAntar: getAntar, getPratyantar: getPratyantar, currentDasha: currentDasha,
    clampDay: clampDay, monthDays: monthDays, ageOn: ageOn
  };
});
