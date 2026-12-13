/* =====================================================================
   MORE QUESTIONS (Dez. 2026) – everyday topics, A1–B2
   Added to the existing pools, so topic ids and progress codes stay the same.
   M: first option = correct · O: word order, all correct orders listed
   ===================================================================== */
function more(id, qs){
  const t = TOPICS.find(x => x.id === id);
  if(!t || !t.pool){ console.warn('more(): unknown topic', id); return; }
  t.pool.push(...qs);
}

/* ---------- A1: more verbs for "Verben im Präsens" ---------- */
VERBS.push(
  {inf:'trinken',th:'ดื่ม',obj:'Wasser'},
  {inf:'kommen',th:'มา',obj:'aus Thailand'},
  {inf:'gehen',th:'ไป (เดินไป)',obj:'nach Hause'},
  {inf:'tanzen',th:'เต้นรำ',obj:'gern',f:['tanze','tanzt','tanzt','tanzen','tanzt','tanzen'],
    note:['Stamm auf -z: du tanzt (kein zusätzliches s).','รากกริยาลงท้ายด้วย z จึงเป็น du tanzt (ไม่เติม s ซ้ำ)']},
  {inf:'reisen',th:'เดินทางท่องเที่ยว',obj:'gern',f:['reise','reist','reist','reisen','reist','reisen'],
    note:['Stamm auf -s: du reist (kein zusätzliches s).','รากกริยาลงท้ายด้วย s จึงเป็น du reist (ไม่เติม s ซ้ำ)']},
  {inf:'finden',th:'พบ / คิดว่า',obj:'Deutsch interessant',f:['finde','findest','findet','finden','findet','finden'],
    note:['Stamm auf -d: vor -st und -t steht ein -e- (du findest, er findet).','รากกริยาลงท้ายด้วย -d จึงต้องเติม -e- ก่อน -st และ -t']},
  {inf:'sehen',th:'ดู / มองเห็น',obj:'einen Film',f:['sehe','siehst','sieht','sehen','seht','sehen'],
    note:['Vokalwechsel e → ie nur bei du und er/sie/es.','sehen เปลี่ยนสระ e → ie เฉพาะ du และ er/sie/es']},
  {inf:'laufen',th:'วิ่ง / เดิน',obj:'jeden Morgen',f:['laufe','läufst','läuft','laufen','lauft','laufen'],
    note:['Vokalwechsel au → äu nur bei du und er/sie/es.','laufen เปลี่ยนสระ au → äu เฉพาะ du และ er/sie/es']},
  {inf:'treffen',th:'พบ / นัดเจอ',obj:'Freunde',f:['treffe','triffst','trifft','treffen','trefft','treffen'],
    note:['Unregelmäßig: du triffst, er trifft.','treffen ไม่ปกติ: du triffst, er trifft (เปลี่ยนสระ e → i)']}
);

/* ---------- A1: more nouns (der/die/das, Artikel-Blitz, Memory, Fallende Wörter) ---------- */
NOUNS.push(
  ['der','Zug','รถไฟ'],['der','Bus','รถเมล์'],['der','Garten','สวน'],['der','Vater','พ่อ','mann'],['der','Bruder','พี่ชาย / น้องชาย','mann'],
  ['der','Arzt','หมอ (ผู้ชาย)','mann'],['der','Fahrer','คนขับรถ','er'],['der','Kühlschrank','ตู้เย็น'],['der','Löffel','ช้อน'],['der','Kuchen','เค้ก'],
  ['der','Reis','ข้าว'],['der','Saft','น้ำผลไม้'],['der','Freitag','วันศุกร์','tag'],['der','Dezember','เดือนธันวาคม','monat'],['der','Winter','ฤดูหนาว','jz'],
  ['der','Name','ชื่อ','exE'],['der','Regen','ฝน'],['der','Supermarkt','ซูเปอร์มาร์เก็ต'],
  ['die','Mutter','แม่','frau'],['die','Schwester','พี่สาว / น้องสาว','frau'],['die','Wohnung','อพาร์ตเมนต์','ung'],['die','Rechnung','ใบแจ้งหนี้ / บิล','ung'],
  ['die','Gesundheit','สุขภาพ','heit'],['die','Pünktlichkeit','ความตรงต่อเวลา','keit'],['die','Mannschaft','ทีม','schaft'],['die','Lektion','บทเรียน','ion'],
  ['die','Nationalität','สัญชาติ','taet'],['die','Energie','พลังงาน','ie'],['die','Brille','แว่นตา','e'],['die','Blume','ดอกไม้','e'],['die','Straße','ถนน','e'],
  ['die','Milch','นม'],['die','Uhr','นาฬิกา'],['die','Stadt','เมือง'],['die','Hand','มือ'],
  ['das','Fahrrad','จักรยาน'],['das','Brot','ขนมปัง'],['das','Geld','เงิน'],['das','Bild','รูปภาพ'],['das','Hemd','เสื้อเชิ้ต'],['das','Flugzeug','เครื่องบิน'],
  ['das','Studium','การเรียนในมหาวิทยาลัย','um'],['das','Zentrum','ใจกลางเมือง','um'],['das','Dokument','เอกสาร','ment'],['das','Medikament','ยา','ment'],
  ['das','Kätzchen','ลูกแมว','chen'],['das','Schwimmen','การว่ายน้ำ','inf'],['das','Frühstück','อาหารเช้า'],['das','Wetter','สภาพอากาศ'],['das','Obst','ผลไม้'],
  ['das','Ei','ไข่'],['das','Land','ประเทศ'],['das','Restaurant','ร้านอาหาร'],['das','Kino','โรงภาพยนตร์']
);

/* =============================== A1 =============================== */
more('satzbau', [
 O(['Mein Bruder|arbeitet|in Phuket','In Phuket|arbeitet|mein Bruder'],'พี่ชายของฉันทำงานที่ภูเก็ต',['Verb auf Position 2.','กริยา arbeitet อยู่ตำแหน่งที่ 2'],['arbeitet']),
 O(['Am Wochenende|spiele|ich|Fußball','Ich|spiele|am Wochenende|Fußball'],'สุดสัปดาห์ฉันเล่นฟุตบอล',['Verb auf Position 2, auch wenn die Zeit vorne steht.','กริยาอยู่ตำแหน่งที่ 2 เสมอ แม้คำบอกเวลาจะขึ้นต้นประโยค'],['spiele']),
 O(['Wann|beginnt|der Kurs'],'คอร์สเริ่มเมื่อไหร่',['W-Frage: Fragewort auf Position 1, Verb auf Position 2.','คำถาม W: คำแสดงคำถามอยู่ตำแหน่งที่ 1 กริยาอยู่ตำแหน่งที่ 2'],['beginnt'],'?'),
 O(['Hast|du|heute|Zeit'],'วันนี้เธอว่างไหม',['Ja/Nein-Frage: Verb auf Position 1.','คำถามใช่/ไม่ใช่: กริยาขึ้นต้นประโยค'],['hast'],'?'),
 O(['Woher|kommen|Sie'],'คุณมาจากไหน',['W-Frage: woher + Verb + Subjekt.','คำถาม W: woher + กริยา + ประธาน'],['kommen'],'?'),
 O(['Ich|möchte|einen Kaffee|trinken','Einen Kaffee|möchte|ich|trinken'],'ฉันอยากดื่มกาแฟสักแก้ว',['Modalverb auf Position 2, Infinitiv am Ende.','Modalverb (möchte) อยู่ตำแหน่งที่ 2 และ trinken อยู่ท้ายประโยค'],['möchte','trinken']),
 O(['Nach dem Kurs|essen|wir|zusammen','Wir|essen|nach dem Kurs|zusammen'],'หลังเลิกคลาส พวกเรากินข้าวด้วยกัน',['Verb auf Position 2.','กริยา essen อยู่ตำแหน่งที่ 2'],['essen']),
 O(['Spielst|du|gern|Gitarre'],'เธอชอบเล่นกีตาร์ไหม',['Ja/Nein-Frage: Verb auf Position 1.','คำถามใช่/ไม่ใช่: กริยาขึ้นต้นประโยค'],['spielst'],'?')
]);

more('negation', [
 M('Ich habe ___ Hunger.','der Hunger','ฉันไม่หิว',['keinen','kein','keine','nicht'],['Hunger ist maskulin, Akkusativ: keinen.','Hunger เป็น der และเป็นกรรม → keinen']),
 M('Das ist ___ Problem.','das Problem','ไม่เป็นปัญหาเลย',['kein','keine','keinen','nicht'],['Nominativ neutral: kein.','Problem เป็น das และเป็นประธาน → kein']),
 M('Wir fahren heute ___ nach Pattaya.','Richtung','วันนี้พวกเราไม่ไปพัทยา',['nicht','kein','keine','keinen'],['nicht steht vor Orts- und Richtungsangaben.','nicht วางหน้าคำบอกสถานที่หรือทิศทาง']),
 M('Sie isst ___ Fleisch.','das Fleisch · ohne Artikel','เธอไม่กินเนื้อสัตว์',['kein','keine','keinen','nicht'],['Nomen ohne Artikel → kein; Fleisch ist neutral: kein.','คำนามที่ไม่มีคำนำหน้านาม → kein; Fleisch เป็น das → kein']),
 M('Ich verstehe das ___.','Verb','ฉันไม่เข้าใจเรื่องนี้',['nicht','kein','keine','keinen'],['Das Verb wird negiert: nicht am Ende.','ปฏิเสธกริยา: nicht อยู่ท้ายประโยค']),
 M('Hier gibt es ___ Bank.','die Bank','แถวนี้ไม่มีธนาคาร',['keine','kein','keinen','nicht'],['es gibt + Akkusativ; Bank ist feminin: keine.','es gibt ตามด้วย Akkusativ; Bank เป็น die → keine']),
 M('Das Zimmer ist ___ groß.','Adjektiv','ห้องนี้ไม่ใหญ่',['nicht','kein','keine','keinen'],['Adjektive negiert man mit nicht.','คำคุณศัพท์ปฏิเสธด้วย nicht']),
 M('Ich habe heute ___ Hausaufgaben.','die Hausaufgaben · Plural','วันนี้ฉันไม่มีการบ้าน',['keine','kein','keinen','nicht'],['Plural: keine.','พหูพจน์ → keine']),
 M('Das ist ___ Handy, das ist ein Tablet.','das Handy · Nominativ','นั่นไม่ใช่โทรศัพท์มือถือ นั่นคือแท็บเล็ต',['kein','keine','keinen','nicht'],['Nomen mit ein → kein; neutral: kein.','คำนามที่ใช้ ein ปฏิเสธด้วย kein; Handy เป็น das → kein']),
 M('Ich kenne den Mann ___.','den Mann · mit Artikel','ฉันไม่รู้จักผู้ชายคนนั้น',['nicht','keinen','kein','keine'],['Mit bestimmtem Artikel (den) negiert man mit nicht.','คำนามที่มี der/die/das (den) ปฏิเสธด้วย nicht'])
]);

more('possessiv', [
 M('Ich suche ___ Brille.','ich · die Brille','ฉันกำลังหาแว่นตาของฉัน',['meine','mein','meinen','meinem'],['ich → mein; Brille ist feminin: meine.','ich → mein; Brille เป็น die → meine']),
 M('Wo ist ___ Handy, Tom?','du · das Handy','ทอม โทรศัพท์ของเธออยู่ไหน',['dein','deine','deinen','sein'],['du → dein; neutral: dein.','du → dein; Handy เป็น das → dein']),
 M('Maria liebt ___ Hund.','sie · der Hund · Akkusativ','มาเรียรักสุนัขของเธอ',['ihren','ihr','seinen','ihre'],['Maria → ihr; Akkusativ maskulin: ihren.','มาเรีย → ihr; กรรมเพศชาย → ihren']),
 M('Thomas wäscht ___ Auto.','er · das Auto','โทมัสล้างรถของเขา',['sein','seine','seinen','ihr'],['er → sein; neutral: sein.','er → sein; Auto เป็น das → sein']),
 M('Wir besuchen ___ Großeltern.','wir · Plural','พวกเราไปเยี่ยมปู่ย่าตายายของพวกเรา',['unsere','unser','unseren','eure'],['wir → unser; Plural: unsere.','wir → unser; พหูพจน์ → unsere']),
 M('Herr Lee, wie ist ___ Telefonnummer?','Sie (สุภาพ) · die Telefonnummer','คุณลี เบอร์โทรศัพท์ของคุณคืออะไร',['Ihre','Ihr','ihre','Ihren'],['Sie → Ihr; feminin: Ihre (groß geschrieben).','Sie → Ihr; Telefonnummer เป็น die → Ihre (ขึ้นต้นตัวใหญ่)']),
 M('Habt ihr ___ Schlüssel?','ihr (พวกเธอ) · der Schlüssel · Akkusativ','พวกเธอมีกุญแจของพวกเธอไหม',['euren','euer','eure','unseren'],['ihr → euer; Akkusativ maskulin: euren.','ihr → euer; กรรมเพศชาย → euren']),
 M('Die Studenten machen ___ Hausaufgaben.','sie (พวกเขา) · Plural','นักศึกษาทำการบ้านของพวกเขา',['ihre','ihr','seine','ihren'],['sie (Plural) → ihr; Plural: ihre.','sie (พวกเขา) → ihr; พหูพจน์ → ihre']),
 M('Das ist ___ Zimmer.','ich · das Zimmer','นี่คือห้องของฉัน',['mein','meine','meinen','meiner'],['Neutral: mein (ohne Endung).','Zimmer เป็น das → mein ไม่เติมท้าย'])
]);

