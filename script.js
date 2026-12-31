/* Kavita Patidar — Numerology & Vastu */
(() => {
'use strict';

/* ====== Edit these to update the site ====== */
const PHONE = "919826773359";
const ADDRESS = ""; // add Kavita's address here to show it in Fees and footer
const MAP = ""; // Google Maps link for the address above
const FEES = [ // set price to e.g. "₹2,100" – leave "" to show "Ask on WhatsApp"
 {name:"Numerology consultation, one area", note:"One area of your choice, like career, marriage or education.", price:""},
 {name:"Full numerology reading", note:"All areas, based on your date of birth and name.", price:""},
 {name:"Name correction", note:"Spelling changes to bring your name in line with your numbers.", price:""},
 {name:"Vastu for homes", note:"Floor-plan study with remedies.", price:""},
 {name:"Vastu for shops and offices", note:"Commercial spaces, with remedies.", price:""},
 {name:"Vastu for factories", note:"Industrial sites, with remedies.", price:""}
];
const REVIEWS_URL = ""; // paste your Google Apps Script web app URL here so client reviews appear automatically
const TESTIMONIALS = [ // add real client reviews here: {name:"", area:"", stars:5, text:""}
];
/* Sample cards show what the reviews wall looks like before real reviews are added.
   They are clearly marked "Sample" on the page. Set DEMO_REVIEWS to false to hide them. */
const DEMO_REVIEWS = true;
const SAMPLE_REVIEWS = [
 {sample:true, name:"Client name", area:"Profession & Finance", stars:5, text:"Your client's words will appear here — what they asked about, and what became clearer after the consultation."},
 {sample:true, name:"Client name", area:"Medical Numerology", stars:5, text:"A short quote about how the reading helped them understand their health patterns and take better care."},
 {sample:true, name:"Client name", area:"Relationship & Marriage", stars:4, text:"Room for a couple's experience: matching, timing, or clarity about a relationship decision."},
 {sample:true, name:"Client name", area:"Vastu – Home", stars:5, text:"Where a home or shop plan was studied, and the changes a client was able to make."},
 {sample:true, name:"Client name", area:"Property & Vehicle", stars:5, text:"Share how timing advice helped with a property purchase, loan or new vehicle."},
 {sample:true, name:"Client name", area:"Education", stars:5, text:"A parent's note about the learning guidance they received for their child."}
];
/* =========================================== */

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wa = t => `https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;
document.querySelectorAll('[data-wa]').forEach(a => a.href = wa(a.dataset.wa));
let framed = true; try { framed = window.self !== window.top; } catch(e) {}
const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
/* Inside an in-app viewer, plain links are opened outside the page. On a hosted site, phones open WhatsApp directly and computers open a new tab. */
const newTab = () => document.querySelectorAll('a[href^="https://"]').forEach(a => { if (framed || mobile) { a.removeAttribute('target'); } else { a.target = '_blank'; a.rel = 'noopener'; } });
new MutationObserver(newTab).observe(document.body, {childList:true, subtree:true}); newTab();
/* WhatsApp on phones: a panel with several routes, so it works inside WhatsApp's own browser, Instagram, Facebook, Safari and Chrome */
const sheet = document.getElementById('waSheet'), waApp = document.getElementById('waApp'), waWeb = document.getElementById('waWeb');
let waText = '';
const openSheet = text => {
 waText = text; const t = encodeURIComponent(text);
 document.getElementById('waMsg').textContent = '“' + text + '”';
 waApp.href = `whatsapp://send?phone=${PHONE}&text=${t}`;
 waWeb.href = `https://api.whatsapp.com/send?phone=${PHONE}&text=${t}`;
 document.getElementById('waCopy').textContent = 'Copy message';
 sheet.classList.add('open'); waApp.focus();
};
const closeSheet = () => sheet.classList.remove('open');
document.getElementById('waClose').addEventListener('click', closeSheet);
sheet.addEventListener('click', e => { if (e.target === sheet) closeSheet(); });
addEventListener('keydown', e => { if (e.key === 'Escape') { closeSheet(); links.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); } });
document.getElementById('waCopy').addEventListener('click', e => {
 const done = () => e.target.textContent = 'Copied';
 const legacy = () => { const ta = document.createElement('textarea'); ta.value = waText + '\n\nWhatsApp: +91 98267 73359'; ta.setAttribute('readonly',''); ta.style.position='fixed'; ta.style.opacity='0'; document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, 99999); try { document.execCommand('copy'); done(); } catch(_) {} ta.remove(); };
 try { navigator.clipboard.writeText(waText + '\n\nWhatsApp: +91 98267 73359').then(done, legacy); } catch(_) { legacy(); }
});
if (mobile && !framed) {
 document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="https://wa.me/"]'); if (!a || a.defaultPrevented) return;
  e.preventDefault();
  let text = ''; try { text = new URL(a.href).searchParams.get('text') || ''; } catch(_) {}
  openSheet(text || 'Hello Kavita, I would like to book a consultation.');
 });
 /* Android in-app browsers (WhatsApp, Instagram, Facebook): offer to reopen the site in Chrome */
 const ua = navigator.userAgent;
 if (/Android/i.test(ua) && /; wv\)|WhatsApp|FBAN|FBAV|Instagram/i.test(ua) && location.protocol === 'https:') {
  const bar = document.getElementById('inapp');
  document.getElementById('inappGo').href = `intent://${location.host}${location.pathname}${location.search}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(location.href)};end`;
  document.getElementById('inappX').addEventListener('click', () => bar.classList.remove('show'));
  bar.classList.add('show');
 }
}

