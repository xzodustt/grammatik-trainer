/* =====================================================================
   WORTSCHATZ (vocabulary) – data
   word = [article, word, plural, Thai, example DE, example TH]
     article '' = not a noun · plural '' = no plural / not asked · 'pl' = plural-only noun
     plural 'A|B' = two correct plurals (first one is shown)
   extra = hand-written questions (M = first option correct)
   ===================================================================== */
const WORT = [];

/* ------------------------------- A1 ------------------------------- */
WORT.push({level:'A1', id:'wfamilie', de:'Familie', th:'ครอบครัว', icon:'👨‍👩‍👧',
 intro:['Wörter für die Familie: Wer gehört zu deiner Familie?','คำศัพท์เกี่ยวกับครอบครัว ใครบ้างเป็นสมาชิกในครอบครัวของคุณ'],
 words:[
  ['die','Familie','Familien','ครอบครัว','Meine Familie ist sehr groß.','ครอบครัวของฉันใหญ่มาก'],
  ['die','Eltern','pl','พ่อแม่','Meine Eltern wohnen in Chiang Mai.','พ่อแม่ของฉันอาศัยอยู่ที่เชียงใหม่'],
  ['der','Vater','Väter','พ่อ','Mein Vater ist Lehrer.','พ่อของฉันเป็นครู'],
  ['die','Mutter','Mütter','แม่','Meine Mutter kocht sehr gut.','แม่ของฉันทำอาหารเก่งมาก'],
  ['der','Sohn','Söhne','ลูกชาย','Ihr Sohn ist fünf Jahre alt.','ลูกชายของเธออายุห้าขวบ'],
  ['die','Tochter','Töchter','ลูกสาว','Unsere Tochter studiert in Bangkok.','ลูกสาวของเราเรียนมหาวิทยาลัยที่กรุงเทพฯ'],
  ['der','Bruder','Brüder','พี่ชาย / น้องชาย','Mein Bruder spielt gern Fußball.','พี่ชายของฉันชอบเล่นฟุตบอล'],
  ['die','Schwester','Schwestern','พี่สาว / น้องสาว','Meine Schwester ist verheiratet.','พี่สาวของฉันแต่งงานแล้ว'],
  ['die','Geschwister','pl','พี่น้อง','Hast du Geschwister?','เธอมีพี่น้องไหม'],
  ['der','Großvater','Großväter','ปู่ / ตา','Mein Großvater ist 80 Jahre alt.','คุณตาของฉันอายุ 80 ปี'],
  ['die','Großmutter','Großmütter','ย่า / ยาย','Meine Großmutter wohnt bei uns.','คุณยายของฉันอาศัยอยู่กับเรา'],
  ['der','Onkel','Onkel','ลุง / น้า / อา (ผู้ชาย)','Mein Onkel hat ein Restaurant.','ลุงของฉันมีร้านอาหาร'],
  ['die','Tante','Tanten','ป้า / น้า / อา (ผู้หญิง)','Meine Tante wohnt in Deutschland.','ป้าของฉันอาศัยอยู่ที่เยอรมนี'],
  ['der','Cousin','Cousins','ลูกพี่ลูกน้อง (ผู้ชาย)','Mein Cousin ist so alt wie ich.','ลูกพี่ลูกน้องของฉันอายุเท่าฉัน'],
  ['die','Cousine','Cousinen','ลูกพี่ลูกน้อง (ผู้หญิง)','Meine Cousine heißt Mali.','ลูกพี่ลูกน้องของฉันชื่อมะลิ'],
  ['der','Mann','Männer','สามี / ผู้ชาย','Das ist mein Mann Tom.','นี่คือทอม สามีของฉัน'],
  ['die','Frau','Frauen','ภรรยา / ผู้หญิง','Seine Frau kommt aus Japan.','ภรรยาของเขามาจากญี่ปุ่น'],
  ['das','Kind','Kinder','ลูก / เด็ก','Wir haben zwei Kinder.','เรามีลูกสองคน'],
  ['das','Baby','Babys','ทารก','Das Baby schläft.','ทารกกำลังหลับ'],
  ['','verheiratet','','แต่งงานแล้ว','Bist du verheiratet? – Nein, ich bin ledig.','เธอแต่งงานแล้วหรือยัง – ยัง ฉันโสด']
 ],
 extra:[
  M('Der Bruder von meiner Mutter ist mein ___.','Familie','พี่ชายหรือน้องชายของแม่คือ … ของฉัน',['Onkel','Vater','Cousin','Sohn'],['Der Bruder der Mutter oder des Vaters ist der Onkel.','พี่ชายหรือน้องชายของพ่อหรือแม่คือ der Onkel']),
  M('Die Mutter von meinem Vater ist meine ___.','Familie','แม่ของพ่อคือ … ของฉัน',['Großmutter','Tante','Schwester','Tochter'],['Die Mutter der Eltern ist die Großmutter (Oma).','แม่ของพ่อหรือแม่คือ die Großmutter (Oma)']),
  M('Ich habe einen Bruder und eine Schwester. Ich habe zwei ___.','Familie','ฉันมีพี่ชายหนึ่งคนและพี่สาวหนึ่งคน ฉันมี … สองคน',['Geschwister','Eltern','Kinder','Großeltern'],['Bruder + Schwester = Geschwister.','พี่ชาย + พี่สาว = Geschwister (พี่น้อง)']),
  M('Mein Vater und meine Mutter sind meine ___.','Familie','พ่อกับแม่คือ … ของฉัน',['Eltern','Geschwister','Kinder','Tanten'],['Vater + Mutter = Eltern.','พ่อ + แม่ = Eltern']),
  M('Was passt nicht?','Familie','คำไหนไม่เข้าพวก',['der Tisch','der Sohn','die Tochter','das Kind'],['Ein Tisch ist ein Möbelstück, keine Person in der Familie.','Tisch คือเฟอร์นิเจอร์ ไม่ใช่สมาชิกในครอบครัว']),
  M('verheiratet ↔ ___','Gegenteil','แต่งงานแล้ว ↔ …',['ledig','jung','groß','müde'],['Das Gegenteil von verheiratet ist ledig.','ตรงข้ามกับ verheiratet (แต่งงานแล้ว) คือ ledig (โสด)'])
 ]});

