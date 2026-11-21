
/* =====================================================================
   A1  (Menschen A1 · Schritte plus Neu 1–2 · Grammatik aktiv A1)
   ===================================================================== */

/* ---- 1. Verben im Präsens ---- */
const PRON = [
  {p:'ich',i:0,th:'ฉัน / ผม'},{p:'du',i:1,th:'เธอ / คุณ (คนสนิท)'},{p:'er',i:2,th:'เขา (ผู้ชาย)'},
  {p:'sie',i:2,th:'เธอ (ผู้หญิง 1 คน)'},{p:'Anna',i:2,th:'แอนนา (ชื่อคน ผันเหมือน er/sie)'},
  {p:'wir',i:3,th:'พวกเรา'},{p:'ihr',i:4,th:'พวกเธอ (คนสนิท)'},{p:'sie',i:5,th:'พวกเขา'},{p:'Sie',i:5,th:'คุณ (สุภาพ)'}
];
const PLABEL = ['ich','du','er/sie/es','wir','ihr','sie/Sie'];
const ENDS = ['-e','-st','-t','-en','-t','-en'];
const VERBS = [
  {inf:'spielen',th:'เล่น',obj:'Fußball'},
  {inf:'wohnen',th:'อาศัยอยู่',obj:'in Bangkok'},
  {inf:'lernen',th:'เรียน',obj:'Deutsch'},
  {inf:'kochen',th:'ทำอาหาร',obj:'Tom Yam'},
  {inf:'kaufen',th:'ซื้อ',obj:'Obst'},
  {inf:'machen',th:'ทำ',obj:'Hausaufgaben'},
  {inf:'arbeiten',th:'ทำงาน',obj:'in Phuket',f:['arbeite','arbeitest','arbeitet','arbeiten','arbeitet','arbeiten'],
    note:['Stamm auf -t: vor -st und -t steht ein -e- (du arbeitest, er arbeitet).','รากกริยาลงท้ายด้วย -t จึงต้องเติม -e- ก่อน -st และ -t เพื่อให้ออกเสียงได้']},
  {inf:'sein',th:'เป็น / อยู่ / คือ',obj:'müde',f:['bin','bist','ist','sind','seid','sind'],
    note:['sein ist unregelmäßig. Lernen Sie alle Formen.','sein เป็นกริยาไม่ปกติ ต้องท่องจำทุกรูป']},
  {inf:'haben',th:'มี',obj:'Hunger',f:['habe','hast','hat','haben','habt','haben'],
    note:['haben: du hast, er/sie/es hat (ohne b).','haben ไม่ปกติเฉพาะ du hast และ er/sie/es hat (ไม่มีตัว b)']},
  {inf:'fahren',th:'ไป (ด้วยยานพาหนะ) / ขับ',obj:'nach Berlin',f:['fahre','fährst','fährt','fahren','fahrt','fahren'],
    note:['Vokalwechsel a → ä nur bei du und er/sie/es.','fahren เปลี่ยนสระ a → ä เฉพาะ du และ er/sie/es']},
  {inf:'schlafen',th:'นอนหลับ',obj:'lange',f:['schlafe','schläfst','schläft','schlafen','schlaft','schlafen'],
    note:['Vokalwechsel a → ä nur bei du und er/sie/es.','schlafen เปลี่ยนสระ a → ä เฉพาะ du และ er/sie/es']},
  {inf:'sprechen',th:'พูด',obj:'Thai',f:['spreche','sprichst','spricht','sprechen','sprecht','sprechen'],
    note:['Vokalwechsel e → i nur bei du und er/sie/es.','sprechen เปลี่ยนสระ e → i เฉพาะ du และ er/sie/es']},
  {inf:'essen',th:'กิน',obj:'Reis',f:['esse','isst','isst','essen','esst','essen'],
    note:['Vokalwechsel e → i. Stamm auf -s: du isst.','essen เปลี่ยนสระ e → i และรากลงท้ายด้วย s จึงเป็น du isst (ไม่ใช่ issst)']},
  {inf:'lesen',th:'อ่าน',obj:'ein Buch',f:['lese','liest','liest','lesen','lest','lesen'],
    note:['Vokalwechsel e → ie: du liest, er liest.','lesen เปลี่ยนสระ e → ie เฉพาะ du และ er/sie/es']},
  {inf:'nehmen',th:'เอา / รับ',obj:'den Bus',f:['nehme','nimmst','nimmt','nehmen','nehmt','nehmen'],
    note:['Unregelmäßig: du nimmst, er nimmt.','nehmen ไม่ปกติ: du nimmst, er nimmt (เปลี่ยนสระและตัวสะกด)']},
  {inf:'heißen',th:'มีชื่อว่า',obj:'Mai',sg:true,f:['heiße','heißt','heißt','heißen','heißt','heißen'],
    note:['Stamm auf -ß: du heißt (kein zusätzliches s).','รากกริยาลงท้ายด้วย ß จึงเป็น du heißt (ไม่เติม s ซ้ำ)']}
];
const vforms = v => { if(v.f) return v.f; const st=v.inf.slice(0,-2); return [st+'e',st+'st',st+'t',v.inf,st+'t',v.inf]; };
function makeVerbQ(v, pr){
  const f = vforms(v), st = v.inf.slice(0,-2);
  return { kind:'type', s:`${cap(pr.p)} ___ ${v.obj}.`, hint:`${v.inf} = ${v.th}`, tr:`ประธาน: ${pr.p} = ${pr.th}`,
    a:f[pr.i], alts:[], table:{f, hi:pr.i},
    why: v.note || [`${v.inf} ist regelmäßig: Stamm ${st}- + Endung ${ENDS[pr.i]} (${PLABEL[pr.i]}).`,
                    `${v.inf} เป็นกริยาปกติ: ราก ${st}- + คำลงท้ายของ ${PLABEL[pr.i]} (${ENDS[pr.i]})`] };
}
function genVerbs(n=10){
  const out=[], seen=new Set(); let g=0;
  while(out.length<n && g++<500){
    const v=pick(VERBS), pr=pick(PRON);
    if(v.sg && pr.i>2) continue;
    const k=v.inf+'|'+pr.p+pr.i; if(seen.has(k)) continue; seen.add(k);
    out.push(makeVerbQ(v,pr));
  }
  return out;
}
topic({id:'verben', level:'A1', de:'Verben im Präsens', th:'การผันกริยาปัจจุบันกาล', desc:'ผันกริยาตามประธาน ich, du, er …', gen:()=>genVerbs(10),
learn:()=>`
${LEAD('Im Deutschen hat das Verb verschiedene Formen. Die Endung passt zum Subjekt: <b>Stamm + Endung</b>. Den Stamm findet man so: Infinitiv minus -en (spiel-en).',
'ภาษาไทยใช้กริยาเหมือนกันกับทุกประธาน (ฉันเล่น เขาเล่น) แต่กริยาภาษาเยอรมัน<b>เปลี่ยนรูปตามประธาน</b> วิธีผัน: ตัด -en ออกจากกริยารูปเต็ม แล้วเติมคำลงท้าย')}
${TBL(['Pronomen','ภาษาไทย','Endung','spielen'],[
 ['ich','_ฉัน / ผม','-e','spiel<b>e</b>'],['du','_เธอ / คุณ (คนสนิท)','-st','spiel<b>st</b>'],['er / sie / es','_เขา / เธอ / มัน','-t','spiel<b>t</b>'],
 ['wir','_พวกเรา','-en','spiel<b>en</b>'],['ihr','_พวกเธอ (คนสนิท)','-t','spiel<b>t</b>'],['sie / Sie','_พวกเขา / คุณ (สุภาพ)','-en','spiel<b>en</b>']])}
${H('Achtung','จุดที่ต้องระวัง')}
${UL([
 ['<b>Stamm auf -t / -d:</b> + e: du arbeitest, er arbeitet, ihr findet.','<b>รากลงท้ายด้วย -t หรือ -d</b> เติม -e- เพื่อให้ออกเสียงได้: du arbeitest, er arbeitet'],
 ['<b>Vokalwechsel</b> nur bei du und er/sie/es: a → ä (fahren: du fährst), e → i (sprechen: du sprichst), e → ie (lesen: du liest).','<b>กริยาเปลี่ยนสระ</b> เปลี่ยนเฉพาะ du และ er/sie/es: a → ä (fährst), e → i (sprichst), e → ie (liest)'],
 ['<b>sein</b> und <b>haben</b> sind unregelmäßig.','<b>sein</b> และ <b>haben</b> ไม่ปกติ ต้องท่องจำ']])}
${TBL(['','sein (เป็น / อยู่)','haben (มี)'], PLABEL.map((p,i)=>[p,['bin','bist','ist','sind','seid','sind'][i],['habe','hast','hat','haben','habt','haben'][i]]))}
${TIP('<b>sie oder Sie?</b> Das Verb hilft: sie spielt = eine Frau; sie spielen = mehrere Personen; Sie spielen = höflich (immer groß).',
'<b>sie หรือ Sie?</b> ดูจากกริยา: sie spielt = เธอเล่น (1 คน), sie spielen = พวกเขาเล่น, Sie spielen = คุณเล่น (สุภาพ ใช้ S ตัวใหญ่เสมอ)')}`});

