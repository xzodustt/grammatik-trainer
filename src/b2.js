
/* =====================================================================
   B2  (Sicher! B2 · Grammatik aktiv B2/C1)
   ===================================================================== */

/* ---- 1. Passiv mit Modalverben, Zustandspassiv ---- */
topic({id:'passivb2', level:'B2', de:'Passiv: Modalverben und Zustand', th:'Passiv กับ Modalverb และ Passiv บอกสภาพ', desc:'muss bezahlt werden · ist geschlossen',
learn:()=>`
${LEAD('Passiv mit Modalverb: <b>Modalverb + Partizip II + werden</b>. Das Modalverb trägt die Zeit: Die Rechnung <b>muss</b> bezahlt <b>werden</b> / <b>musste</b> bezahlt <b>werden</b>.',
'Passiv ที่มี Modalverb: <b>Modalverb + Partizip II + werden</b> โดย Modalverb บอกกาล: ต้องจ่ายบิล = muss bezahlt werden, (อดีต) musste bezahlt werden')}
${TBL(['','Beispiel','ภาษาไทย'],[
 ['_Präsens','Das Formular <b>muss</b> ausgefüllt <b>werden</b>.','_ต้องกรอกแบบฟอร์ม'],
 ['_Präteritum','Das Problem <b>konnte</b> gelöst <b>werden</b>.','_ปัญหาแก้ได้ (อดีต)'],
 ['_Nebensatz','…, dass das Formular ausgefüllt werden <b>muss</b>.','_Modalverb อยู่ท้ายสุด'],
 ['_Passiv Perfekt','Das Paket <b>ist</b> geliefert <b>worden</b>.','_worden ไม่ใช่ geworden']])}
${H('Vorgangspassiv oder Zustandspassiv?','Passiv แบบกระบวนการ หรือ แบบสภาพ')}
${TBL(['','Form','Beispiel','ภาษาไทย'],[
 ['_Vorgang · กระบวนการ','werden + Partizip II','Die Tür <b>wird</b> geschlossen.','_ประตูกำลังถูกปิด'],
 ['_Zustand · สภาพ / ผลลัพธ์','!sein + Partizip II','!Die Tür <b>ist</b> geschlossen.','_ประตูปิดอยู่']])}
${TIP('Das Zustandspassiv beschreibt das <b>Resultat</b> einer Handlung. Typische Signale: seit, schon, bereits.','Zustandspassiv บอก<b>ผลลัพธ์</b>ที่เป็นอยู่ คำที่มักพบ: seit, schon, bereits')}`,
pool:[
 M('Der Antrag muss bis Freitag ___.','abgeben · Passiv + müssen','ต้องยื่นคำร้องภายในวันศุกร์',['abgegeben werden','abgeben werden','abgegeben worden','abgegeben sein'],['Modalverb + Partizip II + werden.','Modalverb + Partizip II + werden']),
 M('Das Problem konnte nicht gelöst ___.','Passiv + können (Präteritum)','แก้ปัญหานี้ไม่ได้',['werden','worden','wurden','sein'],['Das Modalverb trägt die Zeit; am Ende: werden.','Modalverb บอกกาล ท้ายประโยคใช้ werden']),
 M('Das Museum ___ seit 2010 geschlossen.','Zustand · seit','พิพิธภัณฑ์ปิดมาตั้งแต่ปี 2010',['ist','wird','wurde','hat'],['seit + Resultat → Zustandspassiv: ist geschlossen.','seit + ผลลัพธ์ → Zustandspassiv: ist geschlossen']),
 M('Bitte warten Sie, Ihr Zimmer ___ noch geputzt.','Vorgang · jetzt','กรุณารอสักครู่ ห้องของคุณยังทำความสะอาดอยู่',['wird','ist','wurde','hat'],['Die Handlung läuft noch → Vorgangspassiv: wird geputzt.','การกระทำยังดำเนินอยู่ → wird geputzt']),
 M('Die Rechnung ___ bereits seit Montag bezahlt.','Zustand · bereits seit','บิลจ่ายไปแล้วตั้งแต่วันจันทร์',['ist','wird','hat','werden'],['Resultat → ist bezahlt.','ผลลัพธ์ → ist bezahlt']),
 M('Das Paket ist gestern geliefert ___.','Passiv Perfekt','พัสดุถูกส่งมาเมื่อวาน',['worden','geworden','werden','wurde'],['Passiv Perfekt: ist + Partizip II + worden (nicht geworden).','Passiv Perfekt: ist + Partizip II + worden']),
 M('Ich weiß nicht, ob das Problem schnell gelöst werden ___.','können · Nebensatz','ฉันไม่รู้ว่าปัญหานี้จะแก้ได้เร็วหรือไม่',['kann','können','kannst','könnt'],['Nebensatz: Modalverb ganz am Ende, das Problem → kann.','อนุประโยค: Modalverb อยู่ท้ายสุด → kann']),
 M('Das Formular darf nicht mit Bleistift ausgefüllt ___.','Passiv + dürfen','ห้ามกรอกแบบฟอร์มด้วยดินสอ',['werden','worden','sein','wird'],['Modalverb + Partizip II + werden.','Modalverb + Partizip II + werden']),
 M('Die Ergebnisse sollten noch einmal überprüft ___.','Passiv + sollen','ควรตรวจสอบผลลัพธ์อีกครั้ง',['werden','worden','wurden','sind'],['Modalverb + Partizip II + werden.','Modalverb + Partizip II + werden']),
 M('Welcher Satz beschreibt einen Zustand?','Zustandspassiv','ประตูล็อกอยู่',['Die Tür ist abgeschlossen.','Die Tür wird abgeschlossen.','Die Tür wurde abgeschlossen.','Man schließt die Tür ab.'],['sein + Partizip II = Zustand (Resultat).','sein + Partizip II = สภาพ / ผลลัพธ์']),
 O(['Die Wohnung|muss|bis Montag|renoviert|werden','Bis Montag|muss|die Wohnung|renoviert|werden'],'ต้องปรับปรุงอพาร์ตเมนต์ให้เสร็จภายในวันจันทร์',['muss auf Position 2, renoviert werden am Ende.','muss ตำแหน่ง 2 และ renoviert werden ท้ายประโยค'],['muss','werden'])
]});

