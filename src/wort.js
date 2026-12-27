/* =====================================================================
   WORTSCHATZ engine: themes as topics, word list, questions,
   vocabulary level test (#wmix-a1 …), Wortkarten (flashcards)
   ===================================================================== */
const wFull = w => w[0] ? w[0] + ' ' + w[1] : w[1];
const wPlurals = w => (w[2] && w[2] !== 'pl') ? w[2].split('|') : [];
const WTOPICS = WORT.map(d => ({...d, wort:true, name:d.de, de:'Wortschatz: ' + d.de, desc:d.intro[1],
  learn(){ return wLearn(this); }, gen(){ return wGen(this); }}));
const wByLevel = lv => WTOPICS.filter(t => t.level === lv);
const W_TASK = {trans:'เลือกคำภาษาเยอรมันที่ถูกต้อง (ดู der / die / das ด้วย)', listen:'ฟังแล้วเลือกคำที่ได้ยิน', plural:'พิมพ์รูปพหูพจน์ (Plural)'};

/* ---------- questions made from the word list ---------- */
/* n wrong options of the same type (noun / not a noun): own theme first, then other themes of the level */
function wOthers(t, w, n){
  const fits = x => x !== w && !!x[0] === !!w[0] && wFull(x) !== wFull(w) && x[3] !== w[3];
  let out = shuffle(t.words.filter(fits)).slice(0, n).map(wFull);
  if(out.length < n){
    const more = shuffle(wByLevel(t.level).filter(o => o !== t).flatMap(o => o.words).filter(x => fits(x) && !out.includes(wFull(x))));
    out = out.concat(more.slice(0, n - out.length).map(wFull));
  }
  return out;
}
/* Thai → German (nouns: one option has the wrong article) */
function qTrans(t, w){
  const a = wFull(w);
  const o = w[0] ? [a, pick(['der','die','das'].filter(x => x !== w[0])) + ' ' + w[1], ...wOthers(t, w, 2)] : [a, ...wOthers(t, w, 3)];
  return {kind:'mc', vocab:'trans', s:w[3], hint:'Wie heißt das auf Deutsch?', tr:w[3], a, o:[...new Set(o)], why:[w[4], w[5]]};
}
/* listen and choose the word */
function qListen(t, w){
  const a = wFull(w);
  return {kind:'mc', vocab:'listen', s:'', hint:'', tr:w[3], a, o:[a, ...wOthers(t, w, 3)], why:[w[4], w[5]], say:a};
}
/* type the plural */
function qPlural(t, w){
  const pl = wPlurals(w);
  return {kind:'type', vocab:'plural', s:`${wFull(w)} → die ___`, hint:'Plural · พหูพจน์', tr:w[3], a:pl[0],
    alts:[...pl.slice(1), ...pl.map(p => 'die ' + p)],
    why:[`Plural: ${wFull(w)} → die ${pl.join(' / die ')}.`, `พหูพจน์ของ ${wFull(w)} คือ die ${pl.join(' หรือ die ')}`]};
}
/* 10 mixed questions: translate, listen, plural, hand-written (gap, odd one out, opposite, word pairs) */
function wGen(t, n = 10){
  const ws = shuffle(t.words), used = new Set();
  const take = (list, k) => { const out = []; for(const w of list){ if(out.length >= k) break; if(!used.has(w)){ used.add(w); out.push(w); } } return out; };
  const withPl = ws.filter(w => wPlurals(w).length);
  const nP = Math.min(2, withPl.length), nL = canSpeak ? 2 : 0, nX = Math.min(3, t.extra.length);
  const qs = [
    ...take(withPl, nP).map(w => qPlural(t, w)),
    ...take(ws, nL).map(w => qListen(t, w)),
    ...take(ws, n - nP - nL - nX).map(w => qTrans(t, w)),
    ...shuffle(t.extra).slice(0, nX).map(q => ({...q}))
  ];
  return firstNotListen(shuffle(qs));
}
/* iPhone plays sound only after a tap, so a listening question never comes first */
function firstNotListen(qs){
  const i = qs.findIndex(q => q.vocab !== 'listen');
  if(i > 0) [qs[0], qs[i]] = [qs[i], qs[0]];
  return qs;
}
/* vocabulary level test: 15 questions from all themes of the level */
function wMixQuestions(lv){
  const pools = shuffle(wByLevel(lv)).map(t => t.gen().map(q => ({...q, topic:t.id})));
  const qs = [];
  for(let k = 0; qs.length < 15 && k < 5; k++) for(const p of pools){ if(qs.length >= 15) break; if(p[k]) qs.push(p[k]); }
  return firstNotListen(shuffle(qs));
}