more('akkusativ', [
 M('Ich esse ___ Apfel.','der Apfel','ฉันกินแอปเปิลหนึ่งลูก',['einen','ein','eine','einem'],['Akkusativ maskulin: ein → einen.','กรรมเพศชาย: ein → einen']),
 M('Hast du ___ Kuli für mich?','der Kuli','เธอมีปากกาให้ฉันยืมไหม',['einen','ein','eine','einer'],['Akkusativ maskulin: einen.','กรรมเพศชาย → einen']),
 M('Ich nehme ___ Suppe.','die Suppe','ฉันขอซุป',['die','der','den','dem'],['Feminin: im Akkusativ keine Änderung.','เพศหญิงใน Akkusativ ไม่เปลี่ยน → die']),
 M('Er kauft ___ Fahrrad.','das Fahrrad','เขาซื้อจักรยานหนึ่งคัน',['ein','einen','eine','einem'],['Neutral: ein bleibt ein.','เพศกลางไม่เปลี่ยน → ein']),
 M('Ich sehe ___ Lehrer.','der Lehrer','ฉันเห็นครู',['den','der','dem','des'],['Akkusativ maskulin: der → den.','กรรมเพศชาย: der → den']),
 M('Wir machen am Sonntag ___ Ausflug.','der Ausflug','วันอาทิตย์พวกเราไปเที่ยวนอกสถานที่',['einen','ein','eine','einem'],['Akkusativ maskulin: einen.','กรรมเพศชาย → einen']),
 M('Der Film ist für ___ Kinder.','die Kinder · für + Akkusativ','หนังเรื่องนี้สำหรับเด็ก ๆ',['die','den','der','dem'],['für + Akkusativ; Plural: die.','für ตามด้วย Akkusativ; พหูพจน์ → die']),
 M('Ich gehe ohne ___ Freund ins Kino.','der Freund · ohne + Akkusativ','ฉันไปดูหนังโดยไม่มีเพื่อนของฉันไปด้วย',['meinen','mein','meinem','meiner'],['ohne + Akkusativ; maskulin: meinen.','ohne ตามด้วย Akkusativ; เพศชาย → meinen']),
 M('Wen besuchst du? – Ich besuche ___ Oma.','die Oma','เธอจะไปเยี่ยมใคร – ฉันไปเยี่ยมยาย',['die','der','den','dem'],['Feminin Akkusativ: die.','เพศหญิงใน Akkusativ → die'])
]);

more('trennbar', [
 O(['Wir|kommen|am Freitag|zurück','Am Freitag|kommen|wir|zurück'],'พวกเรากลับมาวันศุกร์',['Trennbares Verb: kommen auf Position 2, zurück am Ende.','กริยาแยกได้: kommen อยู่ตำแหน่งที่ 2 ส่วน zurück อยู่ท้ายประโยค'],['kommen','zurück']),
 O(['Ich|sehe|am Abend|fern','Am Abend|sehe|ich|fern'],'ตอนเย็นฉันดูทีวี',['fernsehen: sehe … fern.','fernsehen แยกเป็น sehe … fern'],['sehe','fern']),
 M('Wann ___ du morgen ___?','aufstehen · du','พรุ่งนี้เธอตื่นกี่โมง',['stehst … auf','stehe … auf','aufstehst … auf','stehst … an'],['du stehst, auf am Satzende.','ผันตาม du → stehst และ auf อยู่ท้ายประโยค']),
 M('Der Zug ___ um 8 Uhr ___.','abfahren','รถไฟออกเวลา 8 โมง',['fährt … ab','fahrt … ab','abfährt … ab','fährt … an'],['abfahren: er fährt (a → ä) … ab.','abfahren: fährt (a → ä) … ab']),
 M('Ich muss heute ___.','einkaufen · mit Modalverb','วันนี้ฉันต้องไปซื้อของ',['einkaufen','kaufe ein','ein kaufen','einkaufe'],['Mit Modalverb steht das Verb zusammen am Ende.','เมื่อมี Modalverb กริยาแยกได้จะอยู่รวมกันท้ายประโยค']),
 M('___ bitte das Licht ___!','ausmachen · du (คำสั่ง)','ช่วยปิดไฟหน่อย',['Mach … aus','Ausmach … aus','Machst … aus','Mach … an'],['Imperativ: Mach … aus!','ประโยคคำสั่ง: Mach … aus!']),
 M('Er ___ seine Freundin zur Party ___.','einladen · er','เขาชวนแฟนไปงานปาร์ตี้',['lädt … ein','ladet … ein','einlädt … ein','lädt … an'],['einladen: er lädt … ein.','einladen ผันกับ er เป็น lädt … ein']),
 M('Welcher Satz ist richtig?','anrufen','ฉันจะโทรหาเธอวันนี้',['Ich rufe dich heute an.','Ich anrufe dich heute.','Ich rufe an dich heute.','Ich rufe dich an heute.'],['Das Präfix an steht am Satzende.','คำนำหน้า an อยู่ท้ายประโยค']),
 M('Wir ___ um 9 Uhr in München ___.','ankommen · wir','พวกเราถึงมิวนิกเวลา 9 โมง',['kommen … an','kommt … an','ankommen … an','kommen … ab'],['ankommen: wir kommen … an.','ankommen: wir kommen … an'])
]);

more('zeitpraep', [
 M('Ich stehe ___ 6 Uhr auf.','Uhrzeit','ฉันตื่นตอน 6 โมงเช้า',['um','am','im','in'],['Uhrzeit → um.','เวลานาฬิกา → um']),
 M('___ Freitag habe ich frei.','Wochentag','วันศุกร์ฉันหยุด',['Am','Um','Im','In'],['Wochentage → am.','วันในสัปดาห์ → am']),
 M('Wir haben ___ August Urlaub.','Monat','เดือนสิงหาคมพวกเราลาพักร้อน',['im','am','um','in'],['Monate → im.','ชื่อเดือน → im']),
 M('___ Morgen trinke ich Kaffee.','Tageszeit','ตอนเช้าฉันดื่มกาแฟ',['Am','Im','Um','In'],['Tageszeiten → am (aber: in der Nacht).','ช่วงเวลาของวัน → am (ยกเว้น in der Nacht)']),
 M('Die Party ist ___ Samstagabend.','Wochentag + Tageszeit','งานปาร์ตี้จัดคืนวันเสาร์',['am','um','im','in'],['Samstagabend ist ein Tag → am.','Samstagabend เป็นวัน → am']),
 M('Ich lerne ___ drei Monaten Deutsch.','seit + Dativ','ฉันเรียนภาษาเยอรมันมาสามเดือนแล้ว',['seit','vor','in','um'],['seit = von früher bis jetzt.','seit = ตั้งแต่ … จนถึงตอนนี้']),
 M('___ zwei Wochen war ich in Berlin.','vor + Dativ','เมื่อสองสัปดาห์ก่อนฉันอยู่ที่เบอร์ลิน',['Vor','Seit','In','Um'],['vor = in der Vergangenheit.','vor = เมื่อ … ที่แล้ว (อดีต)']),
 M('Ich war ___ Jahr 2019 in Deutschland.','Jahr','ฉันเคยไปเยอรมนีในปี 2019',['im','am','um','in'],['im Jahr … oder nur die Zahl: 2019 war ich …','im Jahr … หรือใช้ตัวเลขปีเฉย ๆ โดยไม่มีบุพบท (ห้ามใช้ in 2019)']),
 M('Der Bus kommt ___ zehn Minuten.','in + Dativ (Zukunft)','รถเมล์จะมาในอีกสิบนาที',['in','vor','seit','um'],['in = Zeitpunkt in der Zukunft.','in = อีก … (อนาคต)']),
 M('Wir treffen uns ___ halb acht.','Uhrzeit','พวกเรานัดเจอกันตอนเจ็ดโมงครึ่ง',['um','am','im','in'],['Uhrzeit → um. Achtung: halb acht = 7:30!','เวลานาฬิกา → um ระวัง: halb acht = 7:30 ไม่ใช่ 8:30'])
]);

more('modalverben', [
 O(['Ich|muss|heute|arbeiten','Heute|muss|ich|arbeiten'],'วันนี้ฉันต้องทำงาน',['Modalverb auf Position 2, Infinitiv am Ende.','Modalverb อยู่ตำแหน่งที่ 2 และกริยารูปเต็มอยู่ท้ายประโยค'],['muss','arbeiten']),
 O(['Darf|ich|hier|parken'],'ฉันจอดรถตรงนี้ได้ไหม',['Ja/Nein-Frage: Modalverb auf Position 1, Infinitiv am Ende.','คำถามใช่/ไม่ใช่: Modalverb ขึ้นต้น กริยารูปเต็มอยู่ท้าย'],['darf','parken'],'?'),
 M('Ihr ___ hier nicht spielen.','dürfen · ihr','พวกเธอเล่นที่นี่ไม่ได้',['dürft','darf','darfst','dürfen'],['dürfen: ihr dürft.','dürfen ผันกับ ihr → dürft']),
 M('___ Sie Englisch sprechen?','können · Sie','คุณพูดภาษาอังกฤษได้ไหม',['Können','Kann','Kannst','Könnt'],['Sie (สุภาพ) → können.','Sie (สุภาพ) → können']),
 M('Was ___ du trinken?','möchten · du','เธออยากดื่มอะไร',['möchtest','möchte','möchten','möchtet'],['du möchtest.','du → möchtest']),
 M('Wir ___ morgen früh aufstehen.','müssen · wir','พรุ่งนี้พวกเราต้องตื่นแต่เช้า',['müssen','muss','musst','müsst'],['wir müssen.','wir → müssen']),
 M('Mein Sohn ___ Pilot werden.','wollen · er','ลูกชายของฉันอยากเป็นนักบิน',['will','wollt','willt','wollen'],['wollen: er will (ohne -t).','wollen ผันกับ er เป็น will (ไม่มี -t)']),
 M('Der Arzt sagt, ich ___ viel Wasser trinken.','sollen · ich','หมอบอกว่าฉันควรดื่มน้ำเยอะ ๆ',['soll','sollst','sollen','sollt'],['sollen = eine andere Person sagt es. ich soll.','sollen ใช้เมื่อคนอื่นแนะนำหรือสั่ง; ich → soll']),
 M('Welcher Satz ist richtig?','Modalverb','ฉันอยากไปทะเล',['Ich will ans Meer fahren.','Ich will fahren ans Meer.','Ich fahren will ans Meer.','Ich will ans Meer fährt.'],['Modalverb auf Position 2, Infinitiv am Ende.','Modalverb อยู่ตำแหน่งที่ 2 กริยารูปเต็มอยู่ท้ายประโยค'])
]);

more('perfekt', [
 O(['Wir|haben|am Samstag|Fußball|gespielt','Am Samstag|haben|wir|Fußball|gespielt'],'วันเสาร์พวกเราเล่นฟุตบอล',['Perfekt: haben auf Position 2, Partizip am Ende.','Perfekt: haben อยู่ตำแหน่งที่ 2 และ Partizip II อยู่ท้ายประโยค'],['haben','gespielt']),
 O(['Sie|ist|gestern|nach Hause|gefahren','Gestern|ist|sie|nach Hause|gefahren'],'เมื่อวานเธอกลับบ้าน',['Bewegung → sein: ist … gefahren.','กริยาที่แสดงการเคลื่อนที่ใช้ sein: ist … gefahren'],['ist','gefahren']),
 M('Ich ___ meine Freundin ___.','anrufen','ฉันโทรหาแฟนแล้ว',['habe … angerufen','bin … angerufen','habe … geanrufen','habe … anrufen'],['anrufen → angerufen (ge zwischen an und rufen).','กริยาแยกได้: ge อยู่ระหว่าง an กับ rufen → angerufen']),
 M('Wir ___ einen Film ___.','sehen','พวกเราดูหนังกันมา',['haben … gesehen','sind … gesehen','haben … gesieht','haben … sehen'],['sehen → hat gesehen (unregelmäßig).','sehen ใช้ haben และ Partizip คือ gesehen']),
 M('Wann ___ du nach Hause ___?','kommen','เธอกลับถึงบ้านกี่โมง',['bist … gekommen','hast … gekommen','bist … gekommt','hast … gekommt'],['Bewegung → sein; kommen → gekommen.','กริยาเคลื่อนที่ใช้ sein; kommen → gekommen']),
 M('Ich ___ ein neues Handy ___.','kaufen','ฉันซื้อโทรศัพท์มือถือเครื่องใหม่',['habe … gekauft','bin … gekauft','habe … gekaufen','habe … kauft'],['Regelmäßig: ge- + kauf + -t.','กริยาปกติ: ge + kauf + t → gekauft']),
 M('Habt ihr die Hausaufgaben schon ___?','machen','พวกเธอทำการบ้านแล้วหรือยัง',['gemacht','gemachen','machen','macht'],['Regelmäßig: gemacht.','กริยาปกติ: ge + mach + t → gemacht']),
 M('Sie ___ nach Japan ___.','fliegen','เธอบินไปญี่ปุ่น',['ist … geflogen','hat … geflogen','ist … gefliegt','hat … gefliegen'],['fliegen = Bewegung → ist … geflogen.','fliegen เป็นการเคลื่อนที่ → ist … geflogen']),
 M('Ich ___ die Wörter schon ___.','vergessen','ฉันลืมคำศัพท์ไปแล้ว',['habe … vergessen','habe … gevergessen','bin … vergessen','habe … vergesst'],['Verben mit ver- haben kein ge-.','กริยาที่ขึ้นต้นด้วย ver- ไม่เติม ge → vergessen'])
]);

