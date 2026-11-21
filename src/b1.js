
/* =====================================================================
   B1  (Menschen B1 · Schritte plus Neu 5–6 · Grammatik aktiv B1)
   ===================================================================== */

/* ---- 1. Präteritum ---- */
topic({id:'praeteritum', level:'B1', de:'Präteritum', th:'อดีตกาลในภาษาเขียน', desc:'spielte, kam, ging, schrieb …',
learn:()=>`
${LEAD('Das <b>Präteritum</b> benutzt man vor allem in geschriebenen Texten: Berichte, Zeitungsartikel, Geschichten, Märchen. Im Gespräch benutzt man meistens das Perfekt.',
'<b>Präteritum</b> ใช้ในภาษาเขียนเป็นหลัก เช่น รายงาน ข่าว เรื่องเล่า นิทาน ส่วนภาษาพูดมักใช้ Perfekt')}
${TBL(['','regelmäßig: spielen','unregelmäßig: kommen'],[
 ['ich','!spielte','!kam'],['du','spieltest','kamst'],['er/sie/es','!spielte','!kam'],['wir','spielten','kamen'],['ihr','spieltet','kamt'],['sie/Sie','spielten','kamen']])}
${UL([['<b>Regelmäßig:</b> Stamm + -te (spielte). Stamm auf -t/-d: + -ete (arbeitete).','<b>กริยาปกติ:</b> ราก + -te ถ้ารากลงท้าย -t/-d เติม -ete'],
 ['<b>Unregelmäßig:</b> neuer Stamm, bei ich und er/sie/es <b>ohne Endung</b> (ich kam, er kam).','<b>กริยาไม่ปกติ:</b> เปลี่ยนราก และ ich กับ er/sie/es <b>ไม่มีคำลงท้าย</b>'],
 ['<b>Mischverben:</b> neuer Stamm + -te: denken → dachte, bringen → brachte, wissen → wusste.','<b>กริยาผสม:</b> เปลี่ยนราก + -te']])}
${TBL(['Infinitiv','Präteritum','Partizip II','ภาษาไทย'],[
 ['gehen','ging','gegangen','_ไป'],['kommen','kam','gekommen','_มา'],['sehen','sah','gesehen','_เห็น'],['geben','gab','gegeben','_ให้'],['nehmen','nahm','genommen','_เอา'],
 ['fahren','fuhr','gefahren','_ขับ / ไป'],['schreiben','schrieb','geschrieben','_เขียน'],['finden','fand','gefunden','_พบ / คิดว่า'],['stehen','stand','gestanden','_ยืน'],
 ['denken','dachte','gedacht','_คิด'],['bringen','brachte','gebracht','_นำมา'],['wissen','wusste','gewusst','_รู้']])}`,
pool:[
 W('Gestern ___ ich den ganzen Tag.','arbeiten','เมื่อวานฉันทำงานทั้งวัน','arbeitete',['Stamm auf -t: arbeit-ete.','รากลงท้าย -t: arbeit + ete']),
 W('Er ___ einen langen Brief.','schreiben','เขาเขียนจดหมายยาวฉบับหนึ่ง','schrieb',['schreiben – schrieb (er: ohne Endung).','schreiben → schrieb (er ไม่มีคำลงท้าย)']),
 W('Im Sommer ___ wir nach Italien.','fahren','ฤดูร้อนนั้นพวกเราไปอิตาลี','fuhren',['fahren – fuhr; wir fuhren.','fahren → fuhr; wir fuhren']),
 W('Plötzlich ___ das Telefon.','klingeln','ทันใดนั้นโทรศัพท์ก็ดัง','klingelte',['regelmäßig: klingel-te.','กริยาปกติ: klingel + te']),
 W('Sie ___ sehr spät nach Hause.','kommen · sie = เธอ','เธอกลับบ้านดึกมาก','kam',['kommen – kam.','kommen → kam']),
 W('Die Kinder ___ im Garten.','spielen','เด็ก ๆ เล่นอยู่ในสวน','spielten',['regelmäßig: spiel-ten.','กริยาปกติ: spiel + ten']),
 W('Wir ___ den Film sehr spannend.','finden','พวกเราคิดว่าหนังเรื่องนั้นตื่นเต้นมาก','fanden',['finden – fand; wir fanden.','finden → fand; wir fanden']),
 W('Ich ___ oft an dich.','denken','ฉันคิดถึงเธอบ่อย ๆ','dachte',['Mischverb: denken – dachte.','กริยาผสม: denken → dachte']),
 W('Sie ___ lange am Bahnhof.','stehen · sie = พวกเขา','พวกเขายืนอยู่ที่สถานีรถไฟนานมาก','standen',['stehen – stand; sie standen.','stehen → stand; sie standen']),
 W('Er ___ die Antwort nicht.','wissen','เขาไม่รู้คำตอบ','wusste',['Mischverb: wissen – wusste.','กริยาผสม: wissen → wusste']),
 W('Ich ___ meiner Mutter Blumen.','bringen','ฉันนำดอกไม้มาให้แม่','brachte',['Mischverb: bringen – brachte.','กริยาผสม: bringen → brachte']),
 M('Der Zug ___ pünktlich ___.','abfahren','รถไฟออกตรงเวลา',['fuhr … ab','fahrte … ab','fuhrte … ab','führ … ab'],['trennbar: fuhr … ab.','กริยาแยกได้: fuhr … ab'])
]});