/* ---- 2. Passiversatz ---- */
topic({id:'passiversatz', level:'B2', de:'Passiversatzformen', th:'รูปแบบที่ใช้แทน Passiv', desc:'lässt sich lösen · ist lösbar · ist zu lösen',
learn:()=>`
${LEAD('Statt <i>kann/muss … werden</i> benutzt man oft andere Formen. Sie sind kürzer und typisch für Texte und Prüfungen.','แทนที่จะใช้ <i>kann/muss … werden</i> ภาษาเยอรมันมักใช้รูปแบบอื่นที่สั้นกว่า พบบ่อยในบทความและข้อสอบ')}
${TBL(['Form','Bedeutung','Beispiel'],[
 ['man + Aktiv','_Passiv allgemein · ทั่วไป','Man repariert das Auto.'],
 ['sich lassen + Infinitiv','!kann … werden','Das Auto lässt sich reparieren.'],
 ['Adjektiv auf -bar / -lich','!kann … werden','Das Auto ist reparierbar. Das ist verständlich.'],
 ['sein + zu + Infinitiv','!kann / muss … werden','Das Auto ist nicht mehr zu reparieren. Der Antrag ist bis Freitag abzugeben.']])}
${EXS(ex('Das Problem lässt sich leicht lösen.','ปัญหานี้แก้ได้ง่าย'), ex('Die Regeln sind unbedingt zu beachten.','ต้องปฏิบัติตามกฎอย่างเคร่งครัด'))}
${TIP('sein + zu + Infinitiv kann „können“ <b>oder</b> „müssen“ bedeuten. Der Kontext entscheidet. Trennbare Verben: ab<b>zu</b>geben.','sein + zu + Infinitiv แปลได้ทั้ง „ทำได้“ และ „ต้องทำ“ ขึ้นกับบริบท กริยาแยกได้: ab<b>zu</b>geben')}`,
pool:[
 M('Das Problem lässt sich leicht ___.','sich lassen','ปัญหานี้แก้ได้ง่าย',['lösen','gelöst','zu lösen','lösbar'],['sich lassen + Infinitiv = kann … werden.','sich lassen + กริยารูปเต็ม = ทำได้']),
 M('Diese Aufgabe ist ___.','kann gelöst werden','โจทย์นี้แก้ได้',['lösbar','gelöst','lösend','zu lösbar'],['-bar = kann … werden.','-bar = ทำได้']),
 M('Der Antrag ist bis Freitag ___.','muss abgegeben werden','ต้องยื่นคำร้องภายในวันศุกร์',['abzugeben','abgegeben','abgeben','zu abgeben'],['sein + zu + Infinitiv; trennbar: abzugeben.','sein + zu + กริยา; กริยาแยกได้: abzugeben']),
 M('Seine Handschrift ist kaum ___.','kann gelesen werden','ลายมือของเขาแทบอ่านไม่ออก',['lesbar','gelesen','zu lesbar','lesend'],['-bar = kann … werden: lesbar.','-bar = อ่านได้']),
 M('Das Wasser ist nicht ___.','kann nicht getrunken werden','น้ำนี้ดื่มไม่ได้',['trinkbar','getrunken','trinkend','zu trinkbar'],['-bar = kann … werden.','-bar = ดื่มได้']),
 M('Welcher Satz bedeutet: „Das Fahrrad kann repariert werden.“?','Passiversatz','จักรยานคันนี้ซ่อมได้',['Das Fahrrad lässt sich reparieren.','Das Fahrrad lässt reparieren.','Das Fahrrad lässt sich repariert.','Das Fahrrad ist reparieren.'],['sich lassen + Infinitiv.','sich lassen + กริยารูปเต็ม']),
 M('Die Regeln sind unbedingt ___ beachten.','muss beachtet werden','ต้องปฏิบัติตามกฎอย่างเคร่งครัด',['zu','um','sich','werden'],['sein + zu + Infinitiv (Notwendigkeit).','sein + zu + กริยา (ความจำเป็น)']),
 M('In diesem Restaurant ___ man nur bar bezahlen.','man + Aktiv','ร้านนี้จ่ายได้เฉพาะเงินสด',['kann','lässt','ist','wird'],['man + Modalverb + Infinitiv.','man + Modalverb + กริยารูปเต็ม']),
 M('Seine Reaktion ist gut ___.','kann gut verstanden werden','ปฏิกิริยาของเขาเข้าใจได้',['verständlich','verstanden','verstehend','zu verständlich'],['-lich = kann … werden: verständlich.','-lich = เข้าใจได้']),
 M('Der Fehler ___ sich nicht mehr korrigieren.','sich lassen','ข้อผิดพลาดนี้แก้ไขไม่ได้แล้ว',['lässt','ist','kann','wird'],['sich lassen: der Fehler lässt sich …','sich lassen: der Fehler lässt sich …']),
 M('Diese Tabletten sind nur nach dem Essen ___ nehmen.','muss genommen werden','ยานี้ต้องกินหลังอาหารเท่านั้น',['zu','um zu','sich','werden'],['sein + zu + Infinitiv.','sein + zu + กริยารูปเต็ม'])
]});