more('imperativ', [
 M('___ bitte das Fenster auf!','aufmachen · du','ช่วยเปิดหน้าต่างหน่อย',['Mach','Machst','Macht','Aufmach'],['du-Imperativ: Stamm ohne -st.','คำสั่งกับ du: ใช้รากกริยา ไม่มี -st']),
 M('___ Sie bitte hier!','warten · Sie','กรุณารอที่นี่',['Warten','Wartet','Wart','Wartest'],['Sie-Imperativ: Infinitiv + Sie.','คำสั่งกับ Sie: กริยารูปเต็ม + Sie']),
 M('Kinder, ___ eure Hände!','waschen · ihr','เด็ก ๆ ล้างมือซะ',['wascht','wäscht','wasch','waschen'],['ihr-Imperativ = ihr-Form ohne ihr.','คำสั่งกับ ihr: ใช้รูปผันของ ihr แต่ไม่ต้องมีคำว่า ihr']),
 M('___ mir bitte das Salz!','geben · du','ช่วยส่งเกลือให้หน่อย',['Gib','Geb','Gibst','Gibt'],['e → i auch im Imperativ: Gib!','กริยาที่เปลี่ยน e → i ใช้รูปนั้นในคำสั่งด้วย: Gib!']),
 M('___ vorsichtig!','sein · du','ระวังนะ!',['Sei','Bist','Seid','Sein'],['sein: du → Sei!','sein กับ du → Sei!']),
 M('___ bitte morgen an, Frau Kim!','anrufen · Sie','คุณคิม กรุณาโทรหาฉันพรุ่งนี้',['Rufen Sie mich','Ruf mich','Rufen mich Sie','Ruft Sie mich'],['Sie-Imperativ: Rufen Sie mich … an!','คำสั่งกับ Sie: Rufen Sie mich … an!']),
 M('___ doch einen Moment!','warten · du','รอสักครู่นะ',['Warte','Wart','Wartest','Wartst'],['Stamm auf -t: Warte! (mit -e).','รากลงท้ายด้วย -t ต้องเติม -e: Warte!']),
 M('___ bitte langsamer, Herr Weber!','fahren · Sie','คุณเวเบอร์ กรุณาขับช้าลง',['Fahren Sie','Fahr','Fährst Sie','Fahrt'],['Sie-Imperativ: Fahren Sie!','คำสั่งกับ Sie: Fahren Sie!']),
 M('Kinder, ___ jetzt ins Bett!','gehen · ihr','เด็ก ๆ ไปนอนได้แล้ว',['geht','gehen','geh','gehst'],['ihr-Imperativ: geht!','คำสั่งกับ ihr: geht!']),
 M('___ bitte das Wort!','buchstabieren · Sie','กรุณาสะกดคำนี้',['Buchstabieren Sie','Buchstabier','Buchstabiert','Buchstabierst'],['Sie-Imperativ: Infinitiv + Sie.','คำสั่งกับ Sie: กริยารูปเต็ม + Sie'])
]);

more('dativ', [
 M('Ich wohne bei ___ Freundin.','eine Freundin · bei + Dativ','ฉันพักอยู่กับเพื่อนผู้หญิงคนหนึ่ง',['einer','eine','einem','einen'],['bei + Dativ; feminin: einer.','bei ตามด้วย Dativ; เพศหญิง → einer']),
 M('Wir fahren mit ___ Zug.','der Zug','พวกเราเดินทางด้วยรถไฟ',['dem','den','der','des'],['mit + Dativ; maskulin: dem.','mit ตามด้วย Dativ; เพศชาย → dem']),
 M('Das Geschenk ist von ___ Oma.','meine Oma · von + Dativ','ของขวัญชิ้นนี้มาจากยายของฉัน',['meiner','meine','meinem','meinen'],['von + Dativ; feminin: meiner.','von ตามด้วย Dativ; เพศหญิง → meiner']),
 M('Ich danke ___ Lehrerin.','die Lehrerin · danken + Dativ','ฉันขอบคุณครู',['der','die','den','dem'],['danken + Dativ; feminin: der.','danken ใช้ Dativ; เพศหญิง → der']),
 M('Er wohnt seit ___ Jahr in Bangkok.','ein Jahr · seit + Dativ','เขาอยู่กรุงเทพฯ มาหนึ่งปีแล้ว',['einem','einen','ein','einer'],['seit + Dativ; neutral: einem.','seit ตามด้วย Dativ; เพศกลาง → einem']),
 M('Ich spreche mit ___ Chef.','der Chef','ฉันคุยกับเจ้านาย',['dem','den','der','des'],['mit + Dativ; maskulin: dem.','mit ตามด้วย Dativ; เพศชาย → dem']),
 M('Nach ___ Kurs gehe ich nach Hause.','der Kurs · nach + Dativ','หลังเลิกคอร์สฉันกลับบ้าน',['dem','den','der','das'],['nach + Dativ; maskulin: dem.','nach ตามด้วย Dativ; เพศชาย → dem']),
 M('Die Tasche gehört ___ Mädchen.','das Mädchen · gehören + Dativ','กระเป๋าใบนี้เป็นของเด็กผู้หญิงคนนั้น',['dem','den','der','das'],['gehören + Dativ; neutral: dem.','gehören ใช้ Dativ; Mädchen เป็น das → dem']),
 M('Ich kaufe ___ Kindern ein Eis.','die Kinder · Dativ Plural','ฉันซื้อไอศกรีมให้เด็ก ๆ',['den','die','der','dem'],['Dativ Plural: den + Nomen auf -n.','Dativ พหูพจน์: den และคำนามเติม -n'])
]);

/* =============================== A2 =============================== */
more('praetkurz', [
 W('Letztes Jahr ___ wir in Japan.','sein · wir','ปีที่แล้วพวกเราอยู่ที่ญี่ปุ่น','waren',['sein → wir waren.','sein ในอดีต: wir → waren']),
 W('Als Kind ___ ich einen Hund.','haben · ich','ตอนเด็ก ๆ ฉันมีสุนัขหนึ่งตัว','hatte',['haben → ich hatte.','haben ในอดีต: ich → hatte']),
 W('___ du gestern zu Hause?','sein · du','เมื่อวานเธออยู่บ้านไหม','warst',['sein → du warst.','sein ในอดีต: du → warst']),
 W('Ich ___ gestern zum Arzt gehen.','müssen · ich','เมื่อวานฉันต้องไปหาหมอ','musste',['müssen → ich musste (ohne Umlaut).','müssen ในอดีต: ich → musste (ไม่มีอุมเลาท์)']),
 W('Wir ___ nicht kommen, weil wir krank waren.','können · wir','พวกเรามาไม่ได้เพราะป่วย','konnten',['können → wir konnten.','können ในอดีต: wir → konnten']),
 W('Mein Opa ___ Lehrer.','sein · er','คุณปู่ของฉันเคยเป็นครู','war',['sein → er war.','sein ในอดีต: er → war']),
 W('Was ___ ihr gestern machen?','wollen · ihr','เมื่อวานพวกเธออยากทำอะไร','wolltet',['wollen → ihr wolltet.','wollen ในอดีต: ihr → wolltet']),
 W('Die Kinder ___ keine Hausaufgaben.','haben · sie (พวกเขา)','เด็ก ๆ ไม่มีการบ้าน','hatten',['haben → sie hatten.','haben ในอดีต: sie → hatten']),
 O(['Gestern|war|ich|sehr müde','Ich|war|gestern|sehr müde'],'เมื่อวานฉันเหนื่อยมาก',['war auf Position 2.','war อยู่ตำแหน่งที่ 2'],['war'])
]);

more('wechselpraep', [
 M('Ich hänge die Jacke in ___ Schrank.','Wohin? · der Schrank','ฉันแขวนเสื้อแจ็กเก็ตไว้ในตู้',['den','dem','der','das'],['Wohin? → Akkusativ: den.','ถาม Wohin? (ไปไว้ที่ไหน) → Akkusativ: den']),
 M('Die Jacke hängt in ___ Schrank.','Wo? · der Schrank','เสื้อแจ็กเก็ตแขวนอยู่ในตู้',['dem','den','der','das'],['Wo? → Dativ: dem.','ถาม Wo? (อยู่ที่ไหน) → Dativ: dem']),
 M('Der Hund liegt neben ___ Tür.','Wo? · die Tür','สุนัขนอนอยู่ข้างประตู',['der','die','den','dem'],['Wo? → Dativ; feminin: der.','Wo? → Dativ; เพศหญิง → der']),
 M('Ich stelle die Lampe auf ___ Schreibtisch.','Wohin? · der Schreibtisch','ฉันวางโคมไฟไว้บนโต๊ะทำงาน',['den','dem','der','des'],['Wohin? → Akkusativ: den.','Wohin? → Akkusativ: den']),
 M('Über ___ Sofa hängt ein Bild.','Wo? · das Sofa','เหนือโซฟามีรูปภาพแขวนอยู่',['dem','das','den','der'],['Wo? → Dativ; neutral: dem.','Wo? → Dativ; เพศกลาง → dem']),
 M('Wir fahren heute in ___ Stadt.','Wohin? · die Stadt','วันนี้พวกเราจะเข้าเมือง',['die','der','den','dem'],['Wohin? → Akkusativ; feminin: die.','Wohin? → Akkusativ; เพศหญิง → die']),
 M('Leg das Handy nicht auf ___ Bett!','Wohin? · das Bett','อย่าวางโทรศัพท์ไว้บนเตียง',['das','dem','den','der'],['Wohin? → Akkusativ; neutral: das.','Wohin? → Akkusativ; เพศกลาง → das']),
 M('Er sitzt zwischen ___ Eltern.','Wo? · seine Eltern','เขานั่งอยู่ระหว่างพ่อกับแม่',['seinen','seine','seiner','seinem'],['Wo? → Dativ Plural: seinen.','Wo? → Dativ พหูพจน์ → seinen']),
 O(['Ich|lege|das Buch|auf den Tisch','Das Buch|lege|ich|auf den Tisch','Auf den Tisch|lege|ich|das Buch'],'ฉันวางหนังสือไว้บนโต๊ะ',['Wohin? → Akkusativ (auf den Tisch). Verb auf Position 2.','Wohin? → Akkusativ (auf den Tisch) กริยาอยู่ตำแหน่งที่ 2'],['lege'])
]);

more('dativverben', [
 M('Das Kleid steht ___ gut.','sie (เธอ)','ชุดนี้เธอใส่แล้วดูดี',['ihr','sie','ihm','ihre'],['stehen (= gut aussehen) + Dativ: ihr.','stehen (ใส่แล้วดูดี) ใช้ Dativ: sie → ihr']),
 M('Ich glaube ___ nicht.','du','ฉันไม่เชื่อเธอ',['dir','dich','du','dein'],['glauben + Person im Dativ.','glauben + คน ใช้ Dativ → dir']),
 M('Kannst du ___ bitte antworten?','wir','เธอช่วยตอบพวกเราหน่อยได้ไหม',['uns','unser','wir','euch'],['antworten + Dativ: uns.','antworten ใช้ Dativ: wir → uns']),
 M('Der Film hat ___ nicht gefallen.','ich','ฉันไม่ชอบหนังเรื่องนี้',['mir','mich','ich','mein'],['gefallen + Dativ: mir.','gefallen ใช้ Dativ: ich → mir']),
 M('Was fehlt ___, Herr Park?','Sie (สุภาพ)','คุณพาร์ค เป็นอะไรไปครับ',['Ihnen','Sie','Ihr','ihnen'],['fehlen + Dativ; Sie → Ihnen.','fehlen ใช้ Dativ; Sie → Ihnen']),
 M('Das Essen schmeckt ___ sehr gut.','wir','พวกเราว่าอาหารอร่อยมาก',['uns','wir','unser','euch'],['schmecken + Dativ: uns.','schmecken ใช้ Dativ: wir → uns']),
 M('Ich helfe ___ Kollegin.','meine Kollegin','ฉันช่วยเพื่อนร่วมงานของฉัน',['meiner','meine','meinem','meinen'],['helfen + Dativ; feminin: meiner.','helfen ใช้ Dativ; เพศหญิง → meiner']),
 M('Zeig ___ bitte dein Handy!','ich','ขอดูโทรศัพท์ของเธอหน่อย',['mir','mich','ich','mein'],['zeigen: Person im Dativ (mir), Sache im Akkusativ.','zeigen: คนใช้ Dativ (mir) สิ่งของใช้ Akkusativ']),
 O(['Der Pullover|gefällt|mir|sehr gut','Mir|gefällt|der Pullover|sehr gut'],'ฉันชอบเสื้อสเวตเตอร์ตัวนี้มาก',['gefallen + Dativ (mir); Verb auf Position 2.','gefallen ใช้ Dativ (mir) กริยาอยู่ตำแหน่งที่ 2'],['gefällt']),
 O(['Kannst|du|mir|helfen'],'เธอช่วยฉันได้ไหม',['helfen + Dativ (mir); Modalverb auf Position 1.','helfen ใช้ Dativ (mir); Modalverb ขึ้นต้นคำถาม'],['kannst','helfen'],'?')
]);

