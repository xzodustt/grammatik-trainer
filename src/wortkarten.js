/* =====================================================================
   WORTKARTEN
   🎮 Karten-Sammler (game): open a pack, answer each card in 8 s,
      3 hearts, combo + speed points, boss card, cards level up
      bronze → silver → gold, collected in the album (#album)
   📖 Lernmodus: calm flip cards, "I know it / not sure yet"
   Card level per word (gt-wk): 0 = not collected, 1 🥉, 2 🥈, 3 🥇
   (one level up per word per round, only for a real correct answer)
   ===================================================================== */
GAMES.push({id:'wortkarten', icon:'🃏', de:'Wortkarten', th:'สะสมการ์ดคำศัพท์', desc:'เปิดซองการ์ด ตอบให้ทัน 8 วินาที สะสมการ์ดทอง', lv:true});
STAR_T.wortkarten = [120, 260, 420];
const MED = ['', '🥉', '🥈', '🥇'];
const WKG = {cards:10, sec:8, hearts:3};
let WK_THEME = 'all', WK_DIR = 'de', WK_MODE = 'game';
const wkKey = c => c.t.level + '|' + wFull(c.w);
const wkLevels = () => { const s = store.get('gt-wk', {}) || {}; for(const k in s) s[k] = Math.min(3, s[k]); return s; };
const wkLevel = c => wkLevels()[wkKey(c)] || 0;
const wkKnownCount = () => Object.values(wkLevels()).filter(l => l >= 2).length;
const wkGoldTheme = () => { const lv = wkLevels(); return WTOPICS.some(t => t.words.every(w => (lv[t.level + '|' + wFull(w)] || 0) >= 3)); };
BADGES.push(
  {id:'wort',  icon:'📚', de:'Wortschatz',       th:'สะสมการ์ดเงินขึ้นไป 100 ใบ',      ok:() => wkKnownCount() >= 100},
  {id:'album', icon:'🏆', de:'Goldenes Album',   th:'สะสมการ์ดทองครบหนึ่งหัวข้อ (20 ใบ)', ok:() => wkGoldTheme()}
);
const wkArt = w => w[0] ? `<b class="g-${w[0]}">${w[0]}</b> ` : '';
const wkThemes = () => { const all = wByLevel(LEVEL); return WK_THEME === 'all' ? all : all.filter(t => t.id === WK_THEME); };

