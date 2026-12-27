
/* =====================================================================
   APP
   ===================================================================== */
const LEVELS = {
  A1:{h:'a1', th:'ผู้เริ่มต้น', books:'Menschen A1 · Schritte plus Neu 1–2 · Grammatik aktiv A1'},
  A2:{h:'a2', th:'พื้นฐาน', books:'Menschen A2 · Schritte plus Neu 3–4 · Grammatik aktiv A2'},
  B1:{h:'b1', th:'ระดับกลาง', books:'Menschen B1 · Schritte plus Neu 5–6 · Grammatik aktiv B1'},
  B2:{h:'b2', th:'กลางค่อนสูง', books:'Sicher! B2 · Grammatik aktiv B2/C1'},
  C1:{h:'c1', th:'ระดับสูง', books:'Sicher! C1 · Grammatik aktiv B2/C1'}
};
const LVKEYS = Object.keys(LEVELS);
const GAME_ROUTES = {}, GACT = {};       /* filled by games.js */
let onLeave = null;                      /* called when the view changes (stops game timers) */
const T = id => TOPICS.find(t => t.id === id) || WTOPICS.find(t => t.id === id);
const byLevel = lv => TOPICS.filter(t => t.level === lv);
const TASK = {article:'เลือก der / die / das', type:'พิมพ์คำตอบ', order:'แตะคำเพื่อเรียงเป็นประโยค', mc:'เลือกคำตอบที่ถูกต้อง'};
const whyHTML = w => Array.isArray(w) ? P(w[0], w[1]) : `<p>${w}</p>`;