/* ---- 2. Plusquamperfekt ---- */
topic({id:'plusquam', level:'B1', de:'Plusquamperfekt', th:'อดีตที่เกิดก่อนอดีต', desc:'hatte/war + Partizip II · nachdem',
learn:()=>`
${LEAD('Das <b>Plusquamperfekt</b> beschreibt, was <b>vor</b> einem anderen Ereignis in der Vergangenheit passiert ist: <b>hatte/war + Partizip II</b>.',
'<b>Plusquamperfekt</b> ใช้บอกเหตุการณ์ที่เกิด<b>ก่อน</b>เหตุการณ์อื่นในอดีต: <b>hatte/war + Partizip II</b> ภาษาไทยมักใช้ „…มาก่อนแล้ว“ หรือ „หลังจากที่…แล้ว“')}
${TBL(['','mit haben','mit sein'],[
 ['_Perfekt','ich habe gegessen','ich bin gefahren'],['_Plusquamperfekt','!ich hatte gegessen','!ich war gefahren']])}
${EXS(ex('Nachdem ich gegessen hatte, ging ich spazieren.','หลังจากกินข้าวแล้ว ฉันก็ไปเดินเล่น'), ex('Als wir ankamen, war der Zug schon abgefahren.','ตอนที่พวกเรามาถึง รถไฟออกไปแล้ว'))}
${TIP('<b>nachdem</b> + Plusquamperfekt → Hauptsatz im Präteritum. Haben oder sein? Wie im Perfekt.','<b>nachdem</b> + Plusquamperfekt → ประโยคหลักใช้ Präteritum ส่วนการเลือก haben / sein ใช้หลักเดียวกับ Perfekt')}`,
pool:[
 M('Nachdem ich gegessen ___, ging ich spazieren.','essen','หลังจากกินข้าวแล้ว ฉันก็ไปเดินเล่น',['hatte','habe','hat','war'],['essen mit haben → hatte gegessen.','essen ใช้ haben → hatte gegessen']),
 M('Als wir ankamen, ___ der Zug schon ___.','abfahren','ตอนที่พวกเรามาถึง รถไฟออกไปแล้ว',['war … abgefahren','hatte … abgefahren','ist … abgefahren','wurde … abgefahren'],['abfahren mit sein → war … abgefahren.','abfahren ใช้ sein → war … abgefahren']),
 M('Er war müde, weil er schlecht geschlafen ___.','schlafen','เขาเหนื่อยเพราะนอนหลับไม่สนิท',['hatte','war','hat','wurde'],['schlafen mit haben → hatte geschlafen.','schlafen ใช้ haben → hatte']),
 M('Nachdem sie nach Berlin gezogen ___, suchte sie eine Wohnung.','ziehen (umziehen)','หลังจากย้ายมาเบอร์ลิน เธอก็หาอพาร์ตเมนต์',['war','hatte','ist','wurde'],['ziehen (Ortswechsel) mit sein → war gezogen.','ziehen (ย้ายที่) ใช้ sein → war gezogen']),
 M('Nachdem er die Prüfung ___, feierte er.','bestehen','หลังจากสอบผ่าน เขาก็ฉลอง',['bestanden hatte','bestanden hat','hatte bestanden','bestand'],['Nebensatz: Partizip II + hatte am Ende.','อนุประโยค: Partizip II + hatte ท้ายสุด']),
 M('Nachdem wir gefrühstückt hatten, ___ wir los.','losfahren','หลังจากกินอาหารเช้าแล้ว พวกเราก็ออกเดินทาง',['fuhren','fahren','waren gefahren','hatten gefahren'],['nachdem + Plusquamperfekt → Hauptsatz Präteritum.','nachdem + Plusquamperfekt → ประโยคหลัก Präteritum']),
 M('Ich konnte nicht ins Haus, weil ich meinen Schlüssel vergessen ___.','vergessen','ฉันเข้าบ้านไม่ได้เพราะลืมกุญแจ',['hatte','war','habe','wurde'],['vergessen mit haben → hatte vergessen.','vergessen ใช้ haben → hatte']),
 M('Bevor er nach Deutschland kam, ___ er schon Deutsch ___.','lernen','ก่อนเขามาเยอรมนี เขาเรียนภาษาเยอรมันมาก่อนแล้ว',['hatte … gelernt','war … gelernt','hat … gelernt','hatte … lernen'],['Vorvergangenheit: hatte … gelernt.','เกิดก่อนอดีต: hatte … gelernt']),
 M('Als ich nach Hause kam, ___ meine Familie schon ___.','essen','ตอนที่ฉันกลับถึงบ้าน ครอบครัวกินข้าวไปแล้ว',['hatte … gegessen','war … gegessen','hat … gegessen','hatte … essen'],['hatte … gegessen.','hatte … gegessen']),
 M('Nachdem der Film begonnen ___, kamen wir ins Kino.','beginnen','พวกเรามาถึงโรงหนังหลังจากหนังเริ่มไปแล้ว',['hatte','war','hat','wurde'],['beginnen mit haben → hatte begonnen.','beginnen ใช้ haben → hatte begonnen']),
 O(['Nachdem|ich|die Hausaufgaben|gemacht|hatte|,|sah|ich|fern','Ich|sah|fern|,|nachdem|ich|die Hausaufgaben|gemacht|hatte'],'หลังจากทำการบ้านเสร็จ ฉันก็ดูทีวี',['Nebensatz: hatte am Ende; dann Verb, Verb: hatte, sah.','อนุประโยค: hatte ท้ายสุด แล้วต่อด้วยกริยาประโยคหลัก'],['hatte','sah']),
 M('Sie ___ ihn noch nie gesehen.','sehen · vorher','เธอไม่เคยเห็นเขามาก่อน',['hatte','war','wurde','hätte'],['sehen mit haben → hatte gesehen.','sehen ใช้ haben → hatte gesehen'])
]});