/* ---------- intro: mode, level, theme, card side ---------- */
function wkIntro(){
  const themes = wByLevel(LEVEL), lv = wkLevels();
  if(WK_THEME !== 'all' && !themes.some(t => t.id === WK_THEME)) WK_THEME = 'all';
  const got = words => words.filter(w => (lv[LEVEL + '|' + wFull(w)] || 0) > 0).length;
  const gold = words => words.filter(w => (lv[LEVEL + '|' + wFull(w)] || 0) >= 3).length;
  const all = themes.flatMap(t => t.words);
  const rules = WK_MODE === 'game'
    ? P(`Öffne ein Kartenpaket! Für jede Karte hast du 8 Sekunden. Richtig und schnell = mehr Punkte. Nach 3 Fehlern ist das Spiel vorbei. Jede richtige Karte steigt auf: Bronze → Silber → Gold.`,
        'เปิดซองการ์ด 10 ใบ ตอบแต่ละใบให้ทันใน 8 วินาที ยิ่งเร็วยิ่งได้คะแนนมาก ผิด 3 ครั้งเกมจบ การ์ดที่ตอบถูกจะเลื่อนขั้น ทองแดง → เงิน → ทอง ใบสุดท้ายคือการ์ดบอส 👑 คะแนน ×2')
    : P(`Lernmodus ohne Zeit: Schau dir die Karte an, überlege und dreh sie um. Weißt du es? Tippe auf ✓. Sonst kommt die Karte später noch einmal.`,
        'โหมดฝึกจำ ไม่มีจับเวลา ดูบัตรแล้วนึกความหมาย แตะเพื่อพลิก ถ้ารู้แล้วกด ✓ ถ้ายังไม่แน่ใจ บัตรจะกลับมาให้ทบทวนอีก');
  introScreen('wortkarten', rules,
    `<div class="wk-modes" role="group" aria-label="โหมด">
      <button type="button" class="wk-mode" data-act="wk-mode" data-v="game" aria-pressed="${WK_MODE === 'game'}"><span>🎮</span><b>Karten-Sammler</b><small>เกมสะสมการ์ด</small></button>
      <button type="button" class="wk-mode" data-act="wk-mode" data-v="lern" aria-pressed="${WK_MODE === 'lern'}"><span>📖</span><b>Lernmodus</b><small>ฝึกจำ ไม่จับเวลา</small></button>
    </div>
    <div class="pick"><span>ระดับ:</span>${levelSwitch('wk-lv')}</div>` +
    (themes.length ? `<div class="pick"><span>เลือกหัวข้อ:</span>
      <button type="button" class="chip-btn" data-act="wk-theme" data-id="all" aria-pressed="${WK_THEME === 'all'}">ทุกหัวข้อ<small>สะสมแล้ว ${got(all)}/${all.length} · 🥇 ${gold(all)}</small></button>
      ${themes.map(t => `<button type="button" class="chip-btn" data-act="wk-theme" data-id="${t.id}" aria-pressed="${WK_THEME === t.id}">${t.icon} ${esc(t.name)}<small>${got(t.words)}/${t.words.length} · 🥇 ${gold(t.words)}</small></button>`).join('')}</div>
    <div class="pick"><span>ด้านหน้าการ์ด:</span>
      <button type="button" class="chip-btn" data-act="wk-dir" data-v="de" aria-pressed="${WK_DIR === 'de'}">Deutsch<small>เห็นคำเยอรมัน เลือกความหมาย</small></button>
      <button type="button" class="chip-btn" data-act="wk-dir" data-v="th" aria-pressed="${WK_DIR === 'th'}">ไทย<small>เห็นภาษาไทย เลือกคำเยอรมัน</small></button></div>
    <button type="button" class="arc-btn ghost wk-albumbtn" data-act="go" data-h="album">📒 อัลบั้มการ์ดของฉัน · Kartenalbum</button>`
    : `<p class="a-hint" style="color:inherit">ระดับ ${LEVEL} ยังไม่มีคำศัพท์ กรุณาเลือก A1–B2</p>`));
  if(!themes.length){ const b = document.querySelector('[data-act="gstart"]'); if(b) b.disabled = true; }
}
function wkStart(){ return WK_MODE === 'game' ? wkGameStart() : wkLernStart(); }