/* ---- 3. Konjunktiv II Vergangenheit ---- */
topic({id:'konj2vgh', level:'B2', de:'Konjunktiv II der Vergangenheit', th:'สิ่งที่ไม่ได้เกิดขึ้นในอดีต', desc:'hätte gelernt · wäre gekommen · hätte … sollen',
learn:()=>`
${LEAD('Für irreale Situationen in der Vergangenheit: <b>hätte / wäre + Partizip II</b>. Das ist <b>nicht</b> passiert: Wenn ich mehr gelernt <b>hätte</b>, <b>hätte</b> ich die Prüfung bestanden.',
'ใช้พูดถึงสิ่งที่<b>ไม่ได้เกิดขึ้นจริง</b>ในอดีต: <b>hätte / wäre + Partizip II</b> เทียบได้กับ „ถ้า … ก็คง … ไปแล้ว“ หรือ „น่าจะ … “')}
${TBL(['','Beispiel','ภาษาไทย'],[
 ['_mit haben','Ich <b>hätte</b> dir geholfen.','_ฉันคงช่วยเธอไปแล้ว'],
 ['_mit sein','Wir <b>wären</b> mitgekommen.','_พวกเราคงไปด้วยแล้ว'],
 ['_mit Modalverb','Du <b>hättest</b> mich anrufen <b>können</b>.','_เธอน่าจะโทรหาฉันได้นะ'],
 ['_Reue · เสียใจ','Ich <b>hätte</b> das nicht sagen <b>sollen</b>.','_ฉันไม่ควรพูดแบบนั้นเลย']])}
${TIP('Mit Modalverb: <b>hätte + Infinitiv + Modalverb im Infinitiv</b> (nicht Partizip): hätte kommen müssen, nicht <s>hätte kommen gemusst</s>.','เมื่อมี Modalverb: <b>hätte + กริยารูปเต็ม + Modalverb รูปเต็ม</b> (ไม่ใช่ Partizip)')}
${TIP('„Fast“ oder „beinahe“ + Konjunktiv II: Es ist <b>nicht</b> passiert. Fast hätte ich den Bus verpasst.','fast / beinahe + Konjunktiv II = เกือบ (แต่ไม่ได้เกิดขึ้น)')}`,
pool:[
 M('Wenn ich mehr gelernt ___, hätte ich die Prüfung bestanden.','lernen · haben','ถ้าฉันเรียนมากกว่านี้ ฉันคงสอบผ่านไปแล้ว',['hätte','wäre','habe','würde'],['lernen mit haben → hätte gelernt.','lernen ใช้ haben → hätte gelernt']),
 M('Wenn wir früher losgefahren ___, hätten wir den Zug erreicht.','losfahren · sein','ถ้าพวกเราออกเดินทางเร็วกว่านี้ คงทันรถไฟ',['wären','hätten','sind','würden'],['losfahren mit sein → wären losgefahren.','losfahren ใช้ sein → wären losgefahren']),
 M('Du ___ mich anrufen können!','Vorwurf','เธอน่าจะโทรหาฉันนะ',['hättest','wärst','hast','würdest'],['Vorwurf: hätte + Infinitiv + Modalverb.','ตำหนิ: hätte + กริยารูปเต็ม + Modalverb']),
 M('Ich hätte das nicht sagen ___.','Reue · sollen','ฉันไม่ควรพูดแบบนั้นเลย',['sollen','gesollt','sollte','soll'],['Doppelinfinitiv: Modalverb im Infinitiv.','Modalverb ใช้รูปเต็ม ไม่ใช่ Partizip']),
 M('Fast ___ ich den Bus verpasst.','fast · nicht passiert','ฉันเกือบพลาดรถเมล์',['hätte','wäre','habe','würde'],['fast + Konjunktiv II Vergangenheit = ist nicht passiert.','fast + Konjunktiv II = เกือบ (แต่ไม่ได้เกิดขึ้น)']),
 M('Wenn du mir Bescheid gesagt hättest, ___ ich dir geholfen.','helfen · haben','ถ้าเธอบอกฉัน ฉันคงช่วยเธอแล้ว',['hätte','wäre','würde','habe'],['helfen mit haben → hätte geholfen.','helfen ใช้ haben → hätte geholfen']),
 M('Ohne deine Hilfe ___ ich das nie geschafft.','schaffen · haben','ถ้าไม่มีเธอช่วย ฉันคงทำไม่สำเร็จ',['hätte','wäre','würde','habe'],['schaffen mit haben → hätte geschafft.','schaffen ใช้ haben']),
 M('Wenn er pünktlich gewesen ___, hätten wir nicht warten müssen.','sein','ถ้าเขามาตรงเวลา พวกเราคงไม่ต้องรอ',['wäre','hätte','war','würde'],['sein → wäre … gewesen.','sein → wäre … gewesen']),
 M('Hätte ich das bloß früher ___!','wissen · Wunsch','ถ้ารู้เร็วกว่านี้ก็ดีสิ',['gewusst','wissen','gewisst','wusste'],['wissen → Partizip II: gewusst.','wissen → gewusst']),
 M('Ich ___ gern Medizin studiert.','Wunsch · nicht passiert','ฉันอยากเรียนแพทย์ (แต่ไม่ได้เรียน)',['hätte','wäre','würde','habe'],['studieren mit haben → hätte studiert.','studieren ใช้ haben']),
 O(['Wenn|ich|Zeit|gehabt|hätte|,|wäre|ich|mitgekommen','Ich|wäre|mitgekommen|,|wenn|ich|Zeit|gehabt|hätte'],'ถ้าฉันมีเวลา ฉันคงไปด้วยแล้ว',['Nebensatz: gehabt hätte am Ende; Hauptsatz: wäre … mitgekommen.','อนุประโยค: gehabt hätte ท้ายสุด; ประโยคหลัก: wäre … mitgekommen'],['hätte','wäre'])
]});

