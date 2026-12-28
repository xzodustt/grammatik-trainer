
/* =====================================================================
   GAMES & MOTIVATION  (bright arcade "game mode")
   Tagesaufgabe · Lernkarte · Artikel-Blitz · Memory · Satz-Rennen ·
   Fallende Wörter · Leiter-Quiz · Abzeichen
   ===================================================================== */
const GAMES = [
  {id:'heute',  icon:'📅', de:'Tagesaufgabe',    th:'ภารกิจประจำวัน',    desc:'5 ข้อต่อวัน ทำทุกวันเพื่อสะสมสตรีค 🔥', lv:true},
  {id:'karte',  icon:'🗺️', de:'Lernkarte',       th:'แผนที่การเรียน',     desc:'เดินทางผ่านเมืองในเยอรมนี ทีละบท', lv:true},
  {id:'blitz',  icon:'⚡', de:'Artikel-Blitz',   th:'der die das สายฟ้า', desc:'60 วินาที เลือก der / die / das ให้เร็วที่สุด', lv:false},
  {id:'memory', icon:'🧠', de:'Memory',          th:'จับคู่การ์ด',         desc:'พลิกการ์ดหาคู่ที่ตรงกัน', lv:true},
  {id:'rennen', icon:'🏁', de:'Satz-Rennen',     th:'แข่งเรียงประโยค',     desc:'เรียงประโยคให้รถวิ่งถึงเส้นชัยใน 90 วินาที', lv:true},
  {id:'regen',  icon:'🌧️', de:'Fallende Wörter', th:'จับคำที่ตกลงมา',      desc:'แตะเฉพาะคำที่ตรงกับกฎ ก่อนตกถึงพื้น', lv:true},
  {id:'leiter', icon:'⛰️', de:'Leiter-Quiz',     th:'ปีนเขา 15 ขั้น',      desc:'คำถามยากขึ้นทีละขั้น มีตัวช่วย 2 อย่าง', lv:true}
];
const GM = id => GAMES.find(g => g.id === id);
const STAR_T = {blitz:[150,350,600], memory:[300,420,520], rennen:[100,250,400], regen:[80,160,240], leiter:[5,10,15]};
const starCount = (id, s) => (STAR_T[id] || []).filter(t => s >= t).length;
const RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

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

/* ---------- "recently seen" memory: fresh questions first ---------- */
const qKey = q => ((q.s || q.w || (q.o && q.o[0]) || '') + '|' + (q.tr || '')).slice(0, 120);
function freshFirst(game, list, keyFn){
  const seen = (store.get('gt-seen', {}) || {})[game] || [];
  const rank = x => seen.indexOf(keyFn(x));
  const sh = shuffle(list);
  return sh.filter(x => rank(x) < 0).concat(sh.filter(x => rank(x) >= 0).sort((a, b) => rank(a) - rank(b)));
}
function markSeen(game, keys){
  if(!keys || !keys.length) return;
  const all = store.get('gt-seen', {}) || {};
  all[game] = (all[game] || []).filter(k => !keys.includes(k)).concat(keys).slice(-80);
  store.set('gt-seen', all);
}

/* ---------- sound effects (Web Audio, no files) ---------- */
let SOUND = store.get('gt-sound', true);
let actx = null;
function sfx(kind){
  if(!SOUND) return;
  try{
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if(actx.state === 'suspended') actx.resume();
    const notes = {ok:[[660,0,.08],[880,.07,.12]], bad:[[196,0,.22]], end:[[523,0,.12],[659,.12,.12],[784,.24,.28]],
      tick:[[1100,0,.03]], pop:[[740,0,.06]], go:[[880,0,.1],[1175,.1,.2]], combo:[[784,0,.07],[988,.07,.07],[1319,.14,.16]]}[kind] || [];
    const t0 = actx.currentTime;
    for(const [f, dt, dur] of notes){
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = kind === 'bad' ? 'triangle' : 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t0 + dt); g.gain.exponentialRampToValueAtTime(.16, t0 + dt + .01); g.gain.exponentialRampToValueAtTime(.0001, t0 + dt + dur);
      o.connect(g); g.connect(actx.destination); o.start(t0 + dt); o.stop(t0 + dt + dur + .03);
    }
  }catch(e){}
}

/* =====================================================================
   ARENA: full-screen game mode
   ===================================================================== */
let G = {};
function stopGame(){
  if(G.timer) clearInterval(G.timer);
  if(G.raf) cancelAnimationFrame(G.raf);
  if(G.timeouts) G.timeouts.forEach(clearTimeout);
  G = {};
}
function later(fn, ms){ const t = setTimeout(fn, ms); (G.timeouts = G.timeouts || []).push(t); return t; }
function leaveArena(){ stopGame(); document.body.classList.remove('game-mode'); }
function setHTML(id, h){ const el = document.getElementById(id); if(el) el.innerHTML = h; }
function setTxt(id, v){ const el = document.getElementById(id); if(el) el.textContent = v; }

/* the arena frame: top bar, HUD, body, overlay, effects layer */
function arena(id, hud, body){
  const g = GM(id);
  document.body.classList.add('game-mode');
  onLeave = leaveArena;
  app.innerHTML = `<div class="arena" data-game="${id}">
    <div class="arena-in">
      <div class="arena-top">
        <button class="a-btn" type="button" data-act="a-exit" aria-label="ออกจากเกม">✕</button>
        <div class="a-title"><span aria-hidden="true">${g.icon}</span>${g.de}${g.lv ? `<small>${LEVEL}</small>` : ''}</div>
        <button class="a-btn" type="button" data-act="gsound" aria-label="เปิด/ปิดเสียง">${SOUND ? '🔊' : '🔇'}</button>
        ${hud ? '<button class="a-btn" type="button" data-act="a-pause" aria-label="หยุดชั่วคราว">⏸</button>' : ''}
      </div>
      ${hud || ''}
      <div class="a-body" id="a-body">${body}</div>
    </div>
    <div class="overlay" id="ov" hidden></div>
    <div class="fx" id="fx" aria-hidden="true"></div>
  </div>`;
  window.scrollTo(0, 0);
}
const hudTimer = sec => `<div class="hud-timer"><div class="ht-track"><div class="ht-bar" id="h-bar"></div></div><b id="h-time">${sec}</b></div>`;
const hudStat = (label, id, val) => `<div class="hud-stat"><small>${label}</small><b id="${id}">${val}</b></div>`;
const hearts = n => '<span class="heart">❤️</span>'.repeat(Math.max(0, n)) + '<span class="heart lost">🤍</span>'.repeat(Math.max(0, 3 - n));
const hudLives = n => `<div class="hud-stat"><small>ชีวิต</small><b id="h-lives" class="lives">${hearts(n)}</b></div>`;
const hud = (timer, ...stats) => `<div class="hud">${timer || ''}<div class="hud-stats">${stats.join('')}</div></div>`;