more('nebensaetze', [
 O(['Er|kommt|nicht|,|weil|er|keine Zeit|hat','Weil|er|keine Zeit|hat|,|kommt|er|nicht'],'เขาไม่มาเพราะไม่มีเวลา',['weil: Verb am Ende (hat).','weil: กริยา hat อยู่ท้ายอนุประโยค'],['kommt','hat']),
 O(['Ich|glaube|,|dass|sie|heute|kommt'],'ฉันคิดว่าวันนี้เธอจะมา',['dass: Verb am Ende.','dass: กริยาอยู่ท้ายอนุประโยค'],['glaube','kommt']),
 O(['Wenn|das Wetter|schön|ist|,|gehen|wir|schwimmen','Wir|gehen|schwimmen|,|wenn|das Wetter|schön|ist'],'ถ้าอากาศดี พวกเราจะไปว่ายน้ำ',['Nebensatz zuerst → Verb, Verb: ist, gehen.','อนุประโยคขึ้นก่อน → กริยาชนกัน: ist, gehen'],['ist','gehen']),
 O(['Kannst|du|mir|sagen|,|wo|der Bahnhof|ist'],'ช่วยบอกฉันได้ไหมว่าสถานีรถไฟอยู่ที่ไหน',['Indirekte Frage: Verb am Ende (ist).','คำถามทางอ้อม: กริยา ist อยู่ท้าย'],['kannst','ist'],'?'),
 O(['Ich|weiß|nicht|,|wann|der Kurs|beginnt'],'ฉันไม่รู้ว่าคอร์สเริ่มเมื่อไหร่',['Indirekte W-Frage: Verb am Ende.','คำถามทางอ้อมด้วยคำ W: กริยาอยู่ท้าย'],['weiß','beginnt']),
 M('Ich frage ihn, ___ er morgen Zeit hat.','Ja/Nein-Frage indirekt','ฉันถามเขาว่าพรุ่งนี้เขาว่างไหม',['ob','dass','weil','wenn'],['Indirekte Ja/Nein-Frage → ob.','คำถามใช่/ไม่ใช่แบบอ้อม → ob']),
 M('Sie ist zu Hause geblieben, ___ sie Fieber hatte.','Grund','เธออยู่บ้านเพราะเป็นไข้',['weil','dass','ob','wenn'],['Grund → weil.','บอกเหตุผล → weil']),
 M('Welcher Satz ist richtig?','weil','ฉันมาสายเพราะรถเมล์ล่าช้า',['Ich komme zu spät, weil der Bus Verspätung hat.','Ich komme zu spät, weil der Bus hat Verspätung.','Ich komme zu spät, weil hat der Bus Verspätung.','Ich komme zu spät, weil Verspätung der Bus hat.'],['weil → Verb am Ende.','weil → กริยาอยู่ท้ายประโยค']),
 M('___ ich nach Hause komme, rufe ich dich an.','Zeit / Bedingung','เมื่อฉันถึงบ้าน ฉันจะโทรหาเธอ',['Wenn','Ob','Dass','Weil'],['wenn = falls / sobald.','wenn = เมื่อ / ถ้า'])
]);

more('komparativ', [
 W('Der Zug ist ___ als der Bus.','schnell','รถไฟเร็วกว่ารถเมล์','schneller',['Komparativ: Adjektiv + -er.','ขั้นกว่า: คำคุณศัพท์ + -er']),
 W('Im Dezember ist es in Deutschland ___ als im Juli.','kalt','เดือนธันวาคมที่เยอรมนีหนาวกว่าเดือนกรกฎาคม','kälter',['kalt → kälter (a → ä).','kalt → kälter (a เปลี่ยนเป็น ä)']),
 W('Mein Handy ist ___ als dein Handy.','neu','โทรศัพท์ของฉันใหม่กว่าของเธอ','neuer',['neu → neuer.','neu → neuer']),
 W('Wer ist ___ in deiner Familie?','alt · Superlativ','ใครอายุมากที่สุดในครอบครัวของเธอ','am ältesten',['Superlativ: am …-sten; alt → am ältesten.','ขั้นสูงสุด: am …-sten; alt → am ältesten']),
 W('Diese Aufgabe ist ___ als die erste.','schwer','ข้อนี้ยากกว่าข้อแรก','schwerer',['schwer → schwerer.','schwer → schwerer']),
 W('Chiang Mai ist ___ als Bangkok.','klein','เชียงใหม่เล็กกว่ากรุงเทพฯ','kleiner',['klein → kleiner.','klein → kleiner']),
 W('Im Sommer sind die Tage ___ als im Winter.','lang','ฤดูร้อนกลางวันยาวกว่าฤดูหนาว','länger',['lang → länger (a → ä).','lang → länger (a เปลี่ยนเป็น ä)']),
 M('Mein Freund ist genauso alt ___ ich.','gleich','เพื่อนของฉันอายุเท่ากับฉัน',['wie','als','so','dann'],['gleich: (genau)so + Adjektiv + wie.','เท่ากัน: (genau)so … wie']),
 M('Welche Reihe ist richtig?','gut','ดี – ดีกว่า – ดีที่สุด',['gut – besser – am besten','gut – guter – am gutesten','gut – besser – am bessersten','gut – gutter – am besten'],['gut ist unregelmäßig.','gut เป็นรูปไม่ปกติ ต้องจำ']),
 O(['Mein Vater|ist|älter|als|meine Mutter'],'พ่อของฉันอายุมากกว่าแม่',['Komparativ + als.','ขั้นกว่า + als'],['ist'])
]);

more('reflexiv', [
 M('Ich dusche ___ jeden Abend.','ich','ฉันอาบน้ำทุกเย็น',['mich','mir','sich','mein'],['ich → mich.','ich → mich']),
 M('Interessierst du ___ für Kunst?','du','เธอสนใจศิลปะไหม',['dich','dir','sich','du'],['du → dich.','du → dich']),
 M('Wir haben ___ im Urlaub gut erholt.','wir','พวกเราพักผ่อนได้เต็มที่ตอนไปเที่ยว',['uns','sich','euch','unser'],['wir → uns.','wir → uns']),
 M('Er rasiert ___ jeden Morgen.','er','เขาโกนหนวดทุกเช้า',['sich','ihn','ihm','er'],['er → sich.','er → sich']),
 M('Ich putze ___ die Zähne.','ich · Dativ!','ฉันแปรงฟัน',['mir','mich','sich','mein'],['Mit Akkusativobjekt (die Zähne) → Reflexivpronomen im Dativ: mir.','เมื่อมีกรรมอีกตัว (die Zähne) สรรพนามสะท้อนเป็น Dativ: mir']),
 M('Kannst du ___ das vorstellen?','du · Dativ','เธอนึกภาพออกไหม',['dir','dich','sich','du'],['sich etwas vorstellen: Dativ (dir).','sich etwas vorstellen ใช้ Dativ → dir']),
 M('Habt ihr ___ verlaufen?','ihr','พวกเธอหลงทางหรือเปล่า',['euch','sich','uns','ihr'],['ihr → euch.','ihr → euch']),
 M('Sie haben ___ in Bangkok kennengelernt.','sie (พวกเขา)','พวกเขารู้จักกันที่กรุงเทพฯ',['sich','ihnen','sie','uns'],['sie (Plural) → sich.','sie (พวกเขา) → sich']),
 O(['Ich|ziehe|mich|schnell|an','Schnell|ziehe|ich|mich|an'],'ฉันแต่งตัวอย่างรวดเร็ว',['Reflexivpronomen nach dem Verb; an am Ende.','mich อยู่หลังกริยา และ an อยู่ท้ายประโยค'],['ziehe','an'])
]);

more('adjektiva2', [
 M('Das ist ein ___ Film.','spannend · der Film','นี่เป็นหนังที่ตื่นเต้น',['spannender','spannende','spannenden','spannendes'],['ein + maskulin Nominativ: -er.','ein + เพศชาย ประธาน → -er']),
 M('Ich trinke den ___ Kaffee nicht.','kalt · der Kaffee · Akkusativ','ฉันไม่ดื่มกาแฟที่เย็นชืดแล้ว',['kalten','kalte','kalter','kaltes'],['den + Adjektiv: -en.','หลัง den → -en']),
 M('Die ___ Frau ist meine Nachbarin.','nett · die Frau','ผู้หญิงใจดีคนนั้นเป็นเพื่อนบ้านของฉัน',['nette','netten','netter','nettes'],['die + Nominativ Singular: -e.','die + ประธานเอกพจน์ → -e']),
 M('Wir haben ein ___ Problem.','groß · das Problem','พวกเรามีปัญหาใหญ่',['großes','große','großen','großer'],['ein + neutral: -es.','ein + เพศกลาง → -es']),
 M('Ich wohne in der ___ Wohnung.','neu · Dativ','ฉันอาศัยอยู่ในอพาร์ตเมนต์ใหม่',['neuen','neue','neuer','neues'],['Dativ mit Artikel: -en.','Dativ ที่มีคำนำหน้า → -en']),
 M('Er hat einen ___ Hund.','klein · Akkusativ','เขามีสุนัขตัวเล็กหนึ่งตัว',['kleinen','kleiner','kleine','kleines'],['einen + Adjektiv: -en.','หลัง einen → -en']),
 M('Das ___ Hemd gefällt mir.','weiß · das Hemd','ฉันชอบเสื้อเชิ้ตสีขาวตัวนั้น',['weiße','weißen','weißer','weißes'],['das + Nominativ: -e.','das + ประธาน → -e']),
 M('Ich habe ein Geschenk für meine ___ Mutter.','lieb · Akkusativ feminin','ฉันมีของขวัญให้คุณแม่ที่รักของฉัน',['liebe','lieben','lieber','liebes'],['meine + feminin Akkusativ: -e.','meine + เพศหญิง Akkusativ → -e']),
 M('Ich gehe mit meinen ___ Freunden ins Kino.','gut · Dativ Plural','ฉันไปดูหนังกับเพื่อนสนิทของฉัน',['guten','gute','guter','gutem'],['Plural mit Artikel: -en.','พหูพจน์ที่มีคำนำหน้า → -en'])
]);

more('hoeflich', [
 M('___ Sie das bitte wiederholen?','können · Sie','กรุณาพูดซ้ำอีกครั้งได้ไหมคะ',['Könnten','Konnten','Könntest','Könnte'],['Höflich: Könnten Sie …?','คำขอร้องสุภาพ: Könnten Sie …?']),
 M('Ich ___ gern ein Glas Wasser.','haben · ich','ขอน้ำสักแก้วค่ะ',['hätte','hatte','hätten','hättet'],['ich hätte gern = ich möchte.','ich hätte gern = อยากได้ (สุภาพ)']),
 M('___ es Ihnen morgen um 10 Uhr passen?','würde','พรุ่งนี้ 10 โมงสะดวกไหมคะ',['Würde','Wird','Wurde','Wäre'],['Höfliche Frage: würde + Infinitiv.','คำถามสุภาพ: würde + กริยารูปเต็ม']),
 M('Du ___ nicht so viel arbeiten.','Ratschlag · du','เธอไม่ควรทำงานหนักขนาดนั้น',['solltest','solltet','sollten','sollte'],['Ratschlag: du solltest.','ให้คำแนะนำ: du → solltest']),
 M('___ du mir kurz helfen?','können · du','ช่วยฉันหน่อยได้ไหม',['Könntest','Konntest','Könntet','Könnte'],['du → könntest.','du → könntest']),
 M('Sie ___ mehr Gemüse essen, Herr Wong.','Ratschlag · Sie','คุณวงศ์ควรกินผักให้มากขึ้น',['sollten','solltet','sollte','solltest'],['Sie → sollten.','Sie (สุภาพ) → sollten']),
 M('Was ___ du an meiner Stelle machen?','würde · du','ถ้าเธอเป็นฉัน เธอจะทำอย่างไร',['würdest','würde','wurdest','wirst'],['du → würdest.','du → würdest']),
 M('Ich ___ gern mit Herrn Schulz sprechen.','höflicher Wunsch','ขอเรียนสายคุณชุลทซ์ค่ะ',['würde','werde','wurde','wäre'],['Höflich: ich würde gern …','บอกความต้องการแบบสุภาพ: ich würde gern …']),
 O(['Könnten|Sie|mir|helfen'],'ช่วยดิฉันหน่อยได้ไหมคะ',['Höfliche Frage: Könnten auf Position 1, Infinitiv am Ende.','คำถามสุภาพ: Könnten ขึ้นต้น กริยารูปเต็มอยู่ท้าย'],['könnten','helfen'],'?'),
 O(['Ich|hätte|gern|eine Cola','Ich|hätte|eine Cola|gern'],'ขอโคล่าหนึ่งแก้วค่ะ',['hätte gern = möchte (höflich).','hätte gern = อยากได้ (สุภาพ)'],['hätte'])
]);