/* ---- 4. Konjunktiv I ---- */
topic({id:'konj1', level:'B2', de:'Konjunktiv I: indirekte Rede', th:'การรายงานคำพูดของผู้อื่น', desc:'Er sagte, er sei krank.',
learn:()=>`
${LEAD('In Nachrichten und Berichten gibt man fremde Aussagen mit dem <b>Konjunktiv I</b> wieder. Der Sprecher zeigt: Das hat jemand anderes gesagt.',
'ข่าวและรายงานใช้ <b>Konjunktiv I</b> เพื่อรายงานคำพูดของผู้อื่น เทียบได้กับ „เขากล่าวว่า …“ ผู้เขียนไม่ได้ยืนยันเองว่าจริง')}
${TBL(['','sein','haben','kommen','können'],[
 ['ich','sei','habe','komme','könne'],['du','seist','habest','kommest','könnest'],['er/sie/es','!sei','!habe','!komme','!könne'],
 ['wir','seien','!(haben) → hätten','!(kommen) → kämen','!(können) → könnten'],['sie/Sie','seien','!(haben) → hätten','!(kommen) → kämen','!(können) → könnten']])}
${UL([['Konjunktiv I: Stamm + -e (er komme, er habe). <b>sein</b> ist besonders: er sei, sie seien.','Konjunktiv I: ราก + -e (er komme) ส่วน <b>sein</b> พิเศษ: er sei'],
 ['Ist Konjunktiv I gleich wie der Indikativ (wir haben, sie kommen), nimmt man den <b>Konjunktiv II</b> (hätten, kämen) oder würde + Infinitiv.','ถ้า Konjunktiv I เหมือนรูปปกติ (wir haben) ให้ใช้ <b>Konjunktiv II</b> แทน (hätten)'],
 ['Vergangenheit: sei / habe + Partizip II: Er sagte, er <b>sei</b> in Berlin gewesen.','อดีต: sei / habe + Partizip II'],
 ['Pronomen anpassen: „Ich bin krank.“ → Er sagt, <b>er</b> sei krank.','เปลี่ยนสรรพนามให้ตรงกับผู้พูด']])}`,
pool:[
 M('Der Minister sagte, er ___ mit dem Ergebnis zufrieden.','sein','รัฐมนตรีกล่าวว่าเขาพอใจกับผลลัพธ์',['sei','seie','seien','sein'],['sein, Konjunktiv I: er sei.','sein ใน Konjunktiv I: er sei']),
 M('Sie erklärte, sie ___ keine Zeit.','haben','เธออธิบายว่าเธอไม่มีเวลา',['habe','hab','haben','habest'],['haben, Konjunktiv I: sie habe.','haben ใน Konjunktiv I: sie habe']),
 M('Laut Polizei ___ der Täter geflohen.','sein · Vergangenheit','ตำรวจระบุว่าคนร้ายหลบหนีไปแล้ว',['sei','seien','seist','sein'],['Vergangenheit: sei + Partizip II.','อดีต: sei + Partizip II']),
 M('Die Studenten sagten, sie ___ keine Zeit.','haben · Plural','นักศึกษาบอกว่าพวกเขาไม่มีเวลา',['hätten','haben','habe','habten'],['Konjunktiv I (sie haben) = Indikativ → Konjunktiv II: hätten.','Konjunktiv I (sie haben) เหมือนรูปปกติ → ใช้ hätten']),
 M('Er behauptet, er ___ das nicht gewusst.','haben · Vergangenheit','เขาอ้างว่าเขาไม่รู้เรื่องนั้น',['habe','hätte gehabt','hat','habt'],['Vergangenheit: habe + Partizip II.','อดีต: habe + Partizip II']),
 M('Die Firma teilte mit, sie ___ 200 neue Mitarbeiter einstellen.','wollen','บริษัทแจ้งว่าจะรับพนักงานใหม่ 200 คน',['wolle','will','wollen','wollest'],['wollen, Konjunktiv I: sie (Firma) wolle.','wollen ใน Konjunktiv I: wolle']),
 M('Der Arzt meinte, ich ___ mehr schlafen.','sollen','หมอบอกว่าฉันควรนอนให้มากขึ้น',['solle','soll','sollen','sollest'],['sollen, Konjunktiv I: ich solle.','sollen ใน Konjunktiv I: ich solle']),
 M('Sie sagte, sie ___ morgen.','kommen','เธอบอกว่าพรุ่งนี้เธอจะมา',['komme','kommt','kämen','kommen'],['kommen, Konjunktiv I: sie komme.','kommen ใน Konjunktiv I: sie komme']),
 M('Er sagt: „Ich bin krank.“ – Welche indirekte Rede ist richtig?','Pronomen + Konjunktiv I','เขาบอกว่าเขาป่วย',['Er sagt, er sei krank.','Er sagt, er seie krank.','Er sagt, ich sei krank.','Er sagt, er sein krank.'],['Pronomen anpassen (ich → er) + sei.','เปลี่ยน ich → er และใช้ sei']),
 M('In dem Bericht heißt es, die Preise ___ weiter steigen.','werden · Plural','รายงานระบุว่าราคาจะสูงขึ้นอีก',['würden','werden','wird','werde'],['Konjunktiv I (sie werden) = Indikativ → würden.','Konjunktiv I (sie werden) เหมือนรูปปกติ → würden']),
 M('Er sagte, er ___ gestern in Berlin gewesen.','sein · Vergangenheit','เขาบอกว่าเมื่อวานเขาอยู่ที่เบอร์ลิน',['sei','habe','ist','wäre gewesen'],['sein → sei gewesen.','sein → sei gewesen'])
]});