/* ---- 2. Satzbau ---- */
topic({id:'satzbau', level:'A1', de:'Satzbau', th:'การเรียงคำในประโยค', desc:'กริยาต้องอยู่ตำแหน่งที่ 2 เสมอ', n:8,
learn:()=>`
${LEAD('Im Aussagesatz steht das konjugierte Verb immer auf <b>Position 2</b>. Auf Position 1 kann das Subjekt stehen oder eine andere Information (Zeit, Ort). Dann steht das Subjekt direkt nach dem Verb.',
'ภาษาไทยย้ายคำบอกเวลาไปไว้หน้าประโยคได้โดยไม่ต้องเปลี่ยนอะไร (วันนี้ฉันไปดูหนัง) แต่ภาษาเยอรมันมีกฎสำคัญ: <b>กริยาที่ผันแล้วต้องอยู่ตำแหน่งที่ 2 เสมอ</b> ถ้าตำแหน่งที่ 1 ไม่ใช่ประธาน ประธานจะย้ายไปอยู่หลังกริยาทันที')}
${POS(['Ich','gehe','heute ins Kino',''],['Heute','gehe','ich ins Kino',''],['Am Montag','habe','ich Deutschkurs',''])}
${EXS(ex('Heute gehe ich ins Kino.','วันนี้ฉันไปดูหนัง'), ex('Heute ich gehe ins Kino.','กริยาอยู่ตำแหน่งที่ 3','wrong'))}
${H('Satzklammer','กรอบประโยค')}
${P('Hat das Verb zwei Teile, steht der konjugierte Teil auf Position 2 und der zweite Teil am <b>Satzende</b>.','เมื่อกริยามีสองส่วน ส่วนที่ผันแล้วอยู่ตำแหน่งที่ 2 อีกส่วนไปอยู่<b>ท้ายประโยค</b>')}
${POS(['Ich','kann','gut','kochen'],['Ich','habe','gestern Pizza','gegessen'],['Er','steht','um 7 Uhr','auf'])}
${H('Fragen','ประโยคคำถาม')}
${EXS(ex('Wo wohnst du?','W-Frage: W-Wort = Position 1, Verb = Position 2'), ex('Sprichst du Thai?','Ja/Nein-Frage: กริยาขึ้นต้นประโยค'))}
${TIP('Auf Thai sagt man „ไหม“ am Ende. Auf Deutsch steht bei Ja/Nein-Fragen das <b>Verb am Anfang</b>.','ภาษาไทยเติม <b>„ไหม“</b> ท้ายประโยคเพื่อถาม แต่ภาษาเยอรมันย้าย<b>กริยามาไว้หน้าสุด</b>')}`,
pool:[
 O(['Ich|wohne|in Bangkok','In Bangkok|wohne|ich'],'ฉันอาศัยอยู่ที่กรุงเทพฯ',['Das Verb wohne steht auf Position 2.','กริยา wohne อยู่ตำแหน่งที่ 2 ขึ้นต้นด้วย ich หรือ in Bangkok ก็ได้'],['wohne']),
 O(['Heute|gehe|ich|ins Kino','Ich|gehe|heute|ins Kino'],'วันนี้ฉันไปดูหนัง',['Position 1 = heute → das Subjekt steht nach dem Verb.','ถ้าขึ้นต้นด้วย heute ประธาน ich ต้องอยู่หลังกริยา: Heute gehe ich …'],['gehe']),
 O(['Am Montag|habe|ich|Deutschkurs','Ich|habe|am Montag|Deutschkurs','Ich|habe|Deutschkurs|am Montag'],'วันจันทร์ฉันมีเรียนภาษาเยอรมัน',['habe steht immer auf Position 2.','กริยา habe ต้องอยู่ตำแหน่งที่ 2 เสมอ'],['habe']),
 O('Wo|wohnst|du','เธออาศัยอยู่ที่ไหน',['W-Frage: W-Wort auf Position 1, Verb auf Position 2.','W-Frage: คำแสดงคำถามตำแหน่งที่ 1 กริยาตำแหน่งที่ 2'],['wohnst'],'?'),
 O('Sprichst|du|Thai','เธอพูดภาษาไทยได้ไหม',['Ja/Nein-Frage: Das Verb steht auf Position 1.','คำถามแบบใช่/ไม่ใช่: กริยาขึ้นต้นประโยค'],['sprichst'],'?'),
 O('Was|machst|du|am Wochenende','เธอทำอะไรในวันหยุดสุดสัปดาห์',['W-Frage: was – machst – du.','W-Frage: was ตำแหน่ง 1 กริยา machst ตำแหน่ง 2 แล้วตามด้วยประธาน'],['machst'],'?'),
 O(['Morgen|fahren|wir|nach Chiang Mai','Wir|fahren|morgen|nach Chiang Mai'],'พรุ่งนี้พวกเราจะไปเชียงใหม่',['Position 1 = morgen → Verb, dann Subjekt.','ขึ้นต้นด้วย morgen แล้วกริยา fahren ต้องตามมาทันที จากนั้นจึงเป็นประธาน'],['fahren']),
 O('Wie|heißen|Sie','คุณชื่ออะไร',['W-Frage: wie – heißen – Sie.','W-Frage: wie ตำแหน่ง 1 กริยา heißen ตำแหน่ง 2'],['heißen'],'?'),
 O('Kommst|du|aus Thailand','เธอมาจากประเทศไทยใช่ไหม',['Ja/Nein-Frage: Verb auf Position 1.','คำถามแบบใช่/ไม่ใช่: กริยาขึ้นต้นประโยค'],['kommst'],'?'),
 O(['Ich|kann|gut|kochen'],'ฉันทำอาหารเก่ง',['Modalverb auf Position 2, Infinitiv am Ende.','Modalverb (kann) อยู่ตำแหน่งที่ 2 กริยารูปเต็ม (kochen) อยู่ท้ายประโยค'],['kann','kochen']),
 O(['Ich|habe|gestern|Pizza|gegessen','Gestern|habe|ich|Pizza|gegessen'],'เมื่อวานฉันกินพิซซ่า',['Perfekt: habe auf Position 2, gegessen am Ende.','Perfekt: habe อยู่ตำแหน่งที่ 2 และ gegessen อยู่ท้ายประโยค'],['habe','gegessen']),
 O(['Am Abend|trinke|ich|einen Tee','Ich|trinke|am Abend|einen Tee'],'ตอนเย็นฉันดื่มชา',['Verb auf Position 2.','กริยา trinke อยู่ตำแหน่งที่ 2'],['trinke'])
]});