more('verbpraep', [
 M('Ich warte schon seit einer Stunde ___ dich.','warten auf','ฉันรอเธอมาหนึ่งชั่วโมงแล้ว',['auf','für','an','um'],['warten auf + Akkusativ.','warten auf + Akkusativ']),
 M('Denkst du ___ den Termin morgen?','denken an','เธอจำนัดพรุ่งนี้ได้ใช่ไหม',['an','auf','über','von'],['denken an + Akkusativ.','denken an + Akkusativ']),
 M('Er telefoniert gerade ___ seiner Mutter.','telefonieren mit','เขากำลังคุยโทรศัพท์กับแม่',['mit','an','zu','bei'],['telefonieren mit + Dativ.','telefonieren mit + Dativ']),
 M('Ich ärgere mich ___ den Lärm.','sich ärgern über','ฉันหงุดหงิดเพราะเสียงดัง',['über','auf','an','für'],['sich ärgern über + Akkusativ.','sich ärgern über + Akkusativ']),
 M('Sie bittet ihren Chef ___ einen Tag frei.','bitten um','เธอขอวันหยุดจากเจ้านายหนึ่งวัน',['um','für','nach','auf'],['bitten um + Akkusativ.','bitten um + Akkusativ']),
 M('___ denkst du? – An meinen Urlaub.','Sache → wo(r) + Präposition','เธอคิดถึงอะไรอยู่ – คิดถึงวันหยุดพักร้อน',['Woran','Worauf','Wofür','Wovon'],['denken an → Woran?','denken an → ถามด้วย Woran?']),
 M('Wer kümmert sich ___ den Hund?','sich kümmern um','ใครจะดูแลสุนัข',['um','für','an','über'],['sich kümmern um + Akkusativ.','sich kümmern um + Akkusativ']),
 M('Nimmst du ___ dem Kurs teil?','teilnehmen an','เธอจะเข้าร่วมคอร์สนี้ไหม',['an','bei','mit','zu'],['teilnehmen an + Dativ.','teilnehmen an + Dativ']),
 M('Erinnerst du dich noch ___ unseren Lehrer?','sich erinnern an','เธอยังจำครูของพวกเราได้ไหม',['an','auf','über','von'],['sich erinnern an + Akkusativ.','sich erinnern an + Akkusativ']),
 O(['Wir|freuen|uns|auf das Wochenende','Auf das Wochenende|freuen|wir|uns'],'พวกเรารอคอยวันหยุดสุดสัปดาห์',['sich freuen auf (Zukunft) + Akkusativ.','sich freuen auf = ตั้งตารอสิ่งที่จะมาถึง'],['freuen'])
]);

/* =============================== B1 =============================== */
more('praeteritum', [
 W('Er ___ das Fenster.','öffnen','เขาเปิดหน้าต่าง','öffnete',['Stamm auf Konsonant + n: -ete (öffnete).','รากลงท้ายด้วยพยัญชนะ + n ต้องเติม -ete → öffnete']),
 W('Wir ___ uns im Park.','treffen','พวกเราพบกันที่สวนสาธารณะ','trafen',['treffen → traf; wir trafen.','treffen ไม่ปกติ: traf; wir → trafen']),
 W('Der Lehrer ___ uns eine Geschichte.','erzählen','ครูเล่าเรื่องให้พวกเราฟัง','erzählte',['Regelmäßig: erzähl + -te.','กริยาปกติ: erzähl + te']),
 W('Ich ___ ein Glas Wasser.','trinken','ฉันดื่มน้ำไปหนึ่งแก้ว','trank',['trinken → trank.','trinken ไม่ปกติ: trank']),
 W('Sie ___ ihm einen Brief.','geben','เธอยื่นจดหมายให้เขาหนึ่งฉบับ','gab',['geben → gab.','geben ไม่ปกติ: gab']),
 W('Es ___ die ganze Nacht.','regnen','ฝนตกทั้งคืน','regnete',['Stamm auf Konsonant + n: -ete (regnete).','รากลงท้ายด้วยพยัญชนะ + n ต้องเติม -ete → regnete']),
 W('Wir ___ gestern ins Theater.','gehen','เมื่อวานพวกเราไปโรงละคร','gingen',['gehen → ging; wir gingen.','gehen ไม่ปกติ: ging; wir → gingen']),
 O(['Als|ich|klein|war|,|wohnte|ich|in Chiang Mai','Ich|wohnte|in Chiang Mai|,|als|ich|klein|war'],'ตอนฉันยังเด็ก ฉันอาศัยอยู่ที่เชียงใหม่',['als (einmal in der Vergangenheit): Verb am Ende.','als (อดีต ช่วงเดียว): กริยาอยู่ท้ายอนุประโยค'],['war','wohnte']),
 O(['Plötzlich|hörte|er|ein Geräusch','Er|hörte|plötzlich|ein Geräusch'],'ทันใดนั้นเขาก็ได้ยินเสียงบางอย่าง',['Präteritum: Verb auf Position 2.','Präteritum: กริยาอยู่ตำแหน่งที่ 2'],['hörte'])
]);

more('plusquam', [
 M('Bevor ich zur Arbeit fuhr, ___ ich schon gefrühstückt.','haben','ก่อนไปทำงาน ฉันกินอาหารเช้าเรียบร้อยแล้ว',['hatte','habe','war','hätte'],['Vorher passiert → Plusquamperfekt: hatte gefrühstückt.','เกิดก่อนอีกเหตุการณ์ → hatte gefrühstückt']),
 M('Als die Polizei kam, ___ der Dieb schon ___.','fliehen','เมื่อตำรวจมาถึง ขโมยหนีไปแล้ว',['war … geflohen','hatte … geflohen','ist … geflohen','war … geflieht'],['fliehen = Bewegung → war … geflohen.','fliehen เป็นการเคลื่อนที่ → war … geflohen']),
 M('Nachdem sie den Brief gelesen hatte, ___ sie.','weinen','หลังจากอ่านจดหมายแล้ว เธอก็ร้องไห้',['weinte','weint','hatte geweint','hat geweint'],['Hauptsatz nach nachdem: Präteritum.','ประโยคหลักหลัง nachdem ใช้ Präteritum']),
 M('Er ___ den Film schon zweimal ___.','sehen','เขาเคยดูหนังเรื่องนี้มาแล้วสองครั้ง',['hatte … gesehen','war … gesehen','hatte … sehen','wurde … gesehen'],['sehen → hatte gesehen.','sehen ใช้ haben → hatte gesehen']),
 M('Wir waren müde, weil wir den ganzen Tag gewandert ___.','sein','พวกเราเหนื่อยเพราะเดินป่ามาทั้งวัน',['waren','hatten','sind','wurden'],['wandern → sein: waren gewandert.','wandern ใช้ sein → waren gewandert']),
 M('Nachdem ___, ging er ins Bett.','duschen','หลังจากที่เขาอาบน้ำแล้ว เขาก็เข้านอน',['er geduscht hatte','er hatte geduscht','er duschte','er geduscht hat'],['Nebensatz: Partizip + hatte am Ende.','อนุประโยค: Partizip + hatte อยู่ท้าย']),
 M('Sie war nervös, denn sie ___ noch nie geflogen.','sein','เธอตื่นเต้นเพราะไม่เคยขึ้นเครื่องบินมาก่อน',['war','hatte','ist','wurde'],['fliegen → sein: war geflogen.','fliegen ใช้ sein → war geflogen']),
 M('Welcher Satz ist richtig?','Zeitenfolge','หลังจากกินข้าวเสร็จ ฉันก็ดื่มกาแฟ',['Nachdem ich gegessen hatte, trank ich Kaffee.','Nachdem ich gegessen habe, trank ich Kaffee.','Nachdem ich aß, hatte ich Kaffee getrunken.','Nachdem ich gegessen hatte, hatte ich Kaffee trinken.'],['nachdem + Plusquamperfekt, Hauptsatz im Präteritum.','nachdem + Plusquamperfekt ประโยคหลักใช้ Präteritum']),
 O(['Als|wir|ankamen|,|hatte|der Film|schon|begonnen','Der Film|hatte|schon|begonnen|,|als|wir|ankamen'],'ตอนที่พวกเรามาถึง หนังเริ่มไปแล้ว',['Was vorher passiert ist: hatte … begonnen.','เหตุการณ์ที่เกิดก่อน: hatte … begonnen'],['ankamen','hatte'])
]);

more('passiv', [
 M('Die Fenster ___ morgen geputzt.','Plural · Zukunft','พรุ่งนี้จะมีคนมาเช็ดหน้าต่าง',['werden','wird','wurden','worden'],['Plural: werden + Partizip II.','ประธานพหูพจน์: werden + Partizip II']),
 M('Das Buch ___ von Goethe geschrieben.','Vergangenheit','หนังสือเล่มนี้เขียนโดยเกอเธ่',['wurde','wird','hat','worden'],['Präteritum Passiv: wurde + Partizip II.','Passiv อดีต: wurde + Partizip II']),
 M('Das Handy ___ in China hergestellt.','Präsens','โทรศัพท์รุ่นนี้ผลิตในจีน',['wird','werden','hat','worden'],['Präsens Passiv: wird + Partizip II.','Passiv ปัจจุบัน: wird + Partizip II']),
 M('Die Briefe ___ gestern verschickt.','Präteritum · Plural','จดหมายถูกส่งไปเมื่อวาน',['wurden','wurde','werden','worden'],['Plural Präteritum: wurden.','พหูพจน์ อดีต → wurden']),
 M('Welcher Satz ist das Passiv von „Man spricht hier Thai.“?','man → Passiv','ที่นี่พูดภาษาไทย',['Hier wird Thai gesprochen.','Hier wird Thai sprechen.','Hier ist Thai gesprochen.','Hier werden Thai gesprochen.'],['man-Sätze → Passiv ohne Agens.','ประโยคที่มี man เปลี่ยนเป็น Passiv ได้โดยไม่ต้องบอกผู้กระทำ']),
 M('Der Patient ___ gestern operiert.','Präteritum','คนไข้ได้รับการผ่าตัดเมื่อวาน',['wurde','wird','hat','ist'],['gestern → Präteritum: wurde.','มี gestern → อดีต: wurde']),
 M('Wann ___ das Auto repariert?','Präteritum · Frage','รถถูกซ่อมเมื่อไหร่',['wurde','wurden','hat','worden'],['Singular Präteritum: wurde.','เอกพจน์ อดีต → wurde']),
 O(['Die Brücke|wurde|1950|gebaut','1950|wurde|die Brücke|gebaut'],'สะพานนี้สร้างเมื่อปี 1950',['Passiv: wurde auf Position 2, Partizip am Ende.','Passiv: wurde อยู่ตำแหน่งที่ 2 และ Partizip II อยู่ท้าย'],['wurde','gebaut']),
 O(['In Thailand|wird|viel Reis|gegessen','Viel Reis|wird|in Thailand|gegessen'],'ในประเทศไทยกินข้าวกันมาก',['Passiv Präsens: wird + Partizip II.','Passiv ปัจจุบัน: wird + Partizip II'],['wird','gegessen'])
]);

more('relativ', [
 M('Das ist der Bus, ___ zum Flughafen fährt.','der Bus · Nominativ','นี่คือรถเมล์ที่ไปสนามบิน',['der','den','dem','die'],['Subjekt im Relativsatz, maskulin: der.','เป็นประธานในประโยค Relativ เพศชาย → der']),
 M('Die Frau, ___ du gestern gesehen hast, ist meine Chefin.','die Frau · Akkusativ','ผู้หญิงที่เธอเห็นเมื่อวานคือหัวหน้าของฉัน',['die','der','den','dem'],['Akkusativ feminin: die.','กรรมเพศหญิง → die']),
 M('Der Freund, ___ ich mein Buch geliehen habe, ist im Urlaub.','der Freund · Dativ','เพื่อนที่ฉันให้ยืมหนังสือไปเที่ยวพักร้อนอยู่',['dem','den','der','denen'],['leihen: Person im Dativ, maskulin: dem.','leihen: คนใช้ Dativ เพศชาย → dem']),
 M('Das Hotel, in ___ wir gewohnt haben, war sehr schön.','das Hotel · in + Dativ','โรงแรมที่พวกเราพักสวยมาก',['dem','das','den','der'],['in (wo?) + Dativ, neutral: dem.','in (อยู่ที่ไหน) + Dativ เพศกลาง → dem']),
 M('Die Freunde, mit ___ ich in den Urlaub fahre, kommen aus Japan.','Plural · mit + Dativ','เพื่อน ๆ ที่ฉันจะไปเที่ยวด้วยมาจากญี่ปุ่น',['denen','den','die','der'],['Dativ Plural: denen.','Dativ พหูพจน์ → denen']),
 M('Das ist das Auto, ___ mein Vater gekauft hat.','das Auto · Akkusativ','นี่คือรถที่พ่อของฉันซื้อ',['das','den','dem','der'],['Akkusativ neutral: das.','กรรมเพศกลาง → das']),
 M('Der Kollege, ___ Frau Ärztin ist, heißt Tom.','wessen Frau? · Genitiv','เพื่อนร่วมงานที่ภรรยาเป็นหมอชื่อทอม',['dessen','deren','dem','der'],['Genitiv maskulin: dessen.','แสดงความเป็นเจ้าของ (เพศชาย) → dessen']),
 O(['Das|ist|die Frau|,|die|neben mir|wohnt'],'นี่คือผู้หญิงที่อาศัยอยู่ข้างบ้านฉัน',['Relativsatz: Verb am Ende (wohnt).','ประโยค Relativ: กริยา wohnt อยู่ท้าย'],['ist','wohnt']),
 O(['Ich|kenne|den Mann|,|den|du|suchst'],'ฉันรู้จักผู้ชายที่เธอกำลังตามหา',['Akkusativ: den; Verb am Ende.','สรรพนาม Relativ เป็นกรรม → den; กริยาอยู่ท้าย'],['kenne','suchst'])
]);