/* ---- 5. Partizip I und II als Adjektiv ---- */
topic({id:'partizipien', level:'B2', de:'Partizip I und II als Adjektiv', th:'กริยารูป Partizip ที่ใช้เป็นคำคุณศัพท์', desc:'das schlafende Kind · das gekochte Ei',
learn:()=>`
${LEAD('Partizipien können wie Adjektive vor einem Nomen stehen und bekommen dann Adjektivendungen.','Partizip ใช้เป็นคำคุณศัพท์หน้าคำนามได้ และต้องเติมคำลงท้ายแบบคำคุณศัพท์')}
${TBL(['','Form','Bedeutung','Beispiel'],[
 ['Partizip I','Infinitiv + d','_aktiv, gleichzeitig · กำลัง … อยู่','das schlafend<b>e</b> Kind = das Kind, das schläft'],
 ['Partizip II','ge- … -t / -en','_passiv oder abgeschlossen · ถูก … / … แล้ว','das gekocht<b>e</b> Ei = das Ei, das gekocht wurde']])}
${EXS(ex('Vorsicht, kochendes Wasser!','ระวัง น้ำเดือด (น้ำที่กำลังเดือด)'), ex('Das gestohlene Fahrrad wurde gefunden.','พบจักรยานที่ถูกขโมยแล้ว'))}
${TIP('Thai: Man sagt „ที่กำลัง …“ (Partizip I) oder „ที่ถูก …“ (Partizip II) <b>nach</b> dem Nomen. Auf Deutsch steht das Partizip <b>vor</b> dem Nomen.','ภาษาไทยวาง „ที่กำลัง …“ หรือ „ที่ถูก …“ <b>หลัง</b>คำนาม แต่ภาษาเยอรมันวาง Partizip <b>หน้า</b>คำนาม')}`,
pool:[
 M('Das ___ Kind lag im Bett.','schlafen · das Kind schläft','เด็กที่กำลังหลับนอนอยู่บนเตียง',['schlafende','geschlafene','schlafend','schlafenden'],['gleichzeitig/aktiv → Partizip I; das + Nom.: -e.','กำลังทำอยู่ → Partizip I; หลัง das: -e']),
 M('Ich esse gern ___ Eier.','kochen · die Eier wurden gekocht','ฉันชอบกินไข่ต้ม',['gekochte','kochende','gekochten','gekocht'],['passiv → Partizip II; Plural ohne Artikel: -e.','ถูกกระทำ → Partizip II; พหูพจน์ไม่มีคำนำหน้านาม: -e']),
 M('Vorsicht, ___ Wasser!','kochen · das Wasser kocht','ระวัง น้ำเดือด',['kochendes','gekochtes','kochende','kochend'],['Partizip I; neutral ohne Artikel: -es.','Partizip I; เพศกลางไม่มีคำนำหน้านาม: -es']),
 M('Die ___ Preise ärgern viele Menschen.','steigen · die Preise steigen (jetzt)','ราคาที่สูงขึ้นเรื่อย ๆ ทำให้หลายคนไม่พอใจ',['steigenden','gestiegenen','steigende','steigend'],['jetzt → Partizip I; die + Plural: -en.','กำลังเกิดขึ้น → Partizip I; หลัง die พหูพจน์: -en']),
 M('Er hat den ___ Brief nie gelesen.','schicken · der Brief wurde geschickt','เขาไม่เคยอ่านจดหมายที่ถูกส่งมา',['geschickten','schickenden','geschickte','geschickter'],['passiv → Partizip II; den: -en.','ถูกกระทำ → Partizip II; หลัง den: -en']),
 M('Mit ___ Augen hörte sie zu.','leuchten · die Augen leuchten','เธอฟังด้วยดวงตาเป็นประกาย',['leuchtenden','geleuchteten','leuchtende','leuchtend'],['Partizip I; Dativ Plural ohne Artikel: -en.','Partizip I; Dativ พหูพจน์: -en']),
 M('Was bedeutet „die reparierte Maschine“?','Partizip II','เครื่องจักรที่ซ่อมแล้ว',['die Maschine, die repariert worden ist','die Maschine, die etwas repariert','die Maschine, die man reparieren muss'],['Partizip II = passiv / abgeschlossen.','Partizip II = ถูกกระทำ / เสร็จแล้ว']),
 M('Was bedeutet „die lachenden Kinder“?','Partizip I','เด็ก ๆ ที่กำลังหัวเราะ',['die Kinder, die lachen','die Kinder, die gelacht wurden','die Kinder, über die man lacht'],['Partizip I = aktiv, gleichzeitig.','Partizip I = ทำเอง และเกิดขึ้นพร้อมกัน']),
 M('Ein ___ Hund beißt nicht.','bellen','สุนัขที่เห่าไม่กัด',['bellender','gebellter','bellende','bellend'],['Partizip I; ein + maskulin Nom.: -er.','Partizip I; ein + der (ประธาน): -er']),
 M('Das ___ Fahrrad wurde gefunden.','stehlen · das Fahrrad wurde gestohlen','พบจักรยานที่ถูกขโมยแล้ว',['gestohlene','stehlende','gestohlenes','gestohlen'],['passiv → Partizip II; das + Nom.: -e.','ถูกกระทำ → Partizip II; หลัง das: -e'])
]});