/* ---- 3. Artikel ---- */
const RULE = {
  tag:['Wochentage sind maskulin.','วันในสัปดาห์เป็น der เสมอ'], monat:['Monate sind maskulin.','ชื่อเดือนเป็น der เสมอ'], jz:['Jahreszeiten sind maskulin.','ฤดูกาลเป็น der เสมอ'],
  er:['Personen auf -er sind meistens maskulin.','คนหรืออาชีพที่ลงท้ายด้วย -er มักเป็น der'], ling:['Nomen auf -ling sind maskulin.','คำที่ลงท้ายด้วย -ling เป็น der'],
  ung:['Nomen auf -ung sind immer feminin.','คำที่ลงท้ายด้วย -ung เป็น die เสมอ'], heit:['Nomen auf -heit sind immer feminin.','คำที่ลงท้ายด้วย -heit เป็น die เสมอ'],
  keit:['Nomen auf -keit sind immer feminin.','คำที่ลงท้ายด้วย -keit เป็น die เสมอ'], schaft:['Nomen auf -schaft sind immer feminin.','คำที่ลงท้ายด้วย -schaft เป็น die เสมอ'],
  ion:['Nomen auf -ion sind feminin.','คำที่ลงท้ายด้วย -ion เป็น die'], taet:['Nomen auf -tät sind feminin.','คำที่ลงท้ายด้วย -tät เป็น die'], ie:['Nomen auf -ie sind meistens feminin.','คำที่ลงท้ายด้วย -ie มักเป็น die'],
  e:['Nomen auf -e sind meistens feminin.','คำที่ลงท้ายด้วย -e ส่วนใหญ่เป็น die'], chen:['Nomen auf -chen sind immer neutral.','คำที่ลงท้ายด้วย -chen เป็น das เสมอ'],
  um:['Nomen auf -um sind meistens neutral.','คำที่ลงท้ายด้วย -um มักเป็น das'], ment:['Nomen auf -ment sind meistens neutral.','คำที่ลงท้ายด้วย -ment มักเป็น das'],
  inf:['Infinitive als Nomen sind immer neutral.','กริยารูปเต็มที่ใช้เป็นคำนามเป็น das เสมอ'], exE:['Ausnahme! Endung -e, aber maskulin.','ข้อยกเว้น! ลงท้ายด้วย -e แต่เป็น der ต้องจำ'],
  maedchen:['-chen ist immer neutral, auch bei Mädchen.','-chen เป็น das เสมอ แม้คำนี้จะหมายถึงเด็กผู้หญิง'], frau:['Weibliche Personen sind meistens feminin.','คำที่หมายถึงผู้หญิงมักเป็น die'],
  mann:['Männliche Personen sind meistens maskulin.','คำที่หมายถึงผู้ชายมักเป็น der'], none:['Keine Regel: Lernen Sie das Nomen immer mit Artikel.','ไม่มีกฎช่วย ต้องจำคำนามพร้อมคำนำหน้านาม']
};
const NOUNS = [
  ['der','Tisch','โต๊ะ'],['der','Stuhl','เก้าอี้'],['der','Hund','สุนัข'],['der','Mann','ผู้ชาย','mann'],['der','Montag','วันจันทร์','tag'],
  ['der','Sommer','ฤดูร้อน','jz'],['der','Januar','เดือนมกราคม','monat'],['der','Kaffee','กาแฟ'],['der','Lehrer','ครู (ผู้ชาย)','er'],
  ['der','Apfel','แอปเปิล'],['der','Bahnhof','สถานีรถไฟ'],['der','Schlüssel','กุญแจ'],['der','Frühling','ฤดูใบไม้ผลิ','ling'],['der','Käse','ชีส','exE'],
  ['die','Frau','ผู้หญิง','frau'],['die','Zeitung','หนังสือพิมพ์','ung'],['die','Freiheit','อิสรภาพ','heit'],['die','Freundschaft','มิตรภาพ','schaft'],
  ['die','Information','ข้อมูล','ion'],['die','Universität','มหาวิทยาลัย','taet'],['die','Möglichkeit','ความเป็นไปได้','keit'],['die','Lampe','โคมไฟ','e'],
  ['die','Tasche','กระเป๋า','e'],['die','Banane','กล้วย','e'],['die','Küche','ห้องครัว','e'],['die','Schule','โรงเรียน','e'],['die','Tür','ประตู'],['die','Familie','ครอบครัว','ie'],
  ['das','Kind','เด็ก'],['das','Mädchen','เด็กผู้หญิง','maedchen'],['das','Brötchen','ขนมปังก้อนเล็ก','chen'],['das','Buch','หนังสือ'],['das','Haus','บ้าน'],
  ['das','Auto','รถยนต์'],['das','Wasser','น้ำ'],['das','Fenster','หน้าต่าง'],['das','Bett','เตียง'],['das','Zimmer','ห้อง'],['das','Museum','พิพิธภัณฑ์','um'],
  ['das','Instrument','เครื่องดนตรี','ment'],['das','Essen','อาหาร','inf'],['das','Handy','โทรศัพท์มือถือ'],['das','Hotel','โรงแรม']
];
topic({id:'artikel', level:'A1', de:'der, die, das', th:'เพศของคำนาม', desc:'จำเพศของคำนามและกฎจากคำลงท้าย',
gen:()=>shuffle(NOUNS).slice(0,12).map(([a,w,th,r])=>({kind:'article',a,w,tr:th,why:RULE[r||'none']})),
learn:()=>`
${LEAD('Jedes Nomen hat ein Genus: <b>maskulin (der)</b>, <b>feminin (die)</b> oder <b>neutral (das)</b>. Das grammatische Genus ist oft nicht das natürliche Geschlecht. Lernen Sie jedes Nomen mit Artikel: <b>der Tisch</b>, nicht nur Tisch.',
'คำนามภาษาเยอรมันทุกคำมีเพศทางไวยากรณ์ 3 แบบ ซึ่งไม่ได้ตรงกับเพศจริงเสมอไป ภาษาไทยไม่มีระบบนี้ จึงควรจำคำนามพร้อมคำนำหน้านามทุกครั้ง เช่น จำว่า <b>der Tisch</b> ไม่ใช่แค่ Tisch')}
<div class="genders">
  <div class="gcard der"><span class="art">der</span><b>maskulin · เพศชาย</b><small>der Mann, der Tisch</small></div>
  <div class="gcard die"><span class="art">die</span><b>feminin · เพศหญิง</b><small>die Frau, die Lampe</small></div>
  <div class="gcard das"><span class="art">das</span><b>neutral · เพศกลาง</b><small>das Kind, das Buch</small></div>
</div>
${H('Regeln: Bedeutung und Endung','กฎช่วยจำจากความหมายและคำลงท้าย')}
${TBL(['<span class="g-der">der</span>','<span class="g-die">die</span>','<span class="g-das">das</span>'],[
 ['_Wochentage, Monate, Jahreszeiten<br><span class="de">der Montag, der Mai, der Winter</span>','_-ung, -heit, -keit, -schaft<br><span class="de">die Zeitung, die Freiheit</span>','_-chen, -lein<br><span class="de">das Mädchen, das Brötchen</span>'],
 ['_Personen auf -er · คน/อาชีพ -er<br><span class="de">der Lehrer, der Fahrer</span>','_-ion, -tät, -ie<br><span class="de">die Information, die Universität</span>','_-um, -ment<br><span class="de">das Museum, das Instrument</span>'],
 ['_-ling, -ismus<br><span class="de">der Frühling, der Tourismus</span>','_-e (meistens · ส่วนใหญ่)<br><span class="de">die Lampe, die Schule</span>','_Infinitiv als Nomen · กริยาเป็นคำนาม<br><span class="de">das Essen, das Lernen</span>']])}
${TIP('<b>Plural: immer die.</b> der Tisch → die Tische, das Kind → die Kinder.','<b>พหูพจน์ใช้ die เสมอ</b> ไม่ว่าคำนามจะเป็นเพศอะไร: der Tisch → die Tische')}
${TIP('Tipp: Schreiben Sie Nomen in Farbe: der = blau, die = rot, das = grün.','เคล็ดลับ: เขียนคำศัพท์ด้วยปากกาสามสี น้ำเงินสำหรับ der แดงสำหรับ die เขียวสำหรับ das แบบเดียวกับสีในแอปนี้')}`});

/* ---- 4. Negation ---- */
topic({id:'negation', level:'A1', de:'Negation: nicht / kein', th:'การปฏิเสธ', desc:'เมื่อไหร่ใช้ nicht เมื่อไหร่ใช้ kein',
learn:()=>`
${LEAD('<b>kein</b> negiert Nomen mit <i>ein</i> oder ohne Artikel. <b>nicht</b> negiert Verben, Adjektive, Orte und den ganzen Satz.',
'<b>kein</b> ใช้ปฏิเสธคำนามที่มี ein หรือไม่มีคำนำหน้านาม ส่วน <b>nicht</b> ใช้ปฏิเสธกริยา คำคุณศัพท์ สถานที่ และทั้งประโยค')}
${EXS(ex('Das ist ein Hund. → Das ist kein Hund.','นั่นคือสุนัข → นั่นไม่ใช่สุนัข'), ex('Ich habe Zeit. → Ich habe keine Zeit.','ฉันมีเวลา → ฉันไม่มีเวลา'), ex('Ich komme. → Ich komme nicht.','ฉันมา → ฉันไม่มา'), ex('Das ist gut. → Das ist nicht gut.','ดี → ไม่ดี'))}
${TBL(['','<span class="g-der">maskulin</span>','<span class="g-die">feminin</span>','<span class="g-das">neutral</span>','Plural'],[
 ['_<b>Nominativ</b>','kein','keine','kein','keine'],['_<b>Akkusativ</b>','!keinen','keine','kein','keine']])}
${H('Wo steht nicht?','nicht อยู่ตรงไหน')}
${UL([['Verb negieren: <b>am Satzende</b> – Ich komme heute nicht.','ปฏิเสธกริยา: วาง nicht <b>ท้ายประโยค</b>'],
 ['<b>vor</b> Adjektiv, Ort oder Infinitiv: nicht gut, nicht in Berlin, nicht kommen.','วาง nicht <b>หน้า</b>คำคุณศัพท์ สถานที่ หรือกริยารูปเต็ม']])}
${TIP('Mit der/die/das oder mein, dein … negiert man mit <b>nicht</b>: Das ist nicht mein Buch.','ถ้าคำนามมี der/die/das หรือ mein, dein … ให้ใช้ <b>nicht</b>: Das ist nicht mein Buch.')}`,
pool:[
 M('Ich habe ___ Auto.','das Auto','ฉันไม่มีรถยนต์',['kein','keine','keinen','nicht'],['Nomen mit ein → kein. Auto ist neutral: kein.','คำนามที่ใช้ ein ปฏิเสธด้วย kein; Auto เป็น das → kein']),
 M('Das ist ___ Hund, das ist eine Katze.','der Hund · Nominativ','นั่นไม่ใช่สุนัข นั่นคือแมว',['kein','keinen','keine','nicht'],['Nominativ maskulin: kein.','ประธานเพศชาย (Nominativ) → kein']),
 M('Ich trinke ___ Kaffee.','der Kaffee','ฉันไม่ดื่มกาแฟ',['keinen','kein','keine','nicht'],['Nomen ohne Artikel → kein; Akkusativ maskulin: keinen.','คำนามไม่มีคำนำหน้านามปฏิเสธด้วย kein; เป็นกรรมเพศชาย → keinen']),
 M('Er hat heute ___ Zeit.','die Zeit','วันนี้เขาไม่มีเวลา',['keine','kein','keinen','nicht'],['Zeit ist feminin: keine.','Zeit เป็น die → keine']),
 M('Das Essen ist ___ gut.','Adjektiv','อาหารไม่อร่อย',['nicht','kein','keine','keinen'],['Adjektive negiert man mit nicht.','คำคุณศัพท์ปฏิเสธด้วย nicht']),
 M('Ich komme heute ___.','Verb','วันนี้ฉันไม่มา',['nicht','kein','keine','keinen'],['Verb negieren: nicht am Satzende.','ปฏิเสธกริยาใช้ nicht วางท้ายประโยค']),
 M('Wir haben ___ Kinder.','die Kinder · Plural','พวกเราไม่มีลูก',['keine','kein','keinen','nicht'],['Plural: keine.','พหูพจน์ → keine']),
 M('Das ist ___ mein Buch.','mein Buch','นั่นไม่ใช่หนังสือของฉัน',['nicht','kein','keine','keinen'],['Mit Possessivartikel (mein) negiert man mit nicht.','คำนามที่มี mein/dein ปฏิเสธด้วย nicht ไม่ใช่ kein']),
 M('Sie wohnt ___ in Berlin.','Ort','เธอไม่ได้อาศัยอยู่ที่เบอร์ลิน',['nicht','kein','keine','keinen'],['nicht steht vor Ortsangaben.','nicht วางหน้าคำบอกสถานที่']),
 M('Er kann heute ___ kommen.','Modalverb + Infinitiv','วันนี้เขามาไม่ได้',['nicht','kein','keine','keinen'],['nicht steht vor dem Infinitiv am Ende.','nicht วางหน้ากริยารูปเต็มท้ายประโยค']),
 M('Hast du einen Bruder? – Nein, ich habe ___ Bruder.','der Bruder · Akkusativ','เธอมีพี่ชายไหม – ไม่ ฉันไม่มีพี่ชาย',['keinen','kein','nicht','keine'],['Akkusativ maskulin: keinen.','กรรมเพศชาย → keinen']),
 M('Der Film ist ___ interessant.','Adjektiv','หนังเรื่องนี้ไม่น่าสนใจ',['nicht','kein','keiner','keinen'],['Adjektiv → nicht.','คำคุณศัพท์ → nicht'])
]});