more('adjektivb1', [
 M('Ich esse gern ___ Gemüse.','frisch · das Gemüse','ฉันชอบกินผักสด',['frisches','frische','frischen','frischer'],['Ohne Artikel, neutral Akkusativ: -es.','ไม่มีคำนำหน้า เพศกลาง Akkusativ → -es']),
 M('___ Kinder spielen im Park.','klein · Plural','เด็กเล็ก ๆ เล่นอยู่ในสวนสาธารณะ',['Kleine','Kleinen','Kleiner','Kleines'],['Ohne Artikel, Plural Nominativ: -e.','ไม่มีคำนำหน้า พหูพจน์ ประธาน → -e']),
 M('Er trinkt gern ___ Tee.','grün · der Tee · Akkusativ','เขาชอบดื่มชาเขียว',['grünen','grüner','grüne','grünes'],['Ohne Artikel, maskulin Akkusativ: -en.','ไม่มีคำนำหน้า เพศชาย กรรม → -en']),
 M('___ Dank für Ihre Hilfe!','herzlich · der Dank','ขอบคุณมาก ๆ สำหรับความช่วยเหลือ',['Herzlichen','Herzliche','Herzliches','Herzlichem'],['Feste Wendung: Herzlichen Dank (Akkusativ).','สำนวนตายตัว: Herzlichen Dank']),
 M('Wir suchen eine Wohnung mit ___ Balkon.','groß · der Balkon · Dativ','พวกเรากำลังหาอพาร์ตเมนต์ที่มีระเบียงใหญ่',['großem','großen','großer','großes'],['Ohne Artikel, maskulin Dativ: -em.','ไม่มีคำนำหน้า เพศชาย Dativ → -em']),
 M('Sie trägt ___ Schuhe.','rot · Plural','เธอใส่รองเท้าสีแดง',['rote','roten','roter','rotes'],['Ohne Artikel, Plural: -e.','ไม่มีคำนำหน้า พหูพจน์ → -e']),
 M('Das ist eine Tasche aus ___ Leder.','echt · das Leder · Dativ','นี่คือกระเป๋าที่ทำจากหนังแท้',['echtem','echten','echtes','echter'],['aus + Dativ, neutral ohne Artikel: -em.','aus ตามด้วย Dativ ไม่มีคำนำหน้า เพศกลาง → -em']),
 M('Die Wohnung meiner ___ Schwester ist sehr groß.','jünger (น้อง) · Genitiv','อพาร์ตเมนต์ของน้องสาวฉันใหญ่มาก',['jüngeren','jüngere','jüngerer','jüngeres'],['Nach meiner (Genitiv): -en.','หลัง meiner (Genitiv) → -en']),
 M('Liebe Anna, ___ Grüße aus Berlin!','viel · Plural','แอนนาที่รัก ขอส่งความคิดถึงจากเบอร์ลิน',['viele','vielen','vieler','vieles'],['Ohne Artikel, Plural Akkusativ: -e.','ไม่มีคำนำหน้า พหูพจน์ → -e']),
 M('Bei ___ Sonne gehen wir an den Strand.','schön · die Sonne · Dativ','ถ้าแดดดี พวกเราจะไปชายหาด',['schöner','schönem','schönen','schöne'],['Ohne Artikel, feminin Dativ: -er.','ไม่มีคำนำหน้า เพศหญิง Dativ → -er'])
]);

more('genitiv', [
 M('Das ist die Wohnung ___ Eltern.','meine Eltern · Plural','นี่คืออพาร์ตเมนต์ของพ่อแม่ฉัน',['meiner','meinen','meine','meines'],['Genitiv Plural: meiner.','Genitiv พหูพจน์ → meiner']),
 M('Der Anfang ___ Kurses ist am Montag.','der Kurs','คอร์สเริ่มวันจันทร์',['des','dem','den','der'],['Genitiv maskulin: des Kurses.','Genitiv เพศชาย: des + คำนามเติม -(e)s']),
 M('Die Farbe ___ Autos ist rot.','das Auto','รถคันนั้นสีแดง',['des','dem','der','das'],['Genitiv neutral: des Autos.','Genitiv เพศกลาง: des Autos']),
 M('___ der Ferien arbeite ich in einem Café.','Zeit','ระหว่างปิดเทอม ฉันทำงานที่คาเฟ่',['Während','Trotz','Statt','Innerhalb'],['während = in der Zeit von.','während = ระหว่าง (ช่วงเวลา)']),
 M('Wegen ___ Erkältung kann ich nicht kommen.','meine Erkältung','ฉันมาไม่ได้เพราะเป็นหวัด',['meiner','meine','meinem','meines'],['wegen + Genitiv; feminin: meiner.','wegen ตามด้วย Genitiv; เพศหญิง → meiner']),
 M('Trotz ___ Regens fand das Konzert statt.','der Regen','แม้ฝนจะตก คอนเสิร์ตก็ยังจัดขึ้น',['des','dem','den','der'],['trotz + Genitiv: des Regens.','trotz ตามด้วย Genitiv: des Regens']),
 M('Das ist das Haus ___ Lehrerin.','unsere Lehrerin','นี่คือบ้านของครูของพวกเรา',['unserer','unsere','unseres','unserem'],['Genitiv feminin: unserer.','Genitiv เพศหญิง → unserer']),
 M('Das Fahrrad ___ Kindes ist kaputt.','das Kind','จักรยานของเด็กคนนั้นพัง',['des','dem','der','das'],['Genitiv neutral: des Kindes.','Genitiv เพศกลาง: des Kindes']),
 O(['Trotz|des Staus|kamen|wir|pünktlich|an','Wir|kamen|trotz des Staus|pünktlich|an'],'แม้รถจะติด พวกเราก็มาถึงตรงเวลา',['trotz + Genitiv; kamen auf Position 2, an am Ende.','trotz ตามด้วย Genitiv; kamen อยู่ตำแหน่งที่ 2 และ an อยู่ท้าย'],['kamen','an'])
]);

more('konjunktiv', [
 M('Wenn ich Flügel ___, würde ich nach Hause fliegen.','haben','ถ้าฉันมีปีก ฉันจะบินกลับบ้าน',['hätte','habe','hatte','würde'],['Irreal: hätte.','สิ่งที่ไม่จริง → hätte']),
 M('Wenn sie hier ___, wäre alles einfacher.','sein · sie','ถ้าเธออยู่ที่นี่ ทุกอย่างคงง่ายกว่านี้',['wäre','war','ist','würde'],['Irreal: wäre.','สิ่งที่ไม่จริง → wäre']),
 M('Ich wünschte, ich ___ mehr Zeit.','haben','ฉันอยากมีเวลามากกว่านี้',['hätte','habe','hatte','hätten'],['Irrealer Wunsch: hätte.','ความปรารถนาที่ไม่จริง → hätte']),
 M('Wenn du früher ins Bett ___, wärst du nicht so müde.','gehen','ถ้าเธอเข้านอนเร็วกว่านี้ เธอคงไม่ง่วงขนาดนี้',['gehen würdest','gehen wirst','gehst','gegangen bist'],['Irreal: würde + Infinitiv.','สิ่งที่ไม่จริง: würde + กริยารูปเต็ม']),
 M('Wenn wir ein Auto ___, könnten wir ans Meer fahren.','haben · wir','ถ้าพวกเรามีรถ เราก็ไปทะเลได้',['hätten','haben','hatten','würden'],['Irreal: wir hätten.','สิ่งที่ไม่จริง: wir → hätten']),
 M('Was ___ du machen, wenn du im Lotto gewinnen würdest?','würde · du','ถ้าถูกลอตเตอรี่ เธอจะทำอะไร',['würdest','wirst','wurdest','würde'],['du → würdest.','du → würdest']),
 M('Wenn es doch nur Wochenende ___!','sein','ถ้าวันนี้เป็นวันหยุดสุดสัปดาห์ก็ดีสิ',['wäre','ist','war','würde'],['Irrealer Wunsch: wäre.','ความปรารถนาที่ไม่จริง → wäre']),
 M('Wenn ich du wäre, ___ ich den Job nehmen.','Rat','ถ้าฉันเป็นเธอ ฉันจะรับงานนี้',['würde','werde','wäre','hätte'],['Hauptsatz: würde + Infinitiv.','ประโยคหลัก: würde + กริยารูปเต็ม']),
 O(['Wenn|ich|reich|wäre|,|würde|ich|ein Haus|kaufen','Ich|würde|ein Haus|kaufen|,|wenn|ich|reich|wäre'],'ถ้าฉันรวย ฉันจะซื้อบ้าน',['Nebensatz: wäre am Ende; Hauptsatz: würde … kaufen.','อนุประโยค: wäre ท้ายสุด; ประโยคหลัก: würde … kaufen'],['wäre','würde'])
]);

more('infinitiv', [
 M('Ich habe vergessen, dich ___.','anrufen','ฉันลืมโทรหาเธอ',['anzurufen','zu anrufen','anrufen','an zu rufen'],['Trennbare Verben: zu zwischen Präfix und Verb.','กริยาแยกได้: zu อยู่ระหว่างคำนำหน้ากับกริยา']),
 M('Es macht Spaß, mit Freunden ___.','kochen','ทำอาหารกับเพื่อน ๆ สนุกดี',['zu kochen','kochen','um zu kochen','gekocht'],['Es macht Spaß + zu + Infinitiv.','Es macht Spaß + zu + กริยารูปเต็ม']),
 M('Er fährt nach Deutschland, ___ dort zu arbeiten.','Ziel · gleiches Subjekt','เขาไปเยอรมนีเพื่อทำงานที่นั่น',['um','damit','dass','für'],['Gleiches Subjekt: um … zu.','ประธานเดียวกัน: um … zu']),
 M('Ich spare Geld, ___ meine Kinder studieren können.','Ziel · anderes Subjekt','ฉันเก็บเงินเพื่อให้ลูก ๆ ได้เรียนมหาวิทยาลัย',['damit','um','zu','weil'],['Anderes Subjekt: damit.','ประธานต่างกัน: damit']),
 M('Hast du Lust, heute Abend ___?','tanzen gehen','คืนนี้อยากไปเต้นไหม',['tanzen zu gehen','zu tanzen gehen','tanzen gehen','um tanzen zu gehen'],['Zwei Verben: zu vor dem letzten Verb.','เมื่อมีกริยาสองตัว: zu อยู่หน้ากริยาตัวสุดท้าย']),
 M('Wir können morgen ___.','schwimmen gehen · Modalverb','พรุ่งนี้พวกเราไปว่ายน้ำได้',['schwimmen gehen','zu schwimmen gehen','schwimmen zu gehen','um schwimmen zu gehen'],['Nach Modalverben: Infinitiv ohne zu.','หลัง Modalverb ไม่ใช้ zu']),
 M('Es ist verboten, hier ___.','parken','ห้ามจอดรถที่นี่',['zu parken','parken','um zu parken','geparkt'],['Es ist verboten + zu + Infinitiv.','Es ist verboten + zu + กริยารูปเต็ม']),
 O(['Ich|lerne|Deutsch|,|um|in Berlin|zu|studieren','Um|in Berlin|zu|studieren|,|lerne|ich|Deutsch'],'ฉันเรียนภาษาเยอรมันเพื่อไปเรียนต่อที่เบอร์ลิน',['um … zu + Infinitiv am Ende.','um … zu + กริยารูปเต็มอยู่ท้ายสุด'],['lerne','studieren']),
 O(['Ich|habe|keine Zeit|,|dich|zu|besuchen'],'ฉันไม่มีเวลาไปเยี่ยมเธอ',['Infinitiv mit zu am Ende.','zu + กริยารูปเต็มอยู่ท้ายประโยค'],['habe','besuchen'])
]);

more('konnektoren', [
 M('Ich habe keinen Hunger, ___ ich habe schon gegessen.','Grund · Verb auf Position 2','ฉันไม่หิวเพราะกินมาแล้ว',['denn','weil','deshalb','obwohl'],['denn + Hauptsatz (Verb auf Position 2).','denn ตามด้วยประโยคหลัก กริยาอยู่ตำแหน่งที่ 2']),
 M('Der Bus hatte Verspätung, ___ kam ich zu spät.','Folge','รถเมล์มาช้า ฉันจึงมาสาย',['deshalb','denn','weil','obwohl'],['Folge → deshalb + Verb.','บอกผล → deshalb + กริยาทันที']),
 M('___ er viel arbeitet, verdient er wenig Geld.','Gegensatz','แม้เขาจะทำงานหนัก แต่ก็ได้เงินน้อย',['Obwohl','Trotzdem','Deshalb','Denn'],['obwohl + Nebensatz (Verb am Ende).','obwohl ตามด้วยอนุประโยค กริยาอยู่ท้าย']),
 M('Ich mag ___ Hunde ___ Katzen. Ich mag nur Vögel.','keins von beiden','ฉันไม่ชอบทั้งสุนัขและแมว ฉันชอบแค่นก',['weder … noch','sowohl … als auch','entweder … oder','nicht nur … sondern auch'],['weder … noch = beides nicht.','weder … noch = ไม่ทั้งสองอย่าง']),
 M('Du kannst ___ mit dem Bus ___ mit dem Zug fahren.','eins von zwei','เธอไปรถเมล์หรือรถไฟก็ได้',['entweder … oder','weder … noch','sowohl … als auch','zwar … aber'],['entweder … oder = eins von zwei.','entweder … oder = อย่างใดอย่างหนึ่ง']),
 M('Das Essen war ___ teuer, ___ sehr lecker.','Einschränkung','อาหารแพงก็จริง แต่อร่อยมาก',['zwar … aber','weder … noch','entweder … oder','sowohl … noch'],['zwar … aber = ja, aber …','zwar … aber = … ก็จริง แต่ …']),
 O(['Ich|bin|müde|,|trotzdem|lerne|ich|weiter'],'ฉันเหนื่อย แต่ก็ยังเรียนต่อ',['trotzdem auf Position 1 → Verb direkt danach.','trotzdem อยู่ตำแหน่งที่ 1 → กริยาตามมาทันที'],['bin','lerne']),
 O(['Ich|kann|nicht|kommen|,|denn|ich|bin|krank'],'ฉันมาไม่ได้เพราะป่วย',['denn: Verb auf Position 2 (bin), nicht am Ende.','denn: กริยา bin อยู่ตำแหน่งที่ 2 ไม่ไปอยู่ท้าย'],['kann','bin'])
]);