/* ---- 6. Konnektoren B2 ---- */
topic({id:'konnektorenb2', level:'B2', de:'Konnektoren B2', th:'คำเชื่อมระดับ B2', desc:'je … desto · indem · sodass · ohne dass · statt zu',
learn:()=>`
${LEAD('Diese Konnektoren leiten Nebensätze oder Infinitivsätze ein. Achten Sie auf das Subjekt und die Verbposition.','คำเชื่อมเหล่านี้นำหน้าอนุประโยคหรือประโยค zu + Infinitiv ให้สังเกตประธานและตำแหน่งกริยา')}
${TBL(['Konnektor','Bedeutung','ภาษาไทย','Beispiel'],[
 ['je … desto / umso','_Proportion','_ยิ่ง … ยิ่ง','Je mehr ich übe, <b>desto</b> besser spreche ich.'],
 ['indem','_Mittel (Wie?)','_โดยการ …','Man lernt, indem man viel spricht.'],
 ['sodass / so … dass','_Folge','_จน … / จึง …','Es regnete, sodass das Spiel ausfiel.'],
 ['ohne … zu / ohne dass','_etwas passiert nicht','_โดยไม่ …','Er ging, ohne sich zu verabschieden.'],
 ['(an)statt … zu / statt dass','_Alternative','_แทนที่จะ …','Statt zu lernen, spielt er.']])}
${TIP('Gleiches Subjekt → <b>ohne … zu / statt … zu</b>. Verschiedene Subjekte → <b>ohne dass / statt dass</b>.','ประธานเดียวกัน → <b>ohne … zu</b> ประธานต่างกัน → <b>ohne dass</b>')}
${TIP('je + Nebensatz (Verb am Ende), desto + Komparativ + <b>Verb</b> + Subjekt.','je + อนุประโยค (กริยาท้าย) แล้ว desto + Komparativ + <b>กริยา</b> + ประธาน')}`,
pool:[
 M('Je mehr du übst, ___ besser sprichst du.','Proportion','ยิ่งฝึกมาก ยิ่งพูดเก่ง',['desto','als','sodass','umso mehr'],['je … desto (umso) + Komparativ.','je … desto + Komparativ']),
 M('Je länger ich warte, desto ___ werde ich.','nervös','ยิ่งรอนาน ยิ่งกระวนกระวาย',['nervöser','nervös','nervösesten','mehr nervös'],['desto + Komparativ: nervöser.','desto + Komparativ: nervöser']),
 M('Man lernt eine Sprache am besten, ___ man viel spricht.','Mittel · Wie?','วิธีเรียนภาษาที่ดีที่สุดคือการพูดเยอะ ๆ',['indem','sodass','ohne dass','damit'],['Mittel / Art und Weise: indem.','วิธีการ: indem = โดยการ']),
 M('Es regnete stark, ___ das Spiel abgesagt wurde.','Folge','ฝนตกหนักจนต้องยกเลิกการแข่งขัน',['sodass','indem','damit','ohne dass'],['Folge: sodass.','ผลลัพธ์: sodass']),
 M('Er war ___ müde, dass er sofort einschlief.','so … dass','เขาเหนื่อยมากจนหลับทันที',['so','zu','sehr','als'],['so + Adjektiv + dass = Folge.','so + คำคุณศัพท์ + dass = มากจน …']),
 M('Sie ging, ___ sich zu verabschieden.','nicht verabschieden','เธอเดินจากไปโดยไม่บอกลา',['ohne','statt','indem','um'],['gleiches Subjekt: ohne … zu.','ประธานเดียวกัน: ohne … zu']),
 M('Er hat das Auto genommen, ___ ich es wusste.','ich wusste es nicht','เขาเอารถไปโดยที่ฉันไม่รู้',['ohne dass','ohne','statt','sodass'],['verschiedene Subjekte: ohne dass.','ประธานต่างกัน: ohne dass']),
 M('___ zu lernen, spielt er Computerspiele.','Alternative · แทนที่','แทนที่จะเรียน เขากลับเล่นเกม',['Statt','Ohne','Indem','Um'],['(an)statt … zu = Alternative.','(an)statt … zu = แทนที่จะ']),
 M('Er hat sein Deutsch verbessert, ___ er jeden Tag Podcasts gehört hat.','Mittel','เขาพัฒนาภาษาเยอรมันด้วยการฟังพ็อดแคสต์ทุกวัน',['indem','sodass','ohne dass','damit'],['Mittel: indem.','วิธีการ: indem']),
 O('Je|mehr|ich|lese|,|desto|besser|verstehe|ich','ยิ่งอ่านมาก ยิ่งเข้าใจมากขึ้น',['je …: Verb am Ende; desto + Komparativ + Verb + Subjekt.','je …: กริยาท้าย; desto + Komparativ + กริยา + ประธาน'],['lese','verstehe'])
]});

/* ---- 7. Futur I und II ---- */
topic({id:'futur', level:'B2', de:'Futur I und Futur II', th:'อนาคตกาลและการคาดเดา', desc:'wird kommen · wird gekommen sein',
learn:()=>`
${LEAD('<b>Futur I</b>: werden + Infinitiv. <b>Futur II</b>: werden + Partizip II + haben/sein. Beide drücken oft eine <b>Vermutung</b> aus.','<b>Futur I</b>: werden + กริยารูปเต็ม <b>Futur II</b>: werden + Partizip II + haben/sein ทั้งสองแบบมักใช้<b>คาดเดา</b>')}
${TBL(['','Funktion','Beispiel','ภาษาไทย'],[
 ['Futur I','_Plan, Versprechen','Ich <b>werde</b> dir helfen.','_ฉันจะช่วยเธอ'],
 ['Futur I','!Vermutung (jetzt)','!Er <b>wird</b> krank <b>sein</b>.','_เขาคงจะป่วย'],
 ['Futur II','_abgeschlossen in der Zukunft','Bis Freitag <b>werde</b> ich es geschafft <b>haben</b>.','_ภายในวันศุกร์ ฉันจะทำเสร็จแล้ว'],
 ['Futur II','!Vermutung (Vergangenheit)','!Sie <b>wird</b> den Zug verpasst <b>haben</b>.','_เธอคงพลาดรถไฟ']])}
${TIP('Für die Zukunft benutzt man im Alltag meistens Präsens + Zeitangabe: Morgen fahre ich nach Hamburg. Futur hört man oft mit <b>wohl</b> oder <b>bestimmt</b> als Vermutung.','ในชีวิตประจำวันมักใช้ปัจจุบันกาล + คำบอกเวลาแทนอนาคต ส่วน Futur มักใช้คาดเดา โดยเฉพาะกับ wohl หรือ bestimmt')}`,
pool:[
 M('Ich ___ dir morgen helfen, versprochen!','Versprechen','พรุ่งนี้ฉันจะช่วยเธอ สัญญา',['werde','wird','würde','wurde'],['Futur I: ich werde + Infinitiv.','Futur I: ich werde + กริยารูปเต็ม']),
 M('Er ist nicht da. Er ___ wohl krank sein.','Vermutung · jetzt','เขาไม่อยู่ คงจะป่วย',['wird','würde','wurde','werde'],['Vermutung über jetzt: Futur I.','คาดเดาปัจจุบัน: Futur I']),
 M('Sie ist noch nicht hier. Sie ___ den Zug verpasst haben.','Vermutung · Vergangenheit','เธอยังไม่มา คงพลาดรถไฟ',['wird','hat','würde','ist'],['Futur II: wird + Partizip II + haben.','Futur II: wird + Partizip II + haben']),
 M('Bis Freitag ___ ich das Projekt abgeschlossen haben.','abgeschlossen in der Zukunft','ภายในวันศุกร์ ฉันจะทำโปรเจกต์เสร็จแล้ว',['werde','wird','habe','würde'],['Futur II: ich werde … abgeschlossen haben.','Futur II: ich werde … haben']),
 M('Er wird gestern zu spät ___ sein.','kommen · Vermutung','เมื่อวานเขาคงมาสาย',['gekommen','kommen','gekommt','kam'],['Futur II mit sein: gekommen sein.','Futur II กับ sein: gekommen sein']),
 M('Wo ist Tom? – Er wird noch ___.','schlafen · Vermutung jetzt','ทอมอยู่ไหน – คงยังหลับอยู่',['schlafen','geschlafen','schläft','geschlafen haben'],['Futur I: wird + Infinitiv.','Futur I: wird + กริยารูปเต็ม']),
 M('___ wir in zehn Jahren auf dem Mars leben?','Zukunft · Frage','อีกสิบปีพวกเราจะอาศัยอยู่บนดาวอังคารไหม',['Werden','Wird','Werdet','Wurden'],['wir → werden.','wir → werden']),
 M('Die Gäste werden schon ___ sein.','gehen · Vermutung Vergangenheit','แขกคงกลับไปแล้ว',['gegangen','gehen','gegangen haben','ging'],['gehen mit sein: werden … gegangen sein.','gehen ใช้ sein: gegangen sein']),
 M('Welcher Satz ist Futur II?','Futur II','ฉันจะทำการบ้านเสร็จแล้ว',['Ich werde die Hausaufgaben gemacht haben.','Ich werde die Hausaufgaben machen.','Ich würde die Hausaufgaben machen.','Ich habe die Hausaufgaben gemacht.'],['werden + Partizip II + haben.','werden + Partizip II + haben']),
 O('Er|wird|den Termin|vergessen|haben','เขาคงลืมนัด',['Futur II: wird auf Position 2, vergessen haben am Ende.','Futur II: wird ตำแหน่ง 2, vergessen haben ท้ายประโยค'],['wird','haben'])
]});