/* clock: counts down (or up), pauses, freezes during "wrong answer" feedback */
function startClock(totalSec, onEnd, countUp){
  G.total = totalSec * 1000; G.left = G.total; G.elapsed = 0; G.freezeUntil = 0; G.lastTick = 0;
  let last = performance.now();
  G.timer = setInterval(() => {
    const now = performance.now(), dt = now - last; last = now;
    if(G.paused || now < G.freezeUntil) return;
    if(countUp){ G.elapsed += dt; setTxt('h-time', Math.floor(G.elapsed / 1000)); return; }
    G.left = Math.max(0, G.left - dt); drawClock();
    if(G.left <= 0) onEnd();
  }, 100);
}
function drawClock(){
  const s = Math.ceil(G.left / 1000); setTxt('h-time', s);
  const bar = document.getElementById('h-bar');
  if(bar){ bar.style.width = (G.left / G.total * 100) + '%'; bar.classList.toggle('low', s <= 10); }
  if(s <= 5 && s > 0 && s !== G.lastTick){ G.lastTick = s; sfx('tick'); }
}
const freeze = ms => { G.freezeUntil = Math.max(G.freezeUntil || 0, performance.now() + ms); };

/* overlay: countdown, pause */
function showOverlay(html){ const ov = document.getElementById('ov'); if(ov){ ov.innerHTML = html; ov.hidden = false; } }
function hideOverlay(){ const ov = document.getElementById('ov'); if(ov){ ov.hidden = true; ov.innerHTML = ''; } }
function countdown(then){
  G.paused = true;
  const seq = ['3', '2', '1', 'Los!']; let i = 0;
  showOverlay(`<div class="cd pop" id="cd">3</div>`); sfx('tick');
  const step = () => {
    i++;
    if(i < seq.length){
      const el = document.getElementById('cd');
      if(el){ el.textContent = seq[i]; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
      sfx(i === 3 ? 'go' : 'tick'); later(step, i === 3 ? 450 : 600);
    } else { hideOverlay(); G.paused = false; if(then) then(); }
  };
  later(step, 600);
}
function pauseGame(){
  if(!G.run || G.paused) return;
  G.paused = true;
  showOverlay(`<div class="ov-card"><div class="ov-icon">⏸</div><h2>Pause</h2><p>หยุดชั่วคราว เวลาไม่เดิน</p>
    <button class="arc-btn cta" type="button" data-act="a-resume">▶ เล่นต่อ · Weiter</button>
    <button class="arc-btn ghost" type="button" data-act="a-exit">ออกจากเกม</button></div>`);
}
function resumeGame(){ if(!G.run) return; hideOverlay(); G.paused = false; G.last = 0; }
document.addEventListener('visibilitychange', () => { if(document.hidden && G.run && !G.paused) pauseGame(); });

/* ---------- effects (never block taps, never cost time) ---------- */
function fxLayer(){ return document.getElementById('fx'); }
function floatText(text, el, cls = 'good'){
  const fx = fxLayer(); if(!fx || !el) return;
  const r = el.getBoundingClientRect(), s = document.createElement('span'), down = cls.includes('down');
  s.className = 'float ' + cls; s.textContent = text;
  s.style.left = (r.left + r.width / 2) + 'px'; s.style.top = (down ? r.bottom - 18 : r.top + Math.min(r.height * .4, 30)) + 'px';
  fx.appendChild(s); setTimeout(() => s.remove(), 950);
}
function burst(el, colors = ['#ffd23f','#ff6b6b','#4de1c1','#3a86ff','#fff']){
  const fx = fxLayer(); if(!fx || !el || RM) return;
  const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  for(let i = 0; i < 10; i++){
    const p = document.createElement('i'), a = (i / 10) * Math.PI * 2, d = 40 + Math.random() * 30;
    p.className = 'spark'; p.style.left = cx + 'px'; p.style.top = cy + 'px'; p.style.background = colors[i % colors.length];
    p.style.setProperty('--dx', Math.cos(a) * d + 'px'); p.style.setProperty('--dy', Math.sin(a) * d + 'px');
    fx.appendChild(p); setTimeout(() => p.remove(), 650);
  }
}
/* anchor = an element outside the play area (the score row; the mountain in Leiter),
   so the praise never covers the next word or the buttons */
function comboPop(text, anchor, below = false){
  const fx = fxLayer(); if(!fx) return;
  const s = document.createElement('div'); s.className = 'combo-pop'; s.textContent = text;
  const a = anchor && document.querySelector(anchor);
  if(a){ const r = a.getBoundingClientRect(); s.classList.add('at'); s.style.left = (r.left + r.width / 2) + 'px'; s.style.top = (below ? r.bottom + 34 : r.top + r.height / 2) + 'px'; }
  fx.appendChild(s); setTimeout(() => s.remove(), 1100); sfx('combo');
}
function confetti(n = 80){
  const fx = fxLayer(); if(!fx || RM) return;
  const colors = ['#ffd23f','#ff6b6b','#4de1c1','#3a86ff','#b388ff','#06c48a'];
  for(let i = 0; i < n; i++){
    const c = document.createElement('i'); c.className = 'confetti';
    c.style.left = Math.random() * 100 + 'vw'; c.style.background = colors[i % colors.length];
    c.style.animationDelay = (Math.random() * .6) + 's'; c.style.animationDuration = (1.8 + Math.random() * 1.4) + 's';
    c.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg'); c.style.setProperty('--drift', (Math.random() * 120 - 60) + 'px');
    fx.appendChild(c); setTimeout(() => c.remove(), 3600);
  }
}
function pulse(el, cls){ if(!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), 600); }
function setScore(v){
  const el = document.getElementById('h-score'); G.score = v; if(!el) return;
  const from = +el.textContent || 0;
  if(RM || v - from < 3){ el.textContent = v; return; }
  const t0 = performance.now();
  const step = t => { const k = Math.min(1, (t - t0) / 280); el.textContent = Math.round(from + (v - from) * k); if(k < 1 && G.score === v) requestAnimationFrame(step); };
  requestAnimationFrame(step); pulse(el.closest('.hud-stat'), 'bump');
}
const PRAISE = ['Super!', 'Toll!', 'Wahnsinn!', 'Unschlagbar!'];
const praise = n => PRAISE[Math.min(PRAISE.length - 1, n)];

