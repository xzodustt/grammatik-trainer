/* =====================================================================
   WORTKARTEN (flashcards with "I know it / not sure yet")
   Boxes 0–4 per word (gt-wk): known → +1, not sure → back to 0.
   Words with a low box come first.
   ===================================================================== */
GAMES.push({id:'wortkarten', icon:'🃏', de:'Wortkarten', th:'บัตรคำศัพท์', desc:'พลิกบัตรคำ ทบทวนคำที่ยังจำไม่ได้', lv:true});
STAR_T.wortkarten = [5, 10, 14];
BADGES.push({id:'wort', icon:'📚', de:'Wortschatz', th:'จำคำศัพท์ได้ 100 คำในบัตรคำ', ok:() => wkKnownCount() >= 100});
const WK_N = 15;
let WK_THEME = 'all', WK_DIR = 'de';
const wkKey = c => c.t.level + '|' + wFull(c.w);
const wkBoxes = () => store.get('gt-wk', {}) || {};
const wkKnownCount = () => Object.values(wkBoxes()).filter(b => b >= 2).length;

function wkIntro(){
  const themes = wByLevel(LEVEL), box = wkBoxes();
  const known = list => list.filter(w => (box[LEVEL + '|' + wFull(w)] || 0) >= 2).length;
  if(WK_THEME !== 'all' && !themes.some(t => t.id === WK_THEME)) WK_THEME = 'all';
  const all = themes.flatMap(t => t.words);
  introScreen('wortkarten', P(`Schau dir die Karte an und überlege: Was bedeutet das Wort? Dann dreh die Karte um. Weißt du es? Tippe auf ✓. Wörter, die du noch nicht kannst, kommen später noch einmal.`,
    'ดูบัตรแล้วนึกความหมาย จากนั้นแตะเพื่อพลิกบัตร ถ้ารู้แล้วกด ✓ รู้แล้ว ถ้ายังไม่แน่ใจ คำนั้นจะกลับมาให้ทบทวนอีก ไม่มีจับเวลา'),
    `<div class="pick"><span>ระดับ:</span>${levelSwitch('wk-lv')}</div>` +
    (themes.length ? `<div class="pick"><span>เลือกหัวข้อ:</span>
      <button type="button" class="chip-btn" data-act="wk-theme" data-id="all" aria-pressed="${WK_THEME === 'all'}">ทุกหัวข้อ<small>รู้แล้ว ${known(all)}/${all.length} คำ</small></button>
      ${themes.map(t => `<button type="button" class="chip-btn" data-act="wk-theme" data-id="${t.id}" aria-pressed="${WK_THEME === t.id}">${t.icon} ${esc(t.name)}<small>รู้แล้ว ${known(t.words)}/${t.words.length}</small></button>`).join('')}</div>
    <div class="pick"><span>ด้านหน้าบัตร:</span>
      <button type="button" class="chip-btn" data-act="wk-dir" data-v="de" aria-pressed="${WK_DIR === 'de'}">Deutsch<small>เห็นคำเยอรมัน นึกความหมาย</small></button>
      <button type="button" class="chip-btn" data-act="wk-dir" data-v="th" aria-pressed="${WK_DIR === 'th'}">ไทย<small>เห็นภาษาไทย นึกคำเยอรมัน</small></button></div>`
    : `<p class="a-hint" style="color:inherit">ระดับ ${LEVEL} ยังไม่มีคำศัพท์ กรุณาเลือก A1–B2</p>`));
  if(!themes.length){ const b = document.querySelector('[data-act="gstart"]'); if(b) b.disabled = true; }
}
function wkStart(){
  stopGame();
  const themes = wByLevel(LEVEL);
  if(!themes.length) return wkIntro();
  const box = wkBoxes();
  const pool = (WK_THEME === 'all' ? themes : themes.filter(t => t.id === WK_THEME)).flatMap(t => t.words.map(w => ({w, t})));
  const deck = shuffle(pool).sort((a, b) => (box[wkKey(a)] || 0) - (box[wkKey(b)] || 0)).slice(0, WK_N);
  G = {id:'wortkarten', deck, n:deck.length, i:0, flipped:false, known:0, missed:[], run:true,
       theme: WK_THEME === 'all' ? 'ทุกหัวข้อ' : themes.find(t => t.id === WK_THEME).name};
  arena('wortkarten', hud(null, hudStat('บัตร','h-card', `1/${deck.length}`), hudStat('รู้แล้ว','h-known', 0), hudStat('ทบทวน','h-again', 0)),
    `<div id="wk" class="wk"></div><p class="a-hint">นึกความหมายก่อน แล้วแตะบัตรเพื่อพลิก</p>`);
  wkDraw();
}
function wkFaceDE(w){
  const pl = wPlurals(w);
  return `<span class="wk-word" lang="de">${w[0] ? `<b class="g-${w[0]}">${w[0]}</b> ` : ''}${esc(w[1])}</span>
    ${w[2] === 'pl' ? '<small class="wk-pl">nur Plural</small>' : pl.length ? `<small class="wk-pl">Pl. die ${esc(pl.join(' / '))}</small>` : ''}`;
}
function wkDraw(){
  const c = G.deck[G.i], w = c.w;
  const front = WK_DIR === 'de' ? `${wkFaceDE(w)}${sayBtn(wFull(w))}` : `<span class="wk-th">${esc(w[3])}</span>`;
  const back = (WK_DIR === 'de' ? `<span class="wk-th">${esc(w[3])}</span>` : `${wkFaceDE(w)}${sayBtn(wFull(w))}`) +
    `<span class="wk-ex">${sayBtn(w[4])}<span class="de">${esc(w[4])}</span><span class="th">${esc(w[5])}</span></span>`;
  setHTML('wk', `
    <div class="wk-card ${G.flipped ? 'flipped' : ''}" role="button" tabindex="0" data-act="wk-flip" aria-label="${G.flipped ? 'ด้านหลังบัตร' : 'แตะเพื่อพลิกบัตร'}">
      <div class="wk-inner">
        <div class="wk-face wk-front"><span class="wk-tag">${c.t.icon} ${esc(c.t.name)}${c.rep ? ' · ทบทวน' : ''}</span>${front}<span class="wk-tap">แตะเพื่อพลิก 👆</span></div>
        <div class="wk-face wk-back">${back}</div>
      </div>
    </div>
    <div class="wk-btns" ${G.flipped ? '' : 'hidden'}>
      <button class="arc-btn wk-again" type="button" data-act="wk-again">↻ ยังไม่แน่ใจ</button>
      <button class="arc-btn wk-know" type="button" data-act="wk-know">✓ รู้แล้ว</button>
    </div>`);
}
function wkFlip(){
  if(!G.run || G.id !== 'wortkarten' || G.paused) return;
  G.flipped = !G.flipped;
  const card = document.querySelector('.wk-card'), btns = document.querySelector('.wk-btns');
  if(card){ card.classList.toggle('flipped', G.flipped); card.setAttribute('aria-label', G.flipped ? 'ด้านหลังบัตร' : 'แตะเพื่อพลิกบัตร'); }
  if(btns) btns.hidden = !G.flipped;
  sfx('pop');
}
function wkAnswer(know, btn){
  if(!G.run || G.id !== 'wortkarten' || !G.flipped || G.paused) return;
  const c = G.deck[G.i], box = wkBoxes(), k = wkKey(c);
  if(know){
    box[k] = Math.min(4, (box[k] || 0) + 1);
    if(!c.rep) G.known++;
    floatText(c.rep ? '✓' : '+1', btn, 'good'); sfx('ok');
    if(G.known && !c.rep && G.known % 5 === 0) comboPop(praise(G.known / 5 - 1), '.hud-stats');
  } else {
    box[k] = 0; sfx('pop');
    if(!c.rep) G.missed.push(c);
    if((c.rep || 0) < 2) G.deck.splice(Math.min(G.deck.length, G.i + 4), 0, {...c, rep:(c.rep || 0) + 1});
  }
  store.set('gt-wk', box);
  G.i++; G.flipped = false;
  if(G.i >= G.deck.length) return wkEnd();
  setTxt('h-card', `${Math.min(G.i + 1, G.deck.length)}/${G.deck.length}`); setTxt('h-known', G.known); setTxt('h-again', G.missed.length);
  wkDraw();
}
function wkEnd(){
  if(!G.run) return;
  const r = {...G}; G.run = false;
  const miss = r.missed.map(c => c.w);
  gameEnd('wortkarten', r.known, `รู้แล้ว ${r.known}/${r.n} คำ · ทบทวน ${miss.length} คำ · ${r.theme}`,
    miss.length ? `<h3>คำที่ควรทบทวน · Wiederholen</h3><div class="mistakes">${miss.map(w => `<div class="ex">${sayBtn(wFull(w))}<span class="de">${w[0] ? `<span class="g-${w[0]}">${w[0]}</span> ` : ''}${esc(w[1])}</span><span class="th">${esc(w[3])}</span></div>`).join('')}</div>` : '',
    null, 'Fertig!');
}
GAME_ROUTES.wortkarten = wkIntro;
STARTERS.wortkarten = wkStart;
Object.assign(GACT, {
  'wk-open': el => { if(el.dataset.id !== 'all'){ const t = T(el.dataset.id); if(t){ LEVEL = t.level; store.set('gt-level', LEVEL); } } WK_THEME = el.dataset.id; go('wortkarten'); },
  'wk-lv': el => { LEVEL = el.dataset.lv; store.set('gt-level', LEVEL); WK_THEME = 'all'; wkIntro(); },
  'wk-theme': el => { WK_THEME = el.dataset.id; wkIntro(); },
  'wk-dir': el => { WK_DIR = el.dataset.v; wkIntro(); },
  'wk-flip': (el, e) => { if(e && e.target.closest('.say')) return; wkFlip(); },
  'wk-know': el => wkAnswer(true, el),
  'wk-again': el => wkAnswer(false, el)
});
document.addEventListener('keydown', e => {
  if(!G.run || G.id !== 'wortkarten' || e.target.tagName === 'INPUT') return;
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