/* ---- 8. n-Deklination ---- */
topic({id:'ndekl', level:'B2', de:'n-Deklination', th:'คำนามเพศชายที่เติม -n', desc:'der Student → den Studenten',
learn:()=>`
${LEAD('Einige maskuline Nomen bekommen in <b>allen Kasus außer Nominativ Singular</b> die Endung <b>-n</b> oder <b>-en</b>.','คำนามเพศชายบางคำต้องเติม <b>-n / -en</b> ใน<b>ทุกการก ยกเว้นประธานเอกพจน์</b>')}
${TBL(['','Singular','Plural'],[['_Nominativ','der Student','die Studenten'],['_Akkusativ','!den Studenten','die Studenten'],['_Dativ','!dem Studenten','den Studenten'],['_Genitiv','!des Studenten','der Studenten']])}
${H('Welche Nomen?','คำนามกลุ่มไหนบ้าง')}
${UL([['Maskuline Nomen auf <b>-e</b> (Personen, Tiere): der Kollege, der Kunde, der Junge, der Zeuge, der Löwe','คำนามเพศชายที่ลงท้าย <b>-e</b> (คน สัตว์)'],
 ['Fremdwörter auf <b>-ent, -ant, -ist, -at</b>: der Student, der Präsident, der Praktikant, der Journalist, der Soldat','คำยืมลงท้าย <b>-ent, -ant, -ist, -at</b>'],
 ['Einige andere: der Mensch, der Herr (den Herr<b>n</b>), der Nachbar, der Bauer','คำอื่น ๆ บางคำ: der Mensch, der Herr (Herrn)']])}
${TIP('In Briefen: Sehr geehrter <b>Herr</b> Müller (Nominativ), aber: ein Brief an <b>Herrn</b> Müller.','ในจดหมาย: Sehr geehrter <b>Herr</b> Müller แต่ ein Brief an <b>Herrn</b> Müller')}`,
pool:[
 M('Ich habe ___ gefragt.','der Kollege · Akk.','ฉันถามเพื่อนร่วมงาน',['den Kollegen','den Kollege','dem Kollegen','der Kollege'],['n-Deklination, Akkusativ: den Kollegen.','n-Deklination: den Kollegen']),
 M('Kennst du ___?','der Student · Akk.','เธอรู้จักนักศึกษาคนนั้นไหม',['den Studenten','den Student','dem Studenten','der Student'],['-ent → n-Deklination: den Studenten.','-ent → den Studenten']),
 M('Sehr geehrter ___ Müller,','der Herr · Nominativ','เรียน คุณมึลเลอร์',['Herr','Herrn','Herren','Herrens'],['Anrede = Nominativ: Herr.','คำขึ้นต้นจดหมายเป็นประธาน: Herr']),
 M('Ein Brief an ___ Schmidt','der Herr · Akk.','จดหมายถึงคุณชมิดท์',['Herrn','Herr','Herren','Herrens'],['an + Akkusativ Singular: Herrn.','an + Akkusativ: Herrn']),
 M('Die Polizei hat ___ befragt.','der Zeuge · Akk.','ตำรวจสอบปากคำพยาน',['den Zeugen','den Zeuge','dem Zeugen','der Zeuge'],['-e → n-Deklination: den Zeugen.','-e → den Zeugen']),
 M('Ich gebe ___ das Wechselgeld.','der Kunde · Dat.','ฉันให้เงินทอนแก่ลูกค้า',['dem Kunden','dem Kunde','den Kunde','der Kunden'],['Dativ: dem Kunden.','Dativ: dem Kunden']),
 M('Das ist das Büro ___.','der Präsident · Gen.','นี่คือห้องทำงานของประธานาธิบดี',['des Präsidenten','des Präsidents','dem Präsidenten','der Präsident'],['Genitiv: des Präsidenten (kein -s).','Genitiv: des Präsidenten (ไม่เติม -s)']),
 M('Jeder Arzt muss ___ helfen.','der Patient · Dat.','แพทย์ทุกคนต้องช่วยคนไข้',['dem Patienten','dem Patient','den Patient','der Patienten'],['helfen + Dativ: dem Patienten.','helfen + Dativ: dem Patienten']),
 M('Der Name ___ ist mir entfallen.','der Journalist · Gen.','ฉันลืมชื่อของนักข่าวคนนั้น',['des Journalisten','des Journalists','dem Journalisten','der Journalist'],['-ist → des Journalisten.','-ist → des Journalisten']),
 M('Welches Nomen gehört NICHT zur n-Deklination?','n-Deklination','คำนามใดไม่อยู่ในกลุ่มนี้',['der Lehrer','der Student','der Kollege','der Mensch'],['der Lehrer → den Lehrer (normal).','der Lehrer → den Lehrer (ปกติ)']),
 M('Die Kinder haben ___ im Zoo gesehen.','der Löwe · Akk. Singular','เด็ก ๆ เห็นสิงโตในสวนสัตว์',['den Löwen','den Löwe','dem Löwen','der Löwe'],['-e (Tier) → den Löwen.','-e (สัตว์) → den Löwen'])
]});