/* ---- 3. Passiv ---- */
topic({id:'passiv', level:'B1', de:'Passiv', th:'ประโยคกรรมวาจก', desc:'wird gebaut · wurde gebaut',
learn:()=>`
${LEAD('Im <b>Passiv</b> ist die Handlung wichtig, nicht die Person: <b>werden + Partizip II</b>.','ใน<b>ประโยค Passiv</b> สิ่งที่สำคัญคือการกระทำ ไม่ใช่ผู้กระทำ: <b>werden + Partizip II</b> ภาษาไทยมักใช้ „ถูก…“ หรือ „มีการ…“ หรือไม่ระบุผู้ทำ')}
${TBL(['Zeit','Beispiel','ภาษาไทย'],[
 ['_Präsens','Das Haus <b>wird</b> gebaut.','_บ้านกำลังถูกสร้าง'],['_Präteritum','Das Haus <b>wurde</b> gebaut.','_บ้านถูกสร้างขึ้น'],
 ['_Perfekt','Das Haus <b>ist</b> gebaut <b>worden</b>.','_บ้านถูกสร้างเสร็จแล้ว'],['_mit Modalverb','Das Haus <b>muss</b> gebaut <b>werden</b>.','_ต้องสร้างบ้าน']])}
${TBL(['','werden (Präsens)','werden (Präteritum)'],[['ich','werde','wurde'],['du','wirst','wurdest'],['er/sie/es','!wird','!wurde'],['wir','werden','wurden'],['ihr','werdet','wurdet'],['sie/Sie','werden','wurden']])}
${H('Aktiv → Passiv','เปลี่ยนจาก Aktiv เป็น Passiv')}
${P('Das Akkusativobjekt wird zum Subjekt (Nominativ). Die Person steht mit <b>von + Dativ</b> oder fällt weg.','กรรม (Akkusativ) กลายเป็นประธาน (Nominativ) ส่วนผู้กระทำใช้ <b>von + Dativ</b> หรือละไว้ก็ได้')}
${EXS(ex('Der Arzt untersucht den Patienten.','หมอตรวจคนไข้ (Aktiv)'), ex('Der Patient wird vom Arzt untersucht.','คนไข้ได้รับการตรวจจากหมอ (Passiv)'))}`,
pool:[
 M('Das Haus ___ 1990 gebaut.','Präteritum','บ้านหลังนี้ถูกสร้างในปี 1990',['wurde','wird','hat','worden'],['Passiv Präteritum: wurde + Partizip II.','Passiv อดีต: wurde + Partizip II']),
 M('In Deutschland ___ viel Brot gegessen.','Präsens','ที่เยอรมนีมีการกินขนมปังกันมาก',['wird','wurde','ist','werden'],['Passiv Präsens: wird.','Passiv ปัจจุบัน: wird']),
 M('Die Briefe ___ morgen verschickt.','Präsens · Plural','จดหมายจะถูกส่งออกพรุ่งนี้',['werden','wird','wurden','worden'],['Plural: werden.','พหูพจน์: werden']),
 M('Der Dieb ___ von der Polizei ___.','festnehmen · Präteritum','ขโมยถูกตำรวจจับ',['wurde … festgenommen','wird … festnehmen','wurde … festnehmen','hat … festgenommen'],['Passiv Präteritum: wurde … festgenommen.','wurde … festgenommen']),
 M('Hier ___ Deutsch gesprochen.','Präsens','ที่นี่พูดภาษาเยอรมัน',['wird','werden','ist','wurden'],['Passiv Präsens: wird gesprochen.','Passiv ปัจจุบัน: wird gesprochen']),
 M('Welcher Satz ist das Passiv von: „Der Arzt untersucht den Patienten.“?','Aktiv → Passiv','คนไข้ได้รับการตรวจจากหมอ',['Der Patient wird vom Arzt untersucht.','Der Patient wurde vom Arzt untersucht.','Den Patienten wird vom Arzt untersucht.','Der Arzt wird vom Patienten untersucht.'],['Akkusativobjekt → Subjekt; Präsens → wird; von + Dativ.','กรรม → ประธาน; ปัจจุบัน → wird; ผู้กระทำ von + Dativ']),
 M('Die Rechnung muss heute bezahlt ___.','Passiv mit Modalverb','ต้องจ่ายบิลวันนี้',['werden','wird','worden','wurde'],['Modalverb + Partizip II + werden.','Modalverb + Partizip II + werden']),
 M('Das Paket ___ gestern ___.','liefern · Präteritum','พัสดุถูกส่งมาเมื่อวาน',['wurde … geliefert','wird … geliefert','wurde … liefern','hat … geliefert'],['Präteritum: wurde … geliefert.','อดีต: wurde … geliefert']),
 M('Die Kinder ___ jeden Morgen zur Schule gebracht.','Präsens · Plural','เด็ก ๆ ถูกพาไปโรงเรียนทุกเช้า',['werden','wird','wurde','sind'],['Plural Präsens: werden.','พหูพจน์ปัจจุบัน: werden']),
 M('Das Museum ___ im Jahr 1900 eröffnet.','Präteritum','พิพิธภัณฑ์เปิดในปี 1900',['wurde','wird','hat','worden'],['Präteritum: wurde.','อดีต: wurde']),
 M('Das Auto ist repariert ___.','Perfekt','รถซ่อมเสร็จแล้ว',['worden','geworden','werden','wurde'],['Passiv Perfekt: ist … worden (nicht geworden).','Passiv Perfekt: ist … worden (ไม่ใช่ geworden)']),
 M('Die Tür ___ um 22 Uhr geschlossen.','Präsens','ประตูจะถูกปิดตอนสี่ทุ่ม',['wird','werden','wurdest','hat'],['Präsens Singular: wird.','ปัจจุบันเอกพจน์: wird'])
]});