const menuBtn = document.getElementById('menuBtn'), links = document.getElementById('links');
menuBtn.addEventListener('click', () => { const o = links.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o); menuBtn.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); });
links.addEventListener('click', e => { if (e.target.tagName === 'A') { links.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', 'Open menu'); } });

/* Numerology areas – from Kavita's consultation guide */
const AREAS = [
 {k:"Profession & Finance", why:"Knowing whether you are entering an up period or a down period changes when you switch jobs, take a loan or start a business. Your numbers show which periods are good for growth and which are better for consolidating.", items:["Major, minor and average up periods","Down periods and financial burden periods","Loan burden and loan repayment","Job vs business","Partnership or working alone","Change in job or business","Best period to start a business"]},
 {k:"Education", why:"Every child learns differently. Numerology shows how your child takes in, retains and expresses knowledge, so you can support their real strengths rather than fight against them.", items:["Learning pattern and quality of the student","Retention and grasping power","Creativity and philosophical bent of mind","Weak areas in education","Dasha effects on results","Guidance on parenting the child"]},
 {k:"Medical Numerology", why:"Certain number combinations point to body types and proneness to particular health issues. Knowing this early helps you pay attention and take preventive care.", items:["Body types","Numbers and the diseases they signify","Proneness to diseases","Chronic disease combinations","Skin issues","Cholesterol, diabetes, gynae and male issues, breathing, cardiac and liver problems"], note:"Medical numerology adds to your doctor's care. It never replaces it."},
 {k:"Relationship & Marriage", why:"Compatibility, timing and the patterns that repeat in your relationships are all visible in your numbers. Understanding them helps you choose well and repair what matters.", items:["Relationship compatibility","Marriage timing","Success in love and inclination to romance","Married life analysis","Breakup and patch-up timing, and possible reasons","Separation chances and possible reasons","Affairs and extramarital affairs","Relationship guidance techniques"]},
 {k:"Property & Vehicle", why:"Property and vehicles are among the largest purchases you will make. The right timing and the right numbers make them easier to buy, keep and repay.", items:["Property numbers","Timing of property purchase","Problems related to property purchase","Property-related burden and loan repayment","Vehicle numbers","Timing of vehicle purchase and loans"]},
 {k:"Child Birth", why:"For couples planning a family, the parents' numbers together show supportive timing and any complications to be mindful of.", items:["Numbers of child birth","Timing of child birth","Judging the parental grid","Child birth issues","Minor and major complications"], note:"Always follow your gynaecologist's advice alongside this guidance."},
 {k:"Travel", why:"Some journeys bring opportunity, while others bring expense or trouble. Your numbers show which travel is favourable for you.", items:["Travel numbers","Aura of travel","Good travel and bad travel","Direct and indirect travel","Expensive travels"]},
 {k:"Litigation", why:"Legal matters are stressful and unpredictable. Numerology gives a view of the timing and severity of a case, so you can prepare.", items:["Detailed approach to litigation","Conditions of litigation","Severity of litigation","Bail timing"], note:"Use this alongside, never instead of, advice from your lawyer."}
];
const tabs = document.getElementById('tabs'), panel = document.getElementById('panel');
tabs.innerHTML = AREAS.map((a,i) => `<button role="tab" id="t${i}" aria-selected="${i===0}" tabindex="${i===0?0:-1}" type="button">${esc(a.k)}</button>`).join('');
const showArea = i => {
 const a = AREAS[i];
 tabs.querySelectorAll('button').forEach((b,j) => { b.setAttribute('aria-selected', i===j); b.tabIndex = i===j?0:-1; });
 panel.setAttribute('aria-labelledby','t'+i);
 panel.innerHTML = `<h3>${esc(a.k)}</h3><p class="whyp">${esc(a.why)}</p><ul class="learn">${a.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${a.note?`<p class="note">${esc(a.note)}</p>`:''}<a class="btn" href="${wa(`Hello Kavita, I would like a ${a.k} numerology consultation.`)}">Ask about ${esc(a.k)}</a>`;
};
tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { const i=[...tabs.children].indexOf(b); showArea(i); b.scrollIntoView({block:'nearest',inline:'nearest'}); } });
tabs.addEventListener('keydown', e => {
 const cur = [...tabs.children].findIndex(b => b.getAttribute('aria-selected')==='true');
 const d = {ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key]; if (!d) return;
 e.preventDefault(); const n=(cur+d+AREAS.length)%AREAS.length; showArea(n); tabs.children[n].focus(); tabs.children[n].scrollIntoView({block:'nearest',inline:'nearest'});
});
showArea(0);

/* Fees + address */
document.getElementById('feeList').innerHTML = FEES.map(f => `<div class="fee"><span>${esc(f.name)}</span><em>${f.price?esc(f.price):`<a href="${wa('Hello Kavita, what is the fee for: '+f.name+'?')}">Ask on WhatsApp</a>`}</em><small>${esc(f.note)}</small></div>`).join('');
const addrEl = document.getElementById('addr');
if (ADDRESS) {
 addrEl.innerHTML = `<span class="visit"><strong>Visit Kavita</strong>${esc(ADDRESS)}</span>${MAP?`<a class="btn ghost" href="${esc(MAP)}" target="_blank" rel="noopener">Get directions</a>`:''}`;
 document.getElementById('addrFoot').innerHTML = MAP ? `<a href="${esc(MAP)}" target="_blank" rel="noopener">${esc(ADDRESS)}</a>` : esc(ADDRESS);
} else {
 addrEl.innerHTML = `<span class="visit"><strong>Consultations by appointment</strong>Call or WhatsApp +91 98267 73359 to book a slot. Counselling hours: 3 to 5 PM (evening).</span><a class="btn ghost" href="${wa('Hello Kavita, I would like to book a consultation.')}">Message on WhatsApp</a>`;
}

/* Reviews */
const quotes = document.getElementById('quotes');
let live = [];
const card = (t, sample) => { const st = Math.min(5, Math.max(1, parseInt(t.stars) || 5)); return `<blockquote class="q">${sample?'<span class="sample-pill">Sample</span>':''}<div class="st" aria-label="${st} out of 5">${'★'.repeat(st)}${'☆'.repeat(5-st)}</div><p>“${esc(t.text)}”</p><footer>${esc(t.name)}${t.area?' · '+esc(t.area):''}</footer></blockquote>`; };
const drawQuotes = (loading) => {
 const samples = DEMO_REVIEWS ? SAMPLE_REVIEWS : [];
 const all = [...live, ...TESTIMONIALS, ...samples];
 if (!all.length) {
  quotes.innerHTML = `<div class="empty"><strong>${loading?'Loading reviews…':'Be the first to share a review'}</strong>${loading?'':'Had a consultation with Kavita? Use the form to share how it went.'}</div>`;
  return;
 }
 const note = samples.length ? `<div class="sample-note"><strong>Layout preview:</strong><span>sample cards only — replace them with real client reviews before going live.</span></div>` : '';
 quotes.innerHTML = note + all.map(t => card(t, !!t.sample)).join('');
};
/* Reviews go live automatically when REVIEWS_URL is set and the site is hosted (not inside an in-app viewer) */
const autoReviews = !!REVIEWS_URL && !framed;
const timed = (p, ms) => Promise.race([p, new Promise((_, r) => setTimeout(() => r(new Error('timeout')), ms))]);
if (autoReviews) {
 drawQuotes(true);
 timed(fetch(REVIEWS_URL), 12000).then(r => r.json()).then(d => { live = Array.isArray(d) ? d.filter(x => x && x.name && x.text) : []; drawQuotes(); }).catch(() => drawQuotes());
} else drawQuotes();
const rArea = document.getElementById('rArea');
rArea.innerHTML = [...AREAS.map(a=>a.k),'Vastu – Home','Vastu – Commercial','Vastu – Industrial'].map(x=>`<option>${esc(x)}</option>`).join('');
let rating = 5;
const rStars = document.getElementById('rStars');
const drawStars = () => rStars.innerHTML = [1,2,3,4,5].map(n=>`<button type="button" role="radio" aria-checked="${n===rating}" aria-label="${n} star${n>1?'s':''}" class="${n<=rating?'on':''}" data-n="${n}">★</button>`).join('');
drawStars();
rStars.addEventListener('click', e => { const b=e.target.closest('button'); if(b){ rating=+b.dataset.n; drawStars(); rStars.querySelector(`[data-n="${rating}"]`).focus(); } });
const rSend = document.getElementById('rSend'), rMsg = document.getElementById('rMsg');
const rName = document.getElementById('rName'), rText = document.getElementById('rText');
const reviewMsg = () => `Review for Kavita\nName: ${rName.value.trim()}\nConsultation: ${rArea.value}\nRating: ${'★'.repeat(rating)} (${rating}/5)\n\n${rText.value.trim()}`;
const syncReview = () => { rSend.href = wa(reviewMsg()); };
['input','change'].forEach(ev => document.getElementById('rform').addEventListener(ev, syncReview));
rStars.addEventListener('click', syncReview);
syncReview();
let sending = false;
if (autoReviews) { rSend.textContent = 'Post my review'; document.getElementById('rNote').textContent = 'Your review appears on this page as soon as you post it.'; }
rSend.addEventListener('click', e => {
 syncReview();
 if (!rName.value.trim() || !rText.value.trim()) { e.preventDefault(); rMsg.textContent = 'Add your name and your review, then tap send.'; (rName.value.trim()?rText:rName).focus(); return; }
 if (!autoReviews) { rMsg.textContent = 'Opening WhatsApp. Tap send there to share your review.'; return; }
 e.preventDefault();
 if (sending) return;
 if (document.getElementById('rWeb').value) { rMsg.textContent = 'Thank you, your review has been posted.'; return; }
 sending = true; rMsg.textContent = 'Posting your review…';
 const review = { name: rName.value.trim().slice(0,60), area: rArea.value, stars: rating, text: rText.value.trim().slice(0,1000) };
 timed(fetch(REVIEWS_URL, { method: 'POST', body: JSON.stringify(review) }), 15000)
  .then(r => r.json()).then(d => {
   if (!d || !d.ok) throw new Error('not saved');
   live.unshift(review); drawQuotes();
   rName.value = ''; rText.value = ''; rating = 5; drawStars(); syncReview();
   rMsg.textContent = 'Thank you, your review is now on the website.';
   quotes.scrollIntoView({ behavior: 'smooth', block: 'start' });
  })
  .catch(() => { rMsg.innerHTML = `Your review couldn't be posted just now. <a href="${wa(reviewMsg())}">Send it on WhatsApp instead</a>.`; newTab(); })
  .finally(() => { sending = false; });
});
document.getElementById('rform').addEventListener('submit', e => { e.preventDefault(); rSend.click(); });

/* Root & destiny numbers */
const PLANETS = {1:["Sun","leadership, confidence and authority"],2:["Moon","emotion, intuition and cooperation"],3:["Jupiter","wisdom, teaching and growth"],4:["Rahu","sudden change, unconventional thinking and hard work"],5:["Mercury","communication, business and quick thinking"],6:["Venus","love, beauty, comfort and the arts"],7:["Ketu","spirituality, research and inner insight"],8:["Saturn","discipline, patience and karma"],9:["Mars","energy, courage and action"]};
const reduce = n => { while (n>9) n=[...String(n)].reduce((s,d)=>s+ +d,0); return n; };
let highlight = () => {};
document.getElementById('calc').addEventListener('submit', e => {
 e.preventDefault();
 const v = document.getElementById('dob').value; if (!v) return;
 const [y,m,d] = v.split('-');
 const root = reduce(+d), dest = reduce([...(y+m+d)].reduce((s,c)=>s+ +c,0));
 const out = document.getElementById('calcOut');
 out.style.display='block';
 out.innerHTML = `<div><b>${root}</b> Root number, ruled by ${PLANETS[root][0]}: ${PLANETS[root][1]}.</div><div><b>${dest}</b> Destiny number, ruled by ${PLANETS[dest][0]}: ${PLANETS[dest][1]}.</div><p class="note" style="margin:8px 0 0">This is only a starting point. A full reading also looks at your name and the full grid of your date of birth.</p>`;
 highlight([root,dest]);
});

/* ===== 3D utilities ===== */
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SPIN = reduced ? .35 : 1;
const onResize = (el, fn) => { if (window.ResizeObserver) new ResizeObserver(fn).observe(el); else addEventListener('resize', fn); };
const makeRenderer = canvas => { const r = new THREE.WebGLRenderer({canvas, antialias:!mobile, alpha:true, powerPreference:'low-power'}); r.setPixelRatio(Math.min(devicePixelRatio||1, mobile?1.5:2)); r.setClearColor(0x000000, 0); return r; };
/* Watches the frame rate; calls slow() once if the device can't keep up */
const watchdog = slow => { let n=0, sum=0, last=0, done=false, warm=30; return () => { if(done) return; const now=performance.now(); if(last){ const d=now-last; if(warm>0) warm--; else if(d<1000){ sum+=d; n++; } } last=now; if(n>=70){ done=true; if(sum/n>62) slow(); } }; };
/* Calls cb(true) while the element is on screen. An IntersectionObserver does the normal work; a light rect check backs it up for webviews where the observer never fires. */
const inView = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.bottom > 24 && r.top < (innerHeight || 800) - 24; };
const visible = (el, cb) => {
 let on = null, io = false;
 const set = v => { v = !!v; if (v !== on) { on = v; cb(v); } };
 if (window.IntersectionObserver) new IntersectionObserver(es => { io = true; set(es[0].isIntersecting); }).observe(el);
 const kick = () => { if (!io || !on) set(inView(el)); };
 if (!window.IntersectionObserver) io = true;
 if (io) { requestAnimationFrame(kick); setInterval(kick, 600); addEventListener('scroll', kick, {passive:true}); addEventListener('resize', kick); }
};
/* Keep the WebGL context restorable instead of letting the browser drop it for good */
const guard = cv => cv.addEventListener('webglcontextlost', e => e.preventDefault(), false);