WORT.push({level:'A1', id:'wessen', de:'Essen & Trinken', th:'อาหารและเครื่องดื่ม', icon:'🍞',
 intro:['Was isst und trinkst du gern? Wörter für Lebensmittel und Getränke.','คุณชอบกินและดื่มอะไร คำศัพท์เกี่ยวกับอาหารและเครื่องดื่ม'],
 words:[
  ['das','Brot','Brote','ขนมปัง','Ich esse Brot zum Frühstück.','ฉันกินขนมปังเป็นอาหารเช้า'],
  ['das','Brötchen','Brötchen','ขนมปังก้อนเล็ก','Ich kaufe vier Brötchen.','ฉันซื้อขนมปังก้อนเล็กสี่ก้อน'],
  ['der','Reis','','ข้าว','In Thailand isst man viel Reis.','ที่ประเทศไทยคนกินข้าวกันมาก'],
  ['die','Nudel','Nudeln','เส้นพาสต้า / บะหมี่','Die Kinder essen gern Nudeln.','เด็ก ๆ ชอบกินพาสต้า'],
  ['das','Fleisch','','เนื้อสัตว์','Ich esse kein Fleisch.','ฉันไม่กินเนื้อสัตว์'],
  ['der','Fisch','Fische','ปลา','Der Fisch ist sehr frisch.','ปลาสดมาก'],
  ['das','Hähnchen','Hähnchen','ไก่ (อาหาร)','Heute gibt es Hähnchen mit Reis.','วันนี้มีข้าวกับไก่'],
  ['das','Gemüse','','ผัก','Gemüse ist gesund.','ผักดีต่อสุขภาพ'],
  ['das','Obst','','ผลไม้','Ich esse jeden Tag Obst.','ฉันกินผลไม้ทุกวัน'],
  ['der','Apfel','Äpfel','แอปเปิล','Der Apfel ist rot.','แอปเปิลสีแดง'],
  ['die','Kartoffel','Kartoffeln','มันฝรั่ง','Die Deutschen essen oft Kartoffeln.','คนเยอรมันกินมันฝรั่งบ่อย'],
  ['das','Ei','Eier','ไข่','Ich möchte zwei Eier.','ฉันขอไข่สองฟอง'],
  ['der','Käse','','ชีส','Der Käse kommt aus der Schweiz.','ชีสนี้มาจากสวิตเซอร์แลนด์'],
  ['die','Milch','','นม','Trinkst du Kaffee mit Milch?','เธอดื่มกาแฟใส่นมไหม'],
  ['der','Kaffee','','กาแฟ','Ich trinke morgens einen Kaffee.','ตอนเช้าฉันดื่มกาแฟหนึ่งแก้ว'],
  ['der','Tee','Tees','ชา','Möchtest du einen Tee?','เธออยากดื่มชาไหม'],
  ['das','Wasser','','น้ำ','Ein Glas Wasser, bitte.','ขอน้ำหนึ่งแก้วค่ะ'],
  ['der','Saft','Säfte','น้ำผลไม้','Der Orangensaft ist süß.','น้ำส้มหวาน'],
  ['','frühstücken','','กินอาหารเช้า','Wir frühstücken um 7 Uhr.','เรากินอาหารเช้าตอน 7 โมง'],
  ['','lecker','','อร่อย','Die Suppe ist sehr lecker.','ซุปอร่อยมาก']
 ],
 extra:[
  M('Ich trinke morgens eine Tasse ___.','Getränk','ตอนเช้าฉันดื่ม … หนึ่งถ้วย',['Kaffee','Brot','Reis','Käse'],['Aus einer Tasse trinkt man Kaffee oder Tee.','ถ้วยใช้ดื่มกาแฟหรือชา']),
  M('Äpfel und Bananen sind ___.','Lebensmittel','แอปเปิลและกล้วยเป็น …',['Obst','Gemüse','Fleisch','Fisch'],['Äpfel und Bananen sind Obst.','แอปเปิลและกล้วยเป็นผลไม้ (Obst)']),
  M('Ich bin Vegetarier. Ich esse kein ___.','Vegetarier','ฉันเป็นมังสวิรัติ ฉันไม่กิน …',['Fleisch','Gemüse','Obst','Brot'],['Vegetarier essen kein Fleisch.','คนกินมังสวิรัติไม่กินเนื้อสัตว์']),
  M('Was passt nicht?','Getränke','คำไหนไม่เข้าพวก',['die Kartoffel','der Saft','das Wasser','der Tee'],['Die Kartoffel ist kein Getränk.','มันฝรั่งไม่ใช่เครื่องดื่ม']),
  M('Die Suppe schmeckt sehr gut. Sie ist ___.','Adjektiv','ซุปรสชาติดีมาก ซุป …',['lecker','müde','ledig','krank'],['schmeckt gut = lecker.','รสชาติดี = lecker (อร่อย)']),
  M('Zum ___ esse ich Brötchen mit Käse.','Mahlzeit','เป็น … ฉันกินขนมปังก้อนเล็กกับชีส',['Frühstück','Obst','Wasser','Saft'],['Das Frühstück ist die erste Mahlzeit am Morgen.','Frühstück คืออาหารมื้อแรกตอนเช้า'])
 ]});