/* =============================== GAME =============================== */
function wkGameStart(){
  stopGame();
  const themes = wkThemes();
  if(!themes.length) return wkIntro();
  const lv = wkLevels(), miss = store.get('gt-wk-miss', {}) || {};
  const pool = themes.flatMap(t => t.words.map(w => ({w, t})));
  /* boss = the word missed most often (else the least known one) */
  let boss = pool.filter(c => (miss[wkKey(c)] || 0) > 0).sort((a, b) => miss[wkKey(b)] - miss[wkKey(a)])[0];
  const rest = shuffle(pool.filter(c => c !== boss)).sort((a, b) => (lv[wkKey(a)] || 0) - (lv[wkKey(b)] || 0));
  if(!boss) boss = rest.shift();
  const deck = [...rest.slice(0, WKG.cards - 1), {...boss, boss:true}];
  G = {id:'wortkarten', mode:'game', deck, n:deck.length, i:0, score:0, combo:0, maxCombo:0, hearts:WKG.hearts, right:0, tries:0,
       ups:[], wrongs:[], leveled:new Set(), run:true, answered:false,
       theme: WK_THEME === 'all' ? 'ทุกหัวข้อ' : themes[0].name};
  arena('wortkarten', hud(null, hudStat('คะแนน','h-score', 0), hudStat('คอมโบ','h-combo', '×1'), hudLives(G.hearts)),
    `<div class="wkg-count" id="wk-left">การ์ด 1/${deck.length}</div><div id="wk" class="wkg"></div>`);
  wkPack(() => countdown(wkShow));
}
/* opening the pack */
function wkPack(then){
  G.paused = true;
  showOverlay(`<div class="pack ${RM ? '' : 'anim'}"><div class="pack-box">🎁</div>
    <div class="pack-cards">${G.deck.slice(0, 5).map((c, i) => `<span style="--i:${i}">${c.t.icon}</span>`).join('')}</div>
    <div class="pack-label">${G.n} Karten · ${esc(G.theme)}</div></div>`);
  sfx('combo');
  later(() => { hideOverlay(); then(); }, RM ? 600 : 1700);
}
const multOf = combo => Math.min(3, 1 + Math.floor(combo / 3));
function wkOptions(c){
  const w = c.w;
  if(WK_DIR === 'de') return {a:w[3], o:shuffle([w[3], ...wOthers(c.t, w, 3, x => x[3])])};
  const a = wFull(w);
  const o = w[0] ? [a, pick(['der','die','das'].filter(x => x !== w[0])) + ' ' + w[1], ...wOthers(c.t, w, 2)] : [a, ...wOthers(c.t, w, 3)];
  return {a, o:shuffle([...new Set(o)])};
}
function wkShow(){
  if(!G.run) return;
  const c = G.deck[G.i], lvl = wkLevel(c), q = wkOptions(c);
  G.q = q; G.answered = false; G.tLeft = WKG.sec * 1000; G.lastSec = 0;
  setTxt('wk-left', `การ์ด ${Math.min(G.i + 1, G.deck.length)}/${G.deck.length}`);
  const front = WK_DIR === 'de'
    ? `<span class="wk-word" lang="de">${wkArt(c.w)}${esc(c.w[1])}</span>${sayBtn(wFull(c.w))}`
    : `<span class="wk-th">${esc(c.w[3])}</span>`;
  setHTML('wk', `
    <div class="wkg-card lvl-${lvl} ${c.boss ? 'boss' : ''} deal" id="wkc">
      ${c.boss ? '<span class="boss-tag">👑 Boss-Karte · ×2</span>' : `<span class="wk-tag">${c.t.icon} ${esc(c.t.name)}${c.rep ? ' · อีกครั้ง' : ''}</span>`}
      <span class="wk-med" title="ระดับการ์ด">${MED[lvl] || '✨ ใหม่'}</span>
      <div class="wkg-ring" aria-hidden="true"><svg viewBox="0 0 44 44"><circle class="rg-bg" cx="22" cy="22" r="19"/><circle class="rg" id="rg" cx="22" cy="22" r="19"/></svg><b id="rg-s">${WKG.sec}</b></div>
      <div class="wkg-face" id="wkf">${front}</div>
    </div>
    <div class="wkg-opts lt-opts ${q.o.some(o => o.length > 22) ? 'long' : ''}">${q.o.map((o, i) =>
      `<button class="arc-btn opt-a" type="button" data-act="wkg-pick" data-i="${i}"><small>${i + 1}</small>${esc(o)}</button>`).join('')}</div>
    <div class="wkg-next" id="wkn" hidden></div>`);
  clearInterval(G.timer);
  let last = performance.now();
  G.timer = setInterval(() => {
    const now = performance.now(), dt = now - last; last = now;
    if(G.paused || G.answered || !G.run) return;
    G.tLeft = Math.max(0, G.tLeft - dt); wkRing();
    if(G.tLeft <= 0) wkResolve(-1);
  }, 50);
  wkRing();
}
function wkRing(){
  const rg = document.getElementById('rg'), s = Math.ceil(G.tLeft / 1000);
  if(rg){ rg.style.strokeDashoffset = (119.4 * (1 - G.tLeft / (WKG.sec * 1000))).toFixed(1); rg.classList.toggle('low', s <= 3); }
  setTxt('rg-s', s);
  if(s <= 3 && s > 0 && s !== G.lastSec){ G.lastSec = s; sfx('tick'); }
}
/* i = chosen option, -1 = time is up */
function wkResolve(i){
  if(!G.run || G.answered || G.paused) return;
  G.answered = true; G.tries++;
  const c = G.deck[G.i], key = wkKey(c), ok = i >= 0 && G.q.o[i] === G.q.a;
  const btns = [...document.querySelectorAll('.wkg-opts .opt-a')];
  btns.forEach((b, k) => { b.disabled = true; b.classList.add(G.q.o[k] === G.q.a ? 'right' : k === i ? 'wrong' : 'faded'); });
  const card = document.getElementById('wkc');
  if(ok){
    G.right++; G.combo++; G.maxCombo = Math.max(G.maxCombo, G.combo);
    const mult = multOf(G.combo), pts = (10 + 2 * Math.ceil(G.tLeft / 1000)) * mult * (c.boss ? 2 : 1);
    G.score += pts; setScore(G.score); setTxt('h-combo', '×' + mult);
    floatText('+' + pts, btns[i], 'good down'); burst(card); sfx('ok');
    if(G.combo % 3 === 0) { comboPop(praise(G.combo / 3 - 1) + ' ×' + mult, '.hud-stats'); pulse(document.getElementById('h-combo')?.parentElement, 'flash'); }
    let up = null;
    if(!G.leveled.has(key)){
      G.leveled.add(key);
      const lv = store.get('gt-wk', {}) || {}, from = Math.min(3, lv[key] || 0);
      if(from < 3){ lv[key] = from + 1; store.set('gt-wk', lv); up = from + 1; G.ups.push({c, to:up}); }
    }
    wkBack(c, true, up);
    later(wkNext, up ? 1500 : 1100);
  } else {
    G.combo = 0; setTxt('h-combo', '×1');
    G.hearts--; setHTML('h-lives', hearts(G.hearts)); pulse(document.getElementById('h-lives'), 'miss');
    sfx('bad'); pulse(card, 'miss');
    if(i < 0) floatText('⏰ Zeit um!', card, 'bad');
    const miss = store.get('gt-wk-miss', {}) || {}; miss[key] = (miss[key] || 0) + 1; store.set('gt-wk-miss', miss);
    if(!c.rep) G.wrongs.push(c);
    if(!c.rep && G.hearts > 0) G.deck.splice(Math.min(G.deck.length, G.i + 3), 0, {w:c.w, t:c.t, rep:1});
    wkBack(c, false, null);
    if(i >= 0 && canSpeak) speak(wFull(c.w));
    const nx = document.getElementById('wkn');
    if(nx){ nx.hidden = false; nx.innerHTML = `<button class="arc-btn cta big" type="button" data-act="wkg-next">${G.hearts > 0 ? 'ต่อไป · Weiter →' : 'ดูผล · Ergebnis'}</button>`; nx.querySelector('button').focus(); }
  }
}
/* back of the card: answer + example (flip) */
function wkBack(c, ok, up){
  const card = document.getElementById('wkc'); if(!card) return;
  card.classList.remove('deal'); card.classList.add('flip');
  later(() => {
    const f = document.getElementById('wkf'); if(!f) return;
    if(up){ card.className = card.className.replace(/lvl-\d/, 'lvl-' + up); const med = card.querySelector('.wk-med'); if(med) med.textContent = MED[up]; }
    f.innerHTML = `<span class="wk-word" lang="de">${wkArt(c.w)}${esc(c.w[1])}</span>${sayBtn(wFull(c.w))}
      <span class="wk-th small">${esc(c.w[3])}</span>
      <span class="wk-ex"><span class="de">${esc(c.w[4])}</span><span class="th">${esc(c.w[5])}</span></span>
      ${up ? `<span class="lvup">Level up! ${MED[up]}</span>` : ''}${ok ? '' : '<span class="wk-again-tag">↻ การ์ดนี้จะกลับมาอีก</span>'}`;
    const ring = card.querySelector('.wkg-ring'); if(ring) ring.remove();
    if(up){ sfx('combo'); if(up === 3) confetti(25); }
  }, RM ? 0 : 170);
}
function wkNext(){
  if(!G.run || G.mode !== 'game') return;
  if(G.hearts <= 0) return wkGameEnd(false);
  G.i++;
  if(G.i >= G.deck.length) return wkGameEnd(true);
  wkShow();
}
function wkGameEnd(done){
  if(!G.run) return;
  clearInterval(G.timer);
  const r = {...G}; G.run = false;
  const ups = r.ups.map(u => `<div class="ex"><span class="up-med">${MED[u.to]}</span><span class="de">${wkArt(u.c.w)}${esc(u.c.w[1])}</span><span class="th">${esc(u.c.w[3])}</span></div>`).join('');
  const miss = r.wrongs.map(c => `<div class="ex">${sayBtn(wFull(c.w))}<span class="de">${wkArt(c.w)}${esc(c.w[1])}</span><span class="th">${esc(c.w[3])}</span></div>`).join('');
  gameEnd('wortkarten', r.score, `ถูก ${r.right}/${r.tries} · คอมโบสูงสุด ${r.maxCombo} · การ์ดเลื่อนขั้น ${r.ups.length} ใบ · ${r.theme}`,
    (ups ? `<h3>การ์ดเลื่อนขั้น · Neue Karten</h3><div class="mistakes">${ups}</div>` : '') +
    (miss ? `<h3>คำที่ควรทบทวน · Wiederholen</h3><div class="mistakes">${miss}</div>` : '') +
    `<button class="arc-btn ghost big" type="button" data-act="go" data-h="album" style="margin-top:12px">📒 ดูอัลบั้มการ์ด · Kartenalbum</button>`,
    null, done ? 'Geschafft!' : 'Game over');
}