/* The nine bodies: number, orbit radius, speed (rad/s), start angle, size, colour */
const ORBS = [
 {n:2, r:2.25, speed:.34, a:0.72, size:.23, c:0xb9c6cc},
 {n:5, r:2.9, speed:.27, a:2.45, size:.29, c:0x2f9e8f},
 {n:6, r:3.55, speed:.22, a:4.15, size:.35, c:0xe58f8f},
 {n:9, r:4.2, speed:.185, a:5.4, size:.27, c:0xd1493f},
 {n:3, r:4.85, speed:.155, a:0.15, size:.5, c:0xe08a2b},
 {n:4, r:5.5, speed:.13, a:3.25, size:.31, c:0x5b7385},
 {n:7, r:6.1, speed:.11, a:1.45, size:.24, c:0x7c6aa8},
 {n:8, r:6.7, speed:.095, a:4.85, size:.42, c:0x37525c}
];
const OUT_R = 7.45; // world radius of the whole drawing, labels included

const planetTip = n => `<strong>${n} · ${PLANETS[n][0]}</strong>${PLANETS[n][0]} rules ${PLANETS[n][1]}.`;

/* 2D backup for the orrery, drawn without WebGL */
const flatOrrery = () => {
 const old = document.getElementById('orrery'); if (!old) return;
 const cv = old.cloneNode(); old.replaceWith(cv);
 const g = cv.getContext('2d'); if (!g) return;
 const tip = document.getElementById('numtip');
 tip.innerHTML = '<strong>Numbers 1 to 9</strong>Each number is ruled by a planet. Find yours with your date of birth.';
 let W=0, H=0, dpr=Math.min(devicePixelRatio||1, 2), sel=0, run=false, pts=[], t0=performance.now();
 const size = () => { W=cv.clientWidth; H=cv.clientHeight; cv.width=Math.max(1,W*dpr); cv.height=Math.max(1,H*dpr); };
 onResize(cv, size); size();
 highlight = list => { sel = list[0] || 0; if (sel) tip.innerHTML = planetTip(sel); };
 cv.addEventListener('pointerup', e => { const b=cv.getBoundingClientRect(), x=e.clientX-b.left, y=e.clientY-b.top; let best=0, bd=26*26; pts.forEach(p => { const d=(p.x-x)*(p.x-x)+(p.y-y)*(p.y-y); if (d<bd) { bd=d; best=p.n; } }); if (best) highlight([best]); });
 const draw = () => {
  if (!run) return; requestAnimationFrame(draw);
  if (!W || !H) return;
  const t = (performance.now() - t0)/1000;
  g.setTransform(dpr,0,0,dpr,0,0); g.clearRect(0,0,W,H);
  const wide = W > 980 && W > H;
  let cx, cy, R;
  if (wide) { cx = W*.72; cy = H*.5; R = Math.min(H*.44, W*.21); }
  else { const avail = Math.max(H-185, 120); cx = W/2; cy = 185 + avail*.5; R = Math.min(W*.44, avail*.47); }
  const ky = .58, sunR = Math.max(10, R*.13), fs = Math.max(13, R*.145);
  g.lineWidth = 1; g.strokeStyle = 'rgba(15,107,106,.3)';
  for (const o of ORBS) { g.beginPath(); g.ellipse(cx, cy, R*o.r/6.7, R*o.r/6.7*ky, 0, 0, 7); g.stroke(); }
  const gr = g.createRadialGradient(cx, cy, 0, cx, cy, sunR*3.4); gr.addColorStop(0,'rgba(240,170,50,.6)'); gr.addColorStop(1,'rgba(240,170,50,0)');
  g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, sunR*3.4, 0, 7); g.fill();
  const pos = ORBS.map(o => { const a = o.a + t*o.speed*.6*SPIN; return {o, x: cx + Math.cos(a)*R*o.r/6.7, y: cy + Math.sin(a)*R*o.r/6.7*ky, pr: Math.max(3.5, o.size*R*.11)}; });
  pts = [{n:1, x:cx, y:cy}].concat(pos.map(p => ({n:p.o.n, x:p.x, y:p.y})));
  const ring = (x, y, rad) => { g.beginPath(); g.ellipse(x, y, rad, rad*.62, 0, 0, 7); g.stroke(); };
  g.lineWidth = 2.5; g.strokeStyle = '#e2942a';
  if (sel === 1) ring(cx, cy, sunR + 6);
  pos.forEach(p => { if (sel === p.o.n) ring(p.x, p.y, p.pr + 6); });
  g.fillStyle = '#f2a516'; g.beginPath(); g.arc(cx, cy, sunR, 0, 7); g.fill();
  g.font = `600 ${fs}px Fraunces, Georgia, serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  const label = (txt, x, y) => { g.lineWidth = Math.max(3, fs*.22); g.strokeStyle = '#fcf8f0'; g.strokeText(txt, x, y); g.fillStyle = '#12363a'; g.fillText(txt, x, y); };
  label('1', cx, cy - sunR - fs*.62);
  pos.forEach(p => {
   g.fillStyle = '#' + p.o.c.toString(16).padStart(6,'0'); g.beginPath(); g.arc(p.x, p.y, p.pr, 0, 7); g.fill();
   g.lineWidth = 1; g.strokeStyle = 'rgba(18,54,58,.28)'; g.stroke();
   label(String(p.o.n), p.x, p.y - p.pr - fs*.62);
  });
 };
 visible(cv, v => { const was = run; run = v; if (v && !was) draw(); });
};

let has3D = false;
try { has3D = !!window.THREE && !!document.createElement('canvas').getContext('webgl'); } catch(e) {}

/* Number labels are drawn on a small canvas, so they stay crisp at any size */
const labelSprite = (text, o) => {
 const S = o.px || 128, c = document.createElement('canvas'); c.width = c.height = S;
 const g = c.getContext('2d');
 g.font = o.font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
 if (o.stroke) { g.lineWidth = o.strokeW || 10; g.strokeStyle = o.stroke; g.strokeText(text, S/2, S/2 + (o.dy||0)); }
 g.fillStyle = o.color || '#12363a'; g.fillText(text, S/2, S/2 + (o.dy||0));
 const t = new THREE.CanvasTexture(c);
 const sp = new THREE.Sprite(new THREE.SpriteMaterial({map:t, transparent:true, depthWrite:false, depthTest:false}));
 sp.renderOrder = 10; sp.userData.text = text;
 return sp;
};
const NUM_FONT = '700 90px Fraunces, Georgia, serif';

/* Hero: a Navagraha orrery — the Sun and eight planets, each carrying a number from 1 to 9 */
const startOrrery = () => {
 const cv = document.getElementById('orrery');
 const r = makeRenderer(cv); guard(cv);
 const scene = new THREE.Scene();
 const cam = new THREE.PerspectiveCamera(40, 1, .1, 200);
 cam.position.set(0, 3.2, 16.2); cam.lookAt(0, 0, 0);
 const root = new THREE.Group(), ROT_Z = -.10, PITCH0 = .34, YAW0 = -.16;
 root.rotation.set(PITCH0, YAW0, ROT_Z); scene.add(root);
 scene.add(new THREE.AmbientLight(0xffffff, .8));
 const key = new THREE.DirectionalLight(0xfff0d8, .9); key.position.set(6, 10, 9); scene.add(key);
 const fill = new THREE.DirectionalLight(0x8fd6cd, .32); fill.position.set(-8, 2, 6); scene.add(fill);

 /* faint golden dust behind the planets */
 { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
   const gr = g.createRadialGradient(32,32,0,32,32,32); gr.addColorStop(0,'rgba(226,148,42,.85)'); gr.addColorStop(.4,'rgba(226,148,42,.32)'); gr.addColorStop(1,'rgba(226,148,42,0)'); g.fillStyle = gr; g.fillRect(0,0,64,64);
   const n = mobile ? 36 : 68, arr = new Float32Array(n*3);
   for (let i=0;i<n;i++){ arr[i*3] = (Math.random()-.5)*26; arr[i*3+1] = (Math.random()-.5)*13; arr[i*3+2] = -3 - Math.random()*9; }
   const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(arr, 3));
   scene.add(new THREE.Points(dg, new THREE.PointsMaterial({map: new THREE.CanvasTexture(c), size:.34, transparent:true, opacity:.55, depthWrite:false}))); }

 /* the Sun — number 1 */
 const glow = new THREE.Sprite(new THREE.SpriteMaterial({map:(() => { const c=document.createElement('canvas'); c.width=c.height=256; const g=c.getContext('2d');
   const gr=g.createRadialGradient(128,128,0,128,128,128); gr.addColorStop(0,'rgba(255,216,124,.95)'); gr.addColorStop(.28,'rgba(244,172,50,.5)'); gr.addColorStop(.6,'rgba(240,152,40,.14)'); gr.addColorStop(1,'rgba(240,152,40,0)'); g.fillStyle=gr; g.fillRect(0,0,256,256); return new THREE.CanvasTexture(c); })(), transparent:true, depthWrite:false}));
 glow.scale.set(5.6, 5.6, 1); root.add(glow);
 const sunMat = new THREE.MeshStandardMaterial({color:0xef9915, emissive:0xde8414, emissiveIntensity:.42, roughness:.42, metalness:.05});
 const sun = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), sunMat); sun.userData.n = 1; root.add(sun);
 const sunHalo = new THREE.Mesh(new THREE.TorusGeometry(1.66, .05, 10, 72), new THREE.MeshBasicMaterial({color:0xf0b648, transparent:true, opacity:0, depthWrite:false}));
 sunHalo.rotation.x = Math.PI/2; root.add(sunHalo);
 const sunLab = labelSprite('1', {font:NUM_FONT, color:'#12363a', stroke:'#fff6e0', strokeW:10, dy:4}); sunLab.userData.n = 1; root.add(sunLab);

 /* orbit lines */
 const ringPts = (rad, seg) => { const p = []; for (let i=0;i<seg;i++){ const a = i/seg*Math.PI*2; p.push(new THREE.Vector3(Math.cos(a)*rad, 0, Math.sin(a)*rad)); } return p; };
 const lineMat = new THREE.LineBasicMaterial({color:0x0f6b6a, transparent:true, opacity:.22});
 ORBS.forEach(o => root.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(ringPts(o.r, 150)), lineMat)));
 root.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(ringPts(7.08, 160)), new THREE.LineBasicMaterial({color:0xe2942a, transparent:true, opacity:.34})));

 /* eight planets, numbers 2 to 9 */
 const planets = ORBS.map(o => {
  const mat = new THREE.MeshStandardMaterial({color:o.c, emissive:o.c, emissiveIntensity:0, roughness:.5, metalness:.08});
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(o.size, 32, 22), mat); mesh.userData.n = o.n;
  const halo = new THREE.Mesh(new THREE.TorusGeometry(o.size*1.8 + .07, .04, 8, 48), new THREE.MeshBasicMaterial({color:0xf0b648, transparent:true, opacity:0, depthWrite:false}));
  halo.rotation.x = Math.PI/2; mesh.add(halo);
  if (o.n === 8) { /* Saturn's ring */
   const ring = new THREE.Mesh(new THREE.TorusGeometry(o.size*1.74, .045, 10, 56), new THREE.MeshStandardMaterial({color:0xe7cb96, roughness:.55, metalness:.2, transparent:true, opacity:.9}));
   ring.rotation.set(Math.PI/2 - .36, 0, .22); mesh.add(ring);
  }
  root.add(mesh);
  const lab = labelSprite(String(o.n), {font:NUM_FONT, color:'#12363a', stroke:'#fff6e0', strokeW:10, dy:4}); lab.userData.n = o.n; root.add(lab);
  return {o, mat, mesh, halo, lab, angle:o.a, cur:1, ls:1, on:false};
 });
 const pickables = [sun, sunLab, ...planets.flatMap(p => [p.mesh, p.lab])];

 const tip = document.getElementById('numtip');
 let W=0, H=0, px=.02, sc=1, labLocal=.62, selection = [], sunCur=1, sunOn=false;
 let yaw = YAW0, pitch = PITCH0, vy = 0, vx = 0, drag = null, moved = 0, spinCut = SPIN;
 let run = false, dead = false, last = 0, t = 0;

 /* Wide screens: the orrery sits to the right of the text. Narrow screens: it sits above the text, under the tip card. */
 const resize = () => {
  W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return;
  r.setSize(W, H, false);
  cam.aspect = W/H; cam.updateProjectionMatrix();
  px = 12.02 / H;
  if (W > 980 && W > H) {
   const pad = Math.min(Math.max(20, W*.04), 40), wrap = Math.min(1180, W);
   const left = (W - wrap)/2 + pad, copyRight = left + Math.min(600, wrap - 2*pad);
   const avail = Math.max(300, W - 28 - (copyRight + 24)), rad = avail/2;
   sc = rad * px / OUT_R;
   root.position.set((copyRight + 24 + rad - W/2) * px, 0, 0);
   labLocal = 37 * px / sc;
  } else {
   const res = 185, avail = Math.max(H - res, H*.3), rad = Math.min(W*.47, avail*.49);
   sc = rad * px / OUT_R;
   root.position.set(0, -res/2 * px, 0);
   labLocal = 29 * px / sc;
  }
  root.scale.setScalar(sc);
 };
 onResize(cv, resize); resize();

 cv.addEventListener('pointerdown', e => { drag = {x:e.clientX, y:e.clientY}; moved = 0; if (e.pointerType === 'mouse') { try { cv.setPointerCapture(e.pointerId); } catch(_) {} } });
 cv.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; moved += Math.abs(dx) + Math.abs(dy); vy = Math.max(-.1, Math.min(.1, dx * .0045)); vx = Math.max(-.08, Math.min(.08, dy * .003)); drag = {x:e.clientX, y:e.clientY}; });
 const ray = new THREE.Raycaster(), pt = new THREE.Vector2();
 cv.addEventListener('pointerup', e => {
  const wasDrag = moved > 8 || !drag; drag = null; if (wasDrag) return;
  const b = cv.getBoundingClientRect();
  pt.set((e.clientX - b.left)/b.width*2 - 1, -(e.clientY - b.top)/b.height*2 + 1);
  ray.setFromCamera(pt, cam);
  const hit = ray.intersectObjects(pickables, false)[0];
  if (hit && hit.object.userData.n) highlight([hit.object.userData.n]);
 });
 cv.addEventListener('pointercancel', () => { drag = null; });
 highlight = list => { selection = list.slice(); if (selection.length) tip.innerHTML = planetTip(selection[0]); };

 const tick = watchdog(() => { dead = true; run = false; try { r.dispose(); } catch(_) {} flatOrrery(); });
 const loop = () => {
  if (!run) return; requestAnimationFrame(loop);
  tick();
  const now = performance.now(), dt = Math.min(.05, last ? (now - last)/1000 : .016); last = now; t += dt;
  yaw += vy + .045 * spinCut * dt;
  pitch = Math.max(.12, Math.min(.85, pitch + vx));
  vy *= .93; vx *= .9;
  root.rotation.set(pitch, yaw, ROT_Z);
  const gapL = 2 * px / sc;
  planets.forEach(p => {
   p.angle += p.o.speed * spinCut * dt;
   const x = Math.cos(p.angle) * p.o.r, z = Math.sin(p.angle) * p.o.r;
   p.on = selection.includes(p.o.n);
   p.cur += ((p.on ? 1.35 : 1) - p.cur) * .14;
   p.mat.emissiveIntensity += ((p.on ? .55 : 0) - p.mat.emissiveIntensity) * .14;
   p.halo.material.opacity = p.on ? .55 + .25 * Math.sin(t * 4.2) : 0;
   p.ls += ((p.on ? 1.24 : 1) - p.ls) * .14;
   p.mesh.position.set(x, 0, z); p.mesh.scale.setScalar(p.cur);
   p.lab.position.set(x, p.o.size * p.cur + labLocal * p.ls * .5 + gapL, z);
   p.lab.scale.set(labLocal * p.ls, labLocal * p.ls, 1);
  });
  sunOn = selection.includes(1);
  sunCur += ((sunOn ? 1.14 : 1) - sunCur) * .14;
  sun.scale.setScalar(sunCur);
  sunMat.emissiveIntensity = .42 + (sunOn ? .45 : 0) + .05 * Math.sin(t * 2.2);
  sunHalo.material.opacity += ((sunOn ? .8 : 0) - sunHalo.material.opacity) * .14;
  sunHalo.scale.setScalar(1 + .035 * Math.sin(t * 3.4));
  const gs = 5.5 + .22 * Math.sin(t * 1.3) + (sunOn ? .55 : 0); glow.scale.set(gs, gs, 1);
  sunLab.position.set(0, sunCur + labLocal * .5 + gapL, 0);
  sunLab.scale.set(labLocal, labLocal, 1);
  r.render(scene, cam);
 };
 visible(cv, v => { const was = run; run = v && !dead; if (run && !was) { last = 0; loop(); } });
};

/* Vastu zones (the wheel shows the eight directions around the hub at the centre) */
const ZONES = [
 {id:"NW",name:"North-West",lord:"Vayu",el:"Air",gov:"Support, travel and relationships with others",ideal:"Guest room, storage of finished goods, garage"},
 {id:"N",name:"North",lord:"Kubera",el:"Water",gov:"Wealth, cash flow and new opportunities",ideal:"Entrance, living area, cash locker facing north"},
 {id:"NE",name:"North-East",lord:"Ishanya",el:"Water",gov:"Clarity, wisdom and spiritual growth",ideal:"Puja room, meditation, underground water. Keep it light and clean"},
 {id:"W",name:"West",lord:"Varuna",el:"Space",gov:"Gains, savings and results of effort",ideal:"Children's room, dining area, study"},
 {id:"C",name:"Centre",lord:"Brahma",el:"Space",gov:"The heart of the building, which balances every other zone",ideal:"Keep open and uncluttered, with no heavy pillars or toilets"},
 {id:"E",name:"East",lord:"Surya and Indra",el:"Air",gov:"Health, social connections and growth",ideal:"Main entrance, windows, living room"},
 {id:"SW",name:"South-West",lord:"Nairutya",el:"Earth",gov:"Stability, relationships and control over life",ideal:"Master bedroom, owner's cabin, heavy storage"},
 {id:"S",name:"South",lord:"Yama",el:"Fire",gov:"Fame, strength and rest",ideal:"Bedrooms, heavy furniture, thick walls"},
 {id:"SE",name:"South-East",lord:"Agni",el:"Fire",gov:"Energy, money flow and confidence",ideal:"Kitchen, electrical panel, generator, boiler"}
];
const zoneBox = document.getElementById('zone');
const zpickHTML = ZONES.map((z,i)=>`<button type="button" data-i="${i}" aria-label="${z.name}">${z.id}</button>`).join('');
let curZone = 2, pickZone = () => {};
const renderZone = i => { curZone = i; const z = ZONES[i];
 zoneBox.innerHTML = `<div class="dir">${z.id} zone</div><h3>${z.name}</h3><dl><dt>Ruled by</dt><dd>${z.lord}</dd><dt>Element</dt><dd>${z.el}</dd><dt>Governs</dt><dd>${z.gov}</dd><dt>Best for</dt><dd>${z.ideal}</dd></dl><div class="zpick">${zpickHTML}</div>`;
 zoneBox.querySelectorAll('.zpick button').forEach((b,j)=>b.setAttribute('aria-pressed', curZone===j));
};
zoneBox.addEventListener('click', e => { const b=e.target.closest('.zpick button'); if(b){ const i=+b.dataset.i; renderZone(i); pickZone(i); zoneBox.querySelector(`[data-i="${i}"]`).focus(); } });
renderZone(curZone);

/* Vastu: a direction wheel of nine zones — eight wedges around a central hub */
const startVastu = () => {
 const cv = document.getElementById('vastuChart');
 const r = makeRenderer(cv); guard(cv);
 const scene = new THREE.Scene();
 const cam = new THREE.PerspectiveCamera(38, 1, .1, 100);
 cam.position.set(0, 10.6, 11.4);
 const wheel = new THREE.Group(); scene.add(wheel);
 scene.add(new THREE.AmbientLight(0xffffff, .44));
 const key = new THREE.DirectionalLight(0xfff0d6, .62); key.position.set(5, 12, 7); scene.add(key);
 const fill = new THREE.DirectionalLight(0x58c9c0, .3); fill.position.set(-7, 3, -6); scene.add(fill);

 /* dark base and brass rim */
 const base = new THREE.Mesh(new THREE.CylinderGeometry(5.15, 5.15, .28, 72), new THREE.MeshStandardMaterial({color:0x07282b, roughness:.62, metalness:.25}));
 base.position.y = -.42; wheel.add(base);
 const rim = new THREE.Mesh(new THREE.TorusGeometry(5.12, .075, 12, 120), new THREE.MeshStandardMaterial({color:0xe6a93c, roughness:.34, metalness:.3, emissive:0x6b4206, emissiveIntensity:.22}));
 rim.rotation.x = Math.PI/2; rim.position.y = -.24; wheel.add(rim);

 /* north arrow just outside the rim */
 const arrow = new THREE.Mesh(new THREE.ConeGeometry(.22, .62, 4), new THREE.MeshStandardMaterial({color:0xf0b648, roughness:.35, metalness:.3, emissive:0x6b4206, emissiveIntensity:.3}));
 arrow.position.set(0, -.14, -5.6); arrow.rotation.x = -Math.PI/2; wheel.add(arrow);
 const nLab = labelSprite('N', {font:'800 72px Manrope, Arial, sans-serif', color:'#f0b648', stroke:'#08272a', strokeW:12, dy:3});
 nLab.position.set(0, .34, -5.58); nLab.scale.set(.62, .62, 1); wheel.add(nLab);

 /* eight direction wedges; compass angle runs clockwise from North */
 const PHI = {N:0, NE:45, E:90, SE:135, S:180, SW:225, W:270, NW:315}, D = Math.PI/180;
 const wedges = [];
 ZONES.forEach((z, i) => {
  if (z.id === 'C') return;
  const th = Math.PI - PHI[z.id]*D;
  const mat = new THREE.MeshStandardMaterial({color: i%2 ? 0x12797c : 0x0f6d72, roughness:.5, metalness:.1, emissive:0x6b4206, emissiveIntensity:0});
  const m = new THREE.Mesh(new THREE.CylinderGeometry(4.7, 4.7, .4, 20, 1, false, th - 21.5*D, 43*D), mat);
  m.userData = {z:i, lift:.36, base: mat.color.getHex()}; wheel.add(m); wedges.push(m);
  const lab = labelSprite(z.id, {font:'800 58px Manrope, Arial, sans-serif', color:'#fff6e2', stroke:'#062a2d', strokeW:12, dy:3});
  lab.position.set(Math.sin(th)*3.9, .5, Math.cos(th)*3.9); lab.scale.set(1.4, 1.4, 1); m.add(lab);
 });

 /* central hub — the Centre zone */
 const hub = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.42, .62, 48), new THREE.MeshStandardMaterial({color:0x1a9a92, roughness:.4, metalness:.15, emissive:0x6b4206, emissiveIntensity:0}));
 hub.userData = {z:4, lift:.24, base:0x1a9a92}; wheel.add(hub);
 const hubLab = labelSprite('C', {font:NUM_FONT, color:'#fff6e2', stroke:'#062a2d', strokeW:10, dy:4});
 hubLab.position.set(0, .64, 0); hubLab.scale.set(1.3, 1.3, 1); hub.add(hubLab);

 const pieces = [hub, ...wedges], items = pieces.slice();
 let sel = curZone;
 const paint = i => { sel = i; pieces.forEach(p => { const on = p.userData.z === i; p.material.color.setHex(on ? 0xf0b648 : p.userData.base); p.material.emissiveIntensity = on ? .5 : 0; }); };
 pickZone = paint; paint(curZone);

 let W=0, H=0, drag = null, moved = 0, vr = 0, calm = false, spinCut = SPIN, run = false, drew = false;
 const resize = () => {
  W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return;
  r.setSize(W, H, false);
  const aspect = W/H, d = 1 + Math.max(0, 1.05 - aspect)*.9;
  cam.aspect = aspect; cam.position.set(0, 10.6*d, 11.4*d); cam.lookAt(0, -.8*d, 0); cam.updateProjectionMatrix();
 };
 onResize(cv, resize); resize();

 const tick = watchdog(() => { calm = true; spinCut = 0; });
 cv.addEventListener('pointerdown', e => { drag = e.clientX; moved = 0; if (e.pointerType === 'mouse') { try { cv.setPointerCapture(e.pointerId); } catch(_) {} } });
 cv.addEventListener('pointermove', e => { if (drag === null) return; const dx = e.clientX - drag; moved += Math.abs(dx); vr = Math.max(-.12, Math.min(.12, dx * .006)); drag = e.clientX; });
 const ray = new THREE.Raycaster(), pt = new THREE.Vector2();
 cv.addEventListener('pointerup', e => {
  if (drag === null) return; drag = null; if (moved > 8) return;
  const b = cv.getBoundingClientRect();
  pt.set((e.clientX - b.left)/b.width*2 - 1, -(e.clientY - b.top)/b.height*2 + 1);
  ray.setFromCamera(pt, cam);
  const hit = ray.intersectObjects(items, false)[0];
  if (hit && hit.object.userData.z !== undefined) { const i = hit.object.userData.z; renderZone(i); paint(i); }
 });
 cv.addEventListener('pointercancel', () => { drag = null; });

 const loop = () => {
  if (!run) return; requestAnimationFrame(loop);
  tick();
  wheel.rotation.y += vr + (calm ? 0 : .0011 * spinCut);
  vr *= .92;
  let moving = Math.abs(vr) > 1e-4 || !calm;
  pieces.forEach(p => { const d = (p.userData.z === sel ? p.userData.lift : 0) - p.position.y; if (Math.abs(d) > .002) { moving = true; p.position.y += d * .14; } });
  if (moving || !drew) { r.render(scene, cam); drew = true; }
 };
 visible(cv, v => { const was = run; run = v; if (v && !was) loop(); });
};

const noStage = () => { const st = document.querySelector('#vastu .stage'), vg = document.querySelector('.vgrid'); if (st) st.style.display = 'none'; if (vg) vg.style.gridTemplateColumns = '1fr'; };
const go = () => {
 if (has3D) {
  try { startOrrery(); } catch(e) { try { flatOrrery(); } catch(_) {} }
  try { startVastu(); } catch(e) { noStage(); }
 } else { try { flatOrrery(); } catch(_) {} noStage(); }
};
let started = false; const start = () => { if (started) return; started = true; setTimeout(go, 150); };
const whenLoaded = () => { (document.fonts ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]) : Promise.resolve()).then(start, start); };
if (document.readyState === 'complete') whenLoaded(); else addEventListener('load', whenLoaded);
setTimeout(start, 3500);

/* ===== Vedic Numerology Dashboard sign-in (browser-local demo) ===== */
const AUTH_KEY = 'kp_auth_v1', DEMO_USER = 'kavita123', DEMO_PASS = '123';
const getAuth = () => { try { const a = JSON.parse(localStorage.getItem(AUTH_KEY) || 'null'); return a && a.name ? a : null; } catch (e) { return null; } };
const setAuth = a => { try { localStorage.setItem(AUTH_KEY, JSON.stringify(a)); } catch (e) {} };
const loginBtn = document.getElementById('loginBtn'), authModal = document.getElementById('authModal');
if (loginBtn && authModal) {
 const authCard = authModal.querySelector('.auth-card'), authClose = document.getElementById('authClose'), authForm = document.getElementById('authForm');
 const authUser = document.getElementById('authUser'), authPass = document.getElementById('authPass'), authErr = document.getElementById('authErr');
 const passToggle = document.getElementById('passToggle'), googleBtn = document.getElementById('googleBtn'), googleLbl = document.getElementById('googleLbl');
 const fillDemo = document.getElementById('fillDemo'), loginLbl = loginBtn.querySelector('.nav-login-txt');
 let authOpener = null, googleTimer = null;

 const isAuthed = () => !!getAuth();
 const syncLoginBtn = () => {
  const a = isAuthed();
  loginLbl.textContent = a ? 'Dashboard' : 'Login';
  loginBtn.classList.toggle('is-in', a);
  loginBtn.setAttribute('aria-label', a ? 'Open your Vedic Numerology Dashboard' : 'Login to the Vedic Numerology Dashboard');
 };
 const authError = msg => {
  authErr.textContent = msg;
  authUser.setAttribute('aria-invalid', msg ? 'true' : 'false');
  authPass.setAttribute('aria-invalid', msg ? 'true' : 'false');
 };
 const resetAuthForm = () => {
  authForm.reset();
  authPass.type = 'password'; passToggle.classList.remove('on');
  passToggle.setAttribute('aria-pressed', 'false'); passToggle.setAttribute('aria-label', 'Show password');
  authError(''); googleBtn.disabled = false; googleLbl.textContent = 'Continue with Google';
 };
 const closeMenu = () => { links.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', 'Open menu'); };
 const openAuth = () => {
  if (!authModal.hidden) return;
  clearTimeout(googleTimer);
  resetAuthForm();
  authOpener = document.activeElement && document.activeElement.focus ? document.activeElement : loginBtn;
  authModal.hidden = false; document.body.classList.add('modal-open'); closeMenu();
  try { authUser.focus({ preventScroll: true }); } catch (e) {}
 };
 const closeAuth = () => {
  if (authModal.hidden) return;
  clearTimeout(googleTimer);
  googleBtn.disabled = false; googleLbl.textContent = 'Continue with Google';
  authModal.hidden = true;
  if (!document.querySelector('.dmodal:not([hidden])')) document.body.classList.remove('modal-open');
  const op = authOpener; authOpener = null;
  if (op && document.contains(op) && op.focus) { try { op.focus({ preventScroll: true }); } catch (e) { op.focus(); } }
 };
 const finishSignIn = method => {
  setAuth({ name: 'Kavita Patidar', method: method, ts: Date.now() });
  syncLoginBtn();
  location.href = 'dashboard.html';
 };

 loginBtn.addEventListener('click', () => { if (isAuthed()) location.href = 'dashboard.html'; else openAuth(); });
 authClose.addEventListener('click', closeAuth);
 authModal.addEventListener('mousedown', e => { if (e.target === authModal) closeAuth(); });
 authForm.addEventListener('submit', e => {
  e.preventDefault();
  const u = authUser.value.trim(), p = authPass.value;
  if (!u || !p) { authError(!u ? 'Enter your username and password.' : 'Enter your password.'); (!u ? authUser : authPass).focus(); return; }
  if (u.toLowerCase() !== DEMO_USER || p !== DEMO_PASS) { authError('Incorrect username or password. Use the demo login shown below.'); authPass.focus(); authPass.select(); return; }
  authError('');
  finishSignIn('password');
 });
 [authUser, authPass].forEach(el => el.addEventListener('input', () => { if (authErr.textContent) authError(''); }));
 passToggle.addEventListener('click', () => {
  const show = authPass.type === 'password';
  authPass.type = show ? 'text' : 'password';
  passToggle.classList.toggle('on', show);
  passToggle.setAttribute('aria-pressed', show ? 'true' : 'false');
  passToggle.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
  try { authPass.focus({ preventScroll: true }); } catch (e) {}
 });
 fillDemo.addEventListener('click', () => { authUser.value = DEMO_USER; authPass.value = DEMO_PASS; authError(''); try { fillDemo.focus(); } catch (e) {} });
 googleBtn.addEventListener('click', () => {
  if (googleBtn.disabled) return;
  authError(''); googleBtn.disabled = true; googleLbl.textContent = 'Connecting to Google (demo)…';
  googleTimer = setTimeout(() => { finishSignIn('google'); }, 750);
 });
 document.addEventListener('keydown', e => {
  if (authModal.hidden) return;
  if (e.key === 'Escape') { e.preventDefault(); closeAuth(); return; }
  if (e.key === 'Tab') {
   const f = Array.from(authModal.querySelectorAll('button:not([disabled]), input:not([disabled]), [href]')).filter(el => el.offsetParent !== null);
   if (!f.length) { e.preventDefault(); return; }
   const first = f[0], last = f[f.length - 1], ae = document.activeElement;
   if (e.shiftKey) { if (ae === first || ae === authCard || !authModal.contains(ae)) { e.preventDefault(); last.focus(); } }
   else if (ae === last || !authModal.contains(ae)) { e.preventDefault(); first.focus(); }
  }
 });

 syncLoginBtn();
 /* Open the modal automatically when the dashboard sends a signed-out visitor here */
 let wantsLogin = false;
 try { wantsLogin = new URLSearchParams(location.search).get('login') === '1' || location.hash === '#login'; } catch (e) {}
 if (wantsLogin) openAuth();
}

})();