WORT.push({level:'A1', id:'wwohnung', de:'Wohnung & Möbel', th:'ที่พักและเฟอร์นิเจอร์', icon:'🛋️',
 intro:['Wie wohnst du? Wörter für Zimmer und Möbel.','คุณอาศัยอยู่แบบไหน คำศัพท์เกี่ยวกับห้องและเฟอร์นิเจอร์'],
 words:[
  ['die','Wohnung','Wohnungen','อพาร์ตเมนต์','Die Wohnung hat drei Zimmer.','อพาร์ตเมนต์นี้มีสามห้อง'],
  ['das','Haus','Häuser','บ้าน','Das Haus hat einen Garten.','บ้านหลังนี้มีสวน'],
  ['das','Zimmer','Zimmer','ห้อง','Mein Zimmer ist klein.','ห้องของฉันเล็ก'],
  ['die','Küche','Küchen','ห้องครัว','Ich koche in der Küche.','ฉันทำอาหารในห้องครัว'],
  ['das','Bad','Bäder','ห้องน้ำ','Das Bad ist neben der Küche.','ห้องน้ำอยู่ข้างห้องครัว'],
  ['das','Schlafzimmer','Schlafzimmer','ห้องนอน','Im Schlafzimmer steht ein großes Bett.','ในห้องนอนมีเตียงใหญ่'],
  ['das','Wohnzimmer','Wohnzimmer','ห้องนั่งเล่น','Wir sehen im Wohnzimmer fern.','เราดูทีวีในห้องนั่งเล่น'],
  ['der','Balkon','Balkone|Balkons','ระเบียง','Die Wohnung hat einen Balkon.','อพาร์ตเมนต์นี้มีระเบียง'],
  ['der','Tisch','Tische','โต๊ะ','Der Tisch ist aus Holz.','โต๊ะทำจากไม้'],
  ['der','Stuhl','Stühle','เก้าอี้','Wir brauchen noch zwei Stühle.','เรายังต้องการเก้าอี้อีกสองตัว'],
  ['das','Bett','Betten','เตียง','Das Bett ist sehr bequem.','เตียงนุ่มสบายมาก'],
  ['der','Schrank','Schränke','ตู้','Die Kleidung ist im Schrank.','เสื้อผ้าอยู่ในตู้'],
  ['das','Sofa','Sofas','โซฟา','Die Katze liegt auf dem Sofa.','แมวนอนอยู่บนโซฟา'],
  ['die','Lampe','Lampen','โคมไฟ','Die Lampe ist kaputt.','โคมไฟเสีย'],
  ['das','Fenster','Fenster','หน้าต่าง','Mach bitte das Fenster auf!','ช่วยเปิดหน้าต่างหน่อย'],
  ['die','Tür','Türen','ประตู','Die Tür ist offen.','ประตูเปิดอยู่'],
  ['der','Kühlschrank','Kühlschränke','ตู้เย็น','Die Milch ist im Kühlschrank.','นมอยู่ในตู้เย็น'],
  ['die','Miete','Mieten','ค่าเช่า','Die Miete ist sehr hoch.','ค่าเช่าแพงมาก'],
  ['','hell','','สว่าง','Das Zimmer ist hell und groß.','ห้องนี้สว่างและกว้าง'],
  ['','gemütlich','','อบอุ่น น่าอยู่','Unser Wohnzimmer ist gemütlich.','ห้องนั่งเล่นของเราอบอุ่นน่าอยู่']
 ],
 extra:[
  M('Ich schlafe im ___.','Zimmer','ฉันนอนใน …',['Schlafzimmer','Kühlschrank','Schrank','Fenster'],['Man schläft im Schlafzimmer.','คนนอนในห้องนอน (Schlafzimmer)']),
  M('Die Milch ist im ___.','Küche','นมอยู่ใน …',['Kühlschrank','Bett','Sofa','Bad'],['Milch muss kalt bleiben: im Kühlschrank.','นมต้องเก็บไว้ให้เย็นในตู้เย็น']),
  M('Ich koche in der ___.','Zimmer','ฉันทำอาหารใน …',['Küche','Lampe','Tür','Miete'],['Man kocht in der Küche.','คนทำอาหารในห้องครัว']),
  M('Was passt nicht?','Möbel','คำไหนไม่เข้าพวก',['die Miete','der Tisch','der Stuhl','das Sofa'],['Die Miete ist Geld, kein Möbelstück.','Miete คือเงินค่าเช่า ไม่ใช่เฟอร์นิเจอร์']),
  M('hell ↔ ___','Gegenteil','สว่าง ↔ …',['dunkel','groß','gemütlich','neu'],['Das Gegenteil von hell ist dunkel.','ตรงข้ามกับ hell (สว่าง) คือ dunkel (มืด)']),
  M('Jeden Monat bezahle ich 8000 Baht ___.','Wohnen','ทุกเดือนฉันจ่าย … 8000 บาท',['Miete','Küche','Wohnung','Lampe'],['Für die Wohnung bezahlt man jeden Monat Miete.','ค่าเช่าที่พักต้องจ่ายทุกเดือน'])
 ]});