/* ============================= LERNMODUS ============================= */
function wkLernStart(){
  stopGame();
  const themes = wkThemes();
  if(!themes.length) return wkIntro();
  const lv = wkLevels();
  const deck = shuffle(themes.flatMap(t => t.words.map(w => ({w, t})))).sort((a, b) => (lv[wkKey(a)] || 0) - (lv[wkKey(b)] || 0)).slice(0, 15);
  G = {id:'wortkarten', mode:'lern', deck, n:deck.length, i:0, flipped:false, known:0, missed:[], run:true,
       theme: WK_THEME === 'all' ? 'ทุกหัวข้อ' : themes[0].name};
  arena('wortkarten', hud(null, hudStat('บัตร','h-card', `1/${deck.length}`), hudStat('รู้แล้ว','h-known', 0), hudStat('ทบทวน','h-again', 0)),
    `<div id="wk" class="wk"></div><p class="a-hint">นึกความหมายก่อน แล้วแตะบัตรเพื่อพลิก</p>`);
  wkDraw();
}
function wkFaceDE(w){
  const pl = wPlurals(w);
  return `<span class="wk-word" lang="de">${wkArt(w)}${esc(w[1])}</span>
    ${w[2] === 'pl' ? '<small class="wk-pl">nur Plural</small>' : pl.length ? `<small class="wk-pl">Pl. die ${esc(pl.join(' / '))}</small>` : ''}`;
}
function wkDraw(){
  const c = G.deck[G.i], w = c.w, lvl = wkLevel(c);
  const front = WK_DIR === 'de' ? `${wkFaceDE(w)}${sayBtn(wFull(w))}` : `<span class="wk-th">${esc(w[3])}</span>`;
  const back = (WK_DIR === 'de' ? `<span class="wk-th">${esc(w[3])}</span>` : `${wkFaceDE(w)}${sayBtn(wFull(w))}`) +
    `<span class="wk-ex">${sayBtn(w[4])}<span class="de">${esc(w[4])}</span><span class="th">${esc(w[5])}</span></span>`;
  setHTML('wk', `
    <div class="wk-card ${G.flipped ? 'flipped' : ''}" role="button" tabindex="0" data-act="wk-flip" aria-label="${G.flipped ? 'ด้านหลังบัตร' : 'แตะเพื่อพลิกบัตร'}">
      <div class="wk-inner">
        <div class="wk-face wk-front lvl-${lvl}"><span class="wk-tag">${c.t.icon} ${esc(c.t.name)}${c.rep ? ' · ทบทวน' : ''}</span><span class="wk-med">${MED[lvl]}</span>${front}<span class="wk-tap">แตะเพื่อพลิก 👆</span></div>
        <div class="wk-face wk-back">${back}</div>
      </div>
    </div>
    <div class="wk-btns" ${G.flipped ? '' : 'hidden'}>
      <button class="arc-btn wk-again" type="button" data-act="wk-again">↻ ยังไม่แน่ใจ</button>
      <button class="arc-btn wk-know" type="button" data-act="wk-know">✓ รู้แล้ว</button>
    </div>`);
}
function wkFlip(){
  if(!G.run || G.mode !== 'lern' || G.paused) return;
  G.flipped = !G.flipped;
  const card = document.querySelector('.wk-card'), btns = document.querySelector('.wk-btns');
  if(card){ card.classList.toggle('flipped', G.flipped); card.setAttribute('aria-label', G.flipped ? 'ด้านหลังบัตร' : 'แตะเพื่อพลิกบัตร'); }
  if(btns) btns.hidden = !G.flipped;
  sfx('pop');
}
function wkAnswer(know, btn){
  if(!G.run || G.mode !== 'lern' || !G.flipped || G.paused) return;
  const c = G.deck[G.i];
  if(know){ if(!c.rep) G.known++; floatText(c.rep ? '✓' : '+1', btn, 'good'); sfx('ok'); }
  else {
    sfx('pop');
    if(!c.rep) G.missed.push(c);
    if((c.rep || 0) < 2) G.deck.splice(Math.min(G.deck.length, G.i + 4), 0, {...c, rep:(c.rep || 0) + 1});
  }
  G.i++; G.flipped = false;
  if(G.i >= G.deck.length) return wkLernEnd();
  setTxt('h-card', `${G.i + 1}/${G.deck.length}`); setTxt('h-known', G.known); setTxt('h-again', G.missed.length);
  wkDraw();
}
/* Lernmodus has no score: its own end screen, nothing is recorded as a game score */
function wkLernEnd(){
  const r = {...G}; stopGame(); sfx('end');
  const miss = r.missed.map(c => c.w);
  arena('wortkarten', '', `<section class="a-card end">
    <h2 class="end-title">Gut gemacht!</h2>
    <div class="end-score"><b>${r.known}/${r.n}</b><small>คำที่รู้แล้ว · gewusst</small></div>
    <p class="end-detail">${esc(r.theme)} · ทบทวน ${miss.length} คำ</p>
    <div class="end-actions">
      <button class="arc-btn cta big" type="button" data-act="wk-play">🎮 เล่น Karten-Sammler</button>
      <button class="arc-btn ghost" type="button" data-act="gstart" data-g="wortkarten">↻ ฝึกอีกครั้ง</button>
    </div></section>
    ${miss.length ? `<section class="a-card"><h3>คำที่ควรทบทวน · Wiederholen</h3><div class="mistakes">${miss.map(w => `<div class="ex">${sayBtn(wFull(w))}<span class="de">${wkArt(w)}${esc(w[1])}</span><span class="th">${esc(w[3])}</span></div>`).join('')}</div></section>` : ''}`);
}