/* ---- 5. Possessivartikel ---- */
topic({id:'possessiv', level:'A1', de:'Possessivartikel', th:'คำแสดงความเป็นเจ้าของ', desc:'mein, dein, sein, ihr, unser …',
learn:()=>`
${LEAD('Possessivartikel zeigen, wem etwas gehört. Die Endungen sind wie bei <i>ein / kein</i>.','Possessivartikel บอกความเป็นเจ้าของ (ของฉัน ของเธอ …) คำลงท้ายเหมือน ein / kein')}
${TBL(['Person','Possessivartikel','ภาษาไทย'],[
 ['ich','mein','_ของฉัน'],['du','dein','_ของเธอ'],['er / es','sein','_ของเขา (ผู้ชาย) / ของมัน'],['sie','ihr','_ของเธอ (ผู้หญิง)'],
 ['wir','unser','_ของพวกเรา'],['ihr','euer','_ของพวกเธอ'],['sie','ihr','_ของพวกเขา'],['Sie','Ihr','_ของคุณ (สุภาพ)']])}
${TBL(['','<span class="g-der">maskulin</span>','<span class="g-die">feminin</span>','<span class="g-das">neutral</span>','Plural'],[
 ['_<b>Nominativ</b>','mein','meine','mein','meine'],['_<b>Akkusativ</b>','!meinen','meine','mein','meine']])}
${EXS(ex('Das ist meine Mutter.','นี่คือแม่ของฉัน'), ex('Peter sucht seinen Schlüssel.','ปีเตอร์หาลูกกุญแจของเขา'))}
${TIP('<b>sein</b> gehört zu er/es, <b>ihr</b> zu sie (Singular und Plural). Achtung: euer + e → <b>eure</b>.','<b>sein</b> ใช้กับ er/es ส่วน <b>ihr</b> ใช้กับ sie (ทั้งเอกพจน์และพหูพจน์) ระวัง: euer + e → <b>eure</b>')}`,
pool:[
 M('Das ist ___ Mutter.','ich · die Mutter','นี่คือแม่ของฉัน',['meine','mein','meinen','meiner'],['ich → mein; Mutter ist feminin: meine.','ich → mein; Mutter เป็น die → meine']),
 M('Wie heißt ___ Bruder?','du · der Bruder','พี่ชายของเธอชื่ออะไร',['dein','deine','deinen','mein'],['du → dein; Nominativ maskulin: dein.','du → dein; Bruder เป็นประธานเพศชาย ไม่เติมท้าย']),
 M('Peter sucht ___ Schlüssel.','er · der Schlüssel','ปีเตอร์หาลูกกุญแจของเขา',['seinen','sein','ihren','seine'],['er → sein; Akkusativ maskulin: seinen.','er → sein; เป็นกรรมเพศชาย → seinen']),
 M('Anna besucht ___ Oma.','sie · die Oma','แอนนาไปเยี่ยมยายของเธอ',['ihre','seine','ihr','ihren'],['sie (Anna) → ihr; Oma ist feminin: ihre.','sie (แอนนา) → ihr; Oma เป็น die → ihre']),
 M('Wir verkaufen ___ Auto.','wir · das Auto','พวกเรากำลังขายรถของพวกเรา',['unser','unsere','unseren','euer'],['wir → unser; neutral: unser.','wir → unser; Auto เป็น das ไม่เติมท้าย']),
 M('Ist das ___ Haus?','ihr (พวกเธอ) · das Haus','นี่คือบ้านของพวกเธอใช่ไหม',['euer','eure','unser','ihr'],['ihr → euer; neutral: euer.','ihr (พวกเธอ) → euer']),
 M('Wo ist ___ Tasche?','ihr (พวกเธอ) · die Tasche','กระเป๋าของพวกเธออยู่ที่ไหน',['eure','euer','euren','unsere'],['euer + e → eure.','euer + e → eure (ตัด e ตัวที่สองออก)']),
 M('Frau Müller, ist das ___ Handy?','Sie (สุภาพ) · das Handy','คุณมึลเลอร์ นี่คือโทรศัพท์ของคุณใช่ไหม',['Ihr','Ihre','Ihren','Sein'],['Sie → Ihr (groß geschrieben).','Sie → Ihr (ขึ้นต้นด้วยตัวใหญ่)']),
 M('Die Kinder lieben ___ Lehrerin.','sie (พวกเขา) · die Lehrerin','เด็ก ๆ รักครูของพวกเขา',['ihre','ihr','seine','ihren'],['sie (Plural) → ihr; feminin: ihre.','sie (พวกเขา) → ihr; Lehrerin เป็น die → ihre']),
 M('Ich rufe ___ Vater an.','ich · der Vater','ฉันโทรหาพ่อของฉัน',['meinen','mein','meine','meinem'],['Akkusativ maskulin: meinen.','กรรมเพศชาย → meinen']),
 M('Das sind ___ Eltern.','ich · die Eltern (Plural)','นี่คือพ่อแม่ของฉัน',['meine','mein','meinen','meiner'],['Plural: meine.','พหูพจน์ → meine']),
 M('Tom und Lisa, wo ist ___ Lehrer?','ihr (พวกเธอ) · der Lehrer','ทอมกับลิซ่า ครูของพวกเธออยู่ที่ไหน',['euer','eurer','euren','eure'],['ihr → euer; Nominativ maskulin: euer.','ihr → euer; ประธานเพศชาย → euer'])
]});