WORT.push({level:'A1', id:'wkleidung', de:'Kleidung & Farben', th:'เสื้อผ้าและสี', icon:'👕',
 intro:['Was trägst du heute? Wörter für Kleidung und Farben.','วันนี้คุณใส่อะไร คำศัพท์เกี่ยวกับเสื้อผ้าและสี'],
 words:[
  ['die','Kleidung','','เสื้อผ้า','Ich kaufe neue Kleidung.','ฉันซื้อเสื้อผ้าใหม่'],
  ['die','Hose','Hosen','กางเกง','Die Hose ist zu lang.','กางเกงยาวเกินไป'],
  ['das','Hemd','Hemden','เสื้อเชิ้ต','Er trägt ein weißes Hemd.','เขาใส่เสื้อเชิ้ตสีขาว'],
  ['das','T-Shirt','T-Shirts','เสื้อยืด','Im Sommer trage ich ein T-Shirt.','หน้าร้อนฉันใส่เสื้อยืด'],
  ['der','Pullover','Pullover','เสื้อสเวตเตอร์','Der Pullover ist warm.','เสื้อสเวตเตอร์ตัวนี้อุ่น'],
  ['die','Jacke','Jacken','เสื้อแจ็กเก็ต','Nimm eine Jacke mit!','เอาเสื้อแจ็กเก็ตไปด้วย'],
  ['der','Rock','Röcke','กระโปรง','Der Rock ist sehr schön.','กระโปรงตัวนี้สวยมาก'],
  ['das','Kleid','Kleider','ชุดเดรส','Sie trägt ein rotes Kleid.','เธอใส่ชุดเดรสสีแดง'],
  ['der','Schuh','Schuhe','รองเท้า','Die Schuhe sind neu.','รองเท้าคู่นี้ใหม่'],
  ['die','Socke','Socken','ถุงเท้า','Wo sind meine Socken?','ถุงเท้าของฉันอยู่ไหน'],
  ['der','Hut','Hüte','หมวก (มีปีก)','Der Hut schützt vor der Sonne.','หมวกช่วยกันแดด'],
  ['die','Tasche','Taschen','กระเป๋า','Meine Tasche ist schwarz.','กระเป๋าของฉันสีดำ'],
  ['','tragen','','สวมใส่','Was trägst du heute?','วันนี้เธอใส่อะไร'],
  ['','rot','','สีแดง','Die Tomate ist rot.','มะเขือเทศสีแดง'],
  ['','blau','','สีน้ำเงิน / สีฟ้า','Der Himmel ist blau.','ท้องฟ้าสีฟ้า'],
  ['','grün','','สีเขียว','Das Gras ist grün.','หญ้าสีเขียว'],
  ['','gelb','','สีเหลือง','Die Banane ist gelb.','กล้วยสีเหลือง'],
  ['','schwarz','','สีดำ','Er trägt eine schwarze Hose.','เขาใส่กางเกงสีดำ'],
  ['','weiß','','สีขาว','Schnee ist weiß.','หิมะสีขาว'],
  ['','grau','','สีเทา','Der Pullover ist grau.','เสื้อสเวตเตอร์สีเทา']
 ],
 extra:[
  M('Im Winter trage ich eine warme ___.','Kleidung','หน้าหนาวฉันใส่ … ที่อุ่น',['Jacke','Tasche','Lampe','Tür'],['Eine warme Jacke trägt man im Winter.','หน้าหนาวคนใส่เสื้อแจ็กเก็ตที่อุ่น']),
  M('Die Banane ist ___.','Farbe','กล้วยสี …',['gelb','blau','schwarz','grau'],['Eine reife Banane ist gelb.','กล้วยสุกมีสีเหลือง']),
  M('Schnee ist ___.','Farbe','หิมะสี …',['weiß','rot','grün','gelb'],['Schnee ist weiß.','หิมะมีสีขาว']),
  M('Was passt nicht?','Kleidung','คำไหนไม่เข้าพวก',['der Kühlschrank','der Rock','das Kleid','die Hose'],['Ein Kühlschrank ist keine Kleidung.','ตู้เย็นไม่ใช่เสื้อผ้า']),
  M('Ich ___ gern Jeans.','Verb','ฉันชอบ … กางเกงยีนส์',['trage','esse','wohne','schlafe'],['Kleidung trägt man: ich trage.','เสื้อผ้าใช้คำกริยา tragen: ich trage']),
  M('schwarz ↔ ___','Gegenteil','สีดำ ↔ …',['weiß','rot','blau','grün'],['Das Gegenteil von schwarz ist weiß.','ตรงข้ามกับสีดำคือสีขาว'])
 ]});