/* ---- 4. Relativsätze ---- */
topic({id:'relativ', level:'B1', de:'Relativsätze', th:'อนุประโยคขยายคำนาม', desc:'der Mann, der … · die Frau, der …',
learn:()=>`
${LEAD('Ein Relativsatz beschreibt ein Nomen genauer. Das Relativpronomen hat das <b>Genus</b> des Nomens (der/die/das) und den <b>Kasus</b> seiner Funktion im Relativsatz. Das Verb steht am Ende.',
'อนุประโยคขยายคำนามเทียบได้กับ „ที่“ ในภาษาไทย แต่ภาษาเยอรมันต้องเลือก Relativpronomen ตาม<b>เพศของคำนาม</b> และ<b>หน้าที่ในอนุประโยค</b> (ประธาน กรรม ฯลฯ) และกริยาอยู่ท้ายสุด')}
${TBL(['','<span class="g-der">maskulin</span>','<span class="g-die">feminin</span>','<span class="g-das">neutral</span>','Plural'],[
 ['_<b>Nom.</b>','der','die','das','die'],['_<b>Akk.</b>','!den','die','das','die'],['_<b>Dat.</b>','!dem','!der','!dem','!denen']])}
${EXS(ex('Der Mann, der dort steht, ist mein Onkel.','ผู้ชายที่ยืนอยู่ตรงนั้นคือลุงของฉัน (Nominativ)'),
 ex('Der Film, den wir gesehen haben, war toll.','หนังที่พวกเราดูสนุกมาก (Akkusativ)'),
 ex('Die Frau, der ich geholfen habe, war nett.','ผู้หญิงที่ฉันช่วยใจดี (Dativ: helfen)'))}
${TIP('Mit Präposition: Die Präposition steht <b>vor</b> dem Relativpronomen: Die Wohnung, <b>in der</b> ich wohne …','ถ้ามีบุพบท ให้วางบุพบท<b>หน้า</b> Relativpronomen: Die Wohnung, <b>in der</b> ich wohne …')}`,
pool:[
 M('Der Mann, ___ dort steht, ist mein Onkel.','der Mann · Subjekt','ผู้ชายที่ยืนอยู่ตรงนั้นคือลุงของฉัน',['der','den','dem','die'],['maskulin, Subjekt im Relativsatz → der.','เพศชาย เป็นประธานในอนุประโยค → der']),
 M('Der Film, ___ wir gestern gesehen haben, war toll.','der Film · sehen + Akk.','หนังที่พวกเราดูเมื่อวานสนุกมาก',['den','der','dem','das'],['maskulin, Akkusativobjekt → den.','เพศชาย เป็นกรรมของ sehen → den']),
 M('Die Frau, ___ ich geholfen habe, war sehr nett.','die Frau · helfen + Dat.','ผู้หญิงที่ฉันช่วยใจดีมาก',['der','die','den','dem'],['helfen + Dativ, feminin → der.','helfen + Dativ เพศหญิง → der']),
 M('Das Buch, ___ auf dem Tisch liegt, gehört mir.','das Buch · Subjekt','หนังสือที่วางอยู่บนโต๊ะเป็นของฉัน',['das','dem','den','der'],['neutral, Subjekt → das.','เพศกลาง เป็นประธาน → das']),
 M('Die Kinder, ___ ich ein Geschenk gebe, freuen sich.','die Kinder · Dativ Plural','เด็ก ๆ ที่ฉันให้ของขวัญรู้สึกดีใจ',['denen','den','die','dem'],['Dativ Plural: denen.','Dativ พหูพจน์: denen']),
 M('Das ist die Wohnung, in ___ ich wohne.','die Wohnung · in + Dat.','นี่คืออพาร์ตเมนต์ที่ฉันอาศัยอยู่',['der','die','dem','den'],['wohnen in + Dativ (Wo?), feminin → der.','in + Dativ เพศหญิง → der']),
 M('Kennst du den Kollegen, mit ___ ich arbeite?','der Kollege · mit + Dat.','เธอรู้จักเพื่อนร่วมงานที่ฉันทำงานด้วยไหม',['dem','den','der','denen'],['mit + Dativ, maskulin → dem.','mit + Dativ เพศชาย → dem']),
 M('Die Stadt, ___ ich am liebsten mag, ist Chiang Mai.','die Stadt · mögen + Akk.','เมืองที่ฉันชอบที่สุดคือเชียงใหม่',['die','der','den','das'],['feminin, Akkusativ → die.','เพศหญิง เป็นกรรม → die']),
 M('Das ist das Restaurant, ___ ich dir empfohlen habe.','das Restaurant · Akk.','นี่คือร้านอาหารที่ฉันแนะนำเธอ',['das','dem','den','der'],['neutral, Akkusativ → das.','เพศกลาง เป็นกรรม → das']),
 M('Die Leute, ___ neben uns wohnen, sind sehr freundlich.','die Leute · Subjekt Plural','คนที่อาศัยอยู่ข้าง ๆ พวกเราใจดีมาก',['die','denen','den','der'],['Plural, Subjekt → die.','พหูพจน์ เป็นประธาน → die']),
 O('Das|ist|der Lehrer|,|der|sehr gut|erklärt','นี่คือครูที่อธิบายเก่งมาก',['Im Relativsatz steht das Verb am Ende.','ในอนุประโยค กริยาอยู่ท้ายสุด'],['ist','erklärt']),
 O('Ich|suche|eine Wohnung|,|die|nicht|so teuer|ist','ฉันกำลังหาอพาร์ตเมนต์ที่ไม่แพงมาก',['Relativsatz: ist am Ende.','อนุประโยค: ist อยู่ท้ายสุด'],['suche','ist'])
]});

/* ---- 5. Adjektivdeklination ohne Artikel ---- */
topic({id:'adjektivb1', level:'B1', de:'Adjektive ohne Artikel', th:'คำลงท้ายคำคุณศัพท์ (ไม่มีคำนำหน้านาม) และสรุปทั้งระบบ', desc:'heißer Kaffee · mit freundlichen Grüßen',
learn:()=>`
${LEAD('Ohne Artikel zeigt das <b>Adjektiv</b> den Kasus. Die Endung ist fast wie die Endung des bestimmten Artikels: der → -er, das → -es, dem → -em.',
'เมื่อ<b>ไม่มีคำนำหน้านาม</b> คำคุณศัพท์ต้องบอกการกเอง โดยใช้คำลงท้ายเกือบเหมือนตัวท้ายของ der/die/das: der → -er, das → -es, dem → -em')}
${TBL(['','<span class="g-der">maskulin</span>','<span class="g-die">feminin</span>','<span class="g-das">neutral</span>','Plural'],[
 ['_<b>Nom.</b>','gut<b>er</b> Wein','gut<b>e</b> Milch','gut<b>es</b> Brot','gut<b>e</b> Freunde'],
 ['_<b>Akk.</b>','gut<b>en</b> Wein','gut<b>e</b> Milch','gut<b>es</b> Brot','gut<b>e</b> Freunde'],
 ['_<b>Dat.</b>','!gut<b>em</b> Wein','!gut<b>er</b> Milch','!gut<b>em</b> Brot','gut<b>en</b> Freunden'],
 ['_<b>Gen.</b>','gut<b>en</b> Weins','gut<b>er</b> Milch','gut<b>en</b> Brotes','gut<b>er</b> Freunde']])}
${H('Das ganze System','สรุปทั้งระบบ')}
${TBL(['Situation','Adjektiv','Beispiel'],[
 ['_Artikel zeigt den Kasus (der, dem, den …) · คำนำหน้านามบอกการกแล้ว','-e / -en','der alte Mann, dem alten Mann'],
 ['_ein / kein / mein ohne Endung · ein ไม่มีคำลงท้าย','!-er / -es','ein alter Mann, ein altes Haus'],
 ['_kein Artikel · ไม่มีคำนำหน้านาม','!wie der Artikel · เหมือนคำนำหน้านาม','alter Wein, mit altem Wein']])}
${TIP('Briefschluss: <b>Mit freundlichen Grüßen</b> = Dativ Plural ohne Artikel → -en.','ท้ายจดหมาย <b>Mit freundlichen Grüßen</b> (ด้วยความนับถือ) = Dativ พหูพจน์ไม่มีคำนำหน้านาม → -en')}`,
pool:[
 M('Ich trinke gern ___ Kaffee.','heiß · ohne Artikel · Akk.','ฉันชอบดื่มกาแฟร้อน',['heißen','heißer','heiße','heißes'],['Akkusativ maskulin ohne Artikel: -en (wie den).','กรรมเพศชายไม่มีคำนำหน้านาม: -en']),
 M('___ Wetter heute!','schön · ohne Artikel · Nom.','วันนี้อากาศดีจัง',['Schönes','Schöne','Schönen','Schöner'],['neutral Nominativ ohne Artikel: -es (wie das).','เพศกลางไม่มีคำนำหน้านาม: -es']),
 M('Mit ___ Grüßen','freundlich · Dativ Plural','ด้วยความนับถือ',['freundlichen','freundliche','freundlicher','freundlichem'],['Dativ Plural ohne Artikel: -en (wie den).','Dativ พหูพจน์: -en']),
 M('Er trinkt nur ___ Wasser.','kalt · ohne Artikel · Akk.','เขาดื่มแต่น้ำเย็น',['kaltes','kalte','kalten','kalter'],['neutral Akkusativ ohne Artikel: -es.','เพศกลางเป็นกรรม: -es']),
 M('Ich wohne in einer ___ Stadt.','klein · Dativ','ฉันอาศัยอยู่ในเมืองเล็ก ๆ',['kleinen','kleine','kleiner','kleines'],['nach einer (Dativ): -en.','หลัง einer (Dativ): -en']),
 M('Das ist das Auto meines ___ Bruders.','alt · Genitiv','นี่คือรถของพี่ชายของฉัน',['älteren','ältere','älterer','älteres'],['Genitiv mit Artikel: -en.','Genitiv มีคำนำหน้านาม: -en']),
 M('Wir haben ___ Freunde in Thailand.','gut · Plural · Akk.','พวกเรามีเพื่อนดี ๆ ในประเทศไทย',['gute','guten','guter','gutes'],['Plural ohne Artikel, Akkusativ: -e (wie die).','พหูพจน์ไม่มีคำนำหน้านาม: -e']),
 M('Bei ___ Wetter bleibe ich zu Hause.','schlecht · Dativ','ถ้าอากาศไม่ดี ฉันจะอยู่บ้าน',['schlechtem','schlechten','schlechtes','schlechter'],['Dativ neutral ohne Artikel: -em (wie dem).','Dativ เพศกลาง: -em (เหมือน dem)']),
 M('Sie hat ___ Haare.','lang · Plural','เธอผมยาว',['lange','langen','langer','langes'],['Plural ohne Artikel: -e.','พหูพจน์ไม่มีคำนำหน้านาม: -e']),
 M('Ich kaufe mir einen ___ Laptop.','neu · Akk.','ฉันจะซื้อแล็ปท็อปเครื่องใหม่',['neuen','neuer','neue','neues'],['einen + Akkusativ: -en.','einen: -en']),
 M('Das ist ein Geschenk von meiner ___ Freundin.','best- · Dativ','นี่คือของขวัญจากเพื่อนสนิทของฉัน',['besten','beste','bester','bestes'],['Dativ: -en.','Dativ: -en']),
 M('Ich esse gern ___ Reis.','gebraten · Akk.','ฉันชอบกินข้าวผัด',['gebratenen','gebratener','gebratene','gebratenes'],['Reis ist maskulin, Akkusativ ohne Artikel: -en.','Reis เป็น der กรรมไม่มีคำนำหน้านาม: -en'])
]});