/* ---- 6. Akkusativ ---- */
topic({id:'akkusativ', level:'A1', de:'Akkusativ', th:'กรรมตรง', desc:'der → den: เปลี่ยนเฉพาะเพศชาย',
learn:()=>`
${LEAD('Der <b>Akkusativ</b> ist der Kasus für das direkte Objekt. Frage: <i>Wen?</i> oder <i>Was?</i>','<b>Akkusativ</b> คือรูปของคำนามที่เป็น<b>กรรมตรง</b> หรือสิ่งที่ถูกกระทำ ถามด้วย <i>Wen?</i> (ใคร) หรือ <i>Was?</i> (อะไร)')}
${EXS(ex('Ich kaufe einen Apfel.','ฉันซื้อแอปเปิลหนึ่งผล: ซื้ออะไร? einen Apfel = Akkusativ'))}
${TBL(['','<span class="g-der">maskulin</span>','<span class="g-die">feminin</span>','<span class="g-das">neutral</span>','Plural'],[
 ['_<b>Nominativ</b><br><small class="muted">ประธาน</small>','der / ein / kein','die / eine / keine','das / ein / kein','die / – / keine'],
 ['_<b>Akkusativ</b><br><small class="muted">กรรมตรง</small>','!den / einen / keinen','die / eine / keine','das / ein / kein','die / – / keine']])}
${TIP('<b>Nur maskulin ändert sich!</b> der → den, ein → einen, mein → meinen.','<b>เปลี่ยนเฉพาะเพศชายเท่านั้น!</b> der → den, ein → einen, mein → meinen เพศอื่นเหมือนเดิม')}
${H('Mit Akkusativ','คำที่ตามด้วย Akkusativ')}
${UL([['<b>Verben:</b> haben, brauchen, kaufen, sehen, essen, trinken, möchten, es gibt','<b>กริยา:</b> haben, brauchen, kaufen, sehen, essen, trinken, möchten, es gibt'],
 ['<b>Präpositionen:</b> für, um, durch, gegen, ohne (= FUDGO)','<b>บุพบท:</b> für, um, durch, gegen, ohne (จำเป็นคำว่า <b>FUDGO</b>)']])}
${EXS(ex('Das Geschenk ist für meinen Vater.','ของขวัญนี้สำหรับพ่อของฉัน'), ex('Hier gibt es einen Supermarkt.','ที่นี่มีซูเปอร์มาร์เก็ต'))}`,
pool:[
 M('Ich habe ___ Hund.','ein · der Hund','ฉันมีสุนัขหนึ่งตัว',['einen','ein','eine','einem'],['Hund ist maskulin, Akkusativobjekt von haben: ein → einen.','Hund เป็น der และเป็นกรรมตรงของ haben → einen']),
 M('Ich kaufe ___ Tasche.','ein · die Tasche','ฉันซื้อกระเป๋าหนึ่งใบ',['eine','ein','einen','einer'],['Feminin im Akkusativ: eine (keine Änderung).','Tasche เป็น die ใน Akkusativ ไม่เปลี่ยน → eine']),
 M('Wir lesen ___ Buch.','ein · das Buch','พวกเราอ่านหนังสือหนึ่งเล่ม',['ein','einen','eine','eines'],['Neutral im Akkusativ: ein (keine Änderung).','Buch เป็น das ใน Akkusativ ไม่เปลี่ยน → ein']),
 M('Siehst du ___ Mann dort?','der · der Mann','เธอเห็นผู้ชายคนนั้นไหม',['den','der','dem','die'],['sehen + Akkusativ, maskulin: der → den.','Mann เป็นกรรมตรงของ sehen และเป็นเพศชาย → den']),
 M('Ich trinke ___ Kaffee.','der · der Kaffee','ฉันดื่มกาแฟ',['den','der','dem','das'],['Kaffee ist maskulin, Akkusativ: den.','Kaffee เป็น der และเป็นกรรมตรง → den']),
 M('Kennst du ___ Frau?','die · die Frau','เธอรู้จักผู้หญิงคนนั้นไหม',['die','der','den','dem'],['Feminin im Akkusativ bleibt die.','เพศหญิงใน Akkusativ ยังคงเป็น die']),
 M('Wir besuchen ___ Museum.','das · das Museum','พวกเราไปชมพิพิธภัณฑ์',['das','den','dem','der'],['Museum ist neutral: das bleibt das.','Museum เป็น das ไม่เปลี่ยน']),
 M('Ich brauche ___ Stuhl.','ein · der Stuhl','ฉันต้องการเก้าอี้หนึ่งตัว',['einen','ein','eine','einem'],['brauchen + Akkusativ; maskulin: einen.','brauchen ตามด้วยกรรมตรง และ Stuhl เป็น der → einen']),
 M('Er hat ___ Bruder.','kein · der Bruder','เขาไม่มีพี่ชายหรือน้องชาย',['keinen','kein','keine','keinem'],['Akkusativ maskulin: keinen.','Bruder เป็น der และเป็นกรรมตรง → keinen']),
 M('Das Geschenk ist für ___ Vater.','mein · der Vater','ของขวัญนี้สำหรับพ่อของฉัน',['meinen','mein','meine','meinem'],['für + Akkusativ; maskulin: meinen.','für ตามด้วย Akkusativ เสมอ และ Vater เป็น der → meinen']),
 M('Hier gibt es ___ Supermarkt.','ein · der Supermarkt','ที่นี่มีซูเปอร์มาร์เก็ต',['einen','ein','eine','einem'],['es gibt + Akkusativ: einen.','es gibt (มี) ตามด้วย Akkusativ เสมอ → einen']),
 M('Wir gehen durch ___ Park.','der · der Park','พวกเราเดินผ่านสวนสาธารณะ',['den','der','dem','des'],['durch + Akkusativ: den.','durch ตามด้วย Akkusativ เสมอ → den Park']),
 M('Ich möchte ___ Kuchen, bitte.','ein · der Kuchen','ขอเค้กหนึ่งชิ้น',['einen','ein','eine','einer'],['möchten + Akkusativ; maskulin: einen.','möchten ตามด้วยกรรมตรง และ Kuchen เป็น der → einen'])
]});

/* ---- 7. Trennbare Verben ---- */
topic({id:'trennbar', level:'A1', de:'Trennbare Verben', th:'กริยาแยกได้', desc:'aufstehen, einkaufen, anrufen …',
learn:()=>`
${LEAD('Trennbare Verben haben ein Präfix: <b>auf-, an-, ein-, mit-, ab-, fern-, aus-</b>. Im Satz steht das Präfix am Ende. Man betont das Präfix: <b>auf</b>stehen.',
'กริยาแยกได้มีคำนำหน้า เช่น <b>auf-, an-, ein-, mit-, ab-, fern-, aus-</b> เมื่ออยู่ในประโยค คำนำหน้าจะแยกไป<b>อยู่ท้ายประโยค</b> และออกเสียงเน้นที่คำนำหน้า')}
${POS(['Ich','stehe','um 7 Uhr','auf'],['Wir','kaufen','am Samstag','ein'],['Der Film','fängt','um 20 Uhr','an'])}
${TBL(['Verb','ภาษาไทย','Beispiel'],[
 ['aufstehen','_ตื่นนอน','Ich stehe früh auf.'],['anrufen','_โทรหา','Ich rufe dich an.'],['einkaufen','_ซื้อของ','Wir kaufen ein.'],
 ['fernsehen','_ดูโทรทัศน์','Er sieht fern.'],['mitkommen','_มาด้วย','Kommst du mit?'],['abholen','_ไปรับ','Ich hole dich ab.'],
 ['ankommen','_มาถึง','Der Zug kommt an.'],['anfangen','_เริ่ม','Der Kurs fängt an.'],['aufräumen','_จัดเก็บ / ทำความสะอาด','Ich räume auf.']])}
${TIP('Mit Modalverb steht das Verb zusammen am Ende: Ich muss früh <b>aufstehen</b>.','เมื่อมี Modalverb กริยาจะกลับมาติดกันท้ายประโยค: Ich muss früh <b>aufstehen</b>.')}`,
pool:[
 O(['Ich|stehe|um 7 Uhr|auf','Um 7 Uhr|stehe|ich|auf'],'ฉันตื่นนอนตอน 7 โมง',['aufstehen: stehe auf Position 2, auf am Ende.','stehe อยู่ตำแหน่ง 2 ส่วน auf ไปอยู่ท้ายประโยค'],['stehe','auf']),
 O(['Wir|kaufen|am Samstag|ein','Am Samstag|kaufen|wir|ein'],'วันเสาร์พวกเราไปซื้อของ',['einkaufen: kaufen … ein.','einkaufen: kaufen อยู่ตำแหน่ง 2 และ ein อยู่ท้ายประโยค'],['kaufen','ein']),
 O('Rufst|du|mich|morgen|an','พรุ่งนี้เธอจะโทรหาฉันไหม',['Ja/Nein-Frage: Verb auf Position 1, an am Ende.','คำถามแบบใช่/ไม่ใช่: กริยาขึ้นต้น และ an อยู่ท้ายประโยค'],['rufst','an'],'?'),
 O(['Der Film|fängt|um 20 Uhr|an','Um 20 Uhr|fängt|der Film|an'],'หนังเริ่มตอนสองทุ่ม',['anfangen: fängt … an (a → ä).','anfangen: fängt … an (เปลี่ยนสระ a → ä)'],['fängt','an']),
 M('Er ___ abends fern.','fernsehen','ตอนเย็นเขาดูโทรทัศน์',['sieht','seht','fernsieht','sehen'],['fernsehen: e → ie bei er; fern am Ende.','fernsehen: er sieht … fern (เปลี่ยนสระ e → ie)']),
 M('Kommst du heute Abend ___?','mitkommen','คืนนี้เธอจะมาด้วยไหม',['mit','an','auf','ein'],['mitkommen: Präfix mit am Satzende.','mitkommen: mit อยู่ท้ายประโยค']),
 M('Ich ___ dich am Bahnhof ab.','abholen','ฉันจะไปรับเธอที่สถานีรถไฟ',['hole','abhole','holst','holt'],['abholen: ich hole … ab.','abholen: ich hole … ab']),
 M('Wann ___ der Zug ___?','ankommen','รถไฟมาถึงกี่โมง',['kommt … an','kommen … an','kommt … ab','ankommt … an'],['ankommen: kommt auf Position 2, an am Ende.','ankommen: kommt ตำแหน่ง 2, an ท้ายประโยค']),
 M('Welcher Satz ist richtig?','ประโยคไหนถูกต้อง','ฉันจัดห้องของฉัน',['Ich räume mein Zimmer auf.','Ich aufräume mein Zimmer.','Ich räume auf mein Zimmer.'],['Das Präfix auf steht am Satzende.','คำนำหน้า auf ต้องอยู่ท้ายประโยค']),
 M('Kannst du bitte das Fenster ___?','aufmachen','เธอช่วยเปิดหน้าต่างหน่อยได้ไหม',['aufmachen','machen auf','aufmacht','auf machen'],['Mit Modalverb: Infinitiv zusammen am Ende.','เมื่อมี Modalverb กริยาแยกได้จะกลับมาติดกันท้ายประโยค']),
 M('Sie ___ ihre Mutter jeden Tag an.','anrufen · sie = เธอ','เธอโทรหาแม่ทุกวัน',['ruft','rufen','anruft','rufst'],['anrufen: sie ruft … an.','anrufen: sie ruft … an']),
 M('Wir ___ heute nicht ein.','einkaufen','วันนี้พวกเราไม่ไปซื้อของ',['kaufen','einkaufen','kauft','kaufe'],['einkaufen: wir kaufen … ein.','einkaufen: wir kaufen … ein'])
]});