/* ---------- lesson page: word list ---------- */
const W_TIP = {
  A1:['Lerne Nomen immer mit Artikel und Plural: der Tisch, die Tische. Die Farben helfen: der = blau, die = rot, das = grün.',
      'จำคำนามพร้อม der / die / das และรูปพหูพจน์เสมอ เช่น der Tisch, die Tische สีช่วยให้จำง่าย: der = น้ำเงิน, die = แดง, das = เขียว'],
  A2:['Lerne jedes Wort mit einem Beispielsatz. Tippe auf 🔊 und sprich den Satz laut nach.',
      'จำคำศัพท์พร้อมประโยคตัวอย่าง แตะ 🔊 แล้วพูดตามออกเสียงดัง ๆ'],
  B1:['Achte auf Wörter, die zusammengehören: Müll trennen, Energie sparen, Angst haben vor.',
      'สังเกตคำที่ใช้คู่กัน เช่น Müll trennen, Energie sparen, Angst haben vor'],
  B2:['Lerne feste Verbindungen und Redewendungen als Ganzes. Die Bedeutung ist oft nicht wörtlich.',
      'จำวลีและสำนวนทั้งวลี เพราะความหมายมักไม่ตรงตามตัวอักษร']
};
function wLearn(t){
  const rows = t.words.map(w => {
    const pl = wPlurals(w);
    const art = w[0] ? `<b class="g-${w[0]}">${w[0]}</b> ` : '';
    const plTxt = w[2] === 'pl' ? '<small class="wl-pl">nur Plural · ใช้รูปพหูพจน์เท่านั้น</small>' : pl.length ? `<small class="wl-pl">Pl. die ${esc(pl.join(' / '))}</small>` : '';
    return `<div class="wl-row">
      <div class="wl-head">${sayBtn(wFull(w))}<span class="wl-de" lang="de">${art}${esc(w[1])}</span>${plTxt}<span class="wl-th">${esc(w[3])}</span></div>
      <div class="wl-ex">${sayBtn(w[4])}<span class="de">${esc(w[4])}</span><span class="th">${esc(w[5])}</span></div>
    </div>`;
  }).join('');
  return LEAD(t.intro[0], t.intro[1]) + TIP(...W_TIP[t.level]) + H(`${t.words.length} Wörter`, `คำศัพท์ ${t.words.length} คำ`) + `<div class="wl">${rows}</div>
    <p class="muted" style="margin-top:14px">ฝึกจำด้วยบัตรคำได้ในเกม <button class="btn ghost" type="button" data-act="wk-open" data-id="${t.id}">🃏 Wortkarten</button></p>`;
}

/* ---------- home: vocabulary section ---------- */
function homeWortHTML(){
  const list = wByLevel(LEVEL);
  if(!list.length) return '';
  const lv = LEVELS[LEVEL].h;
  return `<h2 class="sec-h">📚 Wortschatz ${LEVEL} <span>คำศัพท์</span></h2>
  <section class="mix wmix">
    <div><span class="de">Wortschatz-Test ${LEVEL}</span><span>แบบทดสอบคำศัพท์รวมทุกหัวข้อของระดับ ${LEVEL} จำนวน 15 ข้อ</span></div>
    <div class="wmix-btns">
      <button class="btn" type="button" data-act="wk-open" data-id="all">🃏 บัตรคำ</button>
      <button class="btn primary" type="button" data-act="go" data-h="wmix-${lv}">เริ่มทดสอบคำศัพท์ ${IC.next}</button>
    </div>
  </section>
  <section class="grid" aria-label="หัวข้อคำศัพท์ ${LEVEL}">
    ${list.map(t => { const p = PROG[t.id], best = p ? p.best : 0; return `
    <article class="card wcard">
      <div class="card-top"><span>${t.icon} ${t.words.length} คำ</span><span class="chip">Wortschatz</span></div>
      <h3>${esc(t.name)}</h3>
      <div class="th">${esc(t.th)}</div>
      <div class="prog"><div class="bar"><i style="width:${best}%"></i></div><span>${p ? 'สูงสุด ' + best + '%' : 'ยังไม่ได้ฝึก'}</span></div>
      <div class="card-actions">
        <button class="btn" type="button" data-act="go" data-h="${t.id}">คำศัพท์</button>
        <button class="btn primary" type="button" data-act="go" data-h="${t.id}-ueben">ฝึก</button>
      </div>
    </article>`; }).join('')}
  </section>`;
}

