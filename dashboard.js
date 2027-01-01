/* Kavita Patidar — Vedic Numerology Dashboard
   All calculations run client-side through numerology-core.js; every interpretation comes from numerology-data.js. */
(function () {
 'use strict';

 var AUTH_KEY = 'kp_auth_v1', SAVED_KEY = 'kp_saved_profiles_v1';
 var auth = (function () {
  try { var a = JSON.parse(localStorage.getItem(AUTH_KEY) || 'null'); return a && a.name ? a : null; } catch (e) { return null; }
 })();
 if (!auth) { location.replace('index.html?login=1'); return; }

 var CORE = window.KP_CORE, DATA = window.KP_DATA;
 var $ = function (s, r) { return (r || document).querySelector(s); };
 var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
 var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };

 var userName = $('#userName'), userInitial = $('#userInitial'), logoutBtn = $('#logoutBtn');
 userName.textContent = auth.name;
 userInitial.textContent = (auth.name.trim().charAt(0) || 'K').toUpperCase();

 if (!CORE || !DATA) {
  $('#main').innerHTML = '<div class="dcard" style="margin-top:28px"><h2>Something went wrong</h2><p>Please refresh the page to try again.</p></div>';
  return;
 }

 /* ================= State ================= */
 var state = { result: null, profiles: [] };
 var ui = { mdIndex: null, adIndex: null, cellLang: 'en', searchLang: 'en', gridType: 'vedic', lastSearch: null };
 var cell = { n: 1, count: 1, birth: 0, added: 0, flag: '', ctx: '' };
 var toastTimer = null;

 var results = $('#results'), emptyState = $('#emptyState'), nuForm = $('#nuForm'), nuHint = $('#nuHint');
 var fName = $('#fName'), fDob = $('#fDob'), fDobPicker = $('#fDobPicker'), dobPickBtn = $('#dobPickBtn'), fFrom = $('#fFrom'), fTo = $('#fTo');
 var nameTotal = $('#nameTotal'), nameErr = $('#nameErr'), dobErr = $('#dobErr'), yearsErr = $('#yearsErr');
 var nuClear = $('#nuClear'), nuSave = $('#nuSave');
 var tabNew = $('#tabNew'), tabSaved = $('#tabSaved'), tabSearch = $('#tabSearch');
 var panelNew = $('#panelNew'), panelSaved = $('#panelSaved'), savedList = $('#savedList'), savedCount = $('#savedCount'), savedNew = $('#savedNew');
 var predInput = $('#predInput'), predForm = $('#predForm'), predOut = $('#predOut'), predSugg = $('#predSugg'), predBrowse = $('#predBrowse');
 var toastEl = $('#toast');
 var gridTypeOpts = $('#gridTypeOpts'), gridTypeDesc = $('#gridTypeDesc'), gridBadge = $('#gridBadge');

 /* ================= Small helpers ================= */
 function planet(lang, n) { var p = DATA.planets[n]; return p ? (p[lang] || p.en) : ''; }
 function fmtNum(x) { return String(Math.round(x * 100) / 100); }
 function dur(years) {
  if (years >= 1) return fmtNum(years) + ' yrs';
  var m = years * 12;
  if (m >= 1) return fmtNum(m) + ' mos';
  return Math.max(1, Math.round(years * 365.25)) + ' days';
 }
 function fmtWhen(ts) {
  var d = new Date(ts); if (isNaN(d.getTime())) return '';
  try { return d.toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }); }
  catch (e) { return d.toDateString(); }
 }
 function toast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg; toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 3200);
 }
 function setHint(msg) { if (nuHint) nuHint.textContent = msg; }

 function loadProfiles() {
  try {
   var raw = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
   return Array.isArray(raw) ? raw.filter(function (p) { return p && p.id && p.name && p.dob && p.basic && p.destiny; }) : [];
  } catch (e) { return []; }
 }
 function writeProfiles() {
  try { localStorage.setItem(SAVED_KEY, JSON.stringify(state.profiles)); return true; } catch (e) { return false; }
 }

 /* ================= Browser history (back / forward) ================= */
 var histOK = !!(window.history && history.pushState && history.replaceState);
 var hstate = { tab: 'new', modal: null, years: [] };
 var historyClosing = false;
 function cleanTab(tab) { return tab === 'saved' ? 'saved' : 'new'; }
 function normHist(st) {
  st = st || {};
  var years = Array.isArray(st.years) ? st.years.filter(function (y, i, a) { return typeof y === 'number' && a.indexOf(y) === i; }) : [];
  return { kp: 1, tab: cleanTab(st.tab), modal: typeof st.modal === 'string' ? st.modal : null, years: years };
 }
 function currentHist() {
  var s = histOK ? history.state : null;
  return s && s.kp ? normHist(s) : null;
 }
 function tabUrl(tab) {
  var base = location.pathname + location.search;
  return cleanTab(tab) === 'saved' ? base + '#saved' : base;
 }
 function writeHistory(method, st) {
  hstate = normHist(st);
  if (!histOK) return;
  try { history[method](normHist(hstate), '', tabUrl(hstate.tab)); } catch (e) {}
 }
 function pushHistory(st) { writeHistory('pushState', st); }
 function replaceHistory(st) { writeHistory('replaceState', st); }

 /* ================= Lenis smooth scroll (page only) ================= */
 var lenis = null, lenisRaf = null;
 function prefersReducedMotion() {
  try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
 }
 function initLenis() {
  if (lenis || !window.Lenis || prefersReducedMotion()) return;
  try {
   lenis = new window.Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.2, anchors: false });
  } catch (e) { lenis = null; return; }
  var raf = function (time) { lenis.raf(time); lenisRaf = requestAnimationFrame(raf); };
  lenisRaf = requestAnimationFrame(raf);
 }
 function destroyLenis() {
  if (lenisRaf != null) cancelAnimationFrame(lenisRaf);
  lenisRaf = null;
  if (lenis && lenis.destroy) { try { lenis.destroy(); } catch (e) {} }
  lenis = null;
 }
 function lenisStop() { if (lenis && lenis.stop) { try { lenis.stop(); } catch (e) {} } }
 function lenisStart() { if (lenis && lenis.start) { try { lenis.start(); } catch (e) {} } }
 function scrollToTarget(el, offset) {
  if (!el) return;
  var off = typeof offset === 'number' ? offset : -84;
  if (lenis && lenis.scrollTo) {
   try { lenis.scrollTo(el, { offset: off, duration: 1.15 }); return; } catch (e) {}
  }
  try { el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' }); }
  catch (e) { try { el.scrollIntoView(); } catch (_) {} }
 }

 /* ================= Form: live name total and DOB mask ================= */
 function updateNameTotal() {
  var nt = CORE.nameTotal(fName.value, DATA.chaldean);
  nameTotal.innerHTML = 'Name total: <b>' + nt.total + '</b> <span class="sig">Σ</span> <b>' + nt.number + '</b>';
  nameTotal.classList.toggle('empty', nt.total === 0);
 }
 function maskDob(raw) {
  var dg = String(raw || '').replace(/\D/g, '').slice(0, 8), out = dg.slice(0, 2);
  if (dg.length > 2) out += '-' + dg.slice(2, 4);
  if (dg.length > 4) out += '-' + dg.slice(4, 8);
  return out;
 }
 function syncPickerFromText() {
  var p = CORE.parseDMY(fDob.value);
  fDobPicker.value = p ? p.y + '-' + CORE.pad(p.m, 2) + '-' + CORE.pad(p.d, 2) : '';
 }
 function openDobPicker() {
  syncPickerFromText();
  if (fDobPicker.showPicker) {
   try { fDobPicker.showPicker(); return; } catch (e) {}
  }
  try { fDobPicker.focus(); fDobPicker.click(); } catch (e) {}
 }
 function applyTypedDob() {
  var raw = fDob.value, pos = null;
  try { pos = fDob.selectionStart; } catch (e) {}
  var digitsBefore = pos == null ? null : raw.slice(0, pos).replace(/\D/g, '').length;
  var v = maskDob(raw);
  if (v !== raw) {
   fDob.value = v;
   if (digitsBefore != null) {
    var idx = v.length, seen = 0;
    for (var i = 0; i < v.length; i++) {
     if (/\d/.test(v[i])) { seen++; if (seen >= digitsBefore) { idx = i + 1; break; } }
    }
    if (digitsBefore === 0) idx = 0;
    try { fDob.setSelectionRange(idx, idx); } catch (e) {}
   }
  }
 }

 function gridTypeText(type, field, lang) {
  var t = DATA.gridTypes && DATA.gridTypes[type];
  if (!t) return '';
  var x = t[lang || 'en'] || t.en || {};
  return x[field] || (t.en && t.en[field]) || '';
 }
 function buildGridOptions() {
  if (!gridTypeOpts) return;
  var order = (DATA.gridTypeOrder || []).filter(function (id) { return DATA.gridTypes && DATA.gridTypes[id]; });
  if (!order.length && DATA.gridTypes) order = Object.keys(DATA.gridTypes);
  if (!order.length) order = ['vedic'];
  gridTypeOpts.innerHTML = order.map(function (id) {
   var t = (DATA.gridTypes && DATA.gridTypes[id] && DATA.gridTypes[id].en) || {};
   return '<label class="gridopt"><input type="radio" name="gridType" value="' + esc(id) + '"' + (id === ui.gridType ? ' checked' : '') + '><span class="gridopt-dot" aria-hidden="true"></span><span class="gridopt-tx"><strong>' + esc(t.label || id) + '</strong><small>' + esc(t.short || '') + '</small></span></label>';
  }).join('');
 }
 function syncGridTypeUI() {
  var def = CORE.gridTypeDef ? CORE.gridTypeDef(ui.gridType) : null;
  if (def) ui.gridType = def.id;
  var label = gridTypeText(ui.gridType, 'label', 'en'), desc = gridTypeText(ui.gridType, 'desc', 'en');
  if (gridBadge) { gridBadge.textContent = (label || ui.gridType) + ' 3 × 3'; if (desc) gridBadge.setAttribute('title', desc); }
  if (gridTypeDesc) gridTypeDesc.textContent = desc;
  if (gridTypeOpts) $$('input[name="gridType"]', gridTypeOpts).forEach(function (r) { r.checked = r.value === ui.gridType; });
 }
 function setGridType(type, regen) {
  var def = CORE.gridTypeDef ? CORE.gridTypeDef(type) : null;
  ui.gridType = def ? def.id : type;
  syncGridTypeUI();
  if (regen && state.result && validate().ok) doGenerate({ scroll: false });
 }

 /* ================= Validation ================= */
 function validate() {
  var errs = { name: '', dob: '', years: '' };
  var name = fName.value.replace(/\s+/g, ' ').trim();
  if (name.length < 2) errs.name = 'Please enter a full name (at least 2 letters).';
  else if (!/[A-Za-z\u0900-\u097F]/.test(name)) errs.name = 'Please use letters for the name so it can be counted.';
  var dob = CORE.parseDMY(fDob.value), dobStr = '';
  if (!dob) errs.dob = 'Enter a valid date of birth as DD-MM-YYYY, for example 15-05-1990.';
  else {
   dobStr = CORE.formatDMY(dob.d, dob.m, dob.y);
   var now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
   if (new Date(dob.y, dob.m - 1, dob.d) > today) { errs.dob = 'Date of birth cannot be in the future.'; }
  }
  var fr = fFrom.value.trim(), tr = fTo.value.trim();
  var from = /^\d{4}$/.test(fr) ? +fr : NaN, to = /^\d{4}$/.test(tr) ? +tr : NaN;
  if (!(from >= 1900 && from <= 2100) || !(to >= 1900 && to <= 2100)) errs.years = 'Enter both years as four digits between 1900 and 2100.';
  else if (from > to) errs.years = 'From Year must be the same as or earlier than To Year.';
  else if (to - from > 30) errs.years = 'Please keep the range to 30 years or fewer (To Year − From Year ≤ 30).';
  var ok = !errs.name && !errs.dob && !errs.years;
  return { errs: errs, ok: ok, name: name, dob: dob, dobStr: dobStr, from: from, to: to, key: ok ? (name.toLowerCase().replace(/\s+/g, ' ') + '|' + dobStr + '|' + from + '|' + to + '|' + ui.gridType) : '' };
 }
 function showErrors(errs) {
  nameErr.textContent = errs.name || ''; fName.setAttribute('aria-invalid', errs.name ? 'true' : 'false');
  dobErr.textContent = errs.dob || ''; fDob.setAttribute('aria-invalid', errs.dob ? 'true' : 'false');
  yearsErr.textContent = errs.years || ''; fFrom.setAttribute('aria-invalid', errs.years ? 'true' : 'false'); fTo.setAttribute('aria-invalid', errs.years ? 'true' : 'false');
 }
 function clearErrors() { showErrors({ name: '', dob: '', years: '' }); }
 function clearErr(kind) {
  if (kind === 'name') { nameErr.textContent = ''; fName.setAttribute('aria-invalid', 'false'); }
  else if (kind === 'dob') { dobErr.textContent = ''; fDob.setAttribute('aria-invalid', 'false'); }
  else if (kind === 'years') { yearsErr.textContent = ''; fFrom.setAttribute('aria-invalid', 'false'); fTo.setAttribute('aria-invalid', 'false'); }
 }
 function focusFirstError(errs) {
  try {
   if (errs.name) fName.focus();
   else if (errs.dob) fDob.focus();
   else if (errs.years) fFrom.focus();
  } catch (e) {}
 }

 /* ================= Generate / Save / Clear ================= */
 function doGenerate(opts) {
  opts = opts || {};
  var v = validate();
  if (!v.ok) {
   showErrors(v.errs);
   setHint('Please fix the highlighted fields, then press Generate.');
   focusFirstError(v.errs);
   return false;
  }
  clearErrors();
  var grid = CORE.buildGrid(v.dob.d, v.dob.m, v.dob.y, ui.gridType);
  var timeline = CORE.buildTimeline(new Date(v.dob.y, v.dob.m - 1, v.dob.d), grid.driver);
  var nameT = CORE.nameTotal(v.name, DATA.chaldean);
  var yearly = [];
  for (var y = v.from; y <= v.to; y++) {
   var dd = CORE.clampDay(v.dob.d, v.dob.m, y);
   yearly.push({ year: y, d: dd, grid: CORE.buildGrid(dd, v.dob.m, y, ui.gridType) });
  }
  var r = { gridType: ui.gridType, key: v.key, name: v.name, dobStr: v.dobStr, dob: v.dob, from: v.from, to: v.to, grid: grid, timeline: timeline, nameT: nameT, yearly: yearly };
  r.insights = buildInsights(r);
  state.result = r;
  ui.mdIndex = null; ui.adIndex = null;
  renderResults();
  replaceHistory({ tab: hstate.tab, modal: null, years: [] });
  setHint('Reading generated for ' + v.name + '. Tap any grid number for its meaning, explore the Dasha timelines, or save this profile to come back to it later.');
  if (opts.scroll !== false) {
   scrollToTarget(results);
  }
  return true;
 }

 function saveProfile() {
  var v = validate();
  if (!v.ok) {
   showErrors(v.errs);
   setHint('Please fix the highlighted fields before saving the profile.');
   focusFirstError(v.errs);
   return;
  }
  if (!state.result || state.result.key !== v.key) { if (!doGenerate({ scroll: false })) return; }
  var r = state.result;
  var prof = { id: r.key, gridType: r.gridType || ui.gridType, name: r.name, dob: r.dobStr, from: r.from, to: r.to, savedAt: Date.now(), basic: r.grid.driver, destiny: r.grid.destiny, nameTotal: r.nameT.total, nameNumber: r.nameT.number };
  var idx = -1;
  for (var i = 0; i < state.profiles.length; i++) { if (state.profiles[i].id === prof.id) { idx = i; break; } }
  if (idx >= 0) { prof.savedAt = state.profiles[idx].savedAt || prof.savedAt; state.profiles[idx] = prof; }
  else { state.profiles.unshift(prof); }
  if (!writeProfiles()) { toast('Could not save your profile. Please try again.'); return; }
  renderSaved();
  setHint(idx >= 0 ? 'Saved profile updated. Open the Saved Profiles tab to reopen or delete it.' : 'Profile saved. Open the Saved Profiles tab any time to reopen or delete it.');
  toast(idx >= 0 ? 'Profile updated in Saved Profiles.' : 'Profile saved to Saved Profiles.');
 }

 function clearForm() {
  nuForm.reset();
  updateNameTotal();
  syncPickerFromText();
  clearErrors();
  ui.gridType = 'vedic'; syncGridTypeUI();
  state.result = null; ui.mdIndex = null; ui.adIndex = null;
  results.hidden = true; results.innerHTML = '';
  emptyState.hidden = false;
  replaceHistory({ tab: hstate.tab, modal: null, years: [] });
  setHint('Form cleared. Enter a name and date of birth, then press Generate.');
  try { fName.focus(); } catch (e) {}
 }

 function openProfile(id) {
  var p = null;
  state.profiles.forEach(function (x) { if (x.id === id) p = x; });
  if (!p) { toast('That profile is no longer saved.'); renderSaved(); return; }
  ui.gridType = p.gridType || 'vedic'; syncGridTypeUI();
  fName.value = p.name; updateNameTotal();
  fDob.value = p.dob; syncPickerFromText();
  fFrom.value = String(p.from); fTo.value = String(p.to);
  clearErrors();
  setTab('new');
  if (doGenerate({ scroll: false })) {
   setHint('Loaded the saved profile for ' + p.name + '. Change any detail and press Generate to refresh the reading.');
   scrollToTarget(results);
   toast('Profile opened — reading generated again.');
  }
 }

 /* ================= Results rendering ================= */
 function nowDasha() { return CORE.currentDasha(state.result.timeline, new Date()); }

 function gridTilesHTML(grid, ctx) {
  return grid.cells.map(function (row) {
   return row.map(function (c) {
    var cls = 'gtile', len = c.text.length;
    if (!c.count) cls += ' is-off';
    if (c.basic) cls += ' is-basic';
    if (c.destiny) cls += ' is-destiny';
    if (c.basic && c.destiny) cls += ' is-both';
    var mainInner = '';
     if (c.birthCount) mainInner += '<span class="gtile-birth">' + esc(c.birthText) + '</span>';
     if (c.added) mainInner += '<span class="gtile-added' + (c.birthCount ? ' gtile-added-sup' : '') + '">' + esc(String(c.n).repeat(c.added)) + '</span>';
     var main = '<span class="gtile-main">' + (c.count ? mainInner : String(c.n)) + '</span>';
    if (!c.count) return '<span class="' + cls + '" aria-hidden="true">' + main + '</span>';
    var flag = c.basic && c.destiny ? 'both' : c.basic ? 'basic' : c.destiny ? 'destiny' : '';
    var tag = flag === 'both' ? 'Both' : flag === 'basic' ? 'Basic' : flag === 'destiny' ? 'Destiny' : '';
    var occ = 'appears ' + c.count + (c.count === 1 ? ' time' : ' times');
     if (c.birthCount === 0) occ = 'not in the birth date, placed in the Vedic grid as your ' + (flag === 'both' ? 'Basic and Destiny' : flag) + ' number';
     else if (c.added) occ = 'appears ' + c.birthCount + (c.birthCount === 1 ? ' time' : ' times') + ' in the birth date and ' + c.added + ' more as your ' + (flag === 'both' ? 'Basic and Destiny' : flag) + ' number';
     else if (flag) occ += flag === 'both' ? ', both Basic and Destiny number' : ', ' + flag + ' number';
     var label = 'Digit ' + c.n + ', ' + occ + '. Read meaning.';
    return '<button type="button" class="' + cls + '" data-n="' + c.n + '" data-count="' + c.count + '" data-birth="' + (c.birthCount || 0) + '" data-added="' + (c.added || 0) + '" data-flag="' + flag + '" data-ctx="' + esc(ctx) + '" data-len="' + len + '" aria-label="' + esc(label) + '" aria-haspopup="dialog">' + main + (tag ? '<span class="gtile-tag">' + tag + '</span>' : '') + '</button>';
   }).join('');
  }).join('');
 }

 function gridSummary(grid, title) {
  var rows = grid.cells.map(function (row) {
   return row.map(function (c) { return c.count ? c.text.split('').join(' ') : 'empty'; }).join(', ');
  }).join('; ');
  return title + '. Rows: ' + rows + '. Basic number ' + grid.driver + ', Destiny number ' + grid.destiny + '.';
 }

 function gridCardHTML(r) {
  return '<div class="dcard grid-card">' +
   '<div class="grid-card-head"><h3>Vedic Numerology Grid</h3>' +
   '<div class="legend" aria-label="Grid legend"><span><i class="lg-basic"></i>Basic / Driver</span><span><i class="lg-destiny"></i>Destiny / Conductor</span><span><i class="lg-both"></i>Both</span><span><i class="lg-off"></i>Not present</span></div></div>' +
   '<div class="grid9" role="group" aria-label="' + esc(gridSummary(r.grid, ((r.gridType === 'loshu' ? 'Lo Shu grid for ' : 'Vedic grid for ') + r.dobStr))) + '">' + gridTilesHTML(r.grid, ((r.gridType === 'loshu' ? 'Lo Shu grid (' : 'Vedic grid (') + r.dobStr + ')')) + '</div>' +
   '<p class="grid-hint">Tap any number tile to read its meaning in English or Hindi. ' + (r.gridType === 'loshu' ? 'This Lo Shu grid places only the digits of the date (zeroes ignored). Blue and green highlight your Basic and Destiny numbers when those digits appear in the date; dashed tiles are absent numbers.' : 'This Vedic grid places the digits of the date (zeroes ignored) plus your Basic (Mulank) and Destiny (Bhagyank) numbers — circled digits are the added Basic/Destiny numbers, highlighted blue and green. Dashed tiles are numbers absent from this Vedic grid.') + '</p>' +
  '</div>';
 }

 function statHTML(kind, label, num, name, small, sub) {
  return '<div class="stat s-' + kind + '"><span class="stat-lbl">' + label + '</span>' +
   '<div class="stat-main"><span class="stat-num">' + num + '</span><span class="stat-name">' + esc(name) + '<small>' + small + '</small></span></div>' +
   '<p class="stat-sub">' + sub + '</p></div>';
 }

 function sideHTML(r, cur) {
  var g = r.grid, present = 0, repeats = 0;
  for (var n = 1; n <= 9; n++) { var c = g.counts[n] || 0; if (c) present++; if (c >= 2) repeats++; }
  var nowY = new Date().getFullYear(), pyYear = Math.min(Math.max(nowY, r.from), r.to);
  var py = r.yearly[pyYear - r.from].grid.destiny;
  return '<div class="res-side">' +
   '<div class="summary">' +
    statHTML('basic', 'Basic Number', g.driver, planet('en', g.driver), 'Mulank · Driver', 'Day of birth ' + CORE.pad(r.dob.d, 2) + ' → <b>' + g.driver + '</b> · Mulank') +
    statHTML('destiny', 'Destiny Number', g.destiny, planet('en', g.destiny), 'Bhagyank · Conductor', 'All digits of ' + r.dobStr + ' → <b>' + g.destiny + '</b>') +
    statHTML('md', 'Current MD (Maha Dasha)', cur.md.num, cur.md.lord, 'Maha Dasha · ' + dur(cur.md.years), '<b>' + CORE.formatDate(cur.md.start) + ' → ' + CORE.formatDate(cur.md.end) + '</b>') +
    statHTML('ad', 'Current AD (Antar Dasha)', cur.ad.num, cur.ad.lord, 'Antar Dasha · ' + dur(cur.ad.years), '<b>' + CORE.formatDate(cur.ad.start) + ' → ' + CORE.formatDate(cur.ad.end) + '</b>') +
   '</div>' +
   '<div class="dcard quickfacts">' +
    '<div class="qf"><span>Name total</span><b>' + r.nameT.total + ' <em>Σ</em> ' + r.nameT.number + '</b><small>' + esc(planet('en', r.nameT.number)) + ' · name number</small></div>' +
    '<div class="qf"><span>Personal Year ' + pyYear + '</span><b>' + py + '</b><small>' + esc(planet('en', py)) + ' · yearly destiny</small></div>' +
    '<div class="qf"><span>Numbers present</span><b>' + present + ' / 9</b><small>' + (repeats ? repeats + (repeats === 1 ? ' number repeats' : ' numbers repeat') : 'no repeated numbers') + '</small></div>' +
   '</div>' +
  '</div>';
 }

 function buildInsights(r) {
  var out = [], g = r.grid, D = DATA.digits, pl = DATA.planets;
  out.push({ kind: 'basic', tag: 'Basic', title: 'Basic number ' + g.driver + ' · ' + pl[g.driver].en, text: 'Your day of birth reduces to ' + g.driver + ', so ' + pl[g.driver].en + ' shapes how you act and decide. Themes: ' + D[g.driver].en.keywords + '.' });
  out.push({ kind: 'destiny', tag: 'Destiny', title: 'Destiny number ' + g.destiny + ' · ' + pl[g.destiny].en, text: 'The full date adds up to ' + g.destiny + ', the direction your life keeps steering toward. Themes: ' + D[g.destiny].en.keywords + '.' });
  if (r.nameT.total) {
   out.push({ kind: 'name', tag: 'Name', title: 'Name total ' + r.nameT.total + ' Σ ' + r.nameT.number + ' · ' + pl[r.nameT.number].en, text: 'The Chaldean value of "' + r.name + '" reduces to ' + r.nameT.number + '. Themes: ' + D[r.nameT.number].en.keywords + '. When this matches your Basic or Destiny number, decisions tend to feel lighter.' });
  }
  var nowY = new Date().getFullYear(), y = Math.min(Math.max(nowY, r.from), r.to);
  var py = r.yearly[y - r.from].grid.destiny;
  out.push({ kind: 'year', tag: 'Year', title: 'Personal Year ' + py + ' (' + y + ') · ' + pl[py].en, text: 'In ' + y + ' your personal year is ' + py + '. ' + D[py].en.base[0] });
  for (var n = 1; n <= 9; n++) {
   var c = g.counts[n] || 0;
   if (c === 2) { var rp = DATA.insights.repeated[n]; out.push({ kind: 'repeat', tag: 'Repeat', title: rp.title, text: rp.text }); }
   else if (c >= 3) { var my = DATA.insights.many[n]; out.push({ kind: 'many', tag: 'Repeat', title: my.title, text: my.text }); }
  }
  DATA.predictions.forEach(function (p) {
   var pc = {}, ok = true;
   p.digits.split(' ').map(Number).forEach(function (x) { pc[x] = (pc[x] || 0) + 1; if ((g.counts[x] || 0) < pc[x]) ok = false; });
   if (ok) out.push({ kind: 'plane', tag: 'Plane', title: p.en.title + ' complete', text: p.en.bullets[0] + ' ' + p.en.bullets[1] });
  });
  for (n = 1; n <= 9; n++) {
   if (!(g.counts[n] || 0)) { var ms = DATA.insights.missing[n]; out.push({ kind: 'missing', tag: 'Missing', title: ms.title, text: ms.text }); }
  }
  return out;
 }

 function insightsHTML(r) {
  var items = r.insights.map(function (it) {
   return '<article class="insight k-' + it.kind + '"><h4><span class="itag">' + esc(it.tag) + '</span>' + esc(it.title) + '</h4><p>' + esc(it.text) + '</p></article>';
  }).join('');
  return '<section class="dcard insights-card" aria-labelledby="insightsTitle">' +
   '<div class="dcard-head"><div><p class="eyebrow">Predictive Numerology Insights</p><h3 id="insightsTitle">What your grid is saying</h3></div><span class="chip">' + r.insights.length + ' insights</span></div>' +
   '<div class="insights">' + items + '</div></section>';
 }

 function miniGridHTML(g) {
  return g.cells.map(function (row) {
   return row.map(function (c) {
    var cls = 'mcell-i';
    if (!c.count) cls += ' off';
    else { cls += ' on'; if (c.basic) cls += ' is-b'; if (c.destiny) cls += ' is-d'; if (c.basic && c.destiny) cls += ' is-bd'; }
    return '<span class="' + cls + '">' + (c.count ? esc(c.text) : String(c.n)) + '</span>';
   }).join('');
  }).join('');
 }

 function yearlyHTML(r) {
  var nowY = new Date().getFullYear();
  var cards = r.yearly.map(function (y) {
   var g = y.grid, isNow = y.year === nowY, ds = CORE.formatDMY(y.d, r.dob.m, y.year);
   return '<article class="ycard' + (isNow ? ' is-now' : '') + '" data-year="' + y.year + '">' +
    '<div class="yhead"><div><span class="ykick">Yearly Grid</span><h4>' + y.year + (isNow ? ' <span class="ynow">This year</span>' : '') + '</h4></div>' +
    '<div class="ybadges"><span class="ybadge b">Basic ' + g.driver + '</span><span class="ybadge d">Destiny ' + g.destiny + '</span></div></div>' +
    '<div class="ybody"><div class="ygrid9" role="group" aria-label="' + esc(gridSummary(g, 'Yearly grid for ' + y.year)) + '">' + gridTilesHTML(g, 'Yearly grid (' + y.year + ')') + '</div>' +
    '<div class="yinfo"><p class="yline"><span>Date used</span><b>' + ds + '</b></p><p class="yline"><span>Basic</span><b>' + g.driver + ' · ' + esc(planet('en', g.driver)) + '</b></p><p class="yline"><span>Destiny</span><b>' + g.destiny + ' · ' + esc(planet('en', g.destiny)) + '</b></p>' +
    '<p class="ytip">' + y.year + ' carries the energy of <b>' + g.destiny + ' — ' + esc(planet('en', g.destiny)) + '</b>. ' + esc(DATA.digits[g.destiny].en.base[0]) + '</p></div></div>' +
    '<button class="ymore" type="button" aria-expanded="false" aria-controls="months-' + y.year + '" data-year="' + y.year + '">Monthly Grids for ' + y.year + ' <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>' +
    '<div class="months-wrap" id="months-' + y.year + '" hidden><p class="months-note">B = Basic number · D = Destiny for that month. Tap a month for its Daily Details.</p><div class="months" data-year="' + y.year + '"></div></div>' +
   '</article>';
  }).join('');
  return '<section class="yearly-sec" aria-labelledby="yearlyTitle">' +
   '<div class="yearly-head"><div><p class="eyebrow">From ' + r.from + ' to ' + r.to + '</p><h3 id="yearlyTitle">Yearly Vedic Grids</h3></div><p>Each year is built from your birth day and month in that year. Open a year for its monthly grids, then tap a month for day-by-day totals.</p></div>' +
   '<div class="yearly">' + cards + '</div></section>';
 }

 function resHeadHTML(r) {
  return '<div class="res-head"><div><p class="eyebrow">Reading for</p><h2>' + esc(r.name) + '</h2><p class="res-meta">Born <b>' + r.dobStr + '</b> · Years <b>' + r.from + '–' + r.to + '</b> · ' + (r.to - r.from + 1) + ' yearly grids · ' + esc(gridTypeText(r.gridType || ui.gridType, 'label', 'en') || r.gridType || ui.gridType) + '</p></div>' +
   '<div class="res-head-side"><span class="chip blue">Basic <b>' + r.grid.driver + '</b></span><span class="chip green">Destiny <b>' + r.grid.destiny + '</b></span><span class="chip gold">Name <b>' + r.nameT.total + ' Σ ' + r.nameT.number + '</b></span></div></div>';
 }

 function renderResults() {
  var r = state.result; if (!r) return;
  emptyState.hidden = true; results.hidden = false;
  var cur = nowDasha();
  results.innerHTML = resHeadHTML(r) +
   '<div class="res-top">' + gridCardHTML(r) + sideHTML(r, cur) + '</div>' +
   '<section class="dcard dasha-card" aria-labelledby="dashaTitle">' +
    '<div class="dcard-head"><div><p class="eyebrow">Vimshottari periods</p><h3 id="dashaTitle">Maha, Antar &amp; Pratyantar Dasha</h3></div>' +
    '<div class="dlegend"><span><i class="lg-now"></i>Running now</span><span><i class="lg-sel"></i>Selected</span></div></div>' +
    '<div id="dashaBox"></div>' +
    '<p class="dfine">Periods start from the planet of your Basic number at birth and follow the Vimshottari order (Ketu 7, Venus 20, Sun 6, Moon 10, Mars 7, Rahu 18, Jupiter 16, Saturn 19, Mercury 17 years). Tap a Maha Dasha to see its Antar Dashas, then an Antar Dasha to see its Pratyantar Dashas. Running periods are worked out from today, ' + CORE.formatDate(new Date()) + '.</p>' +
   '</section>' +
   insightsHTML(r) + yearlyHTML(r);
  renderDashas();
 }

 function renderDashas() {
  var r = state.result, box = $('#dashaBox'); if (!r || !box) return;
  var cur = nowDasha(), mds = r.timeline;
  if (ui.mdIndex == null || ui.mdIndex < 0 || ui.mdIndex >= mds.length) ui.mdIndex = cur.mdIndex;
  var md = mds[ui.mdIndex], ads = CORE.getAntar(md);
  if (ui.adIndex == null || ui.adIndex < 0 || ui.adIndex >= ads.length) ui.adIndex = ui.mdIndex === cur.mdIndex ? cur.adIndex : 0;
  var ad = ads[ui.adIndex], pds = CORE.getPratyantar(ad);
  var mdOn = ui.mdIndex === cur.mdIndex, adOn = mdOn && ui.adIndex === cur.adIndex;

  var mdRows = mds.map(function (p, i) {
   var isCur = i === cur.mdIndex, isSel = i === ui.mdIndex;
   return '<button type="button" class="drow' + (isCur ? ' is-current' : '') + '" data-kind="md" data-i="' + i + '" aria-pressed="' + isSel + '" aria-label="Maha Dasha ' + esc(p.lord) + ', ' + CORE.formatDate(p.start) + ' to ' + CORE.formatDate(p.end) + ', ' + dur(p.years) + (isCur ? ', running now' : '') + '">' +
    '<span class="dplanet" aria-hidden="true">' + p.num + '</span><span class="dtext"><b>' + esc(p.lord) + '</b><small>' + dur(p.years) + ' · ' + CORE.formatDate(p.start) + ' → ' + CORE.formatDate(p.end) + '</small></span>' + (isCur ? '<span class="dflag">Now</span>' : '') + '</button>';
  }).join('');
  var adRows = ads.map(function (p, i) {
   var isCur = mdOn && i === cur.adIndex, isSel = i === ui.adIndex;
   return '<button type="button" class="drow' + (isCur ? ' is-current' : '') + '" data-kind="ad" data-i="' + i + '" aria-pressed="' + isSel + '" aria-label="Antar Dasha ' + esc(p.lord) + ', ' + CORE.formatDate(p.start) + ' to ' + CORE.formatDate(p.end) + ', ' + dur(p.years) + (isCur ? ', running now' : '') + '">' +
    '<span class="dplanet" aria-hidden="true">' + p.num + '</span><span class="dtext"><b>' + esc(p.lord) + '</b><small>' + dur(p.years) + ' · ' + CORE.formatDate(p.start) + ' → ' + CORE.formatDate(p.end) + '</small></span>' + (isCur ? '<span class="dflag">Now</span>' : '') + '</button>';
  }).join('');
  var pdRows = pds.map(function (p, i) {
   var isCur = adOn && i === cur.pdIndex;
   return '<div class="drow is-static' + (isCur ? ' is-current' : '') + '"><span class="dplanet" aria-hidden="true">' + p.num + '</span><span class="dtext"><b>' + esc(p.lord) + '</b><small>' + dur(p.years) + ' · ' + CORE.formatDate(p.start) + ' → ' + CORE.formatDate(p.end) + '</small></span>' + (isCur ? '<span class="dflag">Now</span>' : '') + '</div>';
  }).join('');

  box.innerHTML = '<div class="dasha-grid">' +
   '<div class="dasha-col"><div class="dcol-head"><h4>Maha Dasha</h4><span>18 periods · 240 yrs</span></div><div class="dlist" role="group" data-lenis-prevent aria-label="Maha Dasha periods">' + mdRows + '</div></div>' +
   '<div class="dasha-col"><div class="dcol-head"><h4>Antar Dasha</h4><span>9 sub-periods</span><p class="dcol-meta">Within Maha ' + esc(md.lord) + ' (' + md.num + ') · ' + CORE.formatDate(md.start) + ' → ' + CORE.formatDate(md.end) + '</p></div><div class="dlist" role="group" data-lenis-prevent aria-label="Antar Dasha periods for Maha ' + esc(md.lord) + '">' + adRows + '</div></div>' +
   '<div class="dasha-col"><div class="dcol-head"><h4>Pratyantar Dasha</h4><span>9 sub-periods</span><p class="dcol-meta">Within Antar ' + esc(ad.lord) + ' (' + ad.num + ') · ' + CORE.formatDate(ad.start) + ' → ' + CORE.formatDate(ad.end) + '</p></div><div class="dlist" role="group" data-lenis-prevent aria-label="Pratyantar Dasha periods for Antar ' + esc(ad.lord) + '">' + pdRows + '</div></div>' +
  '</div>';
 }

 function selectDrow(row) {
  var kind = row.dataset.kind, i = +row.dataset.i;
  if (kind === 'md') {
   var cur = nowDasha();
   ui.mdIndex = i; ui.adIndex = i === cur.mdIndex ? cur.adIndex : 0;
  } else if (kind === 'ad') {
   ui.adIndex = i;
  } else { return; }
  renderDashas();
  var again = $('#dashaBox .drow[data-kind="' + kind + '"][data-i="' + i + '"]');
  if (again && document.activeElement === document.body) { try { again.focus({ preventScroll: true }); } catch (e) { try { again.focus(); } catch (_) {} } }
  if (kind === 'md' && window.matchMedia && window.matchMedia('(max-width: 1000px)').matches) {
   var col = $('#dashaBox .dasha-col:nth-child(2)');
   if (col && col.scrollIntoView) { scrollToTarget(col); }
  }
 }

 /* ================= Monthly grids and daily details ================= */
 function monthGrid(r, year, month) { return CORE.buildGrid(CORE.clampDay(r.dob.d, month, year), month, year, r.gridType || ui.gridType); }

 function renderMonths(year) {
  var r = state.result; if (!r) return;
  var box = results.querySelector('.months[data-year="' + year + '"]'); if (!box || box.dataset.loaded === '1') return;
  var html = '';
  for (var m = 1; m <= 12; m++) {
   var g = monthGrid(r, year, m), name = CORE.MONTHS[m - 1];
   html += '<button type="button" class="mcell" data-year="' + year + '" data-month="' + m + '" aria-haspopup="dialog" aria-label="' + name + ' ' + year + ' monthly grid. Basic ' + g.driver + ', ' + esc(planet('en', g.driver)) + '. Destiny ' + g.destiny + ', ' + esc(planet('en', g.destiny)) + '. Open daily details.">' +
    '<span class="mcell-top">' + name + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg></span>' +
    '<span class="mgrid" aria-hidden="true">' + miniGridHTML(g) + '</span>' +
    '<span class="mcell-bd">B <b>' + g.driver + '</b> · D <b>' + g.destiny + '</b></span></button>';
  }
  box.innerHTML = html; box.dataset.loaded = '1';
 }

 function setYearOpen(btn, open) {
  var year = +btn.dataset.year, wrap = document.getElementById('months-' + year); if (!wrap) return;
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  if (open) { renderMonths(year); wrap.hidden = false; } else { wrap.hidden = true; }
 }
 function toggleMonths(btn) {
  var year = +btn.dataset.year, open = btn.getAttribute('aria-expanded') !== 'true';
  setYearOpen(btn, open);
  var years = hstate.years.slice(), idx = years.indexOf(year);
  if (open) {
   if (idx < 0) years.push(year);
   pushHistory({ tab: hstate.tab, modal: hstate.modal, years: years });
  } else if (idx >= 0) {
   years.splice(idx, 1);
   replaceHistory({ tab: hstate.tab, modal: hstate.modal, years: years });
  }
 }

 /* ================= Modals ================= */
 function showModal(id, focusSel) {
  var m = document.getElementById(id); if (!m || !m.hidden) return;
  var ae = document.activeElement;
  m._opener = ae && ae.focus && ae !== document.body ? ae : null;
  m.hidden = false;
  document.body.classList.add('modal-open');
  lenisStop();
  var card = m.querySelector('.dmodal-card') || m;
  try { card.focus({ preventScroll: true }); } catch (e) { try { card.focus(); } catch (_) {} }
  if (focusSel) focusIn(m, focusSel);
 }
 function hideModal(id) {
  var m = document.getElementById(id); if (!m || m.hidden) return;
  m.hidden = true;
  if (!document.querySelector('.dmodal:not([hidden])')) { document.body.classList.remove('modal-open'); lenisStart(); }
  var op = m._opener; m._opener = null;
  if (op && document.contains(op) && op.focus) { try { op.focus({ preventScroll: true }); } catch (e) { try { op.focus(); } catch (_) {} } }
 }
 function openModal(id, focusSel) {
  var m = document.getElementById(id); if (!m) return;
  if (!m.hidden) { if (focusSel) focusIn(m, focusSel); return; }
  showModal(id, focusSel);
  if (hstate.modal !== id) pushHistory({ tab: hstate.tab, modal: id, years: hstate.years });
 }
 function closeModal(id) {
  var m = document.getElementById(id); if (!m || m.hidden) return;
  if (histOK && !historyClosing && hstate.modal === id) {
   var cs = currentHist();
   if (cs && cs.modal === id) {
    historyClosing = true;
    hideModal(id);
    try { history.back(); } catch (e) { historyClosing = false; }
    setTimeout(function () { historyClosing = false; }, 600);
    return;
   }
  }
  hideModal(id);
 }
 function focusIn(m, sel) {
  setTimeout(function () {
   var el = m.querySelector(sel); if (!el) return;
   try { el.focus({ preventScroll: true }); } catch (e) { try { el.focus(); } catch (_) {} }
   if (el.select) { try { el.select(); } catch (e2) {} }
  }, 60);
 }

 /* ================= Grid cell meanings ================= */
 function cellTitleFor(n, count, lang) {
  if (lang === 'hi') {
   if (count === 1) return 'एकल ' + n;
   if (count === 2) return 'दोहरा ' + n + ' (' + String(n).repeat(2) + ')';
   return 'तीन या अधिक ' + n + ' (' + String(n).repeat(count) + ')';
  }
  if (count === 1) return 'Single ' + n;
  if (count === 2) return 'Double ' + n + ' (' + String(n).repeat(2) + ')';
  return 'Triple ' + n + ' (' + String(n).repeat(count) + ')';
 }
 function flagText(flag, lang) {
  var hi = lang === 'hi';
  if (flag === 'both') return hi ? ' यह आपका मूलांक (Basic) और भाग्यांक (Destiny) दोनों है।' : ' It is marked as both your Basic (Driver) and Destiny (Conductor) number.';
  if (flag === 'basic') return hi ? ' यह आपका मूलांक (Basic / Driver) है।' : ' It is marked as your Basic (Driver) number.';
  if (flag === 'destiny') return hi ? ' यह आपका भाग्यांक (Destiny / Conductor) है।' : ' It is marked as your Destiny (Conductor) number.';
  return '';
 }
 function renderCell() {
  var n = cell.n, count = cell.count, lang = ui.cellLang, hi = lang === 'hi', d = DATA.digits[n][lang];
  $('#cellKicker').textContent = hi ? 'अंक का अर्थ' : 'Number meaning';
  $('#cellTitle').textContent = cellTitleFor(n, count, lang);
  $('#cellKw').textContent = d.keywords;
  $('#cellBadge').textContent = count > 1 && count <= 3 ? String(n).repeat(count) : String(n);
  var birth = cell.birth || 0, added = cell.added || 0;
   var flagEn = cell.flag === 'both' ? 'Basic and Destiny' : cell.flag === 'basic' ? 'Basic' : cell.flag === 'destiny' ? 'Destiny' : '';
   var flagHi = cell.flag === 'both' ? 'मूलांक (Basic) और भाग्यांक (Destiny)' : cell.flag === 'basic' ? 'मूलांक (Basic)' : cell.flag === 'destiny' ? 'भाग्यांक (Destiny)' : '';
   var note;
  if (hi) {
    if (added && !birth) note = 'अंक ' + n + ' जन्म तिथि में नहीं है; यह आपके ' + flagHi + ' अंक के रूप में वैदिक ग्रिड में रखा गया है।' + flagText(cell.flag, lang);
    else if (added) note = 'अंक ' + n + ' जन्म तिथि में ' + birth + ' बार और आपके ' + flagHi + ' अंक के रूप में ' + added + ' बार रखा गया है — वैदिक ग्रिड में कुल ' + count + ' बार।' + flagText(cell.flag, lang);
    else note = 'इस ग्रिड में अंक ' + n + ' ' + (count === 1 ? 'एक बार' : count === 2 ? 'दो बार' : count + ' बार') + ' आता है।' + flagText(cell.flag, lang);
   }
  else if (added && !birth) note = 'Digit ' + n + ' is not in the birth date itself; it is placed in the Vedic grid as your ' + flagEn + ' number' + (cell.ctx ? ' for the ' + cell.ctx : '') + '.' + flagText(cell.flag, lang);
   else if (added) note = 'Digit ' + n + ' appears ' + birth + (birth === 1 ? ' time' : ' times') + ' in the birth date and ' + added + ' more as your ' + flagEn + ' number — ' + count + ' in the Vedic grid' + (cell.ctx ? ' (' + cell.ctx + ')' : '') + '.' + flagText(cell.flag, lang);
   else note = 'Digit ' + n + ' appears ' + (count === 1 ? 'once' : count === 2 ? 'twice' : count + ' times') + (cell.ctx ? ' in the ' + cell.ctx : ' in this grid') + '.' + flagText(cell.flag, lang);
  $('#cellNote').textContent = note;
  var bullets = d.base.concat(count === 2 ? d.double : count >= 3 ? d.triple : []);
  $('#cellList').innerHTML = bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('');
  $('#cellFine').textContent = hi ? 'यह व्याख्या परंपरागत मार्गदर्शन है — किसी घटना की गारंटी नहीं। भाषा ऊपर से बदलें।' : 'Interpretations are traditional guidance for reflection, not a guarantee of events. Use the EN / HI switch above to change language.';
  $$('#cellLang button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false'); });
 }
 function openCell(o) {
  cell = { n: o.n, count: o.count, birth: o.birth || 0, added: o.added || 0, flag: o.flag || '', ctx: o.ctx || '' };
  renderCell();
  openModal('cellModal');
 }

 /* ================= Daily details ================= */
 function openDaily(year, month) {
  var r = state.result; if (!r) return;
  var g = monthGrid(r, year, month), rows = CORE.monthDays(year, month), name = CORE.MONTHS[month - 1];
  $('#dailyTitle').textContent = 'Daily Details for ' + name + ' ' + year;
  $('#dailySub').innerHTML = 'Month grid: <b>Basic ' + g.driver + ' · ' + esc(planet('en', g.driver)) + '</b> and <b>Destiny ' + g.destiny + ' · ' + esc(planet('en', g.destiny)) + '</b>. Each day\'s Total is its day number — the digits of the day reduced to one digit (14 → 1 + 4 = 5). Rows shaded green match the month\'s Destiny number (' + g.destiny + ').';
  $('#dailyBody').innerHTML = rows.map(function (x) {
   return '<tr' + (x.total === g.destiny ? ' class="is-key"' : '') + '><td>' + x.date + '</td><td>' + x.day + '</td><td><span class="dtot">' + x.total + '</span></td></tr>';
  }).join('');
  $('#dailyFine').textContent = rows.length + ' days in ' + name + ' ' + year + '. Daily totals are planning guidance, not a guarantee of events.';
  openModal('dailyModal');
 }

 /* ================= Prediction Search ================= */
 var SUGGEST = ['6 7', '6 7 5', '4 9 2', '1 2 3', '8 8', '2 5 8 1'];
 function digitArr(str) { return String(str || '').replace(/[^1-9]/g, '').split('').map(Number); }
 function sortedKey(arr) { return arr.slice().sort().join(''); }
 function multiset(arr) { var m = {}; arr.forEach(function (d) { m[d] = (m[d] || 0) + 1; }); return m; }

 function renderSugg() {
  if (!predSugg) return;
  predSugg.innerHTML = '<span class="predsugg-lbl">Try</span>' + SUGGEST.map(function (q) {
   var arr = q.split(' ').map(Number), key = sortedKey(arr), hint = '';
   DATA.predictions.forEach(function (p) { if (sortedKey(p.digits.split(' ').map(Number)) === key) hint = p.en.title; });
   if (!hint) hint = arr.slice().sort(function (a, b) { return a - b; }).join(' ') + ' combination';
   return '<button type="button" class="pchip" data-q="' + q + '" title="' + esc(hint) + '">' + q + '</button>';
  }).join('');
 }

 function joinList(arr, lang) {
  if (!arr.length) return '';
  if (arr.length === 1) return arr[0];
  return arr.slice(0, -1).join(', ') + (arr.length > 2 ? ', ' : ' ') + (lang === 'hi' ? 'और ' : 'and ') + arr[arr.length - 1];
 }
 function themesFor(n, lang) {
  var p = planet(lang, n);
  return DATA.digits[n][lang].keywords.split('·').map(function (s) { return s.trim(); }).filter(function (s) { return s && s.toLowerCase() !== p.toLowerCase(); });
 }
 function lowerFirst(s) { return s ? s.charAt(0).toLowerCase() + s.slice(1) : s; }
 function watchBulletFor(n, lang) {
  var arr = DATA.digits[n][lang].base, i, re = lang === 'hi' ? /बचें|सावधान/ : /^Watch for/;
  for (i = 0; i < arr.length; i++) { if (re.test(arr[i])) return arr[i]; }
  return '';
 }
 function comboTitleFor(q) { return q.slice().sort(function (a, b) { return a - b; }).join(' '); }

 /* Generated reading for any combination: every typed multiset of digits 1-9 gets a result. */
 function comboHTML(query, lang, planes) {
  var hi = lang === 'hi';
  var counts = multiset(query), distinct = [], seen = {};
  query.forEach(function (d) { if (!seen[d]) { seen[d] = 1; distinct.push(d); } });
  distinct.sort(function (a, b) { return a - b; });
  var sorted = query.slice().sort(function (a, b) { return a - b; });
  var planetBits = distinct.map(function (n) { return n + ' (' + planet(lang, n) + ')'; });
  var themeBits = distinct.map(function (n) {
   var th = themesFor(n, lang).map(function (s) { return hi ? s : lowerFirst(s); });
   return planet(lang, n) + ' — ' + joinList(th, lang);
  });
  var bullets = [];
  bullets.push(hi
   ? joinList(planetBits, lang) + ' मिलकर यह संयोजन बनाते हैं: ' + joinList(themeBits, lang) + '। यह किसी एक अंक का अर्थ नहीं, बल्कि इन ग्रहों का मिला-जुला संतुलन है।'
   : joinList(planetBits, lang) + ' together form this combination: ' + joinList(themeBits, lang) + '. Read it as a balance of these planets, not as one number on its own.');
  var repeated = distinct.filter(function (n) { return counts[n] >= 2; });
  if (repeated.length) {
   var rBits = repeated.map(function (n) { return n + ' (' + planet(lang, n) + ') ×' + counts[n]; });
   bullets.push(hi
    ? joinList(rBits, lang) + ' की पुनरावृत्ति ' + planet(lang, repeated[0]) + ' के प्रभाव को अधिक करती है। ग्रिड में इसे उतनी ही बार गिनें, तभी यह संयोजन पूरा माना जाएगा।'
    : joinList(rBits, lang) + ' appears more than once, so ' + planet(lang, repeated[0]) + ' carries extra weight. Count it at least that many times in a grid before calling this combination complete.');
  } else if (planes && planes.length) {
   var best = null, bestMiss = null;
   planes.forEach(function (x) {
    var miss = x.pd.filter(function (d) { return !seen[d]; });
    if (!best || miss.length < bestMiss.length) { best = x; bestMiss = miss; }
   });
   var bt = best.p[lang] || best.p.en;
   bullets.push(hi
    ? 'यह ' + bt.title + ' का हिस्सा है; ' + bestMiss.join(' ') + ' जोड़ने पर तल पूरा होता है।'
    : 'This is part of the ' + bt.title + '; adding ' + bestMiss.join(' ') + ' completes it.');
  } else if (query.length >= 4) {
   bullets.push(hi
    ? 'कुल ' + query.length + ' अंक — यह व्यापक संयोजन है। इसमें दोहराए अंकों को पहले देखें और पूरे संतुलन को भी साथ रखें।'
    : 'With ' + query.length + ' numbers this is a wide combination — judge it by its strongest repeated digit first, and keep the overall balance in view.');
  } else {
   bullets.push(hi
    ? 'हर अंक एक बार आता है, इसलिए यह एक संतुलित संयोजन है — किसी एक अंक का आधिपत्य नहीं है।'
    : 'Each number appears once, so treat this as a balanced combination rather than a single dominant theme.');
  }
  var lead = repeated.length ? repeated[0] : distinct[0];
  bullets.push(DATA.digits[lead][lang].base[0]);
  var wb = watchBulletFor(lead, lang);
  if (wb) bullets.push(hi ? 'ध्यान दें: ' + wb : wb);
  var missingAll = [], mn;
  for (mn = 1; mn <= 9; mn++) { if (!seen[mn]) missingAll.push(mn); }
  if (missingAll.length && missingAll.length <= 3) {
   bullets.push(hi
    ? 'इस खोज में नहीं हैं: ' + missingAll.join(' ') + '। यदि आपका ग्रिड भी इन्हें नहीं रखता, तो इन्हें सचेत रूप से विकसित करें।'
    : 'Not in this search: ' + missingAll.join(' ') + ' — if your grid is missing them too, build them consciously.');
  }
  var chips = '';
  sorted.forEach(function (d) { chips += '<span class="dchip hit">' + d + '</span>'; });
  var meta = hi
   ? distinct.length + ' अलग अंक · कुल ' + query.length + ' प्रविष्टियाँ'
   : distinct.length + (distinct.length === 1 ? ' different number' : ' different numbers') + ' · ' + query.length + ' entered';
  return '<article class="presult combo">' +
   '<div class="presult-top"><h3>' + esc(sorted.join(' ') + (hi ? ' संयोजन' : ' Combination')) + '</h3><span class="pbadge digit">' + (hi ? 'संयोजन पठन' : 'Combination reading') + '</span></div>' +
   '<p class="pmeta">' + esc(meta) + '</p><div class="pdigits" aria-hidden="true">' + chips + '</div>' +
   '<ul class="bullets">' + bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul></article>';
 }

 function comboGroups() {
  var all = [1, 2, 3, 4, 5, 6, 7, 8, 9], pairs = [], triples = [], i, j, k;
  for (i = 0; i < all.length; i++) for (j = i + 1; j < all.length; j++) {
   pairs.push([all[i], all[j]]);
   for (k = j + 1; k < all.length; k++) triples.push([all[i], all[j], all[k]]);
  }
  return [
   { en: 'Single numbers', hi: 'एकल अंक', items: all.map(function (n) { return [n]; }) },
   { en: 'Pairs', hi: 'जोड़े', items: pairs },
   { en: 'Triples', hi: 'तिहरे', items: triples }
  ];
 }
 function renderBrowse(lang) {
  if (!predBrowse) return;
  if (predBrowse.dataset.lang === lang && predBrowse.innerHTML) return;
  predBrowse.dataset.lang = lang;
  var hi = lang === 'hi';
  var html = '<details class="predbrowse-box"><summary>' + (hi ? 'हर संयोजन देखें — एकल, जोड़े और तिहरे' : 'Browse every combination — singles, pairs and triples') + '</summary><div class="combo-groups">';
  comboGroups().forEach(function (g) {
   html += '<div class="combo-group"><h4>' + (hi ? g.hi : g.en) + '</h4><div class="combo-chips">' + g.items.map(function (arr) {
    var q = arr.join(' '), hint = '';
    DATA.predictions.forEach(function (p) { if (sortedKey(p.digits.split(' ').map(Number)) === sortedKey(arr)) hint = p.en.title; });
    if (!hint) hint = q + (hi ? ' संयोजन' : ' combination');
    return '<button type="button" class="pchip combo-chip" data-q="' + q + '" title="' + esc(hint) + '" aria-label="' + esc(hint) + '">' + q + '</button>';
   }).join('') + '</div></div>';
  });
  html += '</div></details>';
  predBrowse.innerHTML = html;
 }

 function runPredSearch(raw) {
  var digits = digitArr(raw), norm = digits.join(' ');
  if (predInput && predInput.value !== norm) predInput.value = norm;
  if (!digits.length) { ui.lastSearch = null; renderSearch(); return; }
  var qCount = multiset(digits), qStr = norm;
  var matches = DATA.predictions.map(function (p, idx) {
   var pd = p.digits.split(' ').map(Number), pc = multiset(pd);
   var sub = Object.keys(qCount).every(function (k) { return (pc[k] || 0) >= qCount[k]; });
   if (!sub) return null;
   var exact = sortedKey(pd) === sortedKey(digits), prefix = p.digits.split(' ').slice(0, digits.length).join(' ') === qStr;
   return { p: p, pd: pd, typed: digits, complete: exact, rank: exact ? 0 : prefix ? 1 : 2, idx: idx };
  }).filter(Boolean);
  matches.sort(function (a, b) { return a.rank - b.rank || a.idx - b.idx; });
  ui.lastSearch = { query: digits, planes: matches };
  renderSearch();
 }

 function planeHTML(x, lang, exact) {
  var p = x.p, t = p[lang] || p.en, pd = p.pd || x.p.digits.split(' ').map(Number), hi = lang === 'hi';
  var qCount = multiset(x.typed), used = {}, chips = '', missing = [];
  pd.forEach(function (d) {
   used[d] = (used[d] || 0) + 1;
   var hit = used[d] <= (qCount[d] || 0);
   if (!hit) missing.push(d);
   chips += '<span class="dchip' + (hit ? ' hit' : '') + '">' + d + '</span>';
  });
  var badge, meta;
  if (exact) {
   badge = hi ? 'पूर्ण तल' : 'Complete plane';
   meta = hi ? 'आपके अंक <b>' + x.typed.join(' ') + '</b> इस पूरे तल से मेल खाते हैं।' : 'Your digits <b>' + x.typed.join(' ') + '</b> match this plane completely.';
  } else {
   badge = hi ? 'आंशिक मेल' : 'Partial match';
   meta = hi ? 'आपके अंक <b>' + x.typed.join(' ') + '</b> · तल के लिए शेष अंक: <b>' + missing.join(' ') + '</b>' : 'Your digits <b>' + x.typed.join(' ') + '</b> · still needed for this plane: <b>' + missing.join(' ') + '</b>';
  }
  return '<article class="presult' + (exact ? ' exact' : '') + '">' +
   '<div class="presult-top"><h3>' + esc(t.title) + '</h3><span class="pbadge' + (exact ? '' : ' partial') + '">' + badge + '</span></div>' +
   '<p class="pmeta">' + meta + '</p><div class="pdigits" aria-hidden="true">' + chips + '</div>' +
   '<ul class="bullets">' + t.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul></article>';
 }

 function digitHTML(d, count, lang) {
  var dd = DATA.digits[d][lang], hi = lang === 'hi';
  var bullets = dd.base.concat(count === 2 ? dd.double : count >= 3 ? dd.triple : []);
  var kind = count === 1 ? 'single' : count === 2 ? 'double' : 'triple';
  var badge = hi ? ({ single: 'एकल अंक', double: 'दो बार', triple: 'तीन या अधिक' })[kind] : ({ single: 'Single number', double: 'Repeated twice', triple: 'Three or more' })[kind];
  return '<article class="presult">' +
   '<div class="presult-top"><h3>' + esc(cellTitleFor(d, count, lang)) + '</h3><span class="pbadge digit">' + badge + '</span></div>' +
   '<p class="pmeta">' + esc(planet(lang, d)) + ' · ' + esc(dd.keywords) + '</p>' +
   '<ul class="bullets">' + bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul></article>';
 }

 function renderSearch() {
  if (!predOut) return;
  var out = ui.lastSearch, lang = ui.searchLang, hi = lang === 'hi';
  $$('#predLang button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false'); });
   renderBrowse(lang);
  if (!out) {
   predOut.innerHTML = '<div class="pempty"><h3>' + (hi ? 'कोई भी संयोजन खोजें' : 'Search any combination') + '</h3><p>' + (hi ? 'एक अंक (<b>8</b>), जोड़ा (<b>6 7</b>), तल (<b>6 7 5</b>), दोहराव (<b>8 8</b>) या लंबा समूह (<b>1 2 3 4</b>) — कोई भी अंक 1–9 लिखें। हर संयोजन को अपना पठन मिलेगा, उसके बाद हर अंक का अलग अर्थ।' : 'Type any digits 1–9 — one number (<b>8</b>), a pair (<b>6 7</b>), a plane (<b>6 7 5</b>), repeats (<b>8 8</b>) or a longer set (<b>1 2 3 4</b>). Every combination gets its own reading, followed by each number on its own.') + '</p></div>';
   return;
  }
  var exact = out.planes.filter(function (x) { return x.complete; }), rest = out.planes.filter(function (x) { return !x.complete; }), html = '';
  exact.forEach(function (x) { html += planeHTML(x, lang, true); });
  var counts = multiset(out.query), distinctCount = Object.keys(counts).length;
  if (!exact.length && distinctCount >= 2) html += comboHTML(out.query, lang, out.planes);
  if (rest.length) {
   html += '<p class="pmore">' + (exact.length ? (hi ? 'इन अंकों से बनने वाले अन्य तल' : 'Other planes containing these digits') : (hi ? 'इन अंकों वाले तल' : 'Planes containing these digits')) + '</p>';
   rest.forEach(function (x) { html += planeHTML(x, lang, false); });
  }
  if (!exact.length) {
   var order = [];
   out.query.forEach(function (d) { if (order.indexOf(d) < 0) order.push(d); });
   if (distinctCount >= 2) html += '<p class="pmore">' + (hi ? 'हर अंक अलग से' : 'Each number on its own') + '</p>';
   order.forEach(function (d) { html += digitHTML(d, counts[d], lang); });
  }
  predOut.innerHTML = html;
 }

 function openSearchModal() {
  openModal('searchModal', '#predInput');
 }

 function bindSearch() {
  renderSugg();
  if (predForm) predForm.addEventListener('submit', function (e) { e.preventDefault(); runPredSearch(predInput.value); });
  if (predInput) {
   predInput.addEventListener('input', function () {
    clearTimeout(predInput._t);
    predInput._t = setTimeout(function () { runPredSearch(predInput.value); }, 220);
   });
  }
  if (predSugg) predSugg.addEventListener('click', function (e) {
   var chip = e.target.closest('.pchip'); if (!chip) return;
   runPredSearch(chip.dataset.q);
   if (predInput) { try { predInput.focus({ preventScroll: true }); } catch (err) { predInput.focus(); } }
  });
  if (predBrowse) predBrowse.addEventListener('click', function (e) {
    var chip = e.target.closest('.pchip'); if (!chip) return;
    runPredSearch(chip.dataset.q);
    if (predInput) { try { predInput.focus({ preventScroll: true }); } catch (err) { predInput.focus(); } }
   });
   var pl = $('#predLang');
  if (pl) pl.addEventListener('click', function (e) {
   var b = e.target.closest('button[data-lang]'); if (!b) return;
   ui.searchLang = b.dataset.lang; renderSearch();
  });
 }

 /* ================= Saved profiles ================= */
 function renderSaved() {
  if (!savedList) return;
  var n = state.profiles.length;
  savedCount.textContent = String(n);
  savedCount.setAttribute('aria-label', n + (n === 1 ? ' saved profile' : ' saved profiles'));
  var icoPlus = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  var icoRead = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.5C10.5 5.2 8.3 4.5 5 4.5v13c3.3 0 5.5.7 7 2 1.5-1.3 3.7-2 7-2v-13c-3.3 0-5.5.7-7 2Z"/><path d="M12 6.5v13"/></svg>';
  var icoTrash = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7"/><path d="M6.5 7l.9 12A1.6 1.6 0 0 0 9 20.5h6a1.6 1.6 0 0 0 1.6-1.5l.9-12"/><path d="M10 11v6M14 11v6"/></svg>';
  if (!n) {
   savedList.innerHTML = '<div class="saved-empty"><div class="dempty-art" aria-hidden="true"><span>4</span><span>9</span><span>2</span><span>3</span><span class="hot">5</span><span>7</span><span>8</span><span>1</span><span>6</span></div>' +
    '<h3>No saved profiles yet</h3><p>Generate a reading in New User and press Save Profile. You can reopen or delete it whenever you like.</p>' +
    '<button class="btn" type="button" data-saved-new>' + icoPlus + 'Create your first profile</button></div>';
   return;
  }
  savedList.innerHTML = state.profiles.map(function (p) {
   return '<article class="scard" data-id="' + esc(p.id) + '">' +
    '<div class="scard-top"><span class="scard-av" aria-hidden="true">' + esc(p.basic) + '</span><div><h3>' + esc(p.name) + '</h3><p class="scard-meta">Born ' + esc(p.dob) + ' · Years ' + esc(p.from) + '–' + esc(p.to) + '</p></div></div>' +
    '<div class="scard-stats"><div><small>Basic</small><b>' + esc(p.basic) + ' · ' + esc(planet('en', p.basic)) + '</b></div><div><small>Destiny</small><b>' + esc(p.destiny) + ' · ' + esc(planet('en', p.destiny)) + '</b></div><div><small>Name</small><b>' + esc(p.nameTotal) + ' Σ ' + esc(p.nameNumber) + '</b></div></div>' +
    '<p class="scard-when">Saved ' + esc(fmtWhen(p.savedAt)) + '</p>' +
    '<div class="scard-actions"><button class="btn sm prof-open" type="button" data-act="open">' + icoRead + 'Open Reading</button><button class="btn ghost sm danger prof-del" type="button" data-act="del">' + icoTrash + '<span class="prof-del-lbl">Delete</span></button></div>' +
   '</article>';
  }).join('');
 }

 /* ================= Tabs ================= */
 function renderTab(name, focusTab) {
  var isNew = cleanTab(name) !== 'saved';
  tabNew.setAttribute('aria-selected', isNew ? 'true' : 'false'); tabNew.tabIndex = isNew ? 0 : -1;
  tabSaved.setAttribute('aria-selected', isNew ? 'false' : 'true'); tabSaved.tabIndex = isNew ? -1 : 0;
  panelNew.hidden = !isNew; panelSaved.hidden = isNew;
  hstate.tab = isNew ? 'new' : 'saved';
  if (!isNew) renderSaved();
  if (focusTab) { try { (isNew ? tabNew : tabSaved).focus(); } catch (e) {} }
 }
 function setTab(name, focusTab) {
  var tab = cleanTab(name), changed = tab !== hstate.tab;
  renderTab(tab, focusTab);
  var cs = currentHist();
  if (changed || !cs) pushHistory({ tab: tab, modal: hstate.modal, years: hstate.years });
  else hstate = normHist(cs);
 }
 function applyHistoryState(st) {
  var s = normHist(st);
  hstate = s;
  renderTab(s.tab);
  $$('.ymore').forEach(function (btn) { setYearOpen(btn, s.years.indexOf(+btn.dataset.year) >= 0); });
  var validModal = (s.modal === 'cellModal' || s.modal === 'dailyModal' || s.modal === 'searchModal') ? s.modal : null;
  if (validModal) {
   if (validModal === 'searchModal' && !$('#searchModal').hidden) { /* already open */ }
   else if ($('#' + validModal).hidden) showModal(validModal, validModal === 'searchModal' ? '#predInput' : null);
  } else {
   $$('.dmodal:not([hidden])').forEach(function (m) { hideModal(m.id); });
  }
 }
 function initialHistoryState() {
  var cs = currentHist();
  if (cs) return cs;
  var hash = '';
  try { hash = (location.hash || '').replace(/^#/, ''); } catch (e) {}
  return normHist({ tab: hash === 'saved' ? 'saved' : 'new', modal: null, years: [] });
 }
 function onPopState() {
  historyClosing = false;
  applyHistoryState(currentHist() || initialHistoryState());
 }

 /* ================= Event wiring ================= */
 function bindForm() {
  fName.addEventListener('input', function () { updateNameTotal(); clearErr('name'); });
  fDob.addEventListener('input', function () {
   applyTypedDob();
   syncPickerFromText(); clearErr('dob');
  });
  fDob.addEventListener('blur', function () {
   var p = CORE.parseDMY(fDob.value);
   if (p) {
    var formatted = CORE.formatDMY(p.d, p.m, p.y);
    if (formatted !== fDob.value) fDob.value = formatted;
    syncPickerFromText(); clearErr('dob');
   } else if (!fDob.value.trim()) { syncPickerFromText(); clearErr('dob'); }
  });
  fDobPicker.addEventListener('change', function () {
   var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fDobPicker.value || '');
   if (m) {
    fDob.value = m[3] + '-' + m[2] + '-' + m[1];
    clearErr('dob');
    try { fDob.focus({ preventScroll: true }); } catch (e) { try { fDob.focus(); } catch (_) {} }
   }
  });
  if (dobPickBtn) dobPickBtn.addEventListener('click', openDobPicker);
  [fFrom, fTo].forEach(function (el) {
   el.addEventListener('input', function () {
    var v = el.value.replace(/\D/g, '').slice(0, 4);
    if (v !== el.value) el.value = v;
    clearErr('years');
   });
  });
  nuForm.addEventListener('submit', function (e) { e.preventDefault(); doGenerate(); });
  if (gridTypeOpts) gridTypeOpts.addEventListener('change', function (e) {
   var r = e.target && e.target.closest ? e.target.closest('input[name="gridType"]') : null;
   if (r) setGridType(r.value, true);
  });
  nuClear.addEventListener('click', clearForm);
  nuSave.addEventListener('click', saveProfile);
 }

 function bindResults() {
  results.addEventListener('click', function (e) {
   var t = e.target;
   var tie = t.closest ? t.closest('button.gtile[data-n]') : null;
   if (tie && results.contains(tie)) {
    openCell({ n: +tie.dataset.n, count: +tie.dataset.count, birth: +tie.dataset.birth || 0, added: +tie.dataset.added || 0, flag: tie.dataset.flag || '', ctx: tie.dataset.ctx || '' });
    return;
   }
   var more = t.closest ? t.closest('.ymore') : null;
   if (more) { toggleMonths(more); return; }
   var mc = t.closest ? t.closest('.mcell') : null;
   if (mc) { openDaily(+mc.dataset.year, +mc.dataset.month); return; }
   var row = t.closest ? t.closest('.drow[data-kind]') : null;
   if (row) { selectDrow(row); return; }
  });
 }

 function bindTabs() {
  var list = $('#tabList');
  tabNew.addEventListener('click', function () { setTab('new'); });
  tabSaved.addEventListener('click', function () { setTab('saved'); });
  tabSearch.addEventListener('click', openSearchModal);
  if (list) list.addEventListener('keydown', function (e) {
   var k = e.key;
   if (k !== 'ArrowRight' && k !== 'ArrowLeft' && k !== 'Home' && k !== 'End') return;
   e.preventDefault();
   var isNew = tabNew.getAttribute('aria-selected') === 'true';
   var next = k === 'Home' ? 'new' : k === 'End' ? 'saved' : (isNew ? 'saved' : 'new');
   setTab(next, true);
  });
  savedNew.addEventListener('click', function () { setTab('new'); try { fName.focus(); } catch (e) {} });
 }

 function bindSaved() {
  savedList.addEventListener('click', function (e) {
   var t = e.target;
   if (t.closest('[data-saved-new]')) { setTab('new'); try { fName.focus(); } catch (err) {} return; }
   var act = t.closest('[data-act]'); if (!act) return;
   var card = act.closest('.scard'); if (!card) return;
   var id = card.getAttribute('data-id');
   if (act.dataset.act === 'open') { openProfile(id); return; }
   if (act.dataset.act === 'del') {
    if (act.dataset.confirm !== '1') {
     act.dataset.confirm = '1'; act.classList.add('confirm');
     var lbl = act.querySelector('.prof-del-lbl'); if (lbl) lbl.textContent = 'Confirm delete'; else act.textContent = 'Confirm delete';
     clearTimeout(act._t);
     act._t = setTimeout(function () {
      if (!act.isConnected) return;
      delete act.dataset.confirm; act.classList.remove('confirm');
      var l2 = act.querySelector('.prof-del-lbl'); if (l2) l2.textContent = 'Delete'; else act.textContent = 'Delete';
     }, 4000);
     return;
    }
    state.profiles = state.profiles.filter(function (p) { return p.id !== id; });
    if (!writeProfiles()) toast('Could not update saved profiles.');
    renderSaved();
    toast('Profile deleted from Saved Profiles.');
   }
  });
 }

 function bindModals() {
  $$('.dmodal').forEach(function (m) {
   m.addEventListener('click', function (e) {
    if (e.target === m) { closeModal(m.id); return; }
    var x = e.target.closest ? e.target.closest('[data-close]') : null;
    if (x) closeModal(x.getAttribute('data-close') || m.id);
   });
  });
  var cl = $('#cellLang');
  if (cl) cl.addEventListener('click', function (e) {
   var b = e.target.closest('button[data-lang]'); if (!b) return;
   ui.cellLang = b.dataset.lang; renderCell();
  });
  document.addEventListener('keydown', function (e) {
   var open = document.querySelector('.dmodal:not([hidden])'); if (!open) return;
   if (e.key === 'Escape') { e.preventDefault(); closeModal(open.id); return; }
   if (e.key === 'Tab') {
    var f = $$('button:not([disabled]), [href], input:not([disabled]):not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])', open).filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
    if (!f.length) { e.preventDefault(); return; }
    var first = f[0], last = f[f.length - 1], ae = document.activeElement, card = open.querySelector('.dmodal-card');
    if (e.shiftKey) {
     if (ae === first || ae === card || !open.contains(ae)) { e.preventDefault(); last.focus(); }
    } else if (ae === last || !open.contains(ae)) {
     e.preventDefault(); first.focus();
    }
   }
  });
 }

 function bindMisc() {
  logoutBtn.addEventListener('click', function () {
   try { localStorage.removeItem(AUTH_KEY); } catch (e) {}
   location.href = 'index.html';
  });
  document.addEventListener('click', function (e) {
   var a = e.target.closest ? e.target.closest('a[href]') : null; if (!a) return;
   var href = a.getAttribute('href') || '';
    if (href.charAt(0) === '#') {
     var target = href.length > 1 ? document.querySelector(href) : null;
     if (target) {
      e.preventDefault();
      scrollToTarget(target, href === '#main' ? 0 : undefined);
      if (target.focus) { try { target.focus({ preventScroll: true }); } catch (err) {} }
     }
    }
   if (href.indexOf('index.html') === 0 && !e.defaultPrevented) { /* normal navigation, sign-in is kept */ }
  });
  window.addEventListener('storage', function (e) {
   if (e.key === AUTH_KEY && !e.newValue) { location.replace('index.html?login=1'); }
  });
 }

 function bindHistory() {
  window.addEventListener('popstate', onPopState);
  window.addEventListener('pageshow', function (e) { if (e.persisted) onPopState(); });
  window.addEventListener('pagehide', destroyLenis);
 }

 function init() {
  state.profiles = loadProfiles();
  updateNameTotal();
  syncPickerFromText();
  renderSaved();
  renderSearch();
  bindForm(); bindResults(); bindTabs(); bindSaved(); bindModals(); bindMisc(); bindSearch();
  bindHistory(); initLenis(); buildGridOptions(); syncGridTypeUI();
  try { var todayD = new Date(); fDobPicker.max = todayD.getFullYear() + '-' + CORE.pad(todayD.getMonth() + 1, 2) + '-' + CORE.pad(todayD.getDate(), 2); } catch (e) {}
  hstate = initialHistoryState();
  replaceHistory(hstate);
  renderTab(hstate.tab);
  if (auth.method === 'google') { setTimeout(function () { toast('Signed in as ' + auth.name + '.'); }, 500); }
 }

 init();
})();