/* ---- 8. Zeitangaben ---- */
topic({id:'zeitpraep', level:'A1', de:'Zeitangaben: am, um, im', th:'บุพบทบอกเวลา', desc:'am Montag, um 8 Uhr, im Juli',
learn:()=>`
${LEAD('Für Zeitangaben benutzt man <b>um</b>, <b>am</b>, <b>im</b> und <b>von … bis</b>.','ใช้ <b>um</b>, <b>am</b>, <b>im</b> และ <b>von … bis</b> บอกเวลา')}
${TBL(['','Wann? · เมื่อไหร่','Beispiel'],[
 ['um','_Uhrzeit · เวลาบนนาฬิกา','um 8 Uhr, um halb neun'],
 ['am','_Tage, Datum, Tageszeit · วัน วันที่ ช่วงเวลาของวัน','am Montag, am 3. Mai, am Abend, am Wochenende'],
 ['im','_Monate, Jahreszeiten · เดือน ฤดู','im Juli, im Winter'],
 ['von … bis','_Zeitraum · ช่วงเวลา','von 9 bis 17 Uhr']])}
${EXS(ex('Der Kurs beginnt am Montag um 9 Uhr.','คอร์สเริ่มวันจันทร์เก้าโมง'), ex('Im Sommer fahren wir ans Meer.','ฤดูร้อนพวกเราไปทะเล'))}
${TIP('Ausnahme: <b>in der Nacht</b> (nicht: am Nacht).','ข้อยกเว้น: <b>in der Nacht</b> (กลางคืน) ไม่ใช่ am Nacht')}`,
pool:[
 M('Ich komme ___ Montag.','Wochentag','ฉันจะมาวันจันทร์',['am','um','im','in'],['Wochentage: am.','วันในสัปดาห์ใช้ am']),
 M('Der Kurs beginnt ___ 9 Uhr.','Uhrzeit','คอร์สเริ่มเก้าโมง',['um','am','im','in'],['Uhrzeit: um.','เวลาบนนาฬิกาใช้ um']),
 M('Wir fahren ___ Juli nach Deutschland.','Monat','เดือนกรกฎาคมพวกเราจะไปเยอรมนี',['im','am','um','in'],['Monate: im.','เดือนใช้ im']),
 M('___ Winter ist es kalt.','Jahreszeit','ฤดูหนาวอากาศหนาว',['Im','Am','Um','In'],['Jahreszeiten: im.','ฤดูใช้ im']),
 M('Ich arbeite ___ Vormittag.','Tageszeit','ฉันทำงานช่วงสาย',['am','im','um','in'],['Tageszeiten: am Morgen, am Vormittag, am Abend.','ช่วงเวลาของวันใช้ am']),
 M('Ich schlafe ___ der Nacht.','die Nacht','ฉันนอนตอนกลางคืน',['in','am','im','um'],['Ausnahme: in der Nacht.','ข้อยกเว้น: in der Nacht']),
 M('Die Bank ist ___ 9 ___ 17 Uhr geöffnet.','Zeitraum','ธนาคารเปิดตั้งแต่ 9 โมงถึง 5 โมงเย็น',['von … bis','um … bis','am … bis','von … um'],['Zeitraum: von … bis.','ช่วงเวลาใช้ von … bis']),
 M('Mein Geburtstag ist ___ 3. Mai.','Datum','วันเกิดของฉันคือวันที่ 3 พฤษภาคม',['am','im','um','in'],['Datum: am.','วันที่ใช้ am']),
 M('___ Wochenende besuche ich meine Eltern.','das Wochenende','สุดสัปดาห์ฉันไปเยี่ยมพ่อแม่',['Am','Im','Um','In'],['am Wochenende.','am Wochenende']),
 M('Wir essen ___ 12 Uhr zu Mittag.','Uhrzeit','พวกเรากินข้าวกลางวันตอนเที่ยง',['um','am','im','von'],['Uhrzeit: um.','เวลาบนนาฬิกาใช้ um']),
 M('___ Herbst regnet es oft.','Jahreszeit','ฤดูใบไม้ร่วงฝนตกบ่อย',['Im','Am','Um','In'],['Jahreszeiten: im.','ฤดูใช้ im']),
 M('Der Film beginnt ___ Abend ___ acht.','Tageszeit + Uhrzeit','หนังเริ่มตอนเย็น สองทุ่ม',['am … um','um … am','im … um','am … am'],['am Abend, um acht.','ช่วงเวลาของวัน am + เวลา um'])
]});

/* ---- 9. Modalverben ---- */
topic({id:'modalverben', level:'A1', de:'Modalverben', th:'กริยาช่วยบอกทัศนคติ', desc:'können, müssen, wollen, dürfen …',
learn:()=>`
${LEAD('Modalverben sagen: Ich kann / muss / will / darf / soll / möchte etwas tun. Das Modalverb steht auf Position 2, der Infinitiv am Ende.',
'Modalverben บอกความสามารถ ความจำเป็น ความต้องการ หรือการอนุญาต ใช้คู่กับกริยารูปเต็มที่อยู่<b>ท้ายประโยค</b>')}
${TBL(['','können','müssen','wollen','dürfen','sollen','möchten'],[
 ['_<span class="muted">ภาษาไทย</span>','_สามารถ','_ต้อง','_ต้องการ','_ได้รับอนุญาต','_ควร','_อยากจะ (สุภาพ)'],
 ['ich','!kann','!muss','!will','!darf','!soll','!möchte'],['du','kannst','musst','willst','darfst','sollst','möchtest'],
 ['er/sie/es','!kann','!muss','!will','!darf','!soll','!möchte'],['wir','können','müssen','wollen','dürfen','sollen','möchten'],
 ['ihr','könnt','müsst','wollt','dürft','sollt','möchtet'],['sie/Sie','können','müssen','wollen','dürfen','sollen','möchten']])}
${UL([['<b>ich</b> und <b>er/sie/es</b> haben dieselbe Form, ohne Endung: ich kann, er kann.','<b>ich</b> และ <b>er/sie/es</b> ใช้รูปเดียวกัน ไม่มีคำลงท้าย (ไม่ใช่ er kannt)'],
 ['Im Singular ändert sich oft der Vokal: können → kann, müssen → muss, dürfen → darf, wollen → will.','เอกพจน์มักเปลี่ยนสระ: können → kann, müssen → muss'],
 ['Der Infinitiv steht am Ende: Ich muss heute <b>arbeiten</b>.','กริยาตัวที่สองอยู่ท้ายประโยคในรูปเต็ม']])}
${EXS(ex('Ich kann gut schwimmen.','ฉันว่ายน้ำเก่ง'), ex('Hier darf man nicht rauchen.','ที่นี่ห้ามสูบบุหรี่'))}
${TIP('<b>nicht dürfen</b> = verboten. <b>nicht müssen</b> = nicht nötig.','<b>nicht dürfen</b> = ห้าม แต่ <b>nicht müssen</b> = ไม่จำเป็นต้อง (ไม่ได้แปลว่าห้าม)')}`,
pool:[
 M('Ich ___ gut schwimmen.','können','ฉันว่ายน้ำเก่ง',['kann','kannst','können','kannt'],['ich + können → kann (ohne Endung).','ich + können → kann (ไม่มีคำลงท้าย)']),
 M('Du ___ mehr lernen.','müssen','เธอต้องเรียนให้มากกว่านี้',['musst','muss','müsst','müssen'],['du + müssen → musst.','du + müssen → musst']),
 M('Er ___ nach Deutschland fahren.','wollen','เขาอยากไปประเทศเยอรมนี',['will','willt','wollt','wollen'],['er + wollen → will.','er + wollen → will (o → i ไม่มีคำลงท้าย)']),
 M('Hier ___ man nicht rauchen.','dürfen','ที่นี่ห้ามสูบบุหรี่',['darf','darfst','dürft','dürfen'],['man = er/sie/es → darf.','man ผันเหมือน er/sie/es → darf; nicht dürfen = ห้าม']),
 M('Wir ___ zwei Kaffee, bitte.','möchten','พวกเราขอกาแฟสองแก้ว',['möchten','möchte','möchtet','möchtest'],['wir + möchten → möchten.','wir + möchten → möchten']),
 M('___ du mir helfen?','können','เธอช่วยฉันหน่อยได้ไหม',['Kannst','Kann','Könnt','Können'],['Ja/Nein-Frage, du → kannst.','คำถามแบบใช่/ไม่ใช่ กริยาขึ้นต้น และ du → kannst']),
 M('Ihr ___ leise sein.','sollen','พวกเธอควรเงียบ ๆ',['sollt','soll','sollst','sollen'],['ihr + sollen → sollt.','ihr + sollen → sollt']),
 M('Sie ___ heute lange arbeiten.','müssen · sie = เธอ','วันนี้เธอต้องทำงานดึก',['muss','musst','müssen','müsst'],['sie (Singular) wie er → muss.','sie (เธอ 1 คน) ผันเหมือน er → muss']),
 M('Ich ___ ein Eis essen.','möchten','ฉันอยากกินไอศกรีม',['möchte','möchten','möchtest','möchtet'],['ich + möchten → möchte.','ich + möchten → möchte']),
 M('Kinder ___ keinen Alkohol trinken.','dürfen','เด็กห้ามดื่มแอลกอฮอล์',['dürfen','darf','darfst','dürft'],['Kinder = Plural (sie) → dürfen.','Kinder เป็นพหูพจน์ → dürfen']),
 M('Welche Sprachen ___ du sprechen?','können','เธอพูดภาษาอะไรได้บ้าง',['kannst','kann','könnt','können'],['du + können → kannst.','du + können → kannst']),
 M('Welcher Satz ist richtig?','ประโยคไหนถูกต้อง','ฉันพูดภาษาเยอรมันได้',['Ich kann Deutsch sprechen.','Ich kann sprechen Deutsch.','Ich sprechen kann Deutsch.'],['Modalverb auf Position 2, Infinitiv am Ende.','Modalverb อยู่ตำแหน่งที่ 2 และกริยารูปเต็มอยู่ท้ายประโยค'])
]});