/* ---- 6. Genitiv ---- */
topic({id:'genitiv', level:'B1', de:'Genitiv', th:'การกแสดงความเป็นเจ้าของ', desc:'des Vaters · wegen, trotz, während',
learn:()=>`
${LEAD('Der <b>Genitiv</b> zeigt Besitz oder Zugehörigkeit. Frage: <i>Wessen?</i> Maskuline und neutrale Nomen bekommen <b>-s</b> oder <b>-es</b>.','<b>Genitiv</b> แสดงความเป็นเจ้าของ (…ของ…) ถามด้วย <i>Wessen?</i> คำนามเพศชายและเพศกลางเติม <b>-s</b> หรือ <b>-es</b>')}
${TBL(['','<span class="g-der">maskulin</span>','<span class="g-die">feminin</span>','<span class="g-das">neutral</span>','Plural'],[
 ['_<b>Nom.</b>','der Vater','die Mutter','das Kind','die Eltern'],['_<b>Gen.</b>','!des Vaters','!der Mutter','!des Kindes','!der Eltern'],
 ['_<b>Gen.</b>','!eines Vaters','!einer Mutter','!eines Kindes','–']])}
${EXS(ex('Das ist das Auto meines Vaters.','นี่คือรถของพ่อฉัน'))}
${H('Präpositionen mit Genitiv','บุพบทที่ตามด้วย Genitiv')}
${TBL(['Präposition','ภาษาไทย','Beispiel'],[
 ['wegen','_เพราะ','wegen des Regens'],['trotz','_แม้ว่าจะมี','trotz des Wetters'],['während','_ระหว่าง','während des Unterrichts'],['innerhalb','_ภายใน','innerhalb einer Woche'],['statt','_แทนที่','statt eines Autos']])}
${TIP('Im Gespräch hört man oft <b>von + Dativ</b>: das Auto von meinem Vater. Bei Namen: <b>Annas</b> Buch (ohne Apostroph).','ในภาษาพูดมักใช้ <b>von + Dativ</b> แทน และกับชื่อคนเติม -s โดยไม่มีเครื่องหมาย ’ : <b>Annas</b> Buch')}`,
pool:[
 M('Das ist das Auto ___ Vaters.','mein · der Vater','นี่คือรถของพ่อฉัน',['meines','meinem','meinen','mein'],['Genitiv maskulin: meines + -s.','Genitiv เพศชาย: meines + -s']),
 M('Der Name ___ Straße ist sehr lang.','die Straße','ชื่อของถนนสายนี้ยาวมาก',['der','die','des','den'],['Genitiv feminin: der.','Genitiv เพศหญิง: der']),
 M('Das Ende ___ Films war traurig.','der Film','ตอนจบของหนังเศร้า',['des','der','dem','den'],['Genitiv maskulin: des + -s.','Genitiv เพศชาย: des + -s']),
 M('___ des Regens bleiben wir zu Hause.','Grund · เหตุผล','เพราะฝนตก พวกเราจึงอยู่บ้าน',['Wegen','Trotz','Während','Statt'],['Grund: wegen + Genitiv.','เหตุผล: wegen + Genitiv']),
 M('___ des schlechten Wetters gehen wir spazieren.','Gegengrund','แม้อากาศไม่ดี พวกเราก็ยังไปเดินเล่น',['Trotz','Wegen','Während','Statt'],['Gegengrund: trotz + Genitiv.','แม้ว่า: trotz + Genitiv']),
 M('___ des Unterrichts darf man nicht telefonieren.','Zeit','ระหว่างเรียนห้ามคุยโทรศัพท์',['Während','Wegen','Trotz','Statt'],['Zeit: während + Genitiv.','ระหว่าง: während + Genitiv']),
 M('Das Zimmer ___ Kinder ist groß.','die Kinder · Plural','ห้องของเด็ก ๆ ใหญ่',['der','des','den','die'],['Genitiv Plural: der.','Genitiv พหูพจน์: der']),
 M('Die Farbe ___ Hauses gefällt mir.','das Haus','ฉันชอบสีของบ้านหลังนี้',['des','der','dem','das'],['Genitiv neutral: des + -es.','Genitiv เพศกลาง: des + -es']),
 M('Innerhalb ___ Woche muss ich die Rechnung bezahlen.','eine Woche','ฉันต้องจ่ายบิลภายในหนึ่งสัปดาห์',['einer','eine','einem','eines'],['innerhalb + Genitiv, feminin: einer.','innerhalb + Genitiv เพศหญิง: einer']),
 M('Das ist das Fahrrad ___ Schwester.','meine · die Schwester','นี่คือจักรยานของพี่สาวฉัน',['meiner','meines','meine','meinem'],['Genitiv feminin: meiner.','Genitiv เพศหญิง: meiner']),
 M('Statt ___ Autos kaufe ich ein Fahrrad.','ein Auto','ฉันจะซื้อจักรยานแทนรถยนต์',['eines','einem','ein','einer'],['statt + Genitiv, neutral: eines + -s.','statt + Genitiv เพศกลาง: eines + -s']),
 M('Welche Form ist richtig?','Name + Genitiv','นี่คือกระเป๋าของแอนนา',['Das ist Annas Tasche.','Das ist Anna Tasche.','Das ist Annes Tasche.','Das ist die Tasche Anna.'],['Namen: Genitiv mit -s.','ชื่อคน: เติม -s'])
]});

