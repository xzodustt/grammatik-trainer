
/* =====================================================================
   GAMES & MOTIVATION
   Tagesaufgabe · Lernkarte · Artikel-Blitz · Memory · Satz-Rennen ·
   Fallende Wörter · Leiter-Quiz · Abzeichen
   ===================================================================== */
const GAMES = [
  {id:'heute',  icon:'📅', de:'Tagesaufgabe',    th:'ภารกิจประจำวัน',   desc:'5 ข้อต่อวัน ทำทุกวันเพื่อสะสมสตรีค 🔥', lv:true},
  {id:'karte',  icon:'🗺️', de:'Lernkarte',       th:'แผนที่การเรียน',    desc:'เดินทางผ่านเมืองในเยอรมนี ทีละบท', lv:true},
  {id:'blitz',  icon:'⚡', de:'Artikel-Blitz',   th:'der die das สายฟ้า', desc:'60 วินาที เลือก der / die / das ให้เร็วที่สุด', lv:false},
  {id:'memory', icon:'🧠', de:'Memory',          th:'จับคู่การ์ด',        desc:'เปิดการ์ดหาคู่ที่ตรงกัน', lv:true},
  {id:'rennen', icon:'🏁', de:'Satz-Rennen',     th:'แข่งเรียงประโยค',    desc:'เรียงประโยคให้ได้มากที่สุดใน 90 วินาที', lv:true},
  {id:'regen',  icon:'🌧️', de:'Fallende Wörter', th:'จับคำที่ตกลงมา',     desc:'แตะเฉพาะคำที่ตรงกับกฎ ก่อนตกถึงพื้น', lv:true},
  {id:'leiter', icon:'🪜', de:'Leiter-Quiz',     th:'ไต่บันได 15 ขั้น',   desc:'คำถามยากขึ้นทีละขั้น มีตัวช่วย 2 อย่าง', lv:true}
];
const GM = id => GAMES.find(g => g.id === id);

/* ---------- stored game stats ---------- */
let GSTATS = store.get('gt-games', {}) || {};
function saveGame(id, score, extra){
  const g = GSTATS[id] || {best:0, plays:0};
  const isBest = score > g.best;
  g.best = Math.max(g.best, score); g.plays++; g.last = Date.now();
  if(extra) for(const [k, v] of Object.entries(extra)) g[k] = Math.max(g[k] || 0, v);
  GSTATS[id] = g; store.set('gt-games', GSTATS);
  return isBest;
}

/* ---------- sound effects (Web Audio, no files) ---------- */
let SOUND = store.get('gt-sound', true);
let actx = null;
function sfx(kind){
  if(!SOUND) return;
  try{
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if(actx.state === 'suspended') actx.resume();
    const notes = {ok:[[660,0,.08],[880,.07,.12]], bad:[[196,0,.22]], end:[[523,0,.12],[659,.12,.12],[784,.24,.25]], tick:[[1100,0,.03]], pop:[[740,0,.06]]}[kind] || [];
    const t0 = actx.currentTime;
    for(const [f, dt, dur] of notes){
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = kind === 'bad' ? 'triangle' : 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t0 + dt); g.gain.exponentialRampToValueAtTime(.16, t0 + dt + .01); g.gain.exponentialRampToValueAtTime(.0001, t0 + dt + dur);
      o.connect(g); g.connect(actx.destination); o.start(t0 + dt); o.stop(t0 + dt + dur + .03);
    }
  }catch(e){}
}

/* ---------- running game state ---------- */
let G = {};
function stopGame(){
  if(G.timer) clearInterval(G.timer);
  if(G.raf) cancelAnimationFrame(G.raf);
  if(G.timeouts) G.timeouts.forEach(clearTimeout);
  G = {};
}
function later(fn, ms){ const t = setTimeout(fn, ms); (G.timeouts = G.timeouts || []).push(t); return t; }

/* ---------- shared UI ---------- */
function levelSwitch(act){
  return `<div class="lvswitch" role="group" aria-label="ระดับ">${LVKEYS.map(k => `<button type="button" data-act="${act}" data-lv="${k}" aria-pressed="${k===LEVEL}">${k}</button>`).join('')}</div>`;
}
function gameFrame(id, inner){
  const g = GM(id);
  return `<div class="crumb"><button class="btn ghost" type="button" data-act="go" data-h="spiele">${IC.back} เกมทั้งหมด</button><span class="spacer"></span>
    <button class="btn ghost" type="button" data-act="gsound" aria-pressed="${SOUND}">${SOUND ? '🔊 เสียงเปิด' : '🔇 เสียงปิด'}</button></div>
  <div class="topic-head"><span class="chip" style="justify-self:start">${g.icon} ${g.lv ? 'ระดับ ' + LEVEL : 'ทุกระดับ'}</span><h2>${g.de}</h2><div class="th">${g.th}</div></div>
  ${inner}`;
}
function gbar(items){ return `<div class="gbar">${items.map(([label, id, val]) => `<div><small>${label}</small><b id="${id}">${val}</b></div>`).join('')}</div>`; }
function setTxt(id, v){ const el = document.getElementById(id); if(el) el.textContent = v; }
function introHTML(id, rules, extra=''){
  const s = GSTATS[id];
  return `<section class="gintro">
    ${rules}
    ${extra}
    <p class="muted">${s ? `สถิติสูงสุดของคุณ: <b>${s.best}</b> · เล่นแล้ว ${s.plays} ครั้ง` : 'ยังไม่เคยเล่น'}</p>
    <div class="actions"><button class="btn primary big" type="button" data-act="gstart" data-g="${id}">เริ่มเล่น · Los geht's! ${IC.next}</button></div>
  </section>`;
}
/* end screen + sheet + badges */
function gameEnd(id, score, detail, extraHTML='', extra=null){
  const isBest = saveGame(id, score, extra);
  const g = GM(id);
  queueRow({type:'เกม', level: g.lv ? LEVEL : '', topic:g.de, pct:score, score:'', n:'', t:Date.now(), note:detail});
  sfx('end');
  app.innerHTML = gameFrame(id, `
  ${SHEET_URL && !(ME && ME.name) ? nameFormHTML(true) : ''}
  <section class="result">
    <div class="muted">${g.icon} ${g.de}</div>
    <div class="score">${score}<small> คะแนน</small></div>
    ${isBest && GSTATS[id].plays > 1 ? '<div class="record">สถิติใหม่! · Neuer Rekord!</div>' : ''}
    <p style="font-weight:600">${esc(detail)}</p>
    <div class="actions">
      <button class="btn primary" type="button" data-act="gstart" data-g="${id}">เล่นอีกครั้ง · Nochmal</button>
      <button class="btn" type="button" data-act="go" data-h="spiele">เกมทั้งหมด</button>
    </div>
    ${extraHTML}
  </section>`);
  checkBadges();
}

/* =====================================================================
   TAGESAUFGABE (daily challenge) + STREAK
   ===================================================================== */