/* ---- 10. Perfekt ---- */
topic({id:'perfekt', level:'A1', de:'Perfekt', th:'การเล่าเรื่องในอดีต', desc:'haben / sein + Partizip II',
learn:()=>`
${LEAD('Mit dem <b>Perfekt</b> spricht man über die Vergangenheit: <b>haben/sein</b> (Position 2) + <b>Partizip II</b> (Satzende).',
'<b>Perfekt</b> ใช้เล่าเรื่องที่เกิดขึ้นแล้วในภาษาพูด ภาษาไทยเพียงเติม „แล้ว“ หรือ „เมื่อวาน“ แต่ภาษาเยอรมันใช้กริยา 2 ส่วน: <b>haben/sein</b> (ตำแหน่งที่ 2) + <b>Partizip II</b> (ท้ายประโยค)')}
${POS(['Ich','habe','gestern Pizza','gegessen'],['Wir','sind','nach Berlin','gefahren'])}
${H('Partizip II','การสร้าง Partizip II')}
${TBL(['Typ · ประเภท','Form · รูปแบบ','Beispiel'],[
 ['_regelmäßig · กริยาปกติ','ge- … -t','machen → gemacht, lernen → gelernt'],
 ['_unregelmäßig · กริยาไม่ปกติ','ge- … -en','essen → gegessen, trinken → getrunken'],
 ['_trennbar · กริยาแยกได้','_-ge- in der Mitte · ge อยู่ตรงกลาง','aufstehen → aufgestanden'],
 ['_be-, ver-, er-, -ieren','_ohne ge- · ไม่มี ge-','besuchen → besucht, studieren → studiert']])}
${H('haben oder sein?','ใช้ haben หรือ sein')}
${UL([['<b>sein</b>: Bewegung von A nach B (gehen, fahren, fliegen, kommen), Zustandsänderung (aufstehen, einschlafen), sein, bleiben.','<b>sein</b>: การเคลื่อนที่จาก A ไป B, การเปลี่ยนสภาพ และ sein, bleiben'],
 ['<b>haben</b>: fast alle anderen Verben.','<b>haben</b>: กริยาอื่นเกือบทั้งหมด']])}
${EXS(ex('Ich bin um sieben Uhr aufgestanden.','ฉันตื่นนอนตอนเจ็ดโมง'), ex('Wir haben das Museum besucht.','พวกเราไปชมพิพิธภัณฑ์มา'))}`,
pool:[
 M('Ich ___ Pizza ___.','essen','ฉันกินพิซซ่าแล้ว',['habe … gegessen','bin … gegessen','habe … geesst','habe … gegesst'],['essen: mit haben, Partizip II: gegessen.','essen ใช้ haben; Partizip II: gegessen']),
 M('Wir ___ nach Berlin ___.','fahren','พวกเราไปเบอร์ลินมา',['sind … gefahren','haben … gefahrt','haben … gefahren','sind … gefahrt'],['Bewegung von A nach B → sein; gefahren.','fahren คือการเคลื่อนที่ → ใช้ sein; gefahren']),
 M('Er ___ zwei Jahre Deutsch ___.','lernen','เขาเรียนภาษาเยอรมันมาสองปี',['hat … gelernt','ist … gelernt','hat … gelernen','hat … lernt'],['regelmäßig: ge-lern-t, mit haben.','กริยาปกติ: ge + lern + t และใช้ haben']),
 M('Du ___ lange ___.','schlafen','เธอนอนนานมาก',['hast … geschlafen','bist … geschlafen','hast … geschlaft','hast … geschläft'],['keine Bewegung → haben; geschlafen.','schlafen ไม่ได้เคลื่อนที่ → haben; geschlafen']),
 M('Sie ___ früh nach Hause ___.','gehen · sie = เธอ','เธอกลับบ้านเร็ว',['ist … gegangen','hat … gegangen','ist … gegeht','hat … gegeht'],['Bewegung → sein; gegangen.','gehen คือการเคลื่อนที่ → sein; gegangen']),
 M('Ich ___ gestern ein Buch ___.','lesen','เมื่อวานฉันอ่านหนังสือเล่มหนึ่ง',['habe … gelesen','bin … gelesen','habe … gelest','habe … geliest'],['lesen: haben + gelesen.','lesen ใช้ haben; gelesen']),
 M('Wir ___ viel Wasser ___.','trinken','พวกเราดื่มน้ำเยอะ',['haben … getrunken','haben … getrinkt','sind … getrunken','haben … getranken'],['trinken: haben + getrunken.','trinken ใช้ haben; getrunken (i → u)']),
 M('Er ___ um sechs Uhr ___.','aufstehen','เขาตื่นนอนตอนหกโมง',['ist … aufgestanden','hat … aufgestanden','ist … geaufstanden','hat … aufgesteht'],['Zustandsänderung → sein; auf-ge-standen.','aufstehen คือการเปลี่ยนสภาพ → sein; ge อยู่ตรงกลาง']),
 M('Ihr ___ das Museum ___.','besuchen','พวกเธอไปเที่ยวชมพิพิธภัณฑ์มา',['habt … besucht','habt … gebesucht','seid … besucht','habt … besuchen'],['be- → ohne ge-: besucht.','กริยาขึ้นต้นด้วย be- ไม่เติม ge-: besucht']),
 M('Was ___ du am Wochenende ___?','machen','สุดสัปดาห์ที่ผ่านมาเธอทำอะไร',['hast … gemacht','bist … gemacht','hast … gemachen','hast … macht'],['machen: ge-mach-t, mit haben.','machen กริยาปกติ: gemacht และใช้ haben']),
 M('Sie ___ eine Woche in Hamburg ___.','bleiben · sie = พวกเขา','พวกเขาพักอยู่ที่ฮัมบวร์กหนึ่งสัปดาห์',['sind … geblieben','haben … geblieben','sind … gebleibt','haben … gebleibt'],['bleiben: Ausnahme mit sein.','bleiben เป็นข้อยกเว้นที่ใช้ sein']),
 M('Ich ___ in Chiang Mai Germanistik ___.','studieren','ฉันเรียนเอกภาษาเยอรมันที่เชียงใหม่',['habe … studiert','habe … gestudiert','bin … studiert','habe … studieren'],['-ieren → ohne ge-: studiert.','กริยาลงท้าย -ieren ไม่เติม ge-: studiert']),
 M('Wann ___ ihr in Bangkok ___?','ankommen','พวกเธอมาถึงกรุงเทพฯ เมื่อไหร่',['seid … angekommen','habt … angekommen','seid … angekommt','seid … geankommen'],['Bewegung → sein; an-ge-kommen.','ankommen → sein; an-ge-kommen'])
]});