/* ---- 7. Konjunktiv II: irreal ---- */
topic({id:'konjunktiv', level:'B1', de:'Konjunktiv II: irreal', th:'สิ่งที่ไม่เป็นจริงและความปรารถนา', desc:'Wenn ich Zeit hätte, würde ich …',
learn:()=>`
${LEAD('Mit dem Konjunktiv II spricht man über <b>irreale</b> Situationen, Wünsche und Träume: Wenn ich Zeit <b>hätte</b>, <b>würde</b> ich reisen.',
'Konjunktiv II ใช้พูดถึงสิ่งที่<b>ไม่เป็นจริง</b> ความฝัน และความปรารถนา เทียบได้กับ „ถ้า … ก็คงจะ …“ ในภาษาไทย')}
${TBL(['Infinitiv','Konjunktiv II','ภาษาไทย'],[
 ['sein','!wäre','_เป็น / อยู่'],['haben','!hätte','_มี'],['werden','!würde','_จะ'],['können','könnte','_สามารถ'],['müssen','müsste','_ต้อง'],['dürfen','dürfte','_ได้รับอนุญาต'],['kommen','käme','_มา'],['wissen','wüsste','_รู้']])}
${P('Die meisten Verben: <b>würde + Infinitiv</b>. Bei sein, haben und den Modalverben benutzt man die eigene Form (wäre, hätte, könnte).','กริยาส่วนใหญ่ใช้ <b>würde + กริยารูปเต็ม</b> ส่วน sein, haben และ Modalverben ใช้รูปของตัวเอง')}
${EXS(ex('Wenn ich reich wäre, würde ich um die Welt reisen.','ถ้าฉันรวย ฉันจะเดินทางรอบโลก'), ex('Ich wünschte, ich könnte fliegen.','ฉันอยากบินได้จัง'))}
${TIP('Real: Wenn ich Zeit <b>habe</b>, komme ich. (möglich) – Irreal: Wenn ich Zeit <b>hätte</b>, <b>würde</b> ich kommen. (nicht möglich)','เป็นไปได้: Wenn ich Zeit <b>habe</b>, komme ich. – ไม่เป็นจริง: Wenn ich Zeit <b>hätte</b>, <b>würde</b> ich kommen.')}`,
pool:[
 M('Wenn ich Zeit ___, würde ich dich besuchen.','haben','ถ้าฉันมีเวลา ฉันจะไปเยี่ยมเธอ',['hätte','habe','hatte','würde'],['irreal: wenn + hätte.','ไม่เป็นจริง: wenn + hätte']),
 M('Wenn ich reich ___, ___ ich um die Welt reisen.','sein · werden','ถ้าฉันรวย ฉันจะเดินทางรอบโลก',['wäre … würde','bin … werde','war … wurde','wäre … werde'],['wäre … würde.','wäre … würde']),
 M('Ich wünschte, ich ___ fliegen.','können','ฉันอยากบินได้จัง',['könnte','kann','konnte','können'],['Wunsch: könnte.','ความปรารถนา: könnte']),
 M('Wenn es nicht regnen ___, könnten wir grillen.','werden','ถ้าฝนไม่ตก พวกเราก็ปิ้งย่างได้',['würde','wird','wurde','wäre'],['würde + Infinitiv.','würde + กริยารูปเต็ม']),
 M('Wenn ich du ___, würde ich das nicht machen.','sein','ถ้าฉันเป็นเธอ ฉันจะไม่ทำแบบนั้น',['wäre','bin','war','würde'],['Wenn ich du wäre …','Wenn ich du wäre … = ถ้าฉันเป็นเธอ']),
 M('Wenn ich mehr Geld hätte, ___ ich ein Auto kaufen.','werden','ถ้าฉันมีเงินมากกว่านี้ ฉันจะซื้อรถ',['würde','werde','wurde','hätte'],['Hauptsatz: würde + Infinitiv.','ประโยคหลัก: würde + กริยารูปเต็ม']),
 M('Es wäre schön, wenn du mitkommen ___.','können','คงดีถ้าเธอมาด้วยได้',['könntest','konntest','könntet','könnte'],['du → könntest.','du → könntest']),
 M('Wenn wir mehr Zeit ___, ___ wir länger bleiben.','haben · werden','ถ้าพวกเรามีเวลามากกว่านี้ พวกเราจะอยู่นานกว่านี้',['hätten … würden','haben … werden','hätten … werden','hatten … wurden'],['wir: hätten … würden.','wir: hätten … würden']),
 M('Wenn er nur nicht so spät ___!','kommen','ถ้าเขาไม่มาสายขนาดนี้ก็ดีสิ',['käme','kommt','kam','kommen'],['kommen → käme (oder: würde kommen).','kommen → käme']),
 M('Ich ___ gern, wie das funktioniert.','wissen','ฉันอยากรู้ว่ามันทำงานอย่างไร',['wüsste','wusste','weiß','wisse'],['wissen → wüsste.','wissen → wüsste']),
 M('Du ___ mal Urlaub machen.','müssen · Rat','เธอน่าจะไปพักร้อนบ้างนะ',['müsstest','musstest','musst','müsste'],['Rat: müsstest.','คำแนะนำ: müsstest']),
 O(['Wenn|ich|Zeit|hätte|,|würde|ich|mehr|lesen','Ich|würde|mehr|lesen|,|wenn|ich|Zeit|hätte'],'ถ้าฉันมีเวลา ฉันจะอ่านหนังสือมากขึ้น',['Nebensatz: hätte am Ende; Hauptsatz: würde … lesen.','อนุประโยค: hätte ท้ายสุด; ประโยคหลัก: würde … lesen'],['hätte','würde'])
]});