/* ---------- intro + end screens ---------- */
function starsHTML(n, big){ return `<div class="stars3 ${big ? 'big' : ''}">${[0,1,2].map(i => `<span class="${i < n ? 'on' : ''}" style="animation-delay:${.25 + i * .25}s">★</span>`).join('')}</div>`; }
function introScreen(id, rules, extra = ''){
  stopGame();
  const g = GM(id), s = GSTATS[id];
  arena(id, '', `<section class="a-card intro">
    <div class="intro-icon" aria-hidden="true">${g.icon}</div>
    <h2>${g.de}</h2><div class="intro-th">${g.th}${g.lv ? ` · ระดับ ${LEVEL}` : ''}</div>
    <div class="intro-rules">${rules}</div>
    ${extra}
    <div class="intro-best">${s ? `🏆 สถิติสูงสุด <b>${s.best}</b> ${starsHTML(starCount(id, s.best))}<span>เล่นแล้ว ${s.plays} ครั้ง</span>` : 'ยังไม่เคยเล่น ลองดูเลย!'}</div>
    <button class="arc-btn cta big" type="button" data-act="gstart" data-g="${id}">▶ เริ่มเล่น · Los geht's!</button>
  </section>`);
}
function gameEnd(id, score, detail, extraHTML = '', extra = null, title = 'Zeit um!'){
  const prev = GSTATS[id] ? GSTATS[id].plays : 0;
  const isBest = saveGame(id, score, extra), g = GM(id), stars = starCount(id, score);
  queueRow({type:'เกม', level: g.lv ? LEVEL : '', topic:g.de, pct:score, score:'', n:'', t:Date.now(), note:detail});
  sfx('end');
  stopGame();
  arena(id, '', `
  ${SHEET_URL && !(ME && ME.name) ? `<div class="a-card">${nameFormHTML(true)}</div>` : ''}
  <section class="a-card end">
    <h2 class="end-title">${title}</h2>
    ${starsHTML(stars, true)}
    <div class="end-score"><b id="end-score">0</b><small>คะแนน · Punkte</small></div>
    ${isBest && prev > 0 ? '<div class="record">🏆 สถิติใหม่! · Neuer Rekord!</div>' : ''}
    <p class="end-detail">${esc(detail)}</p>
    <div class="end-actions">
      <button class="arc-btn cta big" type="button" data-act="gstart" data-g="${id}">↻ เล่นอีกครั้ง · Nochmal</button>
      <button class="arc-btn ghost" type="button" data-act="go" data-h="spiele">เกมทั้งหมด</button>
    </div>
  </section>
  ${extraHTML ? `<section class="a-card">${extraHTML}</section>` : ''}`);
  const el = document.getElementById('end-score'), t0 = performance.now();
  const step = t => { const k = Math.min(1, (t - t0) / 900); if(el) el.textContent = Math.round(score * (1 - Math.pow(1 - k, 3))); if(k < 1) requestAnimationFrame(step); };
  if(RM){ if(el) el.textContent = score; } else requestAnimationFrame(step);
  if(isBest && prev > 0) setTimeout(() => confetti(), 300);
  else if(stars === 3) setTimeout(() => confetti(50), 300);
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
let DAILY_EXTRA = false;
/* first round of the day: the same 5 questions for the whole class (own order per student).
   Later rounds the same day: a new random set as extra practice. */
function dailyQuestions(){
  DAILY_EXTRA = dailyState().doneToday;
  let qs;
  if(DAILY_EXTRA) qs = shuffle(byLevel(LEVEL)).slice(0, 5).map(t => ({...genFor(t)[0], topic:t.id}));
  else{
    const orig = Math.random; Math.random = seeded(todayStr() + '|' + LEVEL);
    try{ qs = shuffle(byLevel(LEVEL)).slice(0, 5).map(t => ({...genFor(t)[0], topic:t.id})); }
    finally{ Math.random = orig; }
  }
  return shuffle(qs);
}
function dailyTitle(){ return (DAILY_EXTRA ? 'Extra-Runde ' : 'Tagesaufgabe ') + LEVEL; }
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
  queueRow({type:'เกม', level:LEVEL, topic:'Tagesaufgabe', pct, score:'', n:'', t:Date.now(),
    note:`ถูก ${score}/${n}` + (first ? '' : DAILY_EXTRA ? ' · ชุดเสริม' : ' · ทำซ้ำ'), streak:d.streak});
  return `<div class="streak-big">🔥 ${d.streak} <small>วันติดต่อกัน</small></div>
    <p class="muted">${first ? 'ทำภารกิจวันนี้สำเร็จ! กลับมาพรุ่งนี้เพื่อต่อสตรีค · Bis morgen!' : 'ชุดเสริมไม่นับสตรีค สตรีคนับวันละครั้ง · กดทำอีกครั้งเพื่อรับชุดใหม่'}</p>`;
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
  {id:'leiter', icon:'⛰️', de:'Gipfel',         th:'ปีน Leiter-Quiz ครบ 15 ขั้น', ok:s => s.g('leiter').best >= 15}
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
  if(fresh.length){ const b = BADGES.find(x => x.id === fresh[0]); setTimeout(() => toast(`ได้รับเหรียญใหม่! ${b.icon} ${b.de} · ${b.th}` + (fresh.length > 1 ? ` (+${fresh.length - 1})` : ''), 5000), 600); }
}
function badgesHTML(){
  const got = earnedBadges();
  return `<div class="badges">${BADGES.map(b => `<div class="badge ${got.includes(b.id) ? 'got' : ''}" title="${esc(b.th)}">
    <span class="bi-icon" aria-hidden="true">${b.icon}</span><b>${b.de}</b><small>${b.th}</small>${got.includes(b.id) ? '' : '<span class="lock">ยังไม่ได้รับ</span>'}</div>`).join('')}</div>`;
}

/* =====================================================================
   HOME STRIP + HUB
   ===================================================================== */