/* ---- stored preferences / progress (this browser only) ---- */
const store = {
  get(k, d){ try{ const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
};
let PROG = store.get('gt-progress', {}) || {};
let LEVEL = store.get('gt-level', 'A1'); if(!LEVELS[LEVEL]) LEVEL = 'A1';
let LANG = store.get('gt-lang', 'both'); if(!['both','de','th'].includes(LANG)) LANG = 'both';
function saveProg(id, pct, finished){
  const p = PROG[id] || {best:0, plays:0};
  p.best = Math.max(p.best, pct); if(finished) p.plays++; p.t = Date.now();
  PROG[id] = p; store.set('gt-progress', PROG);
}
try{ if(navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(()=>{}); }catch(e){}

/* ---- progress code: move progress between browsers / devices ---- */
/* Fixed order. New topics must be ADDED AT THE END so old codes keep working. */
const CODE_ORDER = ['verben','satzbau','artikel','negation','possessiv','akkusativ','trennbar','zeitpraep','modalverben','perfekt','imperativ','dativ',
  'praetkurz','wechselpraep','dativverben','nebensaetze','komparativ','reflexiv','adjektiva2','hoeflich','verbpraep',
  'praeteritum','plusquam','passiv','relativ','adjektivb1','genitiv','konjunktiv','infinitiv','konnektoren',
  'passivb2','passiversatz','konj2vgh','konj1','partizipien','konnektorenb2','futur','ndekl','praepgen',
  'nominalstil','partattrib','modalsubj','fvg','modalpartikeln','konnektorenc1','alsob','korrelate',
  'wfamilie','wessen','wwohnung','wkleidung','wstadt','wkoerper','warbeit','wreisen','weinkaufen','wfreizeit','wwetter','wfeste',
  'wumwelt','wmedien','wgefuehle','wschule','wnachbarn','wernaehrung','wbewerbung','wgesellschaft','wwirtschaft','wtechnik','wnvv','wredewendungen'];
function makeCode(){
  const body = CODE_ORDER.map(id => { const p = PROG[id]; const n = p ? Math.min(100, p.best) + 1 : 0; return n.toString(36).padStart(2,'0'); }).join('').toUpperCase();
  return 'GT1-' + body.match(/.{1,10}/g).join('-');
}
function readCode(code){
  const c = String(code).toUpperCase().replace(/[^0-9A-Z]/g,'');
  if(!c.startsWith('GT1')) return null;
  const body = c.slice(3); if(body.length % 2 || body.length === 0) return null;
  const out = {};
  for(let i=0; i*2 < body.length && i < CODE_ORDER.length; i++){
    const n = parseInt(body.substr(i*2, 2), 36); if(isNaN(n) || n > 101) return null;
    if(n > 0) out[CODE_ORDER[i]] = n - 1;
  }
  return out;
}
function applyCode(code){
  const got = readCode(code);
  if(!got){ toast('รหัสไม่ถูกต้อง ต้องขึ้นต้นด้วย GT1- ลองคัดลอกใหม่อีกครั้ง'); return false; }
  let k = 0;
  for(const [id, best] of Object.entries(got)){ const p = PROG[id] || {best:0, plays:0}; if(best > p.best || !PROG[id]){ p.best = Math.max(p.best, best); p.plays = Math.max(p.plays, 1); PROG[id] = p; k++; } }
  store.set('gt-progress', PROG);
  toast(k ? `โหลดความคืบหน้าแล้ว (${k} หัวข้อ)` : 'ความคืบหน้าในเครื่องนี้ใหม่กว่ารหัสอยู่แล้ว');
  return true;
}
function copyText(text, inputEl){
  const done = () => toast('คัดลอกแล้ว');
  const fallback = () => { if(inputEl){ inputEl.focus(); inputEl.select(); try{ document.execCommand('copy') ? done() : toast('กดค้างที่ข้อความแล้วเลือก Copy'); }catch(e){ toast('กดค้างที่ข้อความแล้วเลือก Copy'); } } };
  try{ if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback); else fallback(); }catch(e){ fallback(); }
}
const APP_URL = location.origin + location.pathname;
const LINE_URL = APP_URL + '?openExternalBrowser=1';

/* ---- send results to the teacher's Google Sheet ---- */
/* Web app URL from Google Apps Script (ends with /exec). Empty = feature off. */
const SHEET_URL = 'https://script.google.com/macros/s/AKfycbzZYavZhRiG0oK7jXLpyA9TNLcZYeIduhyEBPdqTn7Q2Ke6g61151_2QSSfRMxxyLM56g/exec';
let ME = store.get('gt-me', null);                       /* {name, cls} */
let DEVICE = store.get('gt-device', '');
if(!DEVICE){ DEVICE = Math.random().toString(36).slice(2, 8).toUpperCase(); store.set('gt-device', DEVICE); }
let OUTBOX = store.get('gt-outbox', []) || [];
let sending = false;
function topicInfo(id){
  if(T(id)) return {level:T(id).level, topic:T(id).de};
  const m = /^mix-(a1|a2|b1|b2|c1)$/.exec(id); if(m) return {level:m[1].toUpperCase(), topic:'Test ' + m[1].toUpperCase()};
  const w = /^wmix-(a1|a2|b1|b2)$/.exec(id); if(w) return {level:w[1].toUpperCase(), topic:'Wortschatz-Test ' + w[1].toUpperCase()};
  return null;
}
function queueRow(row){
  if(!SHEET_URL) return;
  OUTBOX.push(row); OUTBOX = OUTBOX.slice(-300); store.set('gt-outbox', OUTBOX);
  flush();
}
function flush(){
  if(!SHEET_URL || !ME || !ME.name || sending || !OUTBOX.length) return;
  sending = true;
  const batch = OUTBOX.slice(0, 80);
  const body = JSON.stringify({name:ME.name, cls:ME.cls || '', device:DEVICE, rows:batch});
  fetch(SHEET_URL, {method:'POST', mode:'no-cors', keepalive: body.length < 60000,
    headers:{'Content-Type':'text/plain;charset=utf-8'}, body})
    .then(() => { OUTBOX = OUTBOX.slice(batch.length); store.set('gt-outbox', OUTBOX); sending = false; if(OUTBOX.length) setTimeout(flush, 500); updateSyncNote(); })
    .catch(() => { sending = false; updateSyncNote(); });
}
/* old progress (before the connection): sent once, the first time a name is saved */
function importOldProgress(){
  if(store.get('gt-imported', false)) return;
  store.set('gt-imported', true);
  const rows = [];
  for(const [id, p] of Object.entries(PROG)){
    const info = topicInfo(id); if(!info || !p) continue;
    rows.push({type:'ข้อมูลเดิม', level:info.level, topic:info.topic, pct:p.best, score:'', n:'', t:p.t || '',
      note: p.plays ? `คะแนนสูงสุด · ทำจบ ${p.plays} ครั้ง` : 'ยังทำไม่จบ · คะแนนระหว่างทำ'});
  }
  if(rows.length){ OUTBOX = rows.concat(OUTBOX).slice(-300); store.set('gt-outbox', OUTBOX); }
}
function saveMe(name, cls){
  name = String(name || '').trim().slice(0, 40); cls = String(cls || '').trim().slice(0, 20);
  if(!name){ toast('กรุณาใส่ชื่อของคุณ'); return false; }
  ME = {name, cls}; store.set('gt-me', ME);
  importOldProgress(); flush();
  toast('บันทึกชื่อแล้ว คะแนนจะส่งให้ครูอัตโนมัติ');
  return true;
}
function updateSyncNote(){ const el = document.getElementById('sync-note'); if(el) el.textContent = syncText(); }
function syncText(){ return OUTBOX.length ? `รอส่ง ${OUTBOX.length} รายการ (จะส่งเมื่อมีอินเทอร์เน็ต)` : 'ส่งคะแนนครบแล้ว'; }
function nameFormHTML(compact){
  return `<section class="notice" aria-labelledby="me-h">
    <b id="me-h">${compact ? 'ใส่ชื่อเพื่อส่งคะแนนนี้ให้ครู' : 'ใส่ชื่อเพื่อส่งคะแนนให้ครู'}</b>
    <p class="muted">ใส่ครั้งเดียว ครูจะเห็นชื่อ ห้อง และคะแนนแบบฝึกหัดที่ทำเสร็จ${compact ? '' : ' รวมถึงคะแนนเดิมที่เคยฝึกในเบราว์เซอร์นี้'} ใส่ชื่อให้ครูจำได้ เช่น ชื่อเล่นหรือชื่อจริง</p>
    <div class="code-row"><input id="me-name" type="text" maxlength="40" autocomplete="nickname" placeholder="ชื่อของคุณ" aria-label="ชื่อของคุณ" value="${esc(ME?.name || '')}">
    <input id="me-cls" type="text" maxlength="20" placeholder="ห้อง (ไม่บังคับ)" aria-label="ห้อง (ไม่บังคับ)" value="${esc(ME?.cls || '')}" style="max-width:160px;min-width:120px">
    <button class="btn primary" type="button" data-act="save-me">บันทึกชื่อ</button></div>
  </section>`;
}
function setLang(l){
  LANG = l; store.set('gt-lang', l);
  document.body.classList.remove('lang-both','lang-de','lang-th'); document.body.classList.add('lang-'+l);
  document.querySelectorAll('.langsw button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
}

/* ---- routing ---- */
const app = $('#app');
let S = null;
function route(){
  const h = decodeURIComponent(location.hash.replace(/^#/,'')).toLowerCase();
  if(canSpeak) try{ speechSynthesis.cancel(); }catch(e){}
  if(onLeave){ const f = onLeave; onLeave = null; try{ f(); }catch(e){} }
  window.scrollTo(0,0);
  let m;
  if(!h) return renderHome();
  if(GAME_ROUTES[h]) return GAME_ROUTES[h]();
  if((m = h.match(/^(a1|a2|b1|b2|c1)$/))) { LEVEL = m[1].toUpperCase(); store.set('gt-level', LEVEL); return renderHome(); }
  if((m = h.match(/^mix-(a1|a2|b1|b2|c1)$/))) { LEVEL = m[1].toUpperCase(); store.set('gt-level', LEVEL); return startQuiz('mix-'+m[1]); }
  if((m = h.match(/^wmix-(a1|a2|b1|b2)$/))) { LEVEL = m[1].toUpperCase(); store.set('gt-level', LEVEL); return startQuiz('wmix-'+m[1]); }
  if((m = h.match(/^([a-z0-9]+)(-ueben)?$/)) && T(m[1])) { LEVEL = T(m[1]).level; store.set('gt-level', LEVEL); return m[2] ? startQuiz(m[1]) : renderLearn(m[1]); }
  renderHome();
}
function go(h){ if(location.hash.replace(/^#/,'') === h) route(); else location.hash = h; }

/* ---- notices: LINE in-app browser, add to home screen ---- */
function noticeHTML(){
  if(IS_LINE) return `<section class="notice warn" role="note">
    <b>คุณกำลังเปิดแอปนี้ในเบราว์เซอร์ของ LINE</b>
    <p>ความคืบหน้าอาจหายเมื่อปิด LINE กรุณาเปิดใน Safari หรือ Chrome: แตะปุ่มเมนูของ LINE (⋯ หรือไอคอนแชร์) แล้วเลือกเปิดในเบราว์เซอร์ หรือแตะปุ่มด้านล่าง</p>
    <div class="actions"><a class="btn primary" href="${esc(LINE_URL)}">เปิดใน Safari / Chrome</a></div>
  </section>`;
  let dismissed = store.get('gt-hide-install', false);
  if(IS_IOS && !IS_STANDALONE && !dismissed) return `<section class="notice" role="note">
    <b>เพิ่มแอปไว้ที่หน้าจอโฮม</b>
    <p>แตะปุ่มแชร์ของ Safari (สี่เหลี่ยมมีลูกศรขึ้น) แล้วเลือก <b>เพิ่มไปยังหน้าจอโฮม · Add to Home Screen</b> แอปจะเปิดได้ด้วยไอคอน และความคืบหน้าจะไม่ถูกลบหลังจากไม่ได้ใช้งาน 7 วัน</p>
    <div class="actions"><button class="btn ghost" type="button" data-act="hide-install">ไม่ต้องแสดงอีก</button></div>
  </section>`;
  return '';
}

/* ---- home ---- */
function renderHome(){
  S = null;
  const L = LEVELS[LEVEL], list = byLevel(LEVEL);
  const done = list.filter(t => PROG[t.id]).length;
  const bests = list.filter(t => PROG[t.id]).map(t => PROG[t.id].best);
  const avg = bests.length ? Math.round(bests.reduce((a,b)=>a+b,0)/bests.length) + '%' : '–';
  app.innerHTML = `
  ${noticeHTML()}
  ${SHEET_URL && !(ME && ME.name) ? nameFormHTML(false) : ''}
  <section class="hero">
    <h2>ฝึกไวยากรณ์และคำศัพท์เยอรมันทีละหัวข้อ</h2>
    <p>เลือกระดับ อ่านคำอธิบายภาษาไทยและภาษาเยอรมัน แล้วลงมือฝึกทันที ทุกข้อมีคำอธิบายว่าทำไมจึงถูกหรือผิด ลำดับหัวข้อเรียงตามหนังสือเรียน Menschen, Schritte plus Neu, Sicher! และ Grammatik aktiv</p>
  </section>
  <section class="levels" role="tablist" aria-label="ระดับภาษา">
    ${LVKEYS.map(k => { const n = byLevel(k).length, d = byLevel(k).filter(t=>PROG[t.id]).length; return `
    <button class="lvl" role="tab" type="button" aria-selected="${k===LEVEL}" data-act="go" data-h="${LEVELS[k].h}">
      <b>${k}</b><span>${LEVELS[k].th}</span><small>${d}/${n}<i class="lvl-word"> หัวข้อ</i></small>
    </button>`; }).join('')}
  </section>
  <p class="books">${L.books}</p>
  <div class="stats">
    <div class="stat"><b>${done}/${list.length}</b>หัวข้อ ${LEVEL} ที่ฝึกแล้ว</div>
    <div class="stat"><b>${avg}</b>คะแนนสูงสุดเฉลี่ย</div>
  </div>
  <section class="mix">
    <div><span class="de">Test ${LEVEL} · Gemischtes Training</span><span>แบบทดสอบรวมทุกหัวข้อของระดับ ${LEVEL} จำนวน 15 ข้อ</span></div>
    <button class="btn primary" type="button" data-act="go" data-h="mix-${L.h}">เริ่มทดสอบ ${LEVEL} ${IC.next}</button>
  </section>
  ${homeGamesHTML()}
  ${wByLevel(LEVEL).length ? `<h2 class="sec-h">📘 Grammatik ${LEVEL} <span>ไวยากรณ์</span></h2>` : ''}
  <section class="grid" aria-label="หัวข้อไวยากรณ์ ${LEVEL}">
    ${list.map((t,i)=>{ const p = PROG[t.id]; const best = p ? p.best : 0; return `
    <article class="card">
      <div class="card-top"><span>บทที่ ${i+1}</span><span class="chip">${t.level}</span></div>
      <h3>${t.de}</h3>
      <div class="th">${t.th}</div>
      <p class="desc">${t.desc}</p>
      <div class="prog"><div class="bar"><i style="width:${best}%"></i></div><span>${p ? 'สูงสุด '+best+'%' : 'ยังไม่ได้ฝึก'}</span></div>
      <div class="card-actions">
        <button class="btn" type="button" data-act="go" data-h="${t.id}">เรียน</button>
        <button class="btn primary" type="button" data-act="go" data-h="${t.id}-ueben">ฝึก</button>
      </div>
    </article>`; }).join('')}
  </section>
  ${homeWortHTML()}
  <section class="savebox" aria-labelledby="save-h">
    <b id="save-h">บันทึกและย้ายความคืบหน้า · Fortschritt sichern</b>
    ${SHEET_URL && ME && ME.name ? `<p>ส่งคะแนนให้ครูในชื่อ <b>${esc(ME.name)}</b>${ME.cls ? ' (ห้อง ' + esc(ME.cls) + ')' : ''} · <span id="sync-note" class="muted">${syncText()}</span> <button class="btn ghost" type="button" data-act="edit-me">แก้ไขชื่อ</button></p>` : ''}
    <p class="muted">ความคืบหน้าบันทึกอัตโนมัติหลังตอบทุกข้อ แต่เก็บไว้ในเบราว์เซอร์นี้เท่านั้น ถ้าจะเปลี่ยนเครื่องหรือเปลี่ยนเบราว์เซอร์ (เช่น จาก LINE ไป Safari) ให้คัดลอกรหัสนี้ไปใส่ในเครื่องใหม่</p>
    <div class="code-row"><input id="mycode" type="text" readonly value="${makeCode()}" aria-label="รหัสความคืบหน้าของฉัน"><button class="btn" type="button" data-act="copy-code">คัดลอกรหัส</button></div>
    <div class="code-row"><input id="incode" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="วางรหัส GT1-… ที่นี่" aria-label="ใส่รหัสความคืบหน้า"><button class="btn primary" type="button" data-act="load-code">ใช้รหัสนี้</button></div>
  </section>
  <section class="teacher">
    <b>สำหรับครู</b>
    <p>ลิงก์สำหรับส่งใน LINE (เปิดใน Safari / Chrome อัตโนมัติ ความคืบหน้าจึงไม่หาย):</p>
    <div class="code-row"><input id="lineurl" type="text" readonly value="${esc(LINE_URL)}" aria-label="ลิงก์สำหรับ LINE"><button class="btn" type="button" data-act="copy-line">คัดลอกลิงก์</button></div>
    <p>ส่งลิงก์ระดับให้แต่ละชั้นเรียนได้โดยเติมต่อท้ายลิงก์: <code>#a1</code> <code>#a2</code> <code>#b1</code> <code>#b2</code> <code>#c1</code> แบบทดสอบรวม: <code>#mix-a1</code> แบบทดสอบคำศัพท์: <code>#wmix-a1</code> บัตรคำ: <code>#wortkarten</code> แต่ละหัวข้อ: <code>#dativ</code> (บทเรียน) หรือ <code>#dativ-ueben</code> (แบบฝึกหัด) เช่น <code>${esc(LINE_URL)}#a2</code></p>
    <p>ปุ่ม <b>ไทย + DE / DE / ไทย</b> ด้านบนใช้เลือกภาษาของคำอธิบาย เหมาะสำหรับนักเรียน B1–C1 ที่อยากอ่านภาษาเยอรมันอย่างเดียว</p>
    <p class="muted">ข้อสอบสุ่มใหม่ทุกครั้ง คะแนนบันทึกไว้ในเบราว์เซอร์ของนักเรียนแต่ละคนเท่านั้น ปุ่มลำโพงใช้เสียงภาษาเยอรมันของอุปกรณ์ (ถ้ามี)</p>
  </section>`;
}

/* ---- learn ---- */
function renderLearn(id){
  S = null;
  const t = T(id), list = t.wort ? wByLevel(t.level) : byLevel(t.level), i = list.indexOf(t), nxt = list[i+1];
  app.innerHTML = `
  <div class="crumb"><button class="btn ghost" type="button" data-act="go" data-h="${LEVELS[t.level].h}">${IC.back} หัวข้อ ${t.level}</button></div>
  <div class="topic-head"><span class="chip" style="justify-self:start">${t.level} · ${t.wort ? 'Wortschatz ' + t.icon : 'บทที่ ' + (i+1)}</span><h2>${t.de}</h2><div class="th">${t.th}</div></div>
  <div class="tabs" role="tablist">
    <button class="tab" role="tab" aria-selected="true" type="button">เรียน · Lernen</button>
    <button class="tab" role="tab" aria-selected="false" type="button" data-act="go" data-h="${id}-ueben">ฝึก · Üben</button>
  </div>
  <section class="learn">${t.learn()}
    <div class="learn-cta" style="gap:10px;display:flex;flex-wrap:wrap">
      <button class="btn primary" type="button" data-act="go" data-h="${id}-ueben">เริ่มฝึก ${IC.next}</button>
      ${nxt ? `<button class="btn" type="button" data-act="go" data-h="${nxt.id}">บทถัดไป: ${nxt.de}</button>` : ''}
    </div>
  </section>`;
}

/* ---- quiz ---- */
function genFor(t){ return t.gen ? t.gen() : shuffle(t.pool).slice(0, t.n || 10); }
function prepare(q){
  if(q.kind === 'mc') q.opts = shuffle(q.o);
  if(q.kind === 'order'){
    q.chunks = q.o[0].split('|').map((c,i)=> i===0 ? lowFirst(c) : c);
    q.vw = (q.vw || []).map(v => v.toLowerCase());
  }
  return q;
}
const orderAnswers = q => q.o.map(o => joinChunks(o.split('|')).toLowerCase());
function newOrderState(q){
  let bank = shuffle(q.chunks.map((_,i)=>i));
  const isSolved = b => orderAnswers(q).includes(joinChunks(b.map(k=>q.chunks[k])).toLowerCase());
  let g=0; while(isSolved(bank) && g++<30) bank = shuffle(bank);
  return {line:[], bank};
}
function startQuiz(id, list){
  let qs;
  if(list) qs = list;
  else if(id === 'daily') qs = dailyQuestions();
  else if(id.startsWith('wmix-')) qs = wMixQuestions(id.slice(5).toUpperCase());
  else if(id.startsWith('mix-')){
    const lv = id.slice(4).toUpperCase();
    const pools = shuffle(byLevel(lv)).map(t => genFor(t).map(q => ({...q, topic:t.id})));
    qs = pools.map(p => p[0]);
    let k = 1; while(qs.length < 15 && k < 5){ for(const p of shuffle(pools)){ if(qs.length >= 15) break; if(p[k]) qs.push(p[k]); } k++; }
    qs = shuffle(qs);
  }
  else qs = genFor(T(id)).map(q => ({...q, topic:id}));
  qs = qs.map(q => prepare({...q}));
  S = {id, qs, i:0, score:0, wrong:[], answered:false, last:null, ord:null};
  if(qs[0].kind === 'order') S.ord = newOrderState(qs[0]);
  renderQuiz();
}
function fullSentence(q){
  if(q.kind === 'article') return q.a + ' ' + q.w;
  if(q.kind === 'order') return joinChunks(q.o[0].split('|')) + q.end;
  if(!q.s.includes('___')) return q.a;
  const parts = q.a.split(' … '); let k=0;
  return q.s.replace(/___/g, () => parts[k++] ?? '');
}
function promptHTML(q){
  const parts = q.a.split(' … '); let k=0;
  return esc(q.s).replace(/___/g, () => S.answered ? `<span class="fill">${esc(parts[k++] ?? '')}</span>` : '<span class="blank" aria-label="ช่องว่าง"></span>');
}
function quizTitle(){
  if(S.id.startsWith('mix-')) return 'Test ' + S.id.slice(4).toUpperCase();
  if(S.id.startsWith('wmix-')) return 'Wortschatz-Test ' + S.id.slice(5).toUpperCase();
  if(S.id === 'retry') return 'ทบทวนข้อที่ผิด · Wiederholung';
  if(S.id === 'daily') return dailyTitle();
  return T(S.id).de;
}
function quizBack(){ return S.id === 'daily' ? '' : S.id.startsWith('mix-') ? S.id.slice(4) : S.id.startsWith('wmix-') ? S.id.slice(5) : S.id === 'retry' ? LEVELS[LEVEL].h : S.id; }

function renderQuiz(){
  const q = S.qs[S.i], n = S.qs.length, t = q.topic ? T(q.topic) : null;
  const pct = Math.round((S.i + (S.answered?1:0)) / n * 100);
  let body = '';

  if(q.kind === 'article'){
    body = `<div class="noun">${S.answered ? `<span class="g-${q.a}">${q.a}</span>` : ''}<span>${esc(q.w)}</span>${S.answered ? sayBtn(q.a+' '+q.w) : ''}</div>
      <div class="prompt-sub"><span class="tr">${esc(q.tr)}</span></div>
      <div class="arts">${['der','die','das'].map((a,i)=>{
        let c = 'opt a-'+a;
        if(S.answered){ if(a===q.a) c+=' correct'; else if(a===S.last.given) c+=' wrong'; else c+=' dim'; }
        return `<button class="${c}" type="button" data-act="pick" data-v="${a}" ${S.answered?'disabled':''}><kbd>${i+1}</kbd>${a}</button>`;
      }).join('')}</div>`;
  }
  else if(q.kind === 'mc'){
    const long = q.opts.some(o => o.length > 22);
    const showTr = !q.vocab || (q.vocab === 'listen' && S.answered);
    body = q.vocab === 'listen'
      ? `<div class="listen-box"><button class="listen-btn" type="button" data-act="say" data-t="${esc(q.say)}" aria-label="ฟังอีกครั้ง">🔊</button>
          <div class="prompt-sub"><span class="hint">แตะลำโพงเพื่อฟังอีกครั้ง · Hör noch einmal</span>${showTr ? `<span class="tr">${esc(q.tr)}</span>` : ''}</div></div>`
      : `<div><div class="prompt${q.vocab === 'trans' ? ' prompt-th' : ''}">${promptHTML(q)}</div>
      <div class="prompt-sub"><span class="hint">${esc(q.hint)}</span>${showTr ? `<span class="tr">${esc(q.tr)}</span>` : ''}</div></div>`;
    body += `
      <div class="opts" ${long?'style="grid-template-columns:1fr"':''}>${q.opts.map((o,i)=>{
        let c = 'opt';
        if(S.answered){ if(o===q.a) c+=' correct'; else if(o===S.last.given) c+=' wrong'; else c+=' dim'; }
        return `<button class="${c}" type="button" data-act="pick" data-v="${esc(o)}" ${S.answered?'disabled':''} ${long?'style="font-size:1.02rem"':''}><kbd>${i+1}</kbd><span>${esc(o)}</span></button>`;
      }).join('')}</div>`;
  }
  else if(q.kind === 'type'){
    const cls = S.answered ? (S.last.ok ? 'is-ok' : 'is-bad') : '';
    body = `<div><div class="prompt">${promptHTML(q)}</div>
      <div class="prompt-sub"><span class="hint">${esc(q.hint)}</span><span class="tr">${esc(q.tr)}</span></div></div>
      <div style="display:grid;gap:10px">
        <div class="type-row">
          <input id="ans" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" aria-label="พิมพ์คำตอบ" placeholder="พิมพ์คำตอบที่นี่" class="${cls}" value="${S.answered?esc(S.last.given):''}" ${S.answered?'disabled':''}>
          ${S.answered ? '' : '<button class="btn primary" type="button" data-act="check-type">ตรวจคำตอบ</button>'}
        </div>
        ${S.answered ? '' : `<div class="umlauts"><span>อักษรพิเศษ:</span>${['ä','ö','ü','ß'].map(c=>`<button type="button" data-act="uml" data-ch="${c}" aria-label="ใส่ ${c}">${c}</button>`).join('')}</div>`}
      </div>`;
  }
  else if(q.kind === 'order'){
    const built = S.ord.line.map(k => q.chunks[k]);
    const lineCls = S.answered ? (S.last.ok ? 'done-ok' : 'done-bad') : '';
    body = `<div><div class="prompt" style="font-family:var(--font-body)">${esc(q.tr)}</div>
      <div class="prompt-sub"><span class="tr">แตะคำด้านล่างตามลำดับ แตะคำในช่องเพื่อเอาออก</span></div></div>
      <div class="line ${lineCls}" aria-label="ประโยคของคุณ">${built.length ? S.ord.line.map((k,j)=>`<button class="tile" type="button" data-act="tile-remove" data-k="${k}" ${S.answered?'disabled':''}>${esc(j===0?cap(q.chunks[k]):q.chunks[k])}</button>`).join('') + `<span class="de" style="font-size:1.2rem">${built.length===q.chunks.length?q.end:''}</span>` : '<span class="placeholder">ประโยคของคุณจะแสดงที่นี่</span>'}</div>
      ${S.answered ? '' : `<div class="bank">${S.ord.bank.map(k=>`<button class="tile" type="button" data-act="tile-add" data-k="${k}">${esc(q.chunks[k])}</button>`).join('')}</div>
      <div class="row-actions"><button class="btn ghost" type="button" data-act="order-clear" ${S.ord.line.length?'':'disabled'}>ล้างคำตอบ</button>
      <button class="btn primary" type="button" data-act="order-check" ${S.ord.bank.length?'disabled':''}>ตรวจคำตอบ</button></div>`}`;
  }

  let fb = '';
  if(S.answered){
    const ok = S.last.ok, full = fullSentence(q);
    let extra = '';
    if(q.kind === 'type' && q.table){
      extra = `<table class="mini">${q.table.f.map((f,i)=>`<tr class="${i===q.table.hi?'hl':''}"><td>${PLABEL[i]}</td><td class="de">${f}</td></tr>`).join('')}</table>`;
    }
    let answerLine = `<div class="answer">${sayBtn(full)}<span class="de">${esc(full)}</span></div>`;
    if(q.kind === 'order'){
      answerLine = q.o.map(o => { const cs = o.split('|'); let pos = 0; return `<div class="answer">${sayBtn(joinChunks(cs)+q.end)}<div class="chunks">${cs.map(c=>{ if(c===',') return '<b class="de">,</b>'; pos++; return `<span class="${q.vw.includes(c.toLowerCase())?'v':''}"><small>${pos}</small>${esc(c)}</span>`; }).join('')}<b class="de">${q.end}</b></div></div>`; }).join('');
    }
    fb = `<div class="fb ${ok?'ok':'bad'}" role="status">
      <div class="verdict">${ok?IC.ok:IC.bad}<span>${ok ? pick(['ถูกต้อง! Richtig!','เยี่ยม! Super!','ถูกต้อง! Genau!']) : 'ยังไม่ถูก · Leider falsch. คำตอบที่ถูกคือ'}</span></div>
      ${S.last.note ? `<div class="why"><b>${esc(S.last.note)}</b></div>` : ''}
      ${answerLine}
      ${q.kind==='order' && q.o.length>1 ? '<div class="muted" style="font-size:.9rem">เรียงได้หลายแบบ ทุกแบบด้านบนถูกต้อง</div>' : ''}
      <div class="why">${whyHTML(q.why)}</div>${extra}
    </div>`;
  }

  app.innerHTML = `
  <div class="qhead">
    <div class="crumb"><button class="btn ghost" type="button" data-act="go" data-h="${quizBack()}">${IC.back} ${S.id==='daily' ? 'หน้าหลัก' : S.id.startsWith('mix-')||S.id.startsWith('wmix-')||S.id==='retry' ? 'หัวข้อ '+LEVEL : 'กลับไปบทเรียน'}</button></div>
    <div class="qmeta"><span><b>${esc(quizTitle())}</b>${t && S.id!==q.topic ? ' · '+esc(t.de) : ''}</span><span>ข้อ <b>${S.i+1}</b> / ${n} · ถูก <b>${S.score}</b></span></div>
    <div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>
  </div>
  <section class="qcard">
    <div class="task">${q.vocab ? W_TASK[q.vocab] : TASK[q.kind]}</div>
    ${body}
    ${fb}
    ${S.answered ? `<div class="row-actions"><span class="muted" style="font-size:.85rem">กด Enter เพื่อไปต่อ</span><button class="btn primary" id="nextBtn" type="button" data-act="next">${S.i+1<n?'ข้อต่อไป':'ดูผลคะแนน'} ${IC.next}</button></div>` : ''}
  </section>`;

  if(S.answered) $('#nextBtn').focus();
  else if(q.kind === 'type') $('#ans').focus();
  else if(q.vocab === 'listen' && canSpeak) speak(q.say, app.querySelector('.listen-btn'));   /* plays right after the tap on "next" */
}

function answer(ok, given, note=''){
  const q = S.qs[S.i];
  S.answered = true; S.last = {ok, given, note};
  if(ok) S.score++; else S.wrong.push(q);
  if(S.id !== 'retry') saveProg(S.id, Math.round(S.score / S.qs.length * 100), false);
  renderQuiz();
}
function checkType(){
  const q = S.qs[S.i], inp = $('#ans'), v = inp.value;
  if(!v.trim()){ inp.focus(); return; }
  const accepted = [q.a, ...(q.alts||[])];
  if(accepted.some(a => norm(v) === norm(a))) return answer(true, v);
  if(accepted.some(a => translit(v) === translit(a))) return answer(true, v, `ถูกต้อง แต่ควรสะกดด้วยอักษรพิเศษ: ${q.a}`);
  answer(false, v);
}
function checkOrder(){
  const q = S.qs[S.i];
  const built = joinChunks(S.ord.line.map(k => q.chunks[k])).toLowerCase();
  answer(orderAnswers(q).includes(built), built);
}
function next(){
  S.i++;
  if(S.i >= S.qs.length) return renderResult();
  S.answered = false; S.last = null;
  const q = S.qs[S.i];
  S.ord = q.kind === 'order' ? newOrderState(q) : null;
  renderQuiz(); window.scrollTo(0,0);
}

/* ---- result ---- */
function renderResult(){
  const n = S.qs.length, pct = Math.round(S.score / n * 100);
  const dailyHTML = S.id === 'daily' ? onDailyDone(S.score, n, pct) : '';
  if(S.id !== 'retry' && S.id !== 'daily'){
    saveProg(S.id, pct, true);
    const info = topicInfo(S.id);
    if(info) queueRow({type: S.id.startsWith('mix-') ? 'ทดสอบรวม' : S.id.startsWith('wmix-') ? 'ทดสอบคำศัพท์' : T(S.id) && T(S.id).wort ? 'คำศัพท์' : 'ฝึก', level:info.level, topic:info.topic, pct, score:S.score, n, t:Date.now(),
      note: S.wrong.length ? 'ผิด: ' + S.wrong.slice(0, 6).map(fullSentence).join(' | ').slice(0, 110) : ''});
  }
  const stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0;
  const msg = pct >= 90 ? 'ยอดเยี่ยม! Ausgezeichnet!' : pct >= 70 ? 'ดีมาก! Sehr gut!' : pct >= 40 ? 'พอใช้ · Nicht schlecht! ลองอ่านบทเรียนอีกครั้งแล้วฝึกใหม่' : 'Übung macht den Meister: ฝึกบ่อย ๆ แล้วจะเก่งเอง';
  const back = S.id.startsWith('mix-') || S.id.startsWith('wmix-') || S.id === 'retry' || S.id === 'daily' ? '' : S.id;
  app.innerHTML = `
  <div class="crumb"><button class="btn ghost" type="button" data-act="go" data-h="${LEVELS[LEVEL].h}">${IC.back} หัวข้อ ${LEVEL}</button></div>
  ${SHEET_URL && S.id !== 'retry' && !(ME && ME.name) ? nameFormHTML(true) : ''}
  <section class="result">
    <div class="muted">${esc(quizTitle())}</div>
    <div class="score">${S.score}<small> / ${n} ข้อ · ${pct}%</small></div>
    <div class="stars" aria-label="${stars} ดาว">${[0,1,2].map(i=>`<span class="${i<stars?'':'off'}">${IC.star}</span>`).join('')}</div>
    <p style="font-size:1.1rem;font-weight:600">${msg}</p>
    ${dailyHTML}
    <div class="actions">
      ${S.wrong.length ? `<button class="btn primary" type="button" data-act="retry-wrong">ฝึกข้อที่ผิดอีกครั้ง (${S.wrong.length})</button>` : ''}
      <button class="btn${S.wrong.length?'':' primary'}" type="button" data-act="again">ทำชุดใหม่</button>
      ${back ? `<button class="btn" type="button" data-act="go" data-h="${back}">อ่านบทเรียน</button>` : ''}
    </div>
    ${S.wrong.length ? `<h3>ข้อที่ควรทบทวน · Wiederholen</h3><div class="mistakes">${S.wrong.map(q=>{ const f=fullSentence(q); return `<div class="ex">${sayBtn(f)}<span class="de">${esc(f)}</span><span class="th">${esc(q.tr)}</span></div>`; }).join('')}</div>` : ''}
  </section>`;
  checkBadges();
}

function renderResultAfterName(){ const f = app.querySelector('.notice'); if(f) f.remove(); }

/* ---------- events ---------- */
function onClick(e){
  const lb = e.target.closest('[data-lang]'); if(lb) return setLang(lb.dataset.lang);
  const el = e.target.closest('[data-act]'); if(!el || el.disabled) return;
  const act = el.dataset.act;
  if(act === 'go') return go(el.dataset.h);
  if(act === 'say') return speak(el.dataset.t, el);
  if(GACT[act]) return GACT[act](el, e);
  if(act === 'copy-code') return copyText($('#mycode').value, $('#mycode'));
  if(act === 'copy-line') return copyText($('#lineurl').value, $('#lineurl'));
  if(act === 'load-code'){ if(applyCode($('#incode').value)) renderHome(); return; }
  if(act === 'save-me'){ if(saveMe($('#me-name').value, $('#me-cls').value)){ if(S && S.i >= S.qs.length) renderResultAfterName(); else renderHome(); } return; }
  if(act === 'edit-me'){ const box = el.closest('.savebox'); box.insertAdjacentHTML('beforebegin', nameFormHTML(false)); el.disabled = true; $('#me-name').focus(); return; }
  if(act === 'hide-install'){ store.set('gt-hide-install', true); renderHome(); return; }
  if(!S) return;
  const q = S.qs[S.i];
  switch(act){
    case 'pick': if(!S.answered) answer(el.dataset.v === q.a, el.dataset.v); break;
    case 'check-type': checkType(); break;
    case 'uml': { const inp = $('#ans'); const s = inp.selectionStart ?? inp.value.length, en = inp.selectionEnd ?? s;
      inp.value = inp.value.slice(0,s) + el.dataset.ch + inp.value.slice(en); inp.focus(); inp.setSelectionRange(s+1,s+1); break; }
    case 'tile-add': { const k = +el.dataset.k; S.ord.bank = S.ord.bank.filter(x=>x!==k); S.ord.line.push(k); renderQuiz();
      const b = app.querySelector('.bank .tile') || app.querySelector('[data-act="order-check"]'); if(b) b.focus(); break; }
    case 'tile-remove': { const k = +el.dataset.k; S.ord.line = S.ord.line.filter(x=>x!==k); S.ord.bank.push(k); renderQuiz(); break; }
    case 'order-clear': S.ord = {line:[], bank:S.ord.bank.concat(S.ord.line)}; renderQuiz(); break;
    case 'order-check': checkOrder(); break;
    case 'next': next(); break;
    case 'retry-wrong': startQuiz('retry', shuffle(S.wrong)); window.scrollTo(0,0); break;
    case 'again': startQuiz(S.id === 'retry' ? 'mix-'+LEVELS[LEVEL].h : S.id); window.scrollTo(0,0); break;
  }
}
app.addEventListener('click', onClick);
document.querySelector('.top').addEventListener('click', onClick);
document.addEventListener('keydown', e => {
  if(!S || S.i >= S.qs.length || !app.querySelector('.qcard')) return;
  const q = S.qs[S.i];
  if(e.key === 'Enter'){
    if(e.target.tagName === 'BUTTON') return;
    e.preventDefault();
    if(S.answered) return next();
    if(q.kind === 'type') return checkType();
    if(q.kind === 'order' && !S.ord.bank.length) return checkOrder();
    return;
  }
  if(!S.answered && (q.kind === 'mc' || q.kind === 'article') && /^[1-4]$/.test(e.key) && e.target.tagName !== 'INPUT'){
    const opts = q.kind === 'article' ? ['der','die','das'] : q.opts;
    const v = opts[+e.key - 1]; if(v !== undefined) answer(v === q.a, v);
  }
});
setLang(LANG);
if(SHEET_URL) importOldProgress();   /* snapshot of progress made before the connection */
flush();
window.addEventListener('online', flush);