/* =============================== B2 =============================== */
more('passivb2', [
 M('Die Hausaufgaben müssen bis morgen ___.','erledigen','การบ้านต้องทำให้เสร็จภายในพรุ่งนี้',['erledigt werden','erledigen werden','erledigt worden','erledigt wurden'],['Modalverb + Partizip II + werden.','Modalverb + Partizip II + werden']),
 M('Der Vertrag ___ gestern unterschrieben worden.','Perfekt Passiv','สัญญาถูกเซ็นเมื่อวาน',['ist','hat','wird','wurde'],['Perfekt Passiv: ist + Partizip II + worden.','Passiv รูป Perfekt: ist + Partizip II + worden']),
 M('Die Stadt war schon im 12. Jahrhundert gegründet ___.','Plusquamperfekt Passiv','เมืองนี้ถูกก่อตั้งขึ้นตั้งแต่ศตวรรษที่ 12',['worden','geworden','werden','wurde'],['Im Passiv: worden (nicht geworden).','ใน Passiv ใช้ worden ไม่ใช่ geworden']),
 M('Achtung, hier ___ gerade gebaut!','Vorgang · jetzt','ระวัง ที่นี่กำลังก่อสร้าง',['wird','ist','hat','worden'],['Vorgang jetzt: wird + Partizip II.','การกระทำที่กำลังเกิดขึ้น: wird + Partizip II']),
 M('Die Fehler hätten vermieden werden ___.','Konjunktiv II + Modalverb','ข้อผิดพลาดเหล่านี้น่าจะหลีกเลี่ยงได้',['können','gekonnt','konnten','worden'],['Doppelter Infinitiv: hätten … werden können.','Infinitiv ซ้อน: hätten … vermieden werden können']),
 M('Welcher Satz beschreibt einen Vorgang?','Vorgang vs. Zustand','ประโยคไหนบอกการกระทำ (ไม่ใช่สภาพ)',['Das Fenster wird geöffnet.','Das Fenster ist geöffnet.','Das Fenster ist offen.','Das Fenster war geöffnet.'],['Vorgangspassiv: werden + Partizip II.','Passiv แสดงการกระทำ: werden + Partizip II']),
 M('Das Projekt soll nächstes Jahr ___.','beenden','โครงการนี้ควรจะเสร็จสิ้นในปีหน้า',['beendet werden','beendet worden','beenden werden','beendet wird'],['Modalverb + Partizip II + werden.','Modalverb + Partizip II + werden']),
 O(['Das Auto|ist|gestern|repariert|worden','Gestern|ist|das Auto|repariert|worden'],'รถถูกซ่อมไปเมื่อวาน',['Perfekt Passiv: ist … repariert worden.','Passiv รูป Perfekt: ist … repariert worden'],['ist','worden']),
 O(['Hier|darf|nicht|geraucht|werden'],'ห้ามสูบบุหรี่ที่นี่',['Modalverb + Passiv: darf … geraucht werden.','Modalverb + Passiv: darf … geraucht werden'],['darf','werden'])
]);

more('passiversatz', [
 M('Das Rätsel ist nicht ___.','lösen','ปริศนานี้แก้ไม่ได้',['lösbar','lösend','lösbare','zu lösbar'],['-bar = kann … werden.','-bar = สามารถถูก … ได้']),
 M('Der Koffer lässt ___ nicht schließen.','sich lassen','กระเป๋าเดินทางใบนี้ปิดไม่ได้',['sich','ihn','ihm','es'],['sich lassen + Infinitiv.','sich lassen + กริยารูปเต็ม']),
 M('Diese Wörter sind bis morgen ___ lernen.','sein + zu','ต้องท่องคำศัพท์เหล่านี้ให้ได้ภายในพรุ่งนี้',['zu','um','sich','werden'],['sein + zu + Infinitiv = muss … werden.','sein + zu + กริยารูปเต็ม = ต้องถูก …']),
 M('Die Wohnung ist leider nicht ___.','bezahlen','น่าเสียดายที่อพาร์ตเมนต์นี้แพงเกินกว่าจะจ่ายไหว',['bezahlbar','bezahlbare','bezahlend','zu bezahlbar'],['-bar = kann … werden.','-bar = สามารถถูก … ได้']),
 M('Welcher Satz bedeutet: „Man kann den Text leicht verstehen.“?','Passiversatz','ข้อความนี้เข้าใจง่าย',['Der Text ist leicht verständlich.','Der Text ist leicht verstanden.','Der Text lässt leicht verstehen.','Der Text ist leicht zu verständlich.'],['verstehen → verständlich (-lich).','verstehen → verständlich (เข้าใจได้)']),
 M('Das Formular ___ online ausfüllen.','sich lassen','แบบฟอร์มนี้กรอกออนไลน์ได้',['lässt sich','ist sich','kann sich','wird sich'],['sich lassen + Infinitiv = kann … werden.','sich lassen + กริยารูปเต็ม = สามารถถูก … ได้']),
 M('Die Hausaufgaben sind bis Montag ___.','sein + zu','การบ้านต้องทำให้เสร็จภายในวันจันทร์',['zu machen','gemacht zu','um zu machen','zu gemacht'],['sein + zu + Infinitiv.','sein + zu + กริยารูปเต็ม']),
 M('Ist dieser Pilz ___?','essen','เห็ดชนิดนี้กินได้ไหม',['essbar','essend','esslich','zu essbar'],['essen → essbar.','essen → essbar (กินได้)']),
 M('Der Unterschied ist kaum ___.','erkennen','แทบมองไม่เห็นความแตกต่าง',['erkennbar','erkennend','erkennlich','zu erkennbar'],['erkennen → erkennbar.','erkennen → erkennbar (มองเห็นได้)']),
 O(['Das Fenster|lässt|sich|nicht|öffnen'],'หน้าต่างบานนี้เปิดไม่ได้',['sich lassen + Infinitiv am Ende.','sich lassen + กริยารูปเต็มอยู่ท้าย'],['lässt','öffnen'])
]);

more('konj2vgh', [
 M('Wenn ich das gewusst ___, wäre ich nicht gekommen.','haben','ถ้าฉันรู้อย่างนั้น ฉันคงไม่มา',['hätte','wäre','habe','würde'],['wissen → hätte gewusst.','wissen ใช้ haben → hätte gewusst']),
 M('Wenn du nicht so spät aufgestanden ___, hättest du den Bus erreicht.','sein','ถ้าเธอไม่ตื่นสายขนาดนั้น เธอคงทันรถเมล์',['wärst','hättest','bist','würdest'],['aufstehen → sein: wärst aufgestanden.','aufstehen ใช้ sein → wärst aufgestanden']),
 M('Wir hätten früher losfahren ___.','Modalverb','พวกเราน่าจะออกเดินทางเร็วกว่านี้',['sollen','gesollt','sollten','soll'],['Doppelter Infinitiv: hätten … losfahren sollen.','Infinitiv ซ้อน: hätten … losfahren sollen']),
 M('Hättest du mich gefragt, ___ ich dir geholfen.','ohne wenn','ถ้าเธอถามฉัน ฉันก็คงช่วยเธอไปแล้ว',['hätte','wäre','habe','würde'],['Ohne wenn: Verb auf Position 1; Hauptsatz: hätte … geholfen.','ไม่มี wenn: กริยาขึ้นต้น; ประโยคหลัก: hätte … geholfen']),
 M('Ohne den Stau ___ wir pünktlich gewesen.','sein','ถ้าไม่มีรถติด พวกเราคงมาตรงเวลา',['wären','hätten','sind','würden'],['sein → wären gewesen.','sein ใช้ sein → wären gewesen']),
 M('Ich wünschte, ich ___ mehr gereist.','reisen · sein','ฉันน่าจะได้เดินทางท่องเที่ยวให้มากกว่านี้',['wäre','hätte','bin','würde'],['reisen → sein: wäre gereist.','reisen ใช้ sein → wäre gereist']),
 M('An deiner Stelle ___ ich das nicht gemacht.','haben','ถ้าเป็นฉัน ฉันคงไม่ทำแบบนั้น',['hätte','wäre','würde','habe'],['machen → hätte gemacht.','machen ใช้ haben → hätte gemacht']),
 O(['Wenn|der Zug|pünktlich|gewesen|wäre|,|hätten|wir|den Flug|erreicht','Wir|hätten|den Flug|erreicht|,|wenn|der Zug|pünktlich|gewesen|wäre'],'ถ้ารถไฟมาตรงเวลา พวกเราคงทันเที่ยวบิน',['Nebensatz: gewesen wäre am Ende; Hauptsatz: hätten … erreicht.','อนุประโยค: gewesen wäre ท้ายสุด; ประโยคหลัก: hätten … erreicht'],['wäre','hätten']),
 O(['Du|hättest|mir|Bescheid|sagen|sollen'],'เธอน่าจะบอกฉันก่อน',['Doppelter Infinitiv: hättest … sagen sollen.','Infinitiv ซ้อน: hättest … sagen sollen'],['hättest','sollen'])
]);

more('konj1', [
 M('Die Ärztin sagte, es ___ nichts Schlimmes.','sein · es','หมอบอกว่าไม่มีอะไรร้ายแรง',['sei','ist','seie','sein'],['Konjunktiv I von sein: es sei.','Konj. I ของ sein: es → sei']),
 M('Der Sprecher erklärte, man ___ die Situation unter Kontrolle.','haben · man','โฆษกแถลงว่าสถานการณ์อยู่ภายใต้การควบคุมแล้ว',['habe','haben','hätten','habt'],['Konjunktiv I: man habe.','Konj. I: man → habe']),
 M('Die Zeitung berichtet, der Präsident ___ nach Thailand reisen.','wollen','หนังสือพิมพ์รายงานว่าประธานาธิบดีต้องการเดินทางมาประเทศไทย',['wolle','wollen','wollte','wollt'],['Konjunktiv I: er wolle.','Konj. I: er → wolle']),
 M('Er meinte, sie ___ schon nach Hause gegangen.','sein · sie (เอกพจน์)','เขาบอกว่าเธอกลับบ้านไปแล้ว',['sei','habe','ist','seie'],['gehen → sein; Konjunktiv I: sie sei gegangen.','gehen ใช้ sein; Konj. I: sie sei gegangen']),
 M('Die Regierung kündigte an, sie ___ die Steuern senken.','werden','รัฐบาลประกาศว่าจะลดภาษี',['werde','wird','würden','werden'],['die Regierung = sie (Singular) → werde.','die Regierung เป็นเอกพจน์ → werde']),
 M('Er sagt: „Ich kann nicht kommen.“ → Er sagt, er ___ nicht kommen.','können','เขาบอกว่าเขามาไม่ได้',['könne','kann','konnte','können'],['Konjunktiv I: er könne.','Konj. I: er → könne']),
 M('Sie behauptete, sie ___ den Mann nie gesehen.','haben','เธออ้างว่าไม่เคยเห็นผู้ชายคนนั้นเลย',['habe','hat','sei','hätte gehabt'],['sehen → haben; Konjunktiv I: sie habe gesehen.','sehen ใช้ haben; Konj. I: sie habe gesehen']),
 M('Welche Form ist Konjunktiv I von „er hat“?','Konjunktiv I','รูป Konjunktiv I ของ er hat คือข้อใด',['er habe','er hätte','er hatte','er habt'],['Konjunktiv I: Stamm + -e → er habe.','Konj. I: ราก + e → er habe']),
 M('Der Zeuge sagte aus, er ___ um 22 Uhr zu Hause gewesen.','sein','พยานให้การว่าเขาอยู่บ้านตอนสี่ทุ่ม',['sei','habe','ist','seie'],['sein → sei gewesen.','sein ใช้ sein → sei gewesen'])
]);

more('partizipien', [
 M('Wir hörten das ___ Baby.','weinen','พวกเราได้ยินเสียงเด็กทารกที่กำลังร้องไห้',['weinende','geweinte','weinenden','weinend'],['Partizip I = aktiv, gleichzeitig; das + -e.','Partizip I = กำลังทำอยู่; หลัง das → -e']),
 M('Die ___ Fenster müssen ersetzt werden.','zerbrechen','หน้าต่างที่แตกต้องเปลี่ยนใหม่',['zerbrochenen','zerbrechenden','zerbrochene','zerbrochen'],['Partizip II = abgeschlossen; Plural mit Artikel: -en.','Partizip II = เสร็จแล้ว/ถูกกระทำ; พหูพจน์มีคำนำหน้า → -en']),
 M('Ich habe den ___ Termin vergessen.','vereinbaren','ฉันลืมนัดที่ตกลงกันไว้',['vereinbarten','vereinbarenden','vereinbarte','vereinbart'],['Partizip II (passiv); den + -en.','Partizip II (ถูกกระทำ); หลัง den → -en']),
 M('Die ___ Zahl der Touristen ist ein Problem.','wachsen','จำนวนนักท่องเที่ยวที่เพิ่มขึ้นเรื่อย ๆ เป็นปัญหา',['wachsende','wachsender','wachsenden','wachsend'],['Partizip I (läuft gerade); die + -e.','Partizip I (กำลังเกิดขึ้น); หลัง die → -e']),
 M('Was bedeutet „der gestohlene Wagen“?','Partizip II','รถที่ถูกขโมย',['der Wagen, der gestohlen worden ist','der Wagen, der stiehlt','der Wagen, den man stehlen will'],['Partizip II = passiv/abgeschlossen.','Partizip II = ถูกกระทำ/เสร็จแล้ว']),
 M('Was bedeutet „die schlafende Katze“?','Partizip I','แมวที่กำลังนอนหลับ',['die Katze, die schläft','die Katze, die geschlafen wurde','die Katze, die man weckt'],['Partizip I = aktiv, gleichzeitig.','Partizip I = กำลังทำอยู่']),
 M('Sie stand mit einem ___ Gesicht vor mir.','lachen','เธอยืนอยู่ตรงหน้าฉันด้วยใบหน้ายิ้มแย้ม',['lachenden','gelachten','lachendem','lachend'],['mit einem + Adjektiv: -en.','หลัง mit einem → -en']),
 M('Die ___ Hausaufgaben liegen auf dem Tisch.','machen · fertig','การบ้านที่ทำเสร็จแล้ววางอยู่บนโต๊ะ',['gemachten','machenden','gemachte','gemacht'],['Partizip II; Plural mit Artikel: -en.','Partizip II; พหูพจน์มีคำนำหน้า → -en']),
 O(['Ich|esse|gern|frisch gebackenes|Brot','Frisch gebackenes|Brot|esse|ich|gern'],'ฉันชอบกินขนมปังที่เพิ่งอบใหม่ ๆ',['Partizip II als Adjektiv: frisch gebackenes Brot.','Partizip II ใช้เป็นคำคุณศัพท์: frisch gebackenes Brot'],['esse'])
]);