/* ---- 8. Infinitiv mit zu · um … zu / damit ---- */
topic({id:'infinitiv', level:'B1', de:'Infinitiv mit zu · um … zu / damit', th:'กริยารูป zu และการบอกจุดประสงค์', desc:'Ich habe keine Lust zu … · um … zu',
learn:()=>`
${LEAD('Nach vielen Verben, Nomen und Adjektiven steht <b>zu + Infinitiv</b> am Satzende: Ich habe keine Lust <b>zu kochen</b>. Es ist wichtig, Deutsch <b>zu lernen</b>.',
'หลังกริยา คำนาม และคำคุณศัพท์หลายคำ ใช้ <b>zu + กริยารูปเต็ม</b> ไว้ท้ายประโยค')}
${TBL(['Ausdruck','ภาษาไทย'],[['Lust haben','_อยาก / มีอารมณ์'],['Zeit haben','_มีเวลา'],['versuchen','_พยายาม'],['vergessen','_ลืม'],['anfangen / aufhören','_เริ่ม / หยุด'],['Es ist wichtig / schwer / schön','_เป็นเรื่องสำคัญ / ยาก / ดี']])}
${P('Trennbare Verben: <b>zu</b> steht in der Mitte: an<b>zu</b>rufen, auf<b>zu</b>stehen.','กริยาแยกได้: <b>zu</b> อยู่ตรงกลาง: an<b>zu</b>rufen')}
${H('um … zu oder damit?','บอกจุดประสงค์ „เพื่อ“')}
${TBL(['','Subjekt','Beispiel'],[
 ['um … zu','_gleiches Subjekt · ประธานเดียวกัน','Ich lerne Deutsch, um in Deutschland zu studieren.'],
 ['damit','_verschiedene Subjekte · ประธานต่างกัน','Ich erkläre es noch einmal, damit du es verstehst.']])}
${TIP('Nach Modalverben <b>kein zu</b>: Ich muss arbeiten. (nicht: zu arbeiten)','หลัง Modalverben <b>ไม่ใช้ zu</b>: Ich muss arbeiten.')}`,
pool:[
 M('Ich habe keine Lust, heute ___.','kochen','วันนี้ฉันไม่อยากทำอาหาร',['zu kochen','kochen','um zu kochen','zu kochst'],['Lust haben + zu + Infinitiv.','Lust haben + zu + กริยารูปเต็ม']),
 M('Es ist wichtig, jeden Tag Deutsch ___.','sprechen','การพูดภาษาเยอรมันทุกวันเป็นสิ่งสำคัญ',['zu sprechen','sprechen','zu sprichst','um sprechen'],['Es ist wichtig + zu.','Es ist wichtig + zu']),
 M('Vergiss nicht, die Tür ___!','abschließen','อย่าลืมล็อกประตูนะ',['abzuschließen','zu abschließen','abschließen','ab zu schließen'],['trennbar: zu in der Mitte.','กริยาแยกได้: zu อยู่ตรงกลาง']),
 M('Ich lerne Deutsch, ___ in Deutschland zu studieren.','Ziel · ประธานเดียวกัน','ฉันเรียนภาษาเยอรมันเพื่อไปเรียนต่อที่เยอรมนี',['um','damit','dass','für'],['gleiches Subjekt → um … zu.','ประธานเดียวกัน → um … zu']),
 M('Ich erkläre es dir noch einmal, ___ du es verstehst.','Ziel · ประธานต่างกัน','ฉันจะอธิบายอีกครั้งเพื่อให้เธอเข้าใจ',['damit','um','ob','weil'],['verschiedene Subjekte → damit.','ประธานต่างกัน → damit']),
 M('Er spart Geld, ___ ein Auto zu kaufen.','Ziel','เขาเก็บเงินเพื่อซื้อรถ',['um','damit','zu','für'],['gleiches Subjekt → um … zu.','ประธานเดียวกัน → um … zu']),
 M('Die Lehrerin spricht langsam, ___ die Schüler sie verstehen.','Ziel','ครูพูดช้า ๆ เพื่อให้นักเรียนเข้าใจ',['damit','um','zu','weil'],['verschiedene Subjekte → damit.','ประธานต่างกัน → damit']),
 M('Ich muss heute ___.','arbeiten · Modalverb','วันนี้ฉันต้องทำงาน',['arbeiten','zu arbeiten','um zu arbeiten','arbeite'],['nach Modalverben: ohne zu.','หลัง Modalverben ไม่ใช้ zu']),
 M('Hast du Zeit, mit mir ins Kino ___?','gehen','เธอมีเวลาไปดูหนังกับฉันไหม',['zu gehen','gehen','um zu gehen','zu gehst'],['Zeit haben + zu.','Zeit haben + zu']),
 M('Ich versuche, früher ___.','aufstehen','ฉันพยายามตื่นให้เร็วขึ้น',['aufzustehen','zu aufstehen','aufstehen','auf zu stehen'],['trennbar: auf-zu-stehen.','กริยาแยกได้: auf-zu-stehen']),
 M('Er hat aufgehört, ___.','rauchen','เขาเลิกสูบบุหรี่แล้ว',['zu rauchen','rauchen','um zu rauchen','geraucht'],['aufhören + zu.','aufhören + zu']),
 O('Ich|gehe|in die Bibliothek|,|um|zu|lernen','ฉันไปห้องสมุดเพื่อเรียนหนังสือ',['um … zu + Infinitiv am Ende.','um … zu + กริยารูปเต็มท้ายประโยค'],['gehe','lernen'])
]});