WORT.push({level:'A1', id:'wstadt', de:'Stadt & Verkehr', th:'เมืองและการเดินทาง', icon:'🚌',
 intro:['Orte in der Stadt und Verkehrsmittel: Wie kommst du dorthin?','สถานที่ในเมืองและยานพาหนะ คุณเดินทางไปที่นั่นอย่างไร'],
 words:[
  ['die','Stadt','Städte','เมือง','Bangkok ist eine große Stadt.','กรุงเทพฯ เป็นเมืองใหญ่'],
  ['die','Straße','Straßen','ถนน','Ich wohne in der Goethestraße.','ฉันอาศัยอยู่ที่ถนนเกอเธ่'],
  ['der','Bahnhof','Bahnhöfe','สถานีรถไฟ','Der Bahnhof ist im Zentrum.','สถานีรถไฟอยู่ใจกลางเมือง'],
  ['der','Flughafen','Flughäfen','สนามบิน','Wir fahren mit dem Taxi zum Flughafen.','เรานั่งแท็กซี่ไปสนามบิน'],
  ['die','Haltestelle','Haltestellen','ป้ายรถเมล์ / ป้ายหยุดรถ','Die Haltestelle ist hier vorne.','ป้ายรถเมล์อยู่ตรงข้างหน้านี้'],
  ['der','Bus','Busse','รถเมล์','Der Bus kommt in fünf Minuten.','รถเมล์จะมาในอีกห้านาที'],
  ['die','U-Bahn','U-Bahnen','รถไฟใต้ดิน','Ich fahre mit der U-Bahn zur Arbeit.','ฉันนั่งรถไฟใต้ดินไปทำงาน'],
  ['der','Zug','Züge','รถไฟ','Der Zug nach Hamburg ist pünktlich.','รถไฟไปฮัมบวร์กตรงเวลา'],
  ['das','Auto','Autos','รถยนต์','Mein Auto ist alt.','รถของฉันเก่าแล้ว'],
  ['das','Fahrrad','Fahrräder','จักรยาน','Ich fahre mit dem Fahrrad.','ฉันขี่จักรยาน'],
  ['das','Taxi','Taxis','แท็กซี่','Wir nehmen ein Taxi.','เราเรียกแท็กซี่'],
  ['die','Ampel','Ampeln','สัญญาณไฟจราจร','Die Ampel ist rot.','ไฟแดงอยู่'],
  ['die','Bank','Banken','ธนาคาร','Die Bank ist heute geschlossen.','วันนี้ธนาคารปิด'],
  ['die','Post','','ไปรษณีย์','Ich bringe das Paket zur Post.','ฉันเอาพัสดุไปส่งที่ไปรษณีย์'],
  ['die','Apotheke','Apotheken','ร้านขายยา','Die Apotheke ist neben der Bank.','ร้านขายยาอยู่ข้างธนาคาร'],
  ['der','Supermarkt','Supermärkte','ซูเปอร์มาร์เก็ต','Im Supermarkt kaufe ich Obst.','ฉันซื้อผลไม้ที่ซูเปอร์มาร์เก็ต'],
  ['das','Krankenhaus','Krankenhäuser','โรงพยาบาล','Das Krankenhaus ist sehr groß.','โรงพยาบาลใหญ่มาก'],
  ['','links','','ซ้าย','Gehen Sie hier links.','เลี้ยวซ้ายตรงนี้'],
  ['','rechts','','ขวา','Die Post ist rechts.','ไปรษณีย์อยู่ทางขวา'],
  ['','geradeaus','','ตรงไป','Gehen Sie immer geradeaus.','เดินตรงไปเรื่อย ๆ']
 ],
 extra:[
  M('Medikamente kauft man in der ___.','Ort','ยาซื้อได้ที่ …',['Apotheke','Bank','Post','Haltestelle'],['Medikamente gibt es in der Apotheke.','ยาซื้อได้ที่ร้านขายยา']),
  M('Ich warte an der ___ auf den Bus.','Verkehr','ฉันรอรถเมล์ที่ …',['Haltestelle','Apotheke','Ampel','Bank'],['Auf den Bus wartet man an der Haltestelle.','คนรอรถเมล์ที่ป้ายรถเมล์']),
  M('Die ___ ist rot. Wir müssen warten.','Verkehr','… เป็นสีแดง เราต้องรอ',['Ampel','Straße','Stadt','Post'],['Bei Rot an der Ampel muss man warten.','ไฟแดงที่สัญญาณไฟจราจรต้องหยุดรอ']),
  M('Das Flugzeug landet am ___.','Ort','เครื่องบินลงจอดที่ …',['Flughafen','Bahnhof','Supermarkt','Krankenhaus'],['Flugzeuge landen am Flughafen.','เครื่องบินลงจอดที่สนามบิน']),
  M('Was passt nicht?','Verkehrsmittel','คำไหนไม่เข้าพวก',['die Apotheke','der Bus','der Zug','die U-Bahn'],['Die Apotheke ist kein Verkehrsmittel.','ร้านขายยาไม่ใช่ยานพาหนะ']),
  M('links ↔ ___','Gegenteil','ซ้าย ↔ …',['rechts','geradeaus','oben','hier'],['Das Gegenteil von links ist rechts.','ตรงข้ามกับซ้ายคือขวา'])
 ]});