function levelSwitch(act){
  return `<div class="lvswitch" role="group" aria-label="ระดับ">${LVKEYS.map(k => `<button type="button" data-act="${act}" data-lv="${k}" aria-pressed="${k===LEVEL}">${k}</button>`).join('')}</div>`;
}
function homeGamesHTML(){
  const d = dailyState(), nb = earnedBadges().length;
  return `<section class="gstrip" aria-label="เกมและภารกิจ">
    <div class="daily-card">
      <div class="dc-text"><span class="de">📅 Tagesaufgabe ${LEVEL}</span><span>${d.doneToday ? 'ทำภารกิจวันนี้แล้ว ✓ ฝึกชุดเสริมได้' : '5 ข้อสำหรับวันนี้ ใช้เวลาประมาณ 3 นาที'}</span></div>
      <div class="streak" title="สตรีค: จำนวนวันที่ทำภารกิจติดต่อกัน">🔥 <b>${d.current}</b> วัน</div>
      <button class="btn primary" type="button" data-act="go" data-h="heute">${d.doneToday ? 'ฝึกชุดเสริม' : 'เริ่มภารกิจ'}</button>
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
  <div class="crumb"><button class="btn ghost" type="button" data-act="go" data-h="">${IC.back} หน้าหลัก</button></div>
  <section class="hero"><h2>เกมและภารกิจ · Spiele</h2><p>ฝึกไวยากรณ์แบบสนุก ๆ ทุกเกมใช้เนื้อหาของระดับที่เลือก ผลจะส่งให้ครูอัตโนมัติ</p></section>
  <div class="row-actions" style="justify-content:flex-start"><span class="muted">ระดับ:</span>${levelSwitch('hub-lv')}</div>
  <section class="gtiles" aria-label="เกม">
    ${GAMES.map(g => { const s = GSTATS[g.id]; const d = g.id === 'heute' ? dailyState() : null;
      const info = d ? `🔥 ${d.current} วัน · ${d.doneToday ? 'วันนี้ทำแล้ว ✓' : 'วันนี้ยังไม่ได้ทำ'}`
        : g.id === 'karte' ? `${byLevel(LEVEL).filter(t => PROG[t.id] && PROG[t.id].best >= 40).length}/${byLevel(LEVEL).length} เมือง`
        : s ? `🏆 ${s.best}` : 'ใหม่!';
      return `<button class="gtile" type="button" data-game="${g.id}" data-act="go" data-h="${g.id}">
        <span class="tile-icon" aria-hidden="true">${g.icon}</span>
        <b>${g.de}</b><span class="tile-th">${g.th}</span>
        <span class="tile-info">${info}${s && STAR_T[g.id] ? ' ' + '★'.repeat(starCount(g.id, s.best)) : ''}</span>
      </button>`; }).join('')}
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
  introScreen('blitz', P('Ein Nomen erscheint. Tippe so schnell wie möglich auf <b>der</b>, <b>die</b> oder <b>das</b>. 60 Sekunden. 5 richtige Antworten hintereinander = mehr Punkte (×2, ×3, ×4).',
    'คำนามจะปรากฏขึ้น แตะ <b>der</b>, <b>die</b> หรือ <b>das</b> ให้เร็วที่สุดใน 60 วินาที ตอบถูกติดกัน 5 ข้อ คะแนนคูณ ×2, ×3, ×4 · ตอบผิดเวลาจะหยุดระหว่างดูคำตอบ'));
}
function blitzStart(){
  stopGame();
  G = {id:'blitz', score:0, combo:0, maxCombo:0, right:0, tries:0, miss:[], deck:freshFirst('blitz', NOUNS, n => n[1]), i:0, lock:false, run:true, shown:[]};
  arena('blitz', hud(hudTimer(60), hudStat('คะแนน','h-score',0), hudStat('คอมโบ','h-combo','×1'), hudStat('ถูก','h-right',0)),
    `<div class="bz-card" id="bz-card"><div class="bz-noun" id="bz-noun"></div><div class="bz-th" id="bz-th"></div></div>
     <div class="bz-btns">${['der','die','das'].map((x, i) => `<button class="arc-btn art art-${x}" type="button" data-act="blitz" data-v="${x}"><small>${i + 1}</small>${x}</button>`).join('')}</div>
     <p class="a-hint">ตอบถูกติดกัน 5 ข้อ คะแนนคูณเพิ่ม</p>`);
  blitzShow(false);
  countdown(() => startClock(60, blitzEnd));
}
function blitzCur(){ if(G.i >= G.deck.length){ G.deck = shuffle(NOUNS); G.i = 0; } return G.deck[G.i]; }
function blitzShow(anim = true){
  const [, w, th] = blitzCur(); G.shown.push(w);
  setHTML('bz-noun', esc(w)); setTxt('bz-th', th);
  if(anim) pulse(document.getElementById('bz-card'), 'slide');
}
function blitzAnswer(v, btn){
  if(!G.run || G.id !== 'blitz' || G.lock || G.paused) return;
  const [a, w] = blitzCur(); G.tries++;
  btn = btn || document.querySelector(`.bz-btns [data-v="${v}"]`);
  if(v === a){
    G.right++; G.combo++; G.maxCombo = Math.max(G.maxCombo, G.combo);
    const pts = 10 * blitzMult();
    setScore(G.score + pts); setTxt('h-right', G.right); setTxt('h-combo', '×' + blitzMult());
    floatText('+' + pts, btn, 'good down'); pulse(btn, 'hit'); burst(btn); sfx('ok');
    if(G.combo % 5 === 0){ comboPop(praise(G.combo / 5 - 1) + ' ×' + blitzMult(), '.hud-stats'); pulse(document.getElementById('h-combo')?.parentElement, 'flash'); }
    G.i++; blitzShow();
  } else {
    G.combo = 0; setTxt('h-combo', '×1'); G.miss.push(a + ' ' + w); sfx('bad');
    G.lock = true; freeze(950);
    setHTML('bz-noun', `<span class="g-${a}">${a}</span> ${esc(w)}`);
    pulse(document.getElementById('bz-card'), 'shake'); pulse(btn, 'miss');
    const right = document.querySelector(`.bz-btns [data-v="${a}"]`); if(right) pulse(right, 'reveal');
    later(() => { if(!G.run) return; G.lock = false; G.i++; blitzShow(); }, 900);
  }
}
function blitzEnd(){
  if(!G.run) return;
  const r = {...G}; G.run = false;
  markSeen('blitz', r.shown);
  const miss = [...new Set(r.miss)];
  gameEnd('blitz', r.score, `ถูก ${r.right}/${r.tries} · คอมโบสูงสุด ${r.maxCombo}`,
    miss.length ? `<h3>คำที่ควรทบทวน · Wiederholen</h3><div class="mistakes">${miss.slice(0, 12).map(m => { const [a, ...w] = m.split(' '); return `<div class="ex">${sayBtn(m)}<span class="de"><span class="g-${a}">${a}</span> ${esc(w.join(' '))}</span></div>`; }).join('')}</div>` : '');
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
  introScreen('memory', P('Decke zwei Karten auf. Passen sie zusammen, bleiben sie offen. Finde alle 6 Paare mit möglichst wenigen Versuchen.',
    'พลิกการ์ดทีละ 2 ใบ ถ้าเป็นคู่กันการ์ดจะเปิดค้างไว้ หาให้ครบ 6 คู่โดยพลิกให้น้อยครั้งและเร็วที่สุด · ตอนพลิกผิดเวลาจะหยุด'),
    `<div class="pick"><span>เลือกชุดการ์ด:</span>${sets.map((m, i) => `<button type="button" class="chip-btn" data-act="mem-pick" data-k="${i}" aria-pressed="${i === MEM_PICK}">${esc(m.de)}<small>${esc(m.th)}</small></button>`).join('')}</div>`);
}
function memoryStart(){
  stopGame();
  const set = memSets()[MEM_PICK] || memSets()[0];
  const pairs = freshFirst('memory:' + set.de, set.pairs(), p => p[0]).slice(0, 6);
  G = {id:'memory', set, pairs, cards:shuffle(pairs.flatMap((p, k) => [{t:p[0], k}, {t:p[1], k}])), first:-1, moves:0, found:0, lock:false, run:true};
  arena('memory', hud(null, hudStat('เวลา','h-time',0), hudStat('พลิก','h-moves',0), hudStat('คู่','h-found','0/6')),
    `<section class="mgrid" aria-label="การ์ด">${G.cards.map((c, i) => `<button type="button" class="mc" data-act="mflip" data-i="${i}" aria-label="การ์ดคว่ำ">
      <span class="mc-inner"><span class="mc-face mc-back" aria-hidden="true"><i></i><i></i><i></i></span><span class="mc-face mc-front">${esc(c.t)}</span></span></button>`).join('')}</section>
     <p class="a-hint">${esc(set.de)} · ${esc(set.th)}</p>`);
  countdown(() => startClock(0, null, true));
}
const mcEl = i => document.querySelector(`.mc[data-i="${i}"]`);
function memoryFlip(i){
  if(!G.run || G.id !== 'memory' || G.lock || G.paused) return;
  const c = G.cards[i], el = mcEl(i); if(!c || c.open || c.done) return;
  c.open = true; el.classList.add('flipped'); el.setAttribute('aria-label', c.t);
  if(G.first < 0){ G.first = i; sfx('pop'); return; }
  const a = G.cards[G.first], ae = mcEl(G.first); G.moves++; setTxt('h-moves', G.moves);
  if(a.k === c.k){
    a.done = c.done = true; G.first = -1; G.found++; setTxt('h-found', G.found + '/6');
    [ae, el].forEach(x => { x.classList.add('matched'); x.disabled = true; pulse(x, 'bounce'); });
    floatText('Paar! ✓', el); burst(el); sfx('ok');
    if(G.found === 3) comboPop('Halbzeit! 👍', '.hud-stats');
    if(G.found === 6) later(memoryEnd, 700);
    return;
  }
  G.lock = true; freeze(1100); sfx('bad'); pulse(el, 'shake'); pulse(ae, 'shake');
  later(() => { a.open = c.open = false; [ae, el].forEach(x => { x.classList.remove('flipped'); x.setAttribute('aria-label', 'การ์ดคว่ำ'); }); G.first = -1; G.lock = false; }, 1000);
}
function memoryEnd(){
  if(!G.run) return;
  const r = {...G}; G.run = false;
  const secs = Math.floor(r.elapsed / 1000), score = Math.max(50, 600 - (r.moves - 6) * 20 - secs * 2);
  markSeen('memory:' + r.set.de, r.pairs.map(p => p[0]));
  gameEnd('memory', score, `6 คู่ · พลิก ${r.moves} ครั้ง · ${secs} วินาที · ชุด ${r.set.de}`, '', null, 'Geschafft!');
}

/* =====================================================================
   3. SATZ-RENNEN
   ===================================================================== */
const RACE_GOAL = 8;
function rennenPool(){
  const order = lv => byLevel(lv).flatMap(t => (t.pool || []).filter(q => q.kind === 'order'));
  let pool = order(LEVEL);
  for(let i = LVKEYS.indexOf(LEVEL) - 1; pool.length < 10 && i >= 0; i--) pool = pool.concat(order(LVKEYS[i]));
  return pool;
}
function rennenIntro(){
  introScreen('rennen', P(`Bilde Sätze in der richtigen Reihenfolge. Jeder richtige Satz bringt dein Auto weiter. ${RACE_GOAL} Sätze = Ziel! 90 Sekunden, 3 Leben.`,
    `เรียงคำให้เป็นประโยคที่ถูกต้อง ประโยคที่ถูกทำให้รถวิ่งไปข้างหน้า ${RACE_GOAL} ประโยคถึงเส้นชัย! มีเวลา 90 วินาทีและชีวิต 3 ครั้ง · ตอบผิดเวลาจะหยุดระหว่างดูคำตอบ`));
}
function rennenStart(){
  stopGame();
  G = {id:'rennen', deck:freshFirst('rennen', rennenPool(), q => q.o[0]), i:0, lives:3, solved:0, score:0, run:true, show:false, shown:[]};
  arena('rennen', hud(hudTimer(90), hudStat('คะแนน','h-score',0), hudStat('ประโยค','h-solved',0), hudLives(3)),
    `<div class="track" aria-hidden="true"><div class="road"></div><span class="rn-flag">🏁</span><span class="car" id="car">🏎️</span></div>
     <section class="a-card rn-card" id="rn-card"><div id="rn-q"></div></section>`);
  rennenLoad(true);
  countdown(() => startClock(90, rennenEnd));
}
function rennenLoad(first){
  if(!first) G.i++;
  if(G.i >= G.deck.length){ G.deck = shuffle(G.deck); G.i = 0; }
  G.q = prepare({...G.deck[G.i]}); G.ord = newOrderState(G.q); G.show = false; G.shown.push(G.q.o[0]);
  rennenDraw(); if(!first) pulse(document.getElementById('rn-q'), 'slide');
}
function rennenDraw(){
  const q = G.q, built = G.ord.line.map(k => q.chunks[k]);
  setHTML('rn-q', `<div class="rn-th">${esc(q.tr)}</div>
    ${G.show ? `<div class="rn-wrong">✗ คำตอบที่ถูก:<b class="de">${esc(joinChunks(q.o[0].split('|')) + q.end)}</b></div>`
    : `<div class="line arc-line" aria-label="ประโยคของคุณ">${built.length ? G.ord.line.map((k, j) => `<button class="tile" type="button" data-act="r-remove" data-k="${k}">${esc(j === 0 ? cap(q.chunks[k]) : q.chunks[k])}</button>`).join('') : '<span class="placeholder">แตะคำด้านล่างตามลำดับ</span>'}</div>
       <div class="bank">${G.ord.bank.map(k => `<button class="tile arc-tile" type="button" data-act="r-add" data-k="${k}">${esc(q.chunks[k])}</button>`).join('')}</div>`}`);
}
function moveCar(){ const car = document.getElementById('car'); if(car) car.style.left = `calc(${Math.min(1, G.solved / RACE_GOAL) * 86}% + 4px)`; }
function rennenTile(add, k){
  if(!G.run || G.id !== 'rennen' || G.show || G.paused) return;
  if(add){ G.ord.bank = G.ord.bank.filter(x => x !== k); G.ord.line.push(k); }
  else{ G.ord.line = G.ord.line.filter(x => x !== k); G.ord.bank.push(k); }
  if(G.ord.bank.length){ rennenDraw(); return; }
  const built = joinChunks(G.ord.line.map(i => G.q.chunks[i])).toLowerCase(), card = document.getElementById('rn-card');
  if(orderAnswers(G.q).includes(built)){
    const pts = 10 * G.q.chunks.filter(c => c !== ',').length;
    G.solved++; setScore(G.score + pts); setTxt('h-solved', G.solved); moveCar();
    floatText('+' + pts, card); pulse(card, 'good'); sfx('ok');
    if(G.solved === RACE_GOAL){ comboPop('Ziel! 🏁', '.hud-stats'); confetti(40); }
    else if(G.solved % 3 === 0) comboPop(praise(G.solved / 3 - 1), '.hud-stats');
    rennenLoad();
    return;
  }
  G.lives--; setHTML('h-lives', hearts(G.lives)); pulse(document.getElementById('h-lives'), 'shake');
  sfx('bad'); G.show = true; freeze(2000); rennenDraw(); pulse(card, 'bad');
  later(() => { if(!G.run) return; if(G.lives <= 0) rennenEnd(); else rennenLoad(); }, 1900);
}
function rennenEnd(){
  if(!G.run) return;
  const r = {...G}; G.run = false;
  markSeen('rennen', r.shown);
  gameEnd('rennen', r.score, `${r.solved} ประโยค · ชีวิตเหลือ ${Math.max(0, r.lives)}`, '', {sent:r.solved}, r.lives <= 0 ? 'Game over' : r.solved >= RACE_GOAL ? 'Ziel erreicht!' : 'Zeit um!');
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
  introScreen('regen', P('Wörter fallen vom Himmel. Tippe nur die Wörter, die zur Regel passen. Falsch getippt = 1 Leben weniger. 60 Sekunden, 3 Leben. Es wird immer schneller!',
    'คำจะตกลงมาจากท้องฟ้า แตะเฉพาะคำที่ตรงกับกฎ ถ้าแตะผิดเสียชีวิต 1 ครั้ง มีเวลา 60 วินาทีและชีวิต 3 ครั้ง ยิ่งเล่นนานคำยิ่งตกเร็ว'),
    `<div class="pick"><span>เลือกกฎ:</span>${sets.map((r, i) => `<button type="button" class="chip-btn" data-act="regen-pick" data-k="${i}" aria-pressed="${i === REGEN_PICK}">${r.de}<small>${esc(r.th)}</small></button>`).join('')}</div>`);
}
function regenStart(){
  stopGame();
  const set = regenSets()[REGEN_PICK] || regenSets()[0];
  G = {id:'regen', set, yes:set.yes(), no:set.no(), items:[], t:0, last:0, spawnAcc:.9, lives:3, score:0, hits:0, wrong:0, missed:0, streak:0, run:true, nextId:1, total:60000, left:60000};
  arena('regen', hud(hudTimer(60), hudStat('คะแนน','h-score',0), hudLives(3)),
    `<div class="rule"><span class="de">${set.de}</span><span>${esc(set.th)}</span></div>
     <section class="rain" id="rain" aria-label="พื้นที่เกม"><span class="cloud c1">☁️</span><span class="cloud c2">☁️</span><span class="cloud c3">☁️</span><div class="ground"></div></section>`);
  countdown(() => { G.last = 0; G.raf = requestAnimationFrame(regenLoop); });
}
function regenSpawn(stage){
  const W = stage.clientWidth, lanes = W < 480 ? 3 : 4;
  const free = [...Array(lanes).keys()].filter(l => !G.items.some(it => it.lane === l && it.y < 70));
  if(!free.length) return;
  const lane = pick(free), ok = Math.random() < .55, word = pick(ok ? G.yes : G.no);
  const el = document.createElement('button');
  el.type = 'button'; el.className = 'fword'; el.textContent = word; el.dataset.act = 'regen-hit'; el.dataset.id = String(G.nextId);
  el.style.left = ((lane + .5) * 100 / lanes) + '%';
  stage.appendChild(el);
  const w = el.offsetWidth, cx = Math.min(W - w / 2 - 6, Math.max(w / 2 + 6, (lane + .5) * W / lanes));   /* keep long words inside */
  el.style.left = cx + 'px';
  G.items.push({id:G.nextId++, el, lane, ok, y:-50});
}
function regenLoop(ts){
  if(!G.run || G.id !== 'regen') return;
  const stage = document.getElementById('rain'); if(!stage){ stopGame(); return; }
  const dt = G.last ? Math.min(.05, (ts - G.last) / 1000) : 0; G.last = ts;
  if(!G.paused){
    G.t += dt; G.left = Math.max(0, 60000 - G.t * 1000); drawClock();
    const speed = 55 + 1.4 * G.t, every = Math.max(.6, 1.15 - G.t * .009);
    G.spawnAcc += dt; if(G.spawnAcc >= every){ G.spawnAcc = 0; regenSpawn(stage); }
    const H = stage.clientHeight - 30;
    for(const it of [...G.items]){
      it.y += speed * dt; it.el.style.transform = `translate(-50%, ${it.y}px)`;
      if(it.y > H){ if(it.ok){ G.missed++; G.streak = 0; } it.el.remove(); G.items = G.items.filter(x => x !== it); }
    }
    if(G.left <= 0 || G.lives <= 0){ regenEnd(); return; }
  }
  G.raf = requestAnimationFrame(regenLoop);
}
function regenHit(id){
  if(!G.run || G.id !== 'regen' || G.paused) return;
  const it = G.items.find(x => x.id === id); if(!it) return;
  G.items = G.items.filter(x => x !== it);
  if(it.ok){
    G.hits++; G.streak++; setScore(G.score + 10); floatText('+10', it.el); burst(it.el, ['#fff','#7ad7ff','#ffd23f']); sfx('ok'); it.el.classList.add('pop');
    if(G.streak % 5 === 0) comboPop(praise(G.streak / 5 - 1), '.hud-stats');
  } else {
    G.wrong++; G.lives--; G.streak = 0; sfx('bad'); it.el.classList.add('bad'); floatText('✗', it.el, 'bad');
    setHTML('h-lives', hearts(G.lives)); pulse(document.getElementById('h-lives'), 'shake');
  }
  it.el.disabled = true;
  const el = it.el; setTimeout(() => el.remove(), 380);
}
function regenEnd(){
  if(!G.run) return;
  const r = {...G}; G.run = false; if(r.raf) cancelAnimationFrame(r.raf);
  gameEnd('regen', r.score, `ถูก ${r.hits} คำ · แตะผิด ${r.wrong} · พลาด ${r.missed} · กฎ: ${r.set.de.replace(/<[^>]+>/g, '')}`,
    `<div class="rule"><span class="de">${r.set.de}</span><span>คำที่ถูก: ${esc(r.yes.join(', '))}</span></div>`, null, r.lives <= 0 ? 'Game over' : 'Zeit um!');
}

/* =====================================================================
   5. LEITER-QUIZ
   ===================================================================== */
/* 15 questions from all topics of the level (max 2 per topic, unseen first),
   ordered by topic so the climb gets a bit harder towards the top */
function leiterQuestions(){
  const topics = byLevel(LEVEL);
  const all = topics.flatMap((t, ti) => (t.pool || t.gen()).filter(q => q.kind === 'mc' || q.kind === 'article').map(q => ({...q, topic:t.id, ti})));
  const ordered = freshFirst('leiter', all, qKey), per = {}, out = [];
  for(const q of ordered){ if(out.length >= 15) break; if((per[q.topic] || 0) >= 2) continue; per[q.topic] = (per[q.topic] || 0) + 1; out.push(q); }
  for(const q of ordered){ if(out.length >= 15) break; if(!out.includes(q)) out.push(q); }
  out.sort((a, b) => a.ti - b.ti);
  return out.map(q => q.kind === 'article' ? {...q, opts:['der','die','das']} : prepare({...q}));
}
function leiterIntro(){
  introScreen('leiter', P('Klettere 15 Stufen auf den Berg. Jede Stufe ist etwas schwerer. Eine falsche Antwort beendet das Spiel, aber die Hütten auf Stufe 5 und 10 sind sicher. Zwei Joker: 50:50 und ein Thai-Hinweis.',
    'ปีนเขา 15 ขั้น ยิ่งสูงยิ่งยาก ตอบผิดเกมจบทันที แต่ขั้นที่ 5 และ 10 เป็นจุดพักที่ปลอดภัย มีตัวช่วย 2 อย่าง: 50:50 และคำใบ้ภาษาไทย · เกมนี้ไม่มีจับเวลา'));
}
function leiterStart(){
  stopGame();
  G = {id:'leiter', qs:leiterQuestions(), step:0, fifty:false, hint:false, hide:[], showHint:false, answered:null, run:true, used:0};
  arena('leiter', '', `<div class="mountain" aria-label="ขั้นที่ปีนได้">
      <div class="mt-steps">${Array.from({length:15}, (_, i) => `<span class="mt-step ${i === 4 || i === 9 ? 'safe' : ''} ${i === 14 ? 'top' : ''}" data-s="${i}" style="height:${22 + i * 3}px">${i === 14 ? '🏔️' : i === 4 || i === 9 ? '🛖' : i + 1}</span>`).join('')}</div>
      <span class="climber" id="climber">🧗</span>
    </div>
    <div id="lt-q"></div>`);
  leiterDraw();
}
function leiterDraw(){
  const q = G.qs[G.step], ans = G.answered;
  document.querySelectorAll('.mt-step').forEach((el, i) => { el.classList.toggle('done', i < G.step || (ans && ans === q.a && i === G.step)); el.classList.toggle('now', i === G.step); });
  const climber = document.getElementById('climber'); if(climber) climber.style.left = `calc(${(G.step + (ans === q.a ? 1 : 0)) / 15 * 100}% - 4px)`;
  const prompt = q.kind === 'article' ? `<span>${ans ? `<span class="g-${q.a}">${q.a}</span> ` : '___ '}${esc(q.w)}</span>`
    : esc(q.s).replace(/___/g, () => ans ? `<span class="fill">${esc(q.a)}</span>` : '<span class="blank"></span>');
  setHTML('lt-q', `
  <div class="jokers">
    <button class="arc-btn joker" type="button" data-act="l-fifty" ${G.fifty || ans ? 'disabled' : ''}>50:50</button>
    <button class="arc-btn joker" type="button" data-act="l-hint" ${G.hint || ans ? 'disabled' : ''}>💡 คำใบ้ไทย</button>
    <span class="lt-step">ขั้นที่ <b>${G.step + 1}</b>/15</span>
  </div>
  <section class="a-card lt-card" id="lt-card">
    <div class="prompt">${prompt}</div>
    ${G.showHint ? `<div class="prompt-sub"><span class="hint">${esc(q.hint || '')}</span><span class="tr">${esc(q.tr || '')}</span></div>` : ''}
    <div class="lt-opts ${q.opts.some(o => o.length > 22) ? 'long' : ''}">${q.opts.map((o, i) => {
      if(G.hide.includes(o)) return `<button class="arc-btn opt-a gone" type="button" disabled>–</button>`;
      let c = 'arc-btn opt-a'; if(ans){ if(o === q.a) c += ' right'; else if(o === ans) c += ' wrong'; else c += ' faded'; }
      return `<button class="${c}" type="button" data-act="l-pick" data-v="${esc(o)}" ${ans ? 'disabled' : ''}><small>${i + 1}</small>${esc(o)}</button>`; }).join('')}</div>
    ${ans ? `<div class="fb ${ans === q.a ? 'ok' : 'bad'}"><div class="verdict">${ans === q.a ? IC.ok : IC.bad}<span>${ans === q.a ? (G.step === 14 ? 'ถึงยอดเขาแล้ว! · Gipfel erreicht!' : 'ถูกต้อง! Richtig!') : 'ยังไม่ถูก เกมจบแล้ว · Leider falsch'}</span></div>
      <div class="why">${whyHTML(q.why)}</div></div>
      <button class="arc-btn cta big" id="nextBtn" type="button" data-act="l-next">${ans === q.a && G.step < 14 ? 'ปีนต่อ · Weiter ↑' : 'ดูผล'}</button>` : ''}
  </section>`);
  if(ans){ const b = document.getElementById('nextBtn'); if(b) b.focus({preventScroll:true}); }
}
function leiterPick(v){
  if(!G.run || G.id !== 'leiter' || G.answered) return;
  const q = G.qs[G.step]; G.answered = v; leiterDraw();
  const card = document.getElementById('lt-card');
  if(v === q.a){
    sfx('ok'); floatText(`Stufe ${G.step + 1} ✓`, document.querySelector('.lt-opts .right') || card); pulse(card, 'good');
    if(G.step === 4 || G.step === 9){ comboPop('Checkpoint! 🛖', '.mountain'); confetti(30); }
    if(G.step === 14) confetti(100);
  } else { sfx('bad'); pulse(card, 'bad'); }
}
function leiterNext(){
  if(!G.run || G.id !== 'leiter' || !G.answered) return;
  const ok = G.answered === G.qs[G.step].a;
  if(ok && G.step < 14){ G.step++; G.answered = null; G.hide = []; G.showHint = false; leiterDraw(); return; }
  const reached = ok ? 15 : G.step, safe = ok ? 15 : reached >= 10 ? 10 : reached >= 5 ? 5 : 0;
  const r = {...G}; G.run = false;
  markSeen('leiter', r.qs.slice(0, reached + 1).map(qKey));
  gameEnd('leiter', safe, `ตอบถูก ${reached} ขั้น · ได้คะแนนขั้น ${safe} · ใช้ตัวช่วย ${r.used}`, '', null, ok ? 'Gipfel erreicht!' : 'Abgestürzt!');
}
function leiterFifty(){
  if(!G.run || G.fifty || G.answered) return;
  const q = G.qs[G.step]; G.fifty = true; G.used++;
  G.hide = shuffle(q.opts.filter(o => o !== q.a)).slice(0, q.opts.length >= 4 ? 2 : 1);
  leiterDraw();
}
function leiterHint(){ if(!G.run || G.hint || G.answered) return; G.hint = true; G.used++; G.showHint = true; leiterDraw(); }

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
  gstart: el => { S = null; STARTERS[el.dataset.g](); },
  gsound: el => { SOUND = !SOUND; store.set('gt-sound', SOUND); el.setAttribute('aria-pressed', String(SOUND));
    el.textContent = el.classList.contains('a-btn') ? (SOUND ? '🔊' : '🔇') : (SOUND ? '🔊 เสียงเปิด' : '🔇 เสียงปิด'); if(SOUND) sfx('pop'); },
  'a-exit': () => go('spiele'),
  'a-pause': () => pauseGame(),
  'a-resume': () => resumeGame(),
  'hub-lv': el => { LEVEL = el.dataset.lv; store.set('gt-level', LEVEL); renderHub(); },
  'map-lv': el => { LEVEL = el.dataset.lv; store.set('gt-level', LEVEL); renderMap(); },
  'map-go': el => { if(el.dataset.open === '1') go(el.dataset.id); else toast('ทำบทก่อนหน้าให้ได้อย่างน้อย 1 ดาว (40%) เพื่อเปิดเมืองนี้'); },
  'mem-pick': el => { MEM_PICK = +el.dataset.k; memoryIntro(); },
  'regen-pick': el => { REGEN_PICK = +el.dataset.k; regenIntro(); },
  blitz: el => blitzAnswer(el.dataset.v, el),
  mflip: el => memoryFlip(+el.dataset.i),
  'r-add': el => rennenTile(true, +el.dataset.k),
  'r-remove': el => rennenTile(false, +el.dataset.k),
  'regen-hit': el => regenHit(+el.dataset.id),
  'l-pick': el => leiterPick(el.dataset.v),
  'l-next': () => leiterNext(),
  'l-fifty': () => leiterFifty(),
  'l-hint': () => leiterHint()
});
/* falling words react on pointerdown (faster than click on phones) */
app.addEventListener('pointerdown', e => { const el = e.target.closest('.fword'); if(el && !el.disabled){ e.preventDefault(); regenHit(+el.dataset.id); } });
document.addEventListener('keydown', e => {
  if(!G.run || e.target.tagName === 'INPUT') return;
  if(e.key === 'Escape' || e.key === 'p'){ if(G.paused) resumeGame(); else pauseGame(); return; }
  if(G.id === 'blitz' && /^[1-3]$/.test(e.key)) blitzAnswer(['der','die','das'][+e.key - 1]);
  if(G.id === 'leiter'){
    if(!G.answered && /^[1-4]$/.test(e.key)){ const o = G.qs[G.step].opts[+e.key - 1]; if(o && !G.hide.includes(o)) leiterPick(o); }
    else if(G.answered && e.key === 'Enter' && e.target.tagName !== 'BUTTON'){ e.preventDefault(); leiterNext(); }
  }
});