/* ---- 9. Konnektoren ---- */
topic({id:'konnektoren', level:'B1', de:'Konnektoren', th:'คำเชื่อมประโยค', desc:'obwohl, trotzdem, deshalb, weder … noch',
learn:()=>`
${LEAD('Konnektoren verbinden Sätze. Wichtig ist die <b>Position des Verbs</b>: Nebensatz (Verb am Ende), Hauptsatz mit Adverb auf Position 1 (Verb auf Position 2) oder Position 0 (keine Änderung).',
'คำเชื่อมประโยคมี 3 กลุ่ม สิ่งสำคัญคือ<b>ตำแหน่งของกริยา</b> ที่ต่างกันในแต่ละกลุ่ม')}
${TBL(['Konnektoren','Position','Verb','Beispiel'],[
 ['weil, obwohl, dass, wenn','_Nebensatz · อนุประโยค','!am Ende','…, obwohl es <b>regnet</b>.'],
 ['deshalb, trotzdem, dann','_Position 1','!Position 2','…, trotzdem <b>gehen</b> wir.'],
 ['und, aber, oder, denn, sondern','_Position 0','_wie im Hauptsatz · เหมือนประโยคปกติ','…, denn ich <b>bin</b> krank.']])}
${TBL(['Konnektor','ภาษาไทย'],[['obwohl','_ถึงแม้ว่า'],['trotzdem','_ถึงอย่างนั้นก็ยัง'],['deshalb','_ดังนั้น / จึง'],['denn','_เพราะว่า']])}
${H('Zweiteilige Konnektoren','คำเชื่อมสองส่วน')}
${TBL(['Konnektor','ภาษาไทย','Beispiel'],[
 ['sowohl … als auch','_ทั้ง … และ','sowohl Thai als auch Deutsch'],['weder … noch','_ไม่ทั้ง … และไม่','weder Kaffee noch Tee'],
 ['entweder … oder','_ไม่ … ก็ …','entweder heute oder morgen'],['nicht nur … sondern auch','_ไม่เพียง … แต่ยัง','nicht nur klug, sondern auch nett'],['zwar … aber','_ถึงจะ … แต่','zwar teuer, aber gut']])}`,
pool:[
 M('Es regnet, ___ gehen wir spazieren.','Gegengrund · Position 1','ฝนตก แต่พวกเราก็ยังไปเดินเล่น',['trotzdem','obwohl','deshalb','weil'],['trotzdem + Verb auf Position 2.','trotzdem + กริยาตำแหน่ง 2']),
 M('___ es regnet, gehen wir spazieren.','Nebensatz','แม้ว่าฝนจะตก พวกเราก็ไปเดินเล่น',['Obwohl','Trotzdem','Deshalb','Weil'],['obwohl → Nebensatz, Verb am Ende.','obwohl → อนุประโยค กริยาท้ายสุด']),
 M('Ich bin krank, ___ bleibe ich im Bett.','Folge','ฉันป่วย จึงนอนอยู่บนเตียง',['deshalb','weil','obwohl','denn'],['Folge: deshalb + Verb auf Position 2.','ผลลัพธ์: deshalb + กริยาตำแหน่ง 2']),
 M('Ich bleibe im Bett, ___ ich bin krank.','Grund · Position 0','ฉันนอนอยู่บนเตียง เพราะฉันป่วย',['denn','weil','deshalb','obwohl'],['denn + Hauptsatz (Verb auf Position 2).','denn + ประโยคหลัก (กริยาตำแหน่ง 2) ต่างจาก weil']),
 M('Ich trinke ___ Kaffee ___ Tee.','nicht A und nicht B','ฉันไม่ดื่มทั้งกาแฟและชา',['weder … noch','entweder … noch','sowohl … oder','nicht nur … oder'],['weder … noch = nicht A und nicht B.','weder … noch = ไม่ทั้งสองอย่าง']),
 M('Wir fahren ___ ans Meer ___ in die Berge.','A oder B','พวกเราจะไปทะเลหรือไม่ก็ไปภูเขา',['entweder … oder','weder … oder','sowohl … noch','zwar … oder'],['entweder … oder = A oder B.','entweder … oder = อย่างใดอย่างหนึ่ง']),
 M('Sie spricht ___ Thai ___ Deutsch.','A und B','เธอพูดได้ทั้งภาษาไทยและภาษาเยอรมัน',['sowohl … als auch','weder … als auch','entweder … als auch','nicht nur … noch'],['sowohl … als auch = A und B.','sowohl … als auch = ทั้งสองอย่าง']),
 M('Er ist ___ intelligent, ___ auch sehr nett.','nicht nur …','เขาไม่เพียงฉลาด แต่ยังใจดีมากด้วย',['nicht nur … sondern','sowohl … sondern','weder … sondern','entweder … sondern'],['nicht nur … sondern auch.','nicht nur … sondern auch']),
 M('Ich habe wenig Zeit. ___ helfe ich dir.','Gegengrund','ฉันมีเวลาน้อย ถึงอย่างนั้นฉันก็จะช่วยเธอ',['Trotzdem','Obwohl','Deshalb','Denn'],['trotzdem + Verb auf Position 2.','trotzdem + กริยาตำแหน่ง 2']),
 M('Die Wohnung ist ___ klein, ___ sehr gemütlich.','Einschränkung','อพาร์ตเมนต์ถึงจะเล็ก แต่ก็อบอุ่นมาก',['zwar … aber','weder … aber','sowohl … aber','entweder … aber'],['zwar … aber.','zwar … aber = ถึงจะ … แต่']),
 O(['Obwohl|er|müde|war|,|arbeitete|er|weiter','Er|arbeitete|weiter|,|obwohl|er|müde|war'],'ถึงแม้ว่าเขาจะเหนื่อย เขาก็ทำงานต่อ',['obwohl: Verb am Ende (war).','obwohl: กริยาท้ายสุด (war)'],['war','arbeitete']),
 O('Ich|hatte|Hunger|,|deshalb|kochte|ich|Nudeln','ฉันหิว จึงต้มเส้นพาสต้า',['deshalb + Verb auf Position 2.','deshalb + กริยาตำแหน่ง 2'],['hatte','kochte'])
]});