WORT.push({level:'A1', id:'wkoerper', de:'Körper & Gesundheit', th:'ร่างกายและสุขภาพ', icon:'🩺',
 intro:['Körperteile und Wörter für den Arztbesuch.','อวัยวะในร่างกายและคำศัพท์สำหรับไปหาหมอ'],
 words:[
  ['der','Körper','Körper','ร่างกาย','Sport ist gut für den Körper.','กีฬาดีต่อร่างกาย'],
  ['der','Kopf','Köpfe','ศีรษะ / หัว','Mein Kopf tut weh.','ฉันปวดหัว'],
  ['das','Auge','Augen','ตา','Sie hat braune Augen.','เธอมีตาสีน้ำตาล'],
  ['das','Ohr','Ohren','หู','Mein Ohr tut weh.','ฉันเจ็บหู'],
  ['die','Nase','Nasen','จมูก','Meine Nase läuft.','ฉันน้ำมูกไหล'],
  ['der','Mund','Münder','ปาก','Mach bitte den Mund auf.','กรุณาอ้าปาก'],
  ['der','Zahn','Zähne','ฟัน','Ich putze mir die Zähne.','ฉันแปรงฟัน'],
  ['der','Hals','Hälse','คอ','Ich habe Halsschmerzen.','ฉันเจ็บคอ'],
  ['der','Arm','Arme','แขน','Mein Arm ist gebrochen.','แขนของฉันหัก'],
  ['die','Hand','Hände','มือ','Wasch dir die Hände!','ล้างมือซะ'],
  ['das','Bein','Beine','ขา','Nach dem Joggen tun meine Beine weh.','หลังวิ่งจ็อกกิ้ง ขาของฉันปวด'],
  ['der','Fuß','Füße','เท้า','Ich gehe zu Fuß.','ฉันเดินไป'],
  ['der','Bauch','Bäuche','ท้อง','Ich habe Bauchschmerzen.','ฉันปวดท้อง'],
  ['der','Rücken','Rücken','หลัง','Mein Rücken tut weh.','ฉันปวดหลัง'],
  ['der','Arzt','Ärzte','หมอ (ผู้ชาย)','Ich gehe heute zum Arzt.','วันนี้ฉันจะไปหาหมอ'],
  ['die','Ärztin','Ärztinnen','หมอ (ผู้หญิง)','Die Ärztin ist sehr nett.','คุณหมอใจดีมาก'],
  ['das','Fieber','','ไข้','Das Kind hat Fieber.','เด็กเป็นไข้'],
  ['die','Tablette','Tabletten','ยาเม็ด','Nehmen Sie dreimal täglich eine Tablette.','กินยาวันละสามครั้ง ครั้งละหนึ่งเม็ด'],
  ['','krank','','ป่วย','Ich bin krank und bleibe zu Hause.','ฉันป่วยเลยอยู่บ้าน'],
  ['','gesund','','มีสุขภาพดี','Obst und Gemüse sind gesund.','ผักและผลไม้ดีต่อสุขภาพ']
 ],
 extra:[
  M('Ich sehe mit den ___.','Körper','ฉันมองเห็นด้วย …',['Augen','Ohren','Zähnen','Händen'],['Mit den Augen sieht man.','เรามองเห็นด้วยตา']),
  M('Mein ___ tut weh. Ich habe zu viel gegessen.','Körper','… ของฉันปวด ฉันกินมากเกินไป',['Bauch','Ohr','Fuß','Arm'],['Zu viel Essen → Bauchschmerzen.','กินมากเกินไป → ปวดท้อง']),
  M('Ich bin krank. Ich gehe zum ___.','Gesundheit','ฉันป่วย ฉันไปหา …',['Arzt','Kopf','Rücken','Hals'],['Wenn man krank ist, geht man zum Arzt.','เมื่อป่วยก็ไปหาหมอ']),
  M('Ich putze mir zweimal am Tag die ___.','Körper','ฉันแปรง … วันละสองครั้ง',['Zähne','Augen','Köpfe','Bäuche'],['Zähne putzt man jeden Tag.','ฟันต้องแปรงทุกวัน']),
  M('Was passt nicht?','Körper','คำไหนไม่เข้าพวก',['die Tablette','der Arm','das Bein','der Fuß'],['Die Tablette ist kein Körperteil.','ยาเม็ดไม่ใช่อวัยวะ']),
  M('krank ↔ ___','Gegenteil','ป่วย ↔ …',['gesund','müde','alt','klein'],['Das Gegenteil von krank ist gesund.','ตรงข้ามกับ krank (ป่วย) คือ gesund (สุขภาพดี)'])
 ]});