/* ---- 11. Imperativ ---- */
topic({id:'imperativ', level:'A1', de:'Imperativ', th:'ประโยคคำสั่งและขอร้อง', desc:'Komm! Kommt! Kommen Sie!',
learn:()=>`
${LEAD('Mit dem Imperativ macht man Bitten, Aufforderungen und gibt Tipps. Es gibt drei Formen: <b>du</b>, <b>ihr</b> und <b>Sie</b>.','Imperativ ใช้ขอร้อง สั่ง หรือแนะนำ มี 3 รูป: <b>du</b>, <b>ihr</b> และ <b>Sie</b>')}
${TBL(['Infinitiv','du','ihr','Sie'],[
 ['kommen','Komm!','Kommt!','Kommen Sie!'],['nehmen','!Nimm!','Nehmt!','Nehmen Sie!'],['lesen','!Lies!','Lest!','Lesen Sie!'],
 ['fahren','Fahr!','Fahrt!','Fahren Sie!'],['aufstehen','Steh auf!','Steht auf!','Stehen Sie auf!'],['sein','!Sei!','!Seid!','!Seien Sie!']])}
${UL([['<b>du</b>: du-Form ohne <i>du</i> und ohne <i>-st</i>: du kommst → Komm!','<b>du</b>: ตัด du และ -st ออก: du kommst → Komm!'],
 ['e → i / ie bleibt (Nimm! Lies!), a → ä nicht (Fahr!).','กริยาที่เปลี่ยน e → i / ie ยังคงเปลี่ยน (Nimm!) แต่ a → ä ไม่เปลี่ยน (Fahr!)'],
 ['<b>ihr</b>: ihr-Form ohne <i>ihr</i>: ihr kommt → Kommt!','<b>ihr</b>: ตัด ihr ออก: ihr kommt → Kommt!'],
 ['<b>Sie</b>: Verb + Sie: Kommen Sie!','<b>Sie</b>: กริยา + Sie: Kommen Sie!']])}
${TIP('Mit <b>bitte</b> klingt es höflicher: Komm bitte! Nehmen Sie bitte Platz!','ใส่ <b>bitte</b> เพื่อให้สุภาพขึ้น ภาษาไทยเทียบได้กับ „หน่อย“ หรือ „กรุณา“')}`,
pool:[
 M('___ bitte langsam!','du · sprechen','พูดช้า ๆ หน่อย',['Sprich','Sprech','Sprichst','Sprecht'],['e → i bleibt im du-Imperativ: Sprich!','กริยาที่เปลี่ยน e → i ยังคงเปลี่ยน: Sprich!']),
 M('___ Sie bitte Platz!','Sie · nehmen','เชิญนั่งค่ะ / ครับ',['Nehmen','Nimm','Nehmt','Nimmst'],['Sie-Imperativ: Verb + Sie.','รูป Sie: กริยารูปเต็ม + Sie']),
 M('Kinder, ___ bitte leise!','ihr · sein','เด็ก ๆ เงียบหน่อย',['seid','sei','sind','seien'],['sein: Sei! – Seid! – Seien Sie!','sein: Sei! (du) – Seid! (ihr) – Seien Sie!']),
 M('___ nicht so schnell!','du · fahren','อย่าขับเร็วขนาดนั้น',['Fahr','Fähr','Fährst','Fahrt'],['a → ä gibt es im Imperativ nicht: Fahr!','a → ä ไม่เปลี่ยนใน Imperativ: Fahr!']),
 M('___ das Buch!','du · lesen','อ่านหนังสือเล่มนี้สิ',['Lies','Les','Liest','Lest'],['e → ie bleibt: Lies!','e → ie ยังคงเปลี่ยน: Lies!']),
 M('___ mir bitte!','ihr · helfen','พวกเธอช่วยฉันหน่อย',['Helft','Hilf','Helfen','Helfst'],['ihr-Imperativ = ihr-Form ohne ihr: Helft!','รูป ihr = ตัด ihr ออก: Helft!']),
 M('___ ruhig, Herr Schmidt!','Sie · sein','ใจเย็น ๆ ค่ะ คุณชมิดท์',['Seien Sie','Sind Sie','Sei','Seid Sie'],['sein + Sie: Seien Sie!','sein ในรูป Sie: Seien Sie!']),
 M('___ doch mit!','du · mitkommen','มาด้วยกันสิ',['Komm','Kommst','Mitkomm','Kommt'],['trennbar: Komm … mit!','กริยาแยกได้: Komm … mit!']),
 M('___ bitte die Tür zu!','du · zumachen','ปิดประตูหน่อย',['Mach','Machst','Zumach','Macht'],['trennbar: Mach … zu!','กริยาแยกได้: Mach … zu!']),
 M('___ bitte Ihren Namen!','Sie · schreiben','กรุณาเขียนชื่อของคุณ',['Schreiben Sie','Schreib','Schreibt','Schreibst Sie'],['Sie-Imperativ: Schreiben Sie!','รูป Sie: Schreiben Sie!']),
 M('___ eine Tablette!','du · nehmen','กินยาเม็ดหนึ่งสิ',['Nimm','Nehm','Nimmst','Nehmt'],['nehmen: du nimmst → Nimm!','nehmen: du nimmst → Nimm!']),
 M('___ morgen früh auf!','ihr · aufstehen','พรุ่งนี้พวกเธอตื่นเช้า ๆ นะ',['Steht','Steh','Stehen','Stehst'],['ihr: Steht … auf!','รูป ihr: Steht … auf!'])
]});

/* ---- 12. Dativ ---- */
topic({id:'dativ', level:'A1', de:'Dativ', th:'กรรมรอง', desc:'mit, bei, zu และกริยา helfen',
learn:()=>`
${LEAD('Der <b>Dativ</b> ist der Kasus für das indirekte Objekt (Person, die etwas bekommt). Frage: <i>Wem?</i> Nach den Präpositionen aus, bei, mit, nach, seit, von, zu steht immer Dativ.',
'<b>Dativ</b> คือรูปของคำนามที่เป็น<b>กรรมรอง</b> หรือผู้รับ ถามด้วย <i>Wem?</i> (แก่ใคร / กับใคร) และใช้หลังบุพบท aus, bei, mit, nach, seit, von, zu เสมอ')}
${EXS(ex('Ich gebe dem Mann das Buch.','ฉันให้หนังสือแก่ผู้ชายคนนั้น: dem Mann = ผู้รับ (Dativ)'))}
${TBL(['','<span class="g-der">maskulin</span>','<span class="g-die">feminin</span>','<span class="g-das">neutral</span>','Plural'],[
 ['_<b>Nominativ</b>','der / ein','die / eine','das / ein','die'],['_<b>Dativ</b>','!dem / einem','!der / einer','!dem / einem','!den + -n']])}
${TIP('<b>Im Dativ ändern sich alle Formen.</b> Feminin: die → <b>der</b>. Plural: das Nomen bekommt -n (mit den Kindern).','<b>Dativ เปลี่ยนทุกเพศ!</b> เพศหญิง die กลายเป็น <b>der</b> และพหูพจน์เติม -n ที่คำนาม (mit den Kindern)')}
${H('Präpositionen mit Dativ','บุพบทที่ตามด้วย Dativ เสมอ')}
${TBL(null,[['aus','_จาก (ประเทศ เมือง หรือข้างใน)','aus der Schweiz'],['bei','_ที่ (บ้านของใคร / บริษัท)','bei meinen Eltern'],['mit','_กับ / ด้วย (ยานพาหนะ)','mit dem Bus'],
 ['nach','_หลังจาก / ไปยัง (เมือง ประเทศ)','nach dem Essen'],['seit','_ตั้งแต่ / เป็นเวลา','seit einer Woche'],['von','_จาก / ของ','von der Arbeit'],['zu','_ไปหา / ไปที่','zum Arzt (zu dem)']])}
${TIP('Kurzformen: zu dem = <b>zum</b>, zu der = <b>zur</b>, bei dem = <b>beim</b>, von dem = <b>vom</b>.','คำย่อที่ใช้บ่อย: zu dem = <b>zum</b>, zu der = <b>zur</b>, bei dem = <b>beim</b>, von dem = <b>vom</b>')}`,
pool:[
 M('Ich helfe ___ Mann.','der · der Mann','ฉันช่วยผู้ชายคนนั้น',['dem','der','den','des'],['helfen + Dativ: der → dem.','helfen ใช้ Dativ เสมอ: der → dem']),
 M('Ich fahre mit ___ Bus.','der · der Bus','ฉันไปด้วยรถเมล์',['dem','der','den','die'],['mit + Dativ: dem Bus.','mit ตามด้วย Dativ: dem Bus']),
 M('Sie kommt aus ___ Schweiz.','die · die Schweiz','เธอมาจากสวิตเซอร์แลนด์',['der','die','dem','den'],['aus + Dativ: feminin die → der.','aus + Dativ: เพศหญิง die → der']),
 M('Nach ___ Essen trinke ich Tee.','das · das Essen','หลังอาหารฉันดื่มชา',['dem','das','den','der'],['nach + Dativ: das → dem.','nach + Dativ: das → dem']),
 M('Ich gebe ___ Frau das Buch.','die · die Frau','ฉันให้หนังสือแก่ผู้หญิงคนนั้น',['der','die','den','dem'],['Empfängerin → Dativ: die → der.','Frau เป็นผู้รับ → Dativ: die → der']),
 M('Das Handy gehört ___ Lehrer.','der · der Lehrer','โทรศัพท์เครื่องนี้เป็นของครู',['dem','der','den','des'],['gehören + Dativ: dem.','gehören ใช้ Dativ: dem']),
 M('Wir spielen mit ___ Kindern.','die · die Kinder (Plural)','พวกเราเล่นกับเด็ก ๆ',['den','die','der','dem'],['Dativ Plural: den + -n.','พหูพจน์ใน Dativ: den และคำนามเติม -n']),
 M('Seit ___ Woche lerne ich Deutsch.','eine · die Woche','ฉันเรียนภาษาเยอรมันมาได้หนึ่งสัปดาห์แล้ว',['einer','eine','einem','einen'],['seit + Dativ: eine → einer.','seit + Dativ: eine → einer']),
 M('Er geht zu ___ Arzt.','der · der Arzt','เขาไปหาหมอ',['dem','der','den','die'],['zu + Dativ: dem (= zum).','zu + Dativ: dem (zu dem = zum)']),
 M('Ich schenke ___ Freundin eine Blume.','meine · die Freundin','ฉันให้ดอกไม้แก่แฟนสาว',['meiner','meine','meinem','meinen'],['Dativ feminin: meiner.','ผู้รับเพศหญิงใน Dativ → meiner']),
 M('Wohnst du bei ___ Eltern?','deine · die Eltern (Plural)','เธออาศัยอยู่กับพ่อแม่หรือเปล่า',['deinen','deine','deiner','deinem'],['bei + Dativ Plural: deinen.','bei + Dativ พหูพจน์: deinen']),
 M('Ich komme gerade von ___ Arbeit.','die · die Arbeit','ฉันเพิ่งกลับมาจากที่ทำงาน',['der','die','dem','den'],['von + Dativ: die → der.','von + Dativ: die → der'])
]});