more('konnektorenb2', [
 M('Je früher wir losfahren, ___ weniger Stau gibt es.','je … desto','ยิ่งออกเร็ว รถก็ยิ่งติดน้อย',['desto','als','so','denn'],['je … desto + Komparativ.','je … desto + ขั้นกว่า']),
 M('Er sprach so leise, ___ niemand ihn verstand.','so …, dass','เขาพูดเบามากจนไม่มีใครเข้าใจ',['dass','indem','damit','ohne'],['so + Adjektiv, dass …','so + คำคุณศัพท์, dass … (… มากจน …)']),
 M('Man kann Energie sparen, ___ man das Licht ausmacht.','Art und Weise','เราประหยัดพลังงานได้โดยการปิดไฟ',['indem','sodass','damit','ohne dass'],['indem = wie? auf welche Weise?','indem = ด้วยวิธี … / โดยการ …']),
 M('Er ging an mir vorbei, ___ mich zu grüßen.','ohne … zu','เขาเดินผ่านฉันไปโดยไม่ทักทาย',['ohne','statt','um','indem'],['ohne … zu + Infinitiv.','ohne … zu = โดยไม่ …']),
 M('___ den Bus zu nehmen, ging sie zu Fuß.','statt … zu','แทนที่จะขึ้นรถเมล์ เธอกลับเดินไป',['Statt','Ohne','Um','Indem'],['statt … zu = Alternative.','statt … zu = แทนที่จะ …']),
 M('Die Prüfung war schwer, ___ viele durchgefallen sind.','Folge','ข้อสอบยากจนหลายคนสอบตก',['sodass','indem','damit','ohne dass'],['sodass = Folge.','sodass = จึง / จน (บอกผล)']),
 M('Je mehr er verdient, ___ mehr gibt er aus.','je … umso','ยิ่งหาเงินได้มาก เขาก็ยิ่งใช้มาก',['umso','als','so','denn'],['je … umso = je … desto.','je … umso มีความหมายเหมือน je … desto']),
 O(['Sie|lernt|Vokabeln|,|indem|sie|Karteikarten|benutzt','Indem|sie|Karteikarten|benutzt|,|lernt|sie|Vokabeln'],'เธอท่องคำศัพท์โดยใช้บัตรคำ',['indem: Verb am Ende.','indem: กริยาอยู่ท้ายอนุประโยค'],['lernt','benutzt']),
 O(['Je|älter|man|wird|,|desto|weiser|wird|man'],'ยิ่งอายุมากขึ้น คนเราก็ยิ่งฉลาดขึ้น',['je: Verb am Ende; desto: Verb direkt danach.','je: กริยาอยู่ท้าย; desto: กริยาตามมาทันที'],['wird'])
]);

more('futur', [
 M('Morgen ___ es regnen.','Vorhersage','พรุ่งนี้ฝนจะตก',['wird','werden','würde','wurde'],['Futur I: wird + Infinitiv.','Futur I: wird + กริยารูปเต็ม']),
 M('Wir ___ uns bestimmt bald wiedersehen.','Futur I · wir','พวกเราคงได้พบกันอีกเร็ว ๆ นี้แน่นอน',['werden','wird','werdet','wurden'],['wir werden.','wir → werden']),
 M('Bis 2030 ___ die Stadt eine neue U-Bahn gebaut haben.','Futur II','ภายในปี 2030 เมืองนี้จะสร้างรถไฟใต้ดินสายใหม่เสร็จแล้ว',['wird','werden','würde','hat'],['Futur II: wird + Partizip II + haben.','Futur II: wird + Partizip II + haben']),
 M('Das Licht ist aus. Sie ___ schon ins Bett gegangen sein.','Vermutung über Vergangenes','ไฟดับแล้ว เธอคงเข้านอนไปแล้ว',['wird','hat','würde','ist'],['Vermutung: wird … gegangen sein.','การคาดเดาเรื่องที่ผ่านมา: wird … gegangen sein']),
 M('Er wird die Prüfung sicher ___.','bestehen · Futur I','เขาจะสอบผ่านแน่นอน',['bestehen','bestanden','besteht','bestand'],['Futur I: werden + Infinitiv.','Futur I: werden + กริยารูปเต็ม']),
 M('Keine Sorge, ich ___ pünktlich sein.','Versprechen','ไม่ต้องห่วง ฉันจะมาตรงเวลา',['werde','wird','würde','wurde'],['ich werde.','ich → werde']),
 M('Das Handy klingelt. Das ___ wohl meine Mutter sein.','Vermutung jetzt','โทรศัพท์ดัง คงเป็นแม่ของฉัน',['wird','werde','würde','wurde'],['Vermutung: wird wohl + Infinitiv.','การคาดเดา: wird wohl + กริยารูปเต็ม']),
 M('In zwei Stunden werde ich den Bericht ___.','Futur II','อีกสองชั่วโมงฉันจะเขียนรายงานเสร็จแล้ว',['geschrieben haben','schreiben haben','geschrieben sein','geschrieben'],['Futur II: werde + Partizip II + haben.','Futur II: werde + Partizip II + haben']),
 O(['Nächstes Jahr|werde|ich|nach Deutschland|ziehen','Ich|werde|nächstes Jahr|nach Deutschland|ziehen'],'ปีหน้าฉันจะย้ายไปเยอรมนี',['Futur I: werden auf Position 2, Infinitiv am Ende.','Futur I: werden อยู่ตำแหน่งที่ 2 กริยารูปเต็มอยู่ท้าย'],['werde','ziehen'])
]);

more('ndekl', [
 M('Ich habe gestern mit ___ gesprochen.','der Nachbar · Dativ','เมื่อวานฉันคุยกับเพื่อนบ้าน',['dem Nachbarn','dem Nachbar','den Nachbar','der Nachbarn'],['n-Deklination: Dativ dem Nachbarn.','n-Deklination: Dativ → dem Nachbarn']),
 M('Der Arzt untersucht ___.','der Patient · Akkusativ','หมอตรวจคนไข้',['den Patienten','den Patient','dem Patient','der Patienten'],['n-Deklination: Akkusativ den Patienten.','n-Deklination: Akkusativ → den Patienten']),
 M('Das ist das Auto ___.','der Kollege · Genitiv','นี่คือรถของเพื่อนร่วมงาน',['des Kollegen','des Kolleges','dem Kollegen','der Kollege'],['n-Deklination: Genitiv -n (nicht -s).','n-Deklination: Genitiv เติม -n ไม่ใช่ -s']),
 M('Wir haben ___ im Dschungel gesehen.','der Affe','พวกเราเห็นลิงในป่า',['den Affen','den Affe','dem Affen','der Affe'],['n-Deklination: den Affen.','n-Deklination: Akkusativ → den Affen']),
 M('Kennst du den Namen ___?','der Junge · Genitiv','เธอรู้ชื่อของเด็กผู้ชายคนนั้นไหม',['des Jungen','des Junges','dem Jungen','der Junge'],['n-Deklination: des Jungen.','n-Deklination: Genitiv → des Jungen']),
 M('Die Firma sucht ___.','ein Praktikant','บริษัทกำลังหาเด็กฝึกงาน',['einen Praktikanten','einen Praktikant','einem Praktikanten','ein Praktikant'],['n-Deklination: einen Praktikanten.','n-Deklination: Akkusativ → einen Praktikanten']),
 M('Der Polizist hilft ___.','der Tourist · Dativ','ตำรวจช่วยนักท่องเที่ยว',['dem Touristen','dem Tourist','den Tourist','der Touristen'],['helfen + Dativ; n-Deklination: dem Touristen.','helfen ใช้ Dativ; n-Deklination → dem Touristen']),
 M('Welches Nomen gehört zur n-Deklination?','n-Deklination','คำนามใดอยู่ในกลุ่ม n-Deklination',['der Franzose','der Lehrer','der Freund','der Vater'],['Maskuline Personen auf -e: n-Deklination.','คำนามเพศชายที่หมายถึงคนและลงท้าย -e อยู่ในกลุ่ม n-Deklination']),
 M('Ich schreibe ___ Weber eine E-Mail.','Herr · Dativ','ฉันเขียนอีเมลถึงคุณเวเบอร์',['Herrn','Herr','Herren','Herrns'],['Herr → Herrn (Akkusativ, Dativ, Genitiv).','Herr → Herrn (ใน Akkusativ, Dativ, Genitiv)']),
 O(['Ich|habe|den Kollegen|um Hilfe|gebeten','Den Kollegen|habe|ich|um Hilfe|gebeten'],'ฉันขอความช่วยเหลือจากเพื่อนร่วมงาน',['n-Deklination: den Kollegen; Partizip am Ende.','n-Deklination: den Kollegen; Partizip II อยู่ท้าย'],['habe','gebeten'])
]);

more('praepgen', [
 M('___ der Ferien ist die Schule geschlossen.','Zeit','ระหว่างปิดเทอมโรงเรียนปิด',['Während','Angesichts','Mithilfe','Anlässlich'],['während = Zeitraum.','während = ระหว่าง (ช่วงเวลา)']),
 M('Trotz ___ Verletzung spielte er weiter.','seine Verletzung','แม้จะได้รับบาดเจ็บ เขาก็ยังเล่นต่อ',['seiner','seine','seinem','seines'],['trotz + Genitiv; feminin: seiner.','trotz ตามด้วย Genitiv; เพศหญิง → seiner']),
 M('Das Paket kommt ___ der nächsten drei Tage.','Zeitraum','พัสดุจะมาถึงภายในสามวันข้างหน้า',['innerhalb','außerhalb','anlässlich','zugunsten'],['innerhalb = in dieser Zeit.','innerhalb = ภายใน (ช่วงเวลา)']),
 M('___ ihrer Erfahrung bekam sie den Job.','Grund','เธอได้งานเพราะประสบการณ์ของเธอ',['Aufgrund','Trotz','Anstelle','Außerhalb'],['aufgrund = wegen.','aufgrund = เนื่องจาก / เพราะ']),
 M('___ des Direktors leitete seine Stellvertreterin die Sitzung.','Ersatz','รองผู้อำนวยการเป็นประธานการประชุมแทนผู้อำนวยการ',['Anstelle','Aufgrund','Infolge','Bezüglich'],['anstelle = statt.','anstelle = แทนที่']),
 M('___ der Situation müssen wir schnell handeln.','angesichts','เมื่อพิจารณาจากสถานการณ์แล้ว พวกเราต้องรีบลงมือ',['Angesichts','Anlässlich','Außerhalb','Zugunsten'],['angesichts = wenn man … betrachtet.','angesichts = เมื่อพิจารณาถึง']),
 M('Wegen ___ Staus kamen wir zu spät.','der Stau','พวกเรามาสายเพราะรถติด',['des','dem','den','der'],['Standard: wegen + Genitiv (des Staus). Umgangssprachlich auch Dativ.','ภาษามาตรฐาน: wegen + Genitiv (des Staus) ภาษาพูดอาจใช้ Dativ']),
 M('Mithilfe ___ App kann man Bustickets kaufen.','diese App','ซื้อตั๋วรถเมล์ได้ด้วยแอปนี้',['dieser','diese','diesem','dieses'],['mithilfe + Genitiv; feminin: dieser.','mithilfe ตามด้วย Genitiv; เพศหญิง → dieser']),
 M('Bezüglich ___ Rechnung habe ich eine Frage.','Ihre Rechnung','ฉันมีคำถามเกี่ยวกับใบแจ้งหนี้ของคุณ',['Ihrer','Ihre','Ihrem','Ihres'],['bezüglich + Genitiv; feminin: Ihrer.','bezüglich ตามด้วย Genitiv; เพศหญิง → Ihrer']),
 O(['Aufgrund|des Streiks|fiel|der Zug|aus','Der Zug|fiel|aufgrund des Streiks|aus'],'เพราะการประท้วงหยุดงาน รถไฟจึงถูกยกเลิก',['aufgrund + Genitiv; ausfallen: fiel … aus.','aufgrund ตามด้วย Genitiv; ausfallen แยกเป็น fiel … aus'],['fiel','aus'])
]);