/* =============================== ALBUM =============================== */
function wkAlbum(){
  stopGame();
  const lv = wkLevels(), themes = wByLevel(LEVEL);
  const all = WTOPICS.flatMap(t => t.words.map(w => lv[t.level + '|' + wFull(w)] || 0));
  arena('wortkarten', '', `<section class="a-card album">
    <h2>📒 Kartenalbum <small>อัลบั้มการ์ด</small></h2>
    <div class="alb-total"><span>🥉 ${all.filter(x => x === 1).length}</span><span>🥈 ${all.filter(x => x === 2).length}</span><span>🥇 ${all.filter(x => x === 3).length}</span><span>ทั้งหมด ${all.filter(x => x > 0).length}/${all.length}</span></div>
    <div class="pick"><span>ระดับ:</span>${levelSwitch('alb-lv')}</div>
    <p class="alb-legend">ตอบการ์ดถูกในเกม 1 รอบ = เลื่อน 1 ขั้น · 🥉 ทองแดง → 🥈 เงิน → 🥇 ทอง · แตะการ์ดเพื่อฟังเสียง</p>
    ${themes.length ? themes.map(t => {
      const ls = t.words.map(w => lv[t.level + '|' + wFull(w)] || 0), got = ls.filter(x => x > 0).length, gold = ls.filter(x => x >= 3).length, full = gold === t.words.length;
      return `<div class="alb-theme ${full ? 'complete' : ''}">
        <div class="alb-head"><h3>${t.icon} ${esc(t.name)}</h3><span>${got}/${t.words.length} · 🥇 ${gold}${full ? ' · 🏆 ครบ!' : ''}</span></div>
        <div class="alb-bar"><i style="width:${got / t.words.length * 100}%"></i><b style="width:${gold / t.words.length * 100}%"></b></div>
        <div class="alb-grid">${t.words.map((w, k) => ls[k]
          ? `<button type="button" class="alb-card lvl-${ls[k]}" data-act="say" data-t="${esc(wFull(w))}"><i>${MED[ls[k]]}</i><span class="alb-de" lang="de">${wkArt(w)}${esc(w[1])}</span><span class="alb-th">${esc(w[3])}</span></button>`
          : `<div class="alb-card empty" aria-label="ยังไม่ได้สะสม"><span>${t.icon}</span>?</div>`).join('')}</div>
        <button class="arc-btn" type="button" data-act="alb-play" data-id="${t.id}">▶ สะสมการ์ดหัวข้อนี้</button>
      </div>`; }).join('') : `<p>ระดับ ${LEVEL} ยังไม่มีคำศัพท์ กรุณาเลือก A1–B2</p>`}
    <button class="arc-btn ghost big" type="button" data-act="go" data-h="wortkarten">← กลับไป Wortkarten</button>
  </section>`);
}