/* ---- 9. Präpositionen mit Genitiv ---- */
topic({id:'praepgen', level:'B2', de:'Präpositionen mit Genitiv', th:'บุพบทที่ตามด้วย Genitiv (ระดับ B2)', desc:'aufgrund, infolge, angesichts, bezüglich …',
learn:()=>`
${LEAD('In formellen Texten benutzt man viele Präpositionen mit <b>Genitiv</b>.','ในภาษาเขียนแบบทางการ มีบุพบทจำนวนมากที่ตามด้วย <b>Genitiv</b>')}
${TBL(['Präposition','Bedeutung','ภาษาไทย','Beispiel'],[
 ['aufgrund','_Grund','_เนื่องจาก','aufgrund des Streiks'],['infolge','_Folge, Ursache','_อันเป็นผลจาก','infolge eines Unfalls'],
 ['angesichts','_in Anbetracht','_เมื่อพิจารณาถึง','angesichts der hohen Kosten'],['anlässlich','_Anlass','_เนื่องในโอกาส','anlässlich seines Geburtstags'],
 ['bezüglich / hinsichtlich','_Thema','_เกี่ยวกับ','bezüglich des Vertrags'],['mithilfe','_Mittel','_ด้วยความช่วยเหลือของ','mithilfe eines Wörterbuchs'],
 ['innerhalb / außerhalb','_Zeit, Ort','_ภายใน / ภายนอก','innerhalb eines Monats'],['zugunsten','_für','_เพื่อประโยชน์ของ','zugunsten eines Kinderheims'],['(an)statt','_Alternative','_แทนที่','statt eines Briefes']])}
${TIP('Achten Sie auf die Genitivendungen: des schlecht<b>en</b> Wetter<b>s</b>, eines Monat<b>s</b>, der hoh<b>en</b> Kosten.','ระวังคำลงท้าย Genitiv: des schlechten Wetters, eines Monats')}`,
pool:[
 M('___ des Streiks fielen viele Flüge aus.','Grund','เนื่องจากการนัดหยุดงาน เที่ยวบินจำนวนมากถูกยกเลิก',['Aufgrund','Trotz','Anlässlich','Hinsichtlich'],['Grund: aufgrund.','เหตุผล: aufgrund']),
 M('___ seines 60. Geburtstags gab es eine große Feier.','Anlass · โอกาส','เนื่องในวันเกิดอายุ 60 ปี มีงานฉลองใหญ่',['Anlässlich','Infolge','Angesichts','Außerhalb'],['Anlass: anlässlich.','โอกาส: anlässlich']),
 M('Die Wohnung liegt ___ der Stadt.','nicht in der Stadt','อพาร์ตเมนต์อยู่นอกเมือง',['außerhalb','innerhalb','angesichts','mithilfe'],['außerhalb = nicht in.','außerhalb = ภายนอก']),
 M('___ eines Wörterbuchs konnte ich den Text verstehen.','Mittel','ฉันเข้าใจบทความได้ด้วยความช่วยเหลือของพจนานุกรม',['Mithilfe','Anlässlich','Anstelle','Infolge'],['Mittel: mithilfe.','เครื่องมือ: mithilfe']),
 M('Haben Sie noch Fragen ___ des Vertrags?','Thema','คุณมีคำถามเกี่ยวกับสัญญาอีกไหม',['bezüglich','aufgrund','außerhalb','anlässlich'],['Thema: bezüglich.','หัวข้อ: bezüglich']),
 M('___ der hohen Kosten wurde das Projekt gestoppt.','in Anbetracht','เมื่อพิจารณาถึงค่าใช้จ่ายที่สูง โครงการจึงถูกระงับ',['Angesichts','Anlässlich','Innerhalb','Mithilfe'],['angesichts = in Anbetracht.','angesichts = เมื่อพิจารณาถึง']),
 M('Der Erlös geht ___ eines Kinderheims.','für · เพื่อประโยชน์ของ','รายได้มอบให้แก่บ้านเด็กกำพร้า',['zugunsten','anstelle','infolge','außerhalb'],['zugunsten = für.','zugunsten = เพื่อประโยชน์ของ']),
 M('Aufgrund ___ Wetters wurde das Konzert abgesagt.','das schlechte Wetter · Gen.','คอนเสิร์ตถูกยกเลิกเพราะอากาศไม่ดี',['des schlechten','dem schlechten','das schlechte','der schlechten'],['Genitiv neutral: des schlechten Wetters.','Genitiv เพศกลาง: des schlechten Wetters']),
 M('Innerhalb ___ Monats muss ich umziehen.','ein Monat · Gen.','ฉันต้องย้ายบ้านภายในหนึ่งเดือน',['eines','einem','einen','ein'],['Genitiv maskulin: eines Monats.','Genitiv เพศชาย: eines Monats']),
 M('___ eines Unfalls ist die Autobahn gesperrt.','Ursache','ทางด่วนปิดเนื่องจากอุบัติเหตุ',['Infolge','Anlässlich','Zugunsten','Bezüglich'],['Ursache / Folge: infolge.','สาเหตุ: infolge']),
 M('Statt ___ Briefes schrieb er eine E-Mail.','ein Brief · Gen.','แทนที่จะเขียนจดหมาย เขาเขียนอีเมล',['eines','einem','einen','ein'],['statt + Genitiv: eines Briefes.','statt + Genitiv: eines Briefes'])
]});