function todayStr(d = new Date()){ return d.toLocaleDateString('en-CA'); }     /* YYYY-MM-DD, local time */
function seeded(str){
  let h = 1779033703 ^ str.length;
  for(let i = 0; i < str.length; i++){ h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
  return function(){ h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
}
/* same 5 questions for everyone in the same level on the same day */
function dailyQuestions(){
  const orig = Math.random; Math.random = seeded(todayStr() + '|' + LEVEL);
  try{ return shuffle(byLevel(LEVEL)).slice(0, 5).map(t => ({...genFor(t)[0], topic:t.id})); }
  finally{ Math.random = orig; }
}
function dailyState(){
  const d = store.get('gt-daily', null) || {last:'', streak:0, best:0, days:0};
  const y = new Date(); y.setDate(y.getDate() - 1);
  const alive = d.last === todayStr() || d.last === todayStr(y);
  return {...d, current: alive ? d.streak : 0, doneToday: d.last === todayStr()};
}
function onDailyDone(score, n, pct){
  const ds = dailyState(), d = store.get('gt-daily', null) || {last:'', streak:0, best:0, days:0};
  const first = d.last !== todayStr();
  if(first){ d.streak = ds.current + 1; d.last = todayStr(); d.days = (d.days || 0) + 1; d.best = Math.max(d.best || 0, d.streak); store.set('gt-daily', d); }
  saveGame('heute', pct);
  queueRow({type:'เกม', level:LEVEL, topic:'Tagesaufgabe', pct, score:'', n:'', t:Date.now(), note:`ถูก ${score}/${n}` + (first ? '' : ' · ทำซ้ำ'), streak:d.streak});
  return `<div class="streak-big">🔥 ${d.streak} <small>วันติดต่อกัน</small></div>
    <p class="muted">${first ? 'ทำภารกิจวันนี้สำเร็จ! กลับมาพรุ่งนี้เพื่อต่อสตรีค · Bis morgen!' : 'วันนี้ทำไปแล้ว สตรีคนับวันละครั้ง'}</p>`;
}

/* =====================================================================
   ABZEICHEN (badges)
   ===================================================================== */
const BADGES = [
  {id:'start',  icon:'🌱', de:'Erster Schritt', th:'ทำแบบฝึกหัดจบครั้งแรก', ok:s => s.done >= 1},
  {id:'t5',     icon:'⭐', de:'5 Themen',       th:'ทำจบ 5 หัวข้อ',          ok:s => s.done >= 5},
  {id:'t15',    icon:'🌟', de:'15 Themen',      th:'ทำจบ 15 หัวข้อ',         ok:s => s.done >= 15},
  {id:'perfekt',icon:'💯', de:'Perfekt!',       th:'ได้ 100% ในหัวข้อใดก็ได้', ok:s => s.perfect},
  {id:'test',   icon:'🏅', de:'Level-Test',     th:'ได้ 80% ขึ้นไปในแบบทดสอบรวม', ok:s => s.mix80},
  {id:'s3',     icon:'🔥', de:'3 Tage',         th:'สตรีค 3 วันติดต่อกัน',    ok:s => s.streak >= 3},
  {id:'s7',     icon:'🔥', de:'7 Tage',         th:'สตรีค 7 วันติดต่อกัน',    ok:s => s.streak >= 7},
  {id:'s30',    icon:'🏆', de:'30 Tage',        th:'สตรีค 30 วันติดต่อกัน',   ok:s => s.streak >= 30},
  {id:'blitz',  icon:'⚡', de:'Blitzschnell',   th:'Artikel-Blitz 600 คะแนน', ok:s => s.g('blitz').best >= 600},
  {id:'memory', icon:'🧠', de:'Gedächtnis',     th:'เล่น Memory จบ 3 ครั้ง',  ok:s => s.g('memory').plays >= 3},
  {id:'rennen', icon:'🏁', de:'Satz-Profi',     th:'Satz-Rennen 8 ประโยคในรอบเดียว', ok:s => (s.g('rennen').sent || 0) >= 8},
  {id:'regen',  icon:'🌧️', de:'Wortfänger',     th:'Fallende Wörter 200 คะแนน', ok:s => s.g('regen').best >= 200},
  {id:'leiter', icon:'🪜', de:'Gipfel',         th:'ไต่ Leiter-Quiz ครบ 15 ขั้น', ok:s => s.g('leiter').best >= 15}
];
function badgeStats(){
  const topics = Object.entries(PROG).filter(([id, p]) => T(id) && p && p.plays > 0);
  return {
    done: topics.length,
    perfect: topics.some(([, p]) => p.best >= 100),
    mix80: Object.entries(PROG).some(([id, p]) => id.startsWith('mix-') && p && p.plays > 0 && p.best >= 80),
    streak: dailyState().best || 0,
    g: id => GSTATS[id] || {best:0, plays:0}
  };
}
function earnedBadges(){ const s = badgeStats(); return BADGES.filter(b => b.ok(s)).map(b => b.id); }
function checkBadges(){
  const had = store.get('gt-badges', []) || [], now = earnedBadges();
  const fresh = now.filter(id => !had.includes(id));
  store.set('gt-badges', now);
  if(fresh.length){ const b = BADGES.find(x => x.id === fresh[0]); later(() => toast(`ได้รับเหรียญใหม่! ${b.icon} ${b.de} · ${b.th}` + (fresh.length > 1 ? ` (+${fresh.length - 1})` : ''), 5000), 400); }
}
function badgesHTML(){
  const got = earnedBadges();
  return `<div class="badges">${BADGES.map(b => `<div class="badge ${got.includes(b.id) ? 'got' : ''}" title="${esc(b.th)}">
    <span class="bi-icon" aria-hidden="true">${b.icon}</span><b>${b.de}</b><small>${b.th}</small>${got.includes(b.id) ? '' : '<span class="lock">ยังไม่ได้รับ</span>'}</div>`).join('')}</div>`;
}

/* =====================================================================
   HOME STRIP + HUB
   ===================================================================== */
function homeGamesHTML(){
  const d = dailyState(), nb = earnedBadges().length;
  return `<section class="gstrip" aria-label="เกมและภารกิจ">
    <div class="daily-card">
      <div class="dc-text"><span class="de">📅 Tagesaufgabe ${LEVEL}</span><span>${d.doneToday ? 'ทำภารกิจวันนี้แล้ว ✓ กลับมาใหม่พรุ่งนี้' : '5 ข้อสำหรับวันนี้ ใช้เวลาประมาณ 3 นาที'}</span></div>
      <div class="streak" title="สตรีค: จำนวนวันที่ทำภารกิจติดต่อกัน">🔥 <b>${d.current}</b> วัน</div>
      <button class="btn primary" type="button" data-act="go" data-h="heute">${d.doneToday ? 'ทำอีกครั้ง' : 'เริ่มภารกิจ'}</button>
    </div>
    <div class="gquick">
      <button class="btn" type="button" data-act="go" data-h="spiele">🎮 เกมทั้งหมด</button>
      <button class="btn" type="button" data-act="go" data-h="karte">🗺️ แผนที่การเรียน</button>
      <button class="btn ghost" type="button" data-act="go" data-h="spiele">🏅 เหรียญ ${nb}/${BADGES.length}</button>
    </div>
  </section>`;
}
function renderHub(){
  S = null;
  app.innerHTML = `
  <div class="crumb"><button class="btn ghost" type="button" data-act="go" data-h="">${IC.back} หน้าหลัก</button><span class="spacer"></span>
    <button class="btn ghost" type="button" data-act="gsound" aria-pressed="${SOUND}">${SOUND ? '🔊 เสียงเปิด' : '🔇 เสียงปิด'}</button></div>
  <section class="hero"><h2>เกมและภารกิจ · Spiele</h2><p>ฝึกไวยากรณ์แบบสนุก ๆ ทุกเกมใช้เนื้อหาของระดับที่เลือก ผลจะส่งให้ครูอัตโนมัติ</p></section>
  <div class="row-actions" style="justify-content:flex-start"><span class="muted">ระดับ:</span>${levelSwitch('hub-lv')}</div>
  <section class="grid games-grid" aria-label="เกม">
    ${GAMES.map(g => { const s = g.id === 'heute' ? null : GSTATS[g.id]; const d = g.id === 'heute' ? dailyState() : null; return `
    <article class="card game-card">
      <div class="gc-icon" aria-hidden="true">${g.icon}</div>
      <h3>${g.de}</h3><div class="th">${g.th}</div>
      <p class="desc">${g.desc}</p>
      <p class="muted" style="font-size:.85rem">${d ? `🔥 สตรีค ${d.current} วัน · ${d.doneToday ? 'วันนี้ทำแล้ว ✓' : 'วันนี้ยังไม่ได้ทำ'}` : g.id === 'karte' ? `${byLevel(LEVEL).filter(t => PROG[t.id] && PROG[t.id].best >= 40).length}/${byLevel(LEVEL).length} เมืองใน ${LEVEL}` : s ? `สถิติสูงสุด ${s.best}` : 'ยังไม่เคยเล่น'}</p>
      <button class="btn primary" type="button" data-act="go" data-h="${g.id}">${g.id === 'karte' ? 'เปิดแผนที่' : 'เล่น'}</button>
    </article>`; }).join('')}
  </section>
  <h3>เหรียญของฉัน · Meine Abzeichen</h3>
  ${badgesHTML()}`;
}

/* =====================================================================
   LERNKARTE (learning map)
   ===================================================================== */
const CITIES = ['Berlin','Hamburg','München','Köln','Frankfurt','Stuttgart','Düsseldorf','Leipzig','Dresden','Bremen','Hannover','Nürnberg'];
const starsOf = best => best >= 90 ? 3 : best >= 70 ? 2 : best >= 40 ? 1 : 0;
function renderMap(){
  S = null;
  const list = byLevel(LEVEL), xs = [50, 76, 50, 24], gap = 118, top = 56, H = top + (list.length - 1) * gap + 90;
  let current = -1;
  const nodes = list.map((t, i) => {
    const p = PROG[t.id], st = p ? starsOf(p.best) : 0;
    const unlocked = i === 0 || (PROG[list[i-1].id] && starsOf(PROG[list[i-1].id].best) >= 1) || !!p;
    if(current < 0 && unlocked && st === 0) current = i;
    return {t, i, st, unlocked, x:xs[i % 4], y:top + i * gap};
  });
  const pts = nodes.map(n => `${n.x},${n.y}`).join(' ');
  app.innerHTML = `
  <div class="crumb"><button class="btn ghost" type="button" data-act="go" data-h="">${IC.back} หน้าหลัก</button></div>
  <section class="hero"><h2>แผนที่การเรียน · Lernkarte ${LEVEL}</h2>
    <p>แต่ละเมืองคือหนึ่งบท ทำแบบฝึกหัดให้ได้อย่างน้อย 1 ดาว (40%) เพื่อเปิดเมืองถัดไป · 1★ 40% · 2★ 70% · 3★ 90%</p></section>
  <div class="row-actions" style="justify-content:flex-start"><span class="muted">ระดับ:</span>${levelSwitch('map-lv')}</div>
  <section class="map" style="height:${H}px" aria-label="แผนที่บทเรียน ${LEVEL}">
    <svg class="map-path" viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}" /></svg>
    ${nodes.map(n => `
    <div class="mnode ${n.unlocked ? '' : 'locked'} ${n.i === current ? 'current' : ''} ${n.st ? 'done' : ''}" style="left:${n.x}%;top:${n.y}px">
      <button type="button" class="mdot" data-act="map-go" data-id="${n.t.id}" data-open="${n.unlocked ? 1 : 0}" aria-label="${esc(CITIES[n.i % CITIES.length] + ': ' + n.t.de)}${n.unlocked ? '' : ' (ล็อก)'}">
        ${n.unlocked ? (n.st ? '✓' : n.i + 1) : '🔒'}</button>
      <div class="mlabel"><span class="mcity">${CITIES[n.i % CITIES.length]}</span><b>${esc(n.t.de)}</b><span class="mstars">${'★'.repeat(n.st)}${'☆'.repeat(3 - n.st)}</span></div>
    </div>`).join('')}
  </section>`;
}

/* =====================================================================
   1. ARTIKEL-BLITZ
   ===================================================================== */
const blitzMult = () => Math.min(4, 1 + Math.floor(G.combo / 5));
function blitzIntro(){
  app.innerHTML = gameFrame('blitz', introHTML('blitz',
    P('Ein Nomen erscheint. Tippe so schnell wie möglich auf <b>der</b>, <b>die</b> oder <b>das</b>. Du hast 60 Sekunden. 5 richtige Antworten hintereinander geben mehr Punkte (Combo ×2, ×3, ×4).',
      'คำนามจะปรากฏขึ้น แตะ <b>der</b>, <b>die</b> หรือ <b>das</b> ให้เร็วที่สุดภายใน 60 วินาที ตอบถูกติดกัน 5 ข้อ คะแนนจะคูณ ×2, ×3, ×4 (คีย์บอร์ด: 1 2 3)')));
}
function blitzStart(){
  stopGame();
  G = {id:'blitz', score:0, combo:0, maxCombo:0, right:0, total:0, miss:[], time:60, deck:shuffle(NOUNS), i:0, lock:false, run:true};
  blitzRender();
  G.timer = setInterval(() => { G.time--; setTxt('g-time', G.time); if(G.time <= 5 && G.time > 0) sfx('tick'); if(G.time <= 0) blitzEnd(); }, 1000);
  onLeave = stopGame;
}
function blitzCur(){ if(G.i >= G.deck.length){ G.deck = shuffle(NOUNS); G.i = 0; } return G.deck[G.i]; }
function blitzRender(wrong){
  const [a, w, th] = blitzCur();
  app.innerHTML = gameFrame('blitz', `${gbar([['เวลา','g-time',G.time],['คะแนน','g-score',G.score],['คอมโบ','g-combo','×' + blitzMult()]])}
  <section class="gstage">
    <div class="noun-card ${wrong ? 'flash-bad' : ''}"><div class="noun">${wrong ? `<span class="g-${a}">${a}</span>` : ''}<span>${esc(w)}</span></div><div class="muted">${esc(th)}</div></div>
    <div class="arts">${['der','die','das'].map((x, i) => `<button class="opt a-${x}" type="button" data-act="blitz" data-v="${x}" ${G.lock ? 'disabled' : ''}><kbd>${i+1}</kbd>${x}</button>`).join('')}</div>
  </section>`);
}
function blitzAnswer(v){
  if(!G.run || G.id !== 'blitz' || G.lock) return;
  const [a, w] = blitzCur(); G.total++;
  if(v === a){ G.right++; G.combo++; G.maxCombo = Math.max(G.maxCombo, G.combo); G.score += 10 * blitzMult(); G.i++; sfx('ok'); blitzRender(); }
  else{ G.combo = 0; G.miss.push(a + ' ' + w); sfx('bad'); G.lock = true; blitzRender(true);
    later(() => { if(!G.run) return; G.lock = false; G.i++; blitzRender(); }, 750); }
}
function blitzEnd(){
  const r = {...G}; stopGame();
  const miss = [...new Set(r.miss)];
  gameEnd('blitz', r.score, `ถูก ${r.right}/${r.total} · คอมโบสูงสุด ${r.maxCombo}`,
    miss.length ? `<h3>คำที่ควรทบทวน</h3><div class="mistakes">${miss.slice(0, 12).map(m => { const [a, ...w] = m.split(' '); return `<div class="ex">${sayBtn(m)}<span class="de"><span class="g-${a}">${a}</span> ${esc(w.join(' '))}</span></div>`; }).join('')}</div>` : '');
}

/* =====================================================================
   2. MEMORY
   ===================================================================== */
const MEMORY_SETS = [
  {lv:'A1', de:'Artikel + Bedeutung', th:'คำนามพร้อม der/die/das ↔ ความหมาย', pairs:() => NOUNS.map(([a, w, th]) => [a + ' ' + w, th])},
  {lv:'A1', de:'Perfekt: Partizip II', th:'กริยา ↔ Partizip II', pairs:() => [['machen','gemacht'],['gehen','gegangen'],['essen','gegessen'],['trinken','getrunken'],['lesen','gelesen'],['schlafen','geschlafen'],['fahren','gefahren'],['kommen','gekommen'],['sehen','gesehen'],['schreiben','geschrieben'],['aufstehen','aufgestanden'],['besuchen','besucht'],['studieren','studiert'],['kaufen','gekauft']]},
  {lv:'A1', de:'Modalverben', th:'Modalverb ↔ ความหมาย', pairs:() => [['können','สามารถ'],['müssen','ต้อง'],['wollen','ต้องการ'],['dürfen','ได้รับอนุญาต'],['sollen','ควร'],['möchten','อยากจะ (สุภาพ)']]},
  {lv:'A2', de:'Komparativ', th:'คำคุณศัพท์ ↔ Komparativ', pairs:() => [['gut','besser'],['viel','mehr'],['gern','lieber'],['alt','älter'],['groß','größer'],['jung','jünger'],['hoch','höher'],['teuer','teurer'],['warm','wärmer'],['kurz','kürzer'],['schnell','schneller'],['klein','kleiner']]},
  {lv:'A2', de:'Präteritum: war, hatte, konnte', th:'ปัจจุบัน ↔ อดีต', pairs:() => [['ich bin','ich war'],['ich habe','ich hatte'],['ich kann','ich konnte'],['ich muss','ich musste'],['ich will','ich wollte'],['ich darf','ich durfte'],['du bist','du warst'],['wir haben','wir hatten'],['es gibt','es gab'],['er soll','er sollte']]},
  {lv:'A2', de:'Verb + Präposition', th:'กริยา ↔ บุพบทประจำตัว', pairs:() => [['warten','auf'],['denken','an'],['sich interessieren','für'],['Angst haben','vor'],['träumen','von'],['helfen','bei'],['sprechen','über'],['telefonieren','mit'],['fragen','nach'],['bitten','um']]},
  {lv:'B1', de:'Präteritum: starke Verben', th:'Infinitiv ↔ Präteritum', pairs:() => [['gehen','ging'],['kommen','kam'],['sehen','sah'],['geben','gab'],['nehmen','nahm'],['fahren','fuhr'],['schreiben','schrieb'],['finden','fand'],['stehen','stand'],['denken','dachte'],['bringen','brachte'],['wissen','wusste'],['essen','aß'],['trinken','trank']]},
  {lv:'B1', de:'Konnektoren', th:'คำเชื่อม ↔ ความหมาย', pairs:() => [['obwohl','ถึงแม้ว่า'],['trotzdem','ถึงอย่างนั้นก็ยัง'],['deshalb','ดังนั้น'],['denn','เพราะว่า'],['weder … noch','ไม่ทั้ง … และไม่'],['entweder … oder','ไม่ … ก็ …'],['sowohl … als auch','ทั้ง … และ'],['damit','เพื่อให้'],['nachdem','หลังจากที่'],['bevor','ก่อนที่']]},
  {lv:'B1', de:'Präpositionen mit Genitiv', th:'บุพบท ↔ ความหมาย', pairs:() => [['wegen','เพราะ'],['trotz','แม้ว่าจะมี'],['während','ระหว่าง'],['innerhalb','ภายใน'],['statt','แทนที่'],['außerhalb','ภายนอก']]},
  {lv:'B2', de:'n-Deklination', th:'Nominativ ↔ Akkusativ', pairs:() => [['der Kollege','den Kollegen'],['der Student','den Studenten'],['der Herr','den Herrn'],['der Kunde','den Kunden'],['der Präsident','den Präsidenten'],['der Junge','den Jungen'],['der Mensch','den Menschen'],['der Nachbar','den Nachbarn'],['der Journalist','den Journalisten'],['der Löwe','den Löwen']]},
  {lv:'B2', de:'Passiversatz: -bar / -lich', th:'kann … werden ↔ คำคุณศัพท์', pairs:() => [['kann gelesen werden','lesbar'],['kann getrunken werden','trinkbar'],['kann gelöst werden','lösbar'],['kann verstanden werden','verständlich'],['kann bezahlt werden','bezahlbar'],['kann erreicht werden','erreichbar'],['kann gegessen werden','essbar'],['kann benutzt werden','benutzbar']]},
  {lv:'B2', de:'Präpositionen mit Genitiv B2', th:'บุพบท ↔ ความหมาย', pairs:() => [['aufgrund','เนื่องจาก'],['infolge','อันเป็นผลจาก'],['angesichts','เมื่อพิจารณาถึง'],['anlässlich','เนื่องในโอกาส'],['bezüglich','เกี่ยวกับ'],['mithilfe','ด้วยความช่วยเหลือของ'],['zugunsten','เพื่อประโยชน์ของ'],['außerhalb','ภายนอก']]},
  {lv:'C1', de:'Verb → Nomen', th:'กริยา ↔ คำนาม (Nominalstil)', pairs:() => [['ankommen','die Ankunft'],['entscheiden','die Entscheidung'],['benutzen','die Benutzung'],['beginnen','der Beginn'],['verbessern','die Verbesserung'],['ausbrechen','der Ausbruch'],['studieren','das Studium'],['abfahren','die Abfahrt'],['untersuchen','die Untersuchung'],['wachsen','das Wachstum']]},
  {lv:'C1', de:'Nomen-Verb-Verbindungen', th:'คำนาม ↔ กริยาที่ใช้คู่กัน', pairs:() => [['eine Entscheidung','treffen'],['in Kraft','treten'],['zur Verfügung','stehen'],['Rücksicht','nehmen'],['zum Ausdruck','bringen'],['Kritik','üben'],['einen Antrag','stellen'],['Maßnahmen','ergreifen'],['eine Rolle','spielen'],['in Frage','kommen']]}
];
const memSets = () => MEMORY_SETS.filter(m => m.lv === LEVEL);
let MEM_PICK = 0;
function memoryIntro(){
  const sets = memSets(); if(MEM_PICK >= sets.length) MEM_PICK = 0;
  app.innerHTML = gameFrame('memory', introHTML('memory',
    P('Decke zwei Karten auf. Passen sie zusammen, bleiben sie offen. Finde alle 6 Paare mit möglichst wenigen Versuchen.',
      'เปิดการ์ดทีละ 2 ใบ ถ้าเป็นคู่กันการ์ดจะเปิดค้างไว้ หาให้ครบ 6 คู่โดยเปิดให้น้อยครั้งและเร็วที่สุด'),
    `<div class="pick"><span class="muted">เลือกชุดการ์ด:</span>${sets.map((m, i) => `<button type="button" class="chip-btn" data-act="mem-pick" data-k="${i}" aria-pressed="${i === MEM_PICK}">${esc(m.de)}<small>${esc(m.th)}</small></button>`).join('')}</div>`));
}
function memoryStart(){
  stopGame();
  const set = memSets()[MEM_PICK] || memSets()[0];
  const pairs = shuffle(set.pairs()).slice(0, 6);
  G = {id:'memory', set, cards:shuffle(pairs.flatMap((p, k) => [{t:p[0], k, open:false, done:false}, {t:p[1], k, open:false, done:false}])), first:-1, moves:0, found:0, secs:0, lock:false, run:true};
  memoryRender();
  G.timer = setInterval(() => { G.secs++; setTxt('g-secs', G.secs); }, 1000);
  onLeave = stopGame;
}
function memoryRender(){
  app.innerHTML = gameFrame('memory', `${gbar([['เวลา','g-secs',G.secs],['เปิด','g-moves',G.moves],['คู่','g-found',G.found + '/6']])}
  <section class="mgrid" aria-label="การ์ด">${G.cards.map((c, i) => `<button type="button" class="mcard ${c.open || c.done ? 'open' : ''} ${c.done ? 'done' : ''}" data-act="mflip" data-i="${i}" ${c.done ? 'disabled' : ''} aria-label="${c.open || c.done ? esc(c.t) : 'การ์ดคว่ำ'}"><span>${c.open || c.done ? esc(c.t) : '?'}</span></button>`).join('')}</section>
  <p class="muted" style="text-align:center">${esc(G.set.de)} · ${esc(G.set.th)}</p>`);
}
function memoryFlip(i){
  if(!G.run || G.id !== 'memory' || G.lock) return;
  const c = G.cards[i]; if(!c || c.open || c.done) return;
  c.open = true;
  if(G.first < 0){ G.first = i; sfx('pop'); memoryRender(); return; }
  const a = G.cards[G.first]; G.moves++;
  if(a.k === c.k){ a.done = c.done = true; a.open = c.open = false; G.first = -1; G.found++; sfx('ok'); memoryRender();
    if(G.found === 6) later(memoryEnd, 500); return; }
  G.lock = true; memoryRender(); sfx('bad');
  later(() => { a.open = c.open = false; G.first = -1; G.lock = false; memoryRender(); }, 950);
}
function memoryEnd(){
  const r = {...G}; stopGame();
  const score = Math.max(50, 600 - (r.moves - 6) * 20 - r.secs * 2);
  gameEnd('memory', score, `6 คู่ · เปิด ${r.moves} ครั้ง · ${r.secs} วินาที · ชุด ${r.set.de}`);
}

/* =====================================================================
   3. SATZ-RENNEN
   ===================================================================== */
function rennenPool(){
  const order = lv => byLevel(lv).flatMap(t => (t.pool || []).filter(q => q.kind === 'order'));
  let pool = order(LEVEL);
  for(let i = LVKEYS.indexOf(LEVEL) - 1; pool.length < 10 && i >= 0; i--) pool = pool.concat(order(LVKEYS[i]));
  return pool;
}
function rennenIntro(){
  app.innerHTML = gameFrame('rennen', introHTML('rennen',
    P('Bilde so viele richtige Sätze wie möglich in 90 Sekunden. Tippe die Wörter in der richtigen Reihenfolge. Du hast 3 Leben.',
      'เรียงประโยคให้ถูกให้ได้มากที่สุดใน 90 วินาที แตะคำตามลำดับ ประโยคยิ่งยาวยิ่งได้คะแนนมาก มีชีวิต 3 ครั้ง')));
}
function rennenStart(){
  stopGame();
  G = {id:'rennen', deck:shuffle(rennenPool()), i:0, time:90, lives:3, solved:0, score:0, run:true, show:null};
  rennenNext(true);
  G.timer = setInterval(() => { G.time--; setTxt('g-time', G.time); if(G.time <= 5 && G.time > 0) sfx('tick'); if(G.time <= 0) rennenEnd(); }, 1000);
  onLeave = stopGame;
}
function rennenNext(first){
  if(!first) G.i++;
  if(G.i >= G.deck.length){ G.deck = shuffle(G.deck); G.i = 0; }
  G.q = prepare({...G.deck[G.i]}); G.ord = newOrderState(G.q); G.show = null;
  rennenRender();
}
function rennenRender(){
  const q = G.q, built = G.ord.line.map(k => q.chunks[k]);
  const showing = G.show;
  app.innerHTML = gameFrame('rennen', `${gbar([['เวลา','g-time',G.time],['ชีวิต','g-lives','❤️'.repeat(G.lives) || '–'],['ประโยค','g-solved',G.solved],['คะแนน','g-score',G.score]])}
  <section class="qcard">
    <div class="prompt" style="font-family:var(--font-body)">${esc(q.tr)}</div>
    ${showing ? `<div class="fb bad"><div class="verdict">${IC.bad}<span>ยังไม่ถูก คำตอบที่ถูกคือ</span></div><div class="answer"><span class="de">${esc(joinChunks(q.o[0].split('|')) + q.end)}</span></div></div>`
      : `<div class="line" aria-label="ประโยคของคุณ">${built.length ? G.ord.line.map((k, j) => `<button class="tile" type="button" data-act="r-remove" data-k="${k}">${esc(j === 0 ? cap(q.chunks[k]) : q.chunks[k])}</button>`).join('') : '<span class="placeholder">แตะคำด้านล่างตามลำดับ</span>'}</div>
    <div class="bank">${G.ord.bank.map(k => `<button class="tile" type="button" data-act="r-add" data-k="${k}">${esc(q.chunks[k])}</button>`).join('')}</div>`}
  </section>`);
}
function rennenTile(add, k){
  if(!G.run || G.id !== 'rennen' || G.show) return;
  if(add){ G.ord.bank = G.ord.bank.filter(x => x !== k); G.ord.line.push(k); }
  else{ G.ord.line = G.ord.line.filter(x => x !== k); G.ord.bank.push(k); }
  if(!G.ord.bank.length){
    const built = joinChunks(G.ord.line.map(i => G.q.chunks[i])).toLowerCase();
    if(orderAnswers(G.q).includes(built)){ G.solved++; G.score += 10 * G.q.chunks.filter(c => c !== ',').length; sfx('ok'); rennenNext(); return; }
    G.lives--; sfx('bad'); G.show = true; rennenRender();
    later(() => { if(!G.run) return; if(G.lives <= 0) rennenEnd(); else rennenNext(); }, 1800);
    return;
  }
  rennenRender();
}
function rennenEnd(){
  const r = {...G}; stopGame();
  gameEnd('rennen', r.score, `${r.solved} ประโยค · ชีวิตเหลือ ${Math.max(0, r.lives)}`, '', {sent:r.solved});
}

/* =====================================================================
   4. FALLENDE WÖRTER
   ===================================================================== */
const REGEN_SETS = [
  {lv:'A1', de:'Tippe alle Nomen mit <b>die</b>.', th:'แตะเฉพาะคำนามที่ใช้ die', yes:() => NOUNS.filter(n => n[0] === 'die').map(n => n[1]), no:() => NOUNS.filter(n => n[0] !== 'die').map(n => n[1])},
  {lv:'A1', de:'Tippe alle Präpositionen mit <b>Dativ</b>.', th:'แตะเฉพาะบุพบทที่ตามด้วย Dativ', yes:() => ['aus','bei','mit','nach','seit','von','zu'], no:() => ['für','durch','ohne','gegen','um']},
  {lv:'A1', de:'Tippe alle <b>trennbaren</b> Verben.', th:'แตะเฉพาะกริยาแยกได้', yes:() => ['aufstehen','anrufen','einkaufen','fernsehen','mitkommen','abholen','ankommen','anfangen','aufräumen'], no:() => ['besuchen','verstehen','bezahlen','erklären','vergessen','beginnen','erzählen']},
  {lv:'A2', de:'Tippe alle Verben mit <b>Dativ</b>.', th:'แตะเฉพาะกริยาที่ใช้ Dativ', yes:() => ['helfen','danken','gefallen','gehören','schmecken','passen','gratulieren','antworten'], no:() => ['sehen','besuchen','fragen','kaufen','lieben','brauchen','finden']},
  {lv:'A2', de:'Tippe alle Verben mit Perfekt auf <b>sein</b>.', th:'แตะเฉพาะกริยาที่ใช้ sein ใน Perfekt', yes:() => ['gehen','fahren','kommen','fliegen','laufen','aufstehen','bleiben','sein','einschlafen','umziehen'], no:() => ['essen','trinken','schlafen','arbeiten','lesen','kaufen','lernen','spielen']},
  {lv:'A2', de:'Tippe alle Konnektoren mit <b>Verb am Ende</b>.', th:'แตะเฉพาะคำเชื่อมที่ทำให้กริยาไปอยู่ท้ายประโยค', yes:() => ['weil','dass','wenn','ob','als','obwohl','damit','nachdem'], no:() => ['denn','aber','und','oder','deshalb','trotzdem','sondern']},
  {lv:'B1', de:'Tippe alle Präpositionen mit <b>Genitiv</b>.', th:'แตะเฉพาะบุพบทที่ตามด้วย Genitiv', yes:() => ['wegen','trotz','während','innerhalb','statt','außerhalb'], no:() => ['mit','für','ohne','bei','gegen','seit']},
  {lv:'B1', de:'Tippe alle <b>Präteritum</b>-Formen.', th:'แตะเฉพาะกริยารูป Präteritum', yes:() => ['ging','kam','sah','fuhr','schrieb','fand','arbeitete','spielte','dachte','wusste'], no:() => ['gegangen','kommt','gesehen','fährt','schreibt','gefunden','spielt','gedacht']},
  {lv:'B1', de:'Tippe alle Konnektoren mit <b>Verb auf Position 2</b>.', th:'แตะเฉพาะคำเชื่อมที่ตามด้วยกริยาทันที (ตำแหน่ง 2)', yes:() => ['deshalb','trotzdem','dann','darum','deswegen','außerdem','sonst'], no:() => ['weil','obwohl','dass','wenn','damit','nachdem']},
  {lv:'B2', de:'Tippe alle Nomen der <b>n-Deklination</b>.', th:'แตะเฉพาะคำนามกลุ่ม n-Deklination', yes:() => ['Kollege','Student','Herr','Kunde','Präsident','Junge','Mensch','Nachbar','Journalist','Löwe','Zeuge','Praktikant'], no:() => ['Lehrer','Vater','Tisch','Freund','Arzt','Hund','Bruder','Onkel']},
  {lv:'B2', de:'Tippe alle Präpositionen mit <b>Genitiv</b>.', th:'แตะเฉพาะบุพบทที่ตามด้วย Genitiv', yes:() => ['aufgrund','infolge','angesichts','anlässlich','bezüglich','mithilfe','zugunsten','innerhalb'], no:() => ['mit','nach','aus','für','durch','gegenüber','seit','bei']},
  {lv:'C1', de:'Tippe alle <b>Modalpartikeln</b>.', th:'แตะเฉพาะ Modalpartikeln', yes:() => ['doch','ja','mal','denn','halt','eben','wohl','schon','etwa','bloß'], no:() => ['weil','dass','oder','wenn','sondern','obwohl','nachdem','damit']}
];
const regenSets = () => REGEN_SETS.filter(r => r.lv === LEVEL);
let REGEN_PICK = 0;
function regenIntro(){
  const sets = regenSets(); if(REGEN_PICK >= sets.length) REGEN_PICK = 0;
  app.innerHTML = gameFrame('regen', introHTML('regen',
    P('Wörter fallen von oben. Tippe nur die Wörter, die zur Regel passen. Falsch getippt = 1 Leben weniger. Du hast 60 Sekunden und 3 Leben.',
      'คำจะตกลงมาจากด้านบน แตะเฉพาะคำที่ตรงกับกฎ ถ้าแตะผิดเสียชีวิต 1 ครั้ง มีเวลา 60 วินาทีและชีวิต 3 ครั้ง ยิ่งเล่นนานคำยิ่งตกเร็ว'),
    `<div class="pick"><span class="muted">เลือกกฎ:</span>${sets.map((r, i) => `<button type="button" class="chip-btn" data-act="regen-pick" data-k="${i}" aria-pressed="${i === REGEN_PICK}">${r.de}<small>${esc(r.th)}</small></button>`).join('')}</div>`));
}
function regenStart(){
  stopGame();
  const set = regenSets()[REGEN_PICK] || regenSets()[0];
  G = {id:'regen', set, yes:set.yes(), no:set.no(), items:[], t:0, last:0, spawnAcc:0, lives:3, score:0, hits:0, wrong:0, missed:0, run:true, nextId:1};
  app.innerHTML = gameFrame('regen', `${gbar([['เวลา','g-time',60],['ชีวิต','g-lives','❤️❤️❤️'],['คะแนน','g-score',0]])}
    <div class="rule"><span class="de">${set.de}</span><span class="muted">${esc(set.th)}</span></div>
    <section class="rain" id="rain" aria-label="พื้นที่เกม"></section>`);
  onLeave = stopGame;
  G.raf = requestAnimationFrame(regenLoop);
}
function regenSpawn(stage){
  const W = stage.clientWidth, lanes = W < 480 ? 3 : 4;
  const free = [...Array(lanes).keys()].filter(l => !G.items.some(it => it.lane === l && it.y < 70));
  if(!free.length) return;
  const lane = pick(free), ok = Math.random() < .55;
  const word = pick(ok ? G.yes : G.no);
  const el = document.createElement('button');
  el.type = 'button'; el.className = 'fword'; el.textContent = word; el.dataset.act = 'regen-hit'; el.dataset.id = String(G.nextId);
  el.style.left = ((lane + .5) * 100 / lanes) + '%';
  stage.appendChild(el);
  G.items.push({id:G.nextId++, el, lane, ok, y:-44});
}
function regenLoop(ts){
  if(!G.run || G.id !== 'regen') return;
  const stage = document.getElementById('rain'); if(!stage){ stopGame(); return; }
  const dt = G.last ? Math.min(.05, (ts - G.last) / 1000) : 0; G.last = ts;
  G.t += dt;
  const left = Math.max(0, 60 - G.t); setTxt('g-time', Math.ceil(left));
  const speed = 55 + 1.4 * G.t, every = Math.max(.6, 1.15 - G.t * .009);
  G.spawnAcc += dt; if(G.spawnAcc >= every){ G.spawnAcc = 0; regenSpawn(stage); }
  const H = stage.clientHeight;
  for(const it of [...G.items]){
    it.y += speed * dt; it.el.style.transform = `translate(-50%, ${it.y}px)`;
    if(it.y > H){ if(it.ok) G.missed++; it.el.remove(); G.items = G.items.filter(x => x !== it); }
  }
  if(left <= 0 || G.lives <= 0){ regenEnd(); return; }
  G.raf = requestAnimationFrame(regenLoop);
}
function regenHit(id){
  if(!G.run || G.id !== 'regen') return;
  const it = G.items.find(x => x.id === id); if(!it) return;
  G.items = G.items.filter(x => x !== it);
  if(it.ok){ G.hits++; G.score += 10; sfx('ok'); it.el.classList.add('pop'); setTxt('g-score', G.score); }
  else{ G.wrong++; G.lives--; sfx('bad'); it.el.classList.add('bad'); setTxt('g-lives', '❤️'.repeat(Math.max(0, G.lives)) || '–'); }
  it.el.disabled = true;
  const el = it.el; setTimeout(() => el.remove(), 350);
}
function regenEnd(){
  const r = {...G}; stopGame();
  gameEnd('regen', r.score, `ถูก ${r.hits} คำ · แตะผิด ${r.wrong} · พลาด ${r.missed} · กฎ: ${r.set.de.replace(/<[^>]+>/g, '')}`,
    `<div class="rule"><span class="de">${r.set.de}</span><span class="th">คำที่ถูก: ${esc(r.yes.join(', '))}</span></div>`);
}

/* =====================================================================
   5. LEITER-QUIZ
   ===================================================================== */
function leiterQuestions(){
  const topics = byLevel(LEVEL), third = Math.ceil(topics.length / 3);
  const cands = ts => shuffle(ts.flatMap(t => (t.pool || t.gen()).filter(q => q.kind === 'mc' || q.kind === 'article').map(q => ({...q, topic:t.id}))));
  const buckets = [cands(topics.slice(0, third)), cands(topics.slice(third, 2 * third)), cands(topics.slice(2 * third))];
  const out = [];
  buckets.forEach((b, i) => { const need = 5; out.push(...b.slice(0, need)); });
  const rest = shuffle(buckets.flatMap(b => b.slice(5)));
  while(out.length < 15 && rest.length) out.push(rest.shift());
  return out.slice(0, 15).map(q => q.kind === 'article' ? {...q, opts:['der','die','das']} : prepare({...q}));
}
function leiterIntro(){
  app.innerHTML = gameFrame('leiter', introHTML('leiter',
    P('15 Fragen, jede Stufe etwas schwerer. Eine falsche Antwort beendet das Spiel. Die Stufen 5 und 10 sind sicher: Diese Punkte behältst du. Du hast zwei Joker: 50:50 und einen Thai-Hinweis.',
      'คำถาม 15 ขั้น ยากขึ้นทีละขั้น ตอบผิดเกมจบทันที แต่ขั้นที่ 5 และ 10 เป็นขั้นปลอดภัย จะได้คะแนนขั้นนั้นแน่นอน มีตัวช่วย 2 อย่าง: 50:50 และคำใบ้ภาษาไทย')));
}
function leiterStart(){
  stopGame();
  G = {id:'leiter', qs:leiterQuestions(), step:0, fifty:false, hint:false, hide:[], showHint:false, answered:null, run:true, used:0};
  onLeave = stopGame;
  leiterRender();
}
function leiterRender(){
  const q = G.qs[G.step], ans = G.answered;
  const prompt = q.kind === 'article' ? `<span>${ans ? `<span class="g-${q.a}">${q.a}</span> ` : '___ '}${esc(q.w)}</span>`
    : esc(q.s).replace(/___/g, () => ans ? `<span class="fill">${esc(q.a)}</span>` : '<span class="blank"></span>');
  const ladder = Array.from({length:15}, (_, i) => `<span class="lstep ${i < G.step ? 'done' : ''} ${i === G.step ? 'now' : ''} ${i === 4 || i === 9 ? 'safe' : ''}">${i + 1}</span>`).join('');
  app.innerHTML = gameFrame('leiter', `
  <div class="ladder" aria-label="ขั้นที่ ${G.step + 1} จาก 15">${ladder}</div>
  <div class="jokers">
    <button class="btn" type="button" data-act="l-fifty" ${G.fifty || ans ? 'disabled' : ''}>50:50</button>
    <button class="btn" type="button" data-act="l-hint" ${G.hint || ans ? 'disabled' : ''}>💡 คำใบ้ภาษาไทย</button>
    <span class="muted">ขั้นปลอดภัย: 5 และ 10</span>
  </div>
  <section class="qcard">
    <div class="task">ขั้นที่ ${G.step + 1} · Stufe ${G.step + 1}</div>
    <div><div class="prompt">${prompt}</div>
    ${G.showHint ? `<div class="prompt-sub"><span class="hint">${esc(q.hint || '')}</span><span class="tr">${esc(q.tr || '')}</span></div>` : ''}</div>
    <div class="opts" ${q.opts.some(o => o.length > 22) ? 'style="grid-template-columns:1fr"' : ''}>${q.opts.map((o, i) => {
      if(G.hide.includes(o)) return `<button class="opt dim" type="button" disabled><span>–</span></button>`;
      let c = 'opt'; if(ans){ if(o === q.a) c += ' correct'; else if(o === ans) c += ' wrong'; else c += ' dim'; }
      return `<button class="${c}" type="button" data-act="l-pick" data-v="${esc(o)}" ${ans ? 'disabled' : ''}><kbd>${i + 1}</kbd><span>${esc(o)}</span></button>`; }).join('')}</div>
    ${ans ? `<div class="fb ${ans === q.a ? 'ok' : 'bad'}"><div class="verdict">${ans === q.a ? IC.ok : IC.bad}<span>${ans === q.a ? (G.step === 14 ? 'สุดยอด! ไต่ถึงยอดบันไดแล้ว · Gipfel erreicht!' : 'ถูกต้อง! Richtig!') : 'ยังไม่ถูก เกมจบแล้ว'}</span></div>
      <div class="why">${whyHTML(q.why)}</div></div>
      <div class="row-actions"><span></span><button class="btn primary" id="nextBtn" type="button" data-act="l-next">${ans === q.a && G.step < 14 ? 'ขั้นต่อไป' : 'ดูผล'} ${IC.next}</button></div>` : ''}
  </section>`);
  if(ans){ const b = $('#nextBtn'); if(b) b.focus(); }
}
function leiterPick(v){
  if(!G.run || G.id !== 'leiter' || G.answered) return;
  G.answered = v; sfx(v === G.qs[G.step].a ? 'ok' : 'bad'); leiterRender();
}
function leiterNext(){
  if(!G.run || G.id !== 'leiter' || !G.answered) return;
  const ok = G.answered === G.qs[G.step].a;
  if(ok && G.step < 14){ G.step++; G.answered = null; G.hide = []; G.showHint = false; leiterRender(); return; }
  const reached = ok ? 15 : G.step, safe = ok ? 15 : reached >= 10 ? 10 : reached >= 5 ? 5 : 0;
  const r = {...G}; stopGame();
  gameEnd('leiter', safe, `ตอบถูก ${reached} ขั้น · ได้คะแนนขั้น ${safe} · ใช้ตัวช่วย ${r.used}`);
}
function leiterFifty(){
  if(!G.run || G.fifty || G.answered) return;
  const q = G.qs[G.step]; G.fifty = true; G.used++;
  G.hide = shuffle(q.opts.filter(o => o !== q.a)).slice(0, q.opts.length >= 4 ? 2 : 1);
  leiterRender();
}
function leiterHint(){ if(!G.run || G.hint || G.answered) return; G.hint = true; G.used++; G.showHint = true; leiterRender(); }

/* =====================================================================
   ROUTES, ACTIONS, KEYS
   ===================================================================== */
Object.assign(GAME_ROUTES, {
  spiele: renderHub, karte: renderMap,
  heute: () => startQuiz('daily'),
  blitz: blitzIntro, memory: memoryIntro, rennen: rennenIntro, regen: regenIntro, leiter: leiterIntro
});
const STARTERS = {blitz:blitzStart, memory:memoryStart, rennen:rennenStart, regen:regenStart, leiter:leiterStart};
Object.assign(GACT, {
  gstart: el => { S = null; STARTERS[el.dataset.g](); window.scrollTo(0, 0); },
  gsound: el => { SOUND = !SOUND; store.set('gt-sound', SOUND); el.setAttribute('aria-pressed', String(SOUND)); el.textContent = SOUND ? '🔊 เสียงเปิด' : '🔇 เสียงปิด'; if(SOUND) sfx('pop'); },
  'hub-lv': el => { LEVEL = el.dataset.lv; store.set('gt-level', LEVEL); renderHub(); },
  'map-lv': el => { LEVEL = el.dataset.lv; store.set('gt-level', LEVEL); renderMap(); },
  'map-go': el => { if(el.dataset.open === '1') go(el.dataset.id); else toast('ทำบทก่อนหน้าให้ได้อย่างน้อย 1 ดาว (40%) เพื่อเปิดเมืองนี้'); },
  'mem-pick': el => { MEM_PICK = +el.dataset.k; memoryIntro(); },
  'regen-pick': el => { REGEN_PICK = +el.dataset.k; regenIntro(); },
  blitz: el => blitzAnswer(el.dataset.v),
  mflip: el => memoryFlip(+el.dataset.i),
  'r-add': el => rennenTile(true, +el.dataset.k),
  'r-remove': el => rennenTile(false, +el.dataset.k),
  'regen-hit': el => regenHit(+el.dataset.id),
  'l-pick': el => leiterPick(el.dataset.v),
  'l-next': () => leiterNext(),
  'l-fifty': () => leiterFifty(),
  'l-hint': () => leiterHint()
});
/* regen words: react on pointerdown (faster than click on phones) */
app.addEventListener('pointerdown', e => { const el = e.target.closest('.fword'); if(el && !el.disabled){ e.preventDefault(); regenHit(+el.dataset.id); } });
document.addEventListener('keydown', e => {
  if(!G.run || e.target.tagName === 'INPUT') return;
  if(G.id === 'blitz' && /^[1-3]$/.test(e.key)) blitzAnswer(['der','die','das'][+e.key - 1]);
  if(G.id === 'leiter'){
    if(!G.answered && /^[1-4]$/.test(e.key)){ const o = G.qs[G.step].opts[+e.key - 1]; if(o && !G.hide.includes(o)) leiterPick(o); }
    else if(G.answered && e.key === 'Enter' && e.target.tagName !== 'BUTTON'){ e.preventDefault(); leiterNext(); }
  }
});