GAME_ROUTES.wortkarten = wkIntro;
GAME_ROUTES.album = wkAlbum;
STARTERS.wortkarten = wkStart;
Object.assign(GACT, {
  'wk-open': el => { if(el.dataset.id !== 'all'){ const t = T(el.dataset.id); if(t){ LEVEL = t.level; store.set('gt-level', LEVEL); } } WK_THEME = el.dataset.id; go('wortkarten'); },
  'wk-lv': el => { LEVEL = el.dataset.lv; store.set('gt-level', LEVEL); WK_THEME = 'all'; wkIntro(); },
  'wk-mode': el => { WK_MODE = el.dataset.v; wkIntro(); },
  'wk-theme': el => { WK_THEME = el.dataset.id; wkIntro(); },
  'wk-dir': el => { WK_DIR = el.dataset.v; wkIntro(); },
  'wk-play': () => { WK_MODE = 'game'; wkStart(); },
  'wk-flip': (el, e) => { if(e && e.target.closest('.say')) return; wkFlip(); },
  'wk-know': el => wkAnswer(true, el),
  'wk-again': el => wkAnswer(false, el),
  'wkg-pick': el => wkResolve(+el.dataset.i),
  'wkg-next': () => wkNext(),
  'alb-lv': el => { LEVEL = el.dataset.lv; store.set('gt-level', LEVEL); wkAlbum(); },
  'alb-play': el => { WK_THEME = el.dataset.id; WK_MODE = 'game'; go('wortkarten'); }
});
document.addEventListener('keydown', e => {
  if(!G.run || G.id !== 'wortkarten' || e.target.tagName === 'INPUT' || G.paused) return;
  if(G.mode === 'game'){
    if(!G.answered && /^[1-4]$/.test(e.key)) wkResolve(+e.key - 1);
    else if(G.answered && e.key === 'Enter' && document.querySelector('[data-act="wkg-next"]')){ e.preventDefault(); wkNext(); }
    return;
  }
  if(e.key === ' ' || e.key === 'Enter'){ if(e.target.tagName === 'BUTTON' && !e.target.closest('.wk-card')) return; e.preventDefault(); if(!G.flipped) wkFlip(); }
  else if(G.flipped && e.key === '1') wkAnswer(false, document.querySelector('.wk-again'));
  else if(G.flipped && e.key === '2') wkAnswer(true, document.querySelector('.wk-know'));
});

/* ---------- games use the theme nouns too ---------- */
/* Artikel-Blitz: A1 + A2 theme nouns (single words, not plural-only) join the noun deck */
(() => {
  const have = new Set(NOUNS.map(n => n[1]));
  for(const t of WTOPICS.filter(t => t.level === 'A1' || t.level === 'A2'))
    for(const w of t.words) if(w[0] && w[2] !== 'pl' && !/\s/.test(w[1]) && !have.has(w[1])){ have.add(w[1]); NOUNS.push([w[0], w[1], w[3]]); }
})();
/* Memory: one "Wortschatz" set per level (article + noun ↔ Thai) */
for(const lv of ['A1','A2','B1','B2']){
  MEMORY_SETS.push({lv, de:`Wortschatz ${lv}`, th:'คำศัพท์ ↔ ความหมาย', pairs:() => {
    const seen = new Set();
    return wByLevel(lv).flatMap(t => t.words).filter(w => w[0] && !seen.has(w[3]) && seen.add(w[3])).map(w => [wFull(w), w[3]]);
  }});
}
