
/* =====================================================================
   C1  (Sicher! C1 · Grammatik aktiv B2/C1)
   ===================================================================== */

/* ---- 1. Nominalstil ---- */
topic({id:'nominalstil', level:'C1', de:'Nominalstil und Verbalstil', th:'การเขียนแบบใช้คำนาม (ภาษาทางการ)', desc:'weil es regnete → wegen des Regens',
learn:()=>`
${LEAD('In wissenschaftlichen und offiziellen Texten macht man aus Nebensätzen oft <b>Präposition + Nomen</b>. Das nennt man <b>Nominalstil</b>.','ในบทความวิชาการและเอกสารทางการ มักเปลี่ยนอนุประโยคเป็น <b>บุพบท + คำนาม</b> เรียกว่า <b>Nominalstil</b> ทำให้ประโยคกระชับและเป็นทางการ')}
${TBL(['Verbalstil (Nebensatz)','Nominalstil','ภาษาไทย'],[
 ['weil es stark regnete','!wegen / aufgrund des starken Regens','_เพราะฝนตกหนัก'],['obwohl sie krank war','!trotz ihrer Krankheit','_แม้จะป่วย'],
 ['wenn / als man das Gerät benutzt','!bei der Benutzung des Geräts','_เมื่อใช้อุปกรณ์'],['nachdem er angekommen war','!nach seiner Ankunft','_หลังจากเขามาถึง'],
 ['bevor die Prüfung beginnt','!vor Beginn der Prüfung','_ก่อนเริ่มสอบ'],['während er studierte','!während seines Studiums','_ระหว่างเรียนมหาวิทยาลัย'],
 ['um die Qualität zu verbessern','!zur Verbesserung der Qualität','_เพื่อปรับปรุงคุณภาพ'],['indem man Sport treibt','!durch Sport','_ด้วยการออกกำลังกาย']])}
${UL([['Verb → Nomen: ankommen → die Ankunft, entscheiden → die Entscheidung, benutzen → die Benutzung.','กริยา → คำนาม'],
 ['Subjekt → Genitiv oder Possessivartikel: der Zug kommt an → die Ankunft des Zuges / seine Ankunft.','ประธาน → Genitiv หรือ Possessivartikel'],
 ['Adverb → Adjektiv: Er reagiert schnell → seine schnelle Reaktion.','คำวิเศษณ์ → คำคุณศัพท์']])}`,
pool:[
 M('Weil es stark regnete → ___ wurde das Spiel abgesagt.','Grund','การแข่งขันถูกยกเลิกเพราะฝนตกหนัก',['Wegen des starken Regens','Wegen dem starken Regen','Trotz des starken Regens','Bei starkem Regnen'],['weil → wegen + Genitiv (schriftlich).','weil → wegen + Genitiv (ภาษาเขียน)']),
 M('Nachdem er angekommen war → ___ rief er sofort an.','nachdem','หลังจากมาถึง เขาก็โทรมาทันที',['Nach seiner Ankunft','Nach seinem Ankommen','Vor seiner Ankunft','Wegen seiner Ankunft'],['nachdem → nach + Dativ; ankommen → die Ankunft.','nachdem → nach + Dativ; ankommen → die Ankunft']),
 M('Obwohl sie krank war → ___ ging sie zur Arbeit.','Gegengrund','แม้จะป่วย เธอก็ไปทำงาน',['Trotz ihrer Krankheit','Wegen ihrer Krankheit','Trotz ihrem Kranksein','Bei ihrer Krankheit'],['obwohl → trotz + Genitiv.','obwohl → trotz + Genitiv']),
 M('Wenn man das Gerät benutzt → ___ ist Vorsicht geboten.','wenn','ต้องระวังเมื่อใช้อุปกรณ์นี้',['Bei der Benutzung des Geräts','Bei dem Benutzen dem Gerät','Nach der Benutzung des Geräts','Wegen der Benutzung des Geräts'],['wenn / als → bei + Dativ.','wenn / als → bei + Dativ']),
 M('Bevor die Prüfung beginnt → ___ müssen alle Handys ausgeschaltet werden.','bevor','ก่อนเริ่มสอบ ต้องปิดโทรศัพท์ทุกเครื่อง',['Vor Beginn der Prüfung','Nach Beginn der Prüfung','Vor dem Beginnen von der Prüfung','Bei Beginn die Prüfung'],['bevor → vor + Dativ.','bevor → vor + Dativ']),
 M('Um die Qualität zu verbessern → ___ wurden neue Maschinen gekauft.','Ziel','เพื่อปรับปรุงคุณภาพ จึงซื้อเครื่องจักรใหม่',['Zur Verbesserung der Qualität','Zum Verbessern die Qualität','Für Verbesserung der Qualität','Wegen der Verbesserung der Qualität'],['um … zu → zu (zur/zum) + Dativ.','um … zu → zur / zum + Dativ']),
 M('Indem man regelmäßig Sport treibt → ___ kann man Krankheiten vorbeugen.','Mittel','การออกกำลังกายสม่ำเสมอช่วยป้องกันโรคได้',['Durch regelmäßigen Sport','Mit regelmäßig Sport','Bei regelmäßigem Sport','Trotz regelmäßigen Sports'],['indem → durch + Akkusativ.','indem → durch + Akkusativ']),
 M('Welches Nomen gehört zu „ankommen“?','Verb → Nomen','คำนามของ ankommen',['die Ankunft','die Ankommung','das Ankommnis','der Ankunft'],['ankommen → die Ankunft.','ankommen → die Ankunft']),
 M('Als das Feuer ausbrach → ___ waren alle im Haus.','als','ตอนที่ไฟไหม้ ทุกคนอยู่ในบ้าน',['Beim Ausbruch des Feuers','Nach dem Ausbruch des Feuers','Wegen dem Ausbruch das Feuer','Während des Ausbrechens dem Feuer'],['als → bei + Dativ: beim Ausbruch.','als → bei + Dativ: beim Ausbruch']),
 M('Während er studierte → ___ arbeitete er in einem Café.','während','ระหว่างเรียนมหาวิทยาลัย เขาทำงานในร้านกาแฟ',['Während seines Studiums','Während seinem Studieren','Nach seinem Studium','Vor seinem Studium'],['während → während + Genitiv.','während → während + Genitiv']),
 M('Weil die Nachfrage steigt → ___ erhöhen sich die Preise.','Grund · steigt (jetzt)','ราคาสูงขึ้นเพราะความต้องการที่เพิ่มขึ้น',['Aufgrund der steigenden Nachfrage','Trotz der steigenden Nachfrage','Aufgrund die steigende Nachfrage','Aufgrund dem steigenden Nachfrage'],['weil → aufgrund + Genitiv; steigt → steigende (Partizip I).','weil → aufgrund + Genitiv; steigt → steigende'])
]});

/* ---- 2. Erweiterte Partizipialattribute ---- */
topic({id:'partattrib', level:'C1', de:'Erweiterte Partizipialattribute', th:'ส่วนขยายคำนามด้วย Partizip แบบยาว', desc:'die 2020 veröffentlichte Studie',
learn:()=>`
${LEAD('Statt eines Relativsatzes steht in Fachtexten oft ein langes Attribut <b>vor</b> dem Nomen: Artikel + Erweiterung + Partizip (mit Endung) + Nomen.','ในบทความวิชาการ มักใช้ส่วนขยายยาว ๆ <b>หน้า</b>คำนามแทนอนุประโยค: คำนำหน้านาม + ส่วนขยาย + Partizip (มีคำลงท้าย) + คำนาม')}
${TBL(['Relativsatz','Partizipialattribut'],[
 ['das Buch, das im Regal steht','!das im Regal stehende Buch'],['die Brücke, die 1900 gebaut wurde','!die 1900 gebaute Brücke'],['das Problem, das gelöst werden muss','!das zu lösende Problem']])}
${UL([['Aktiv / gleichzeitig → <b>Partizip I</b>: die im Garten spielenden Kinder.','ทำเอง / พร้อมกัน → <b>Partizip I</b>'],
 ['Passiv / abgeschlossen → <b>Partizip II</b>: die 2020 veröffentlichte Studie.','ถูกกระทำ / เสร็จแล้ว → <b>Partizip II</b>'],
 ['muss / kann … werden → <b>zu + Partizip I</b>: die noch zu erledigenden Aufgaben.','ต้อง / สามารถ … ได้ → <b>zu + Partizip I</b>']])}
${TIP('Lesestrategie: Suchen Sie zuerst Artikel und Nomen (die … Studie), dann lesen Sie die Mitte von hinten nach vorn.','เทคนิคการอ่าน: หาคำนำหน้านามและคำนามก่อน (die … Studie) แล้วอ่านส่วนตรงกลางย้อนจากหลังมาหน้า คล้ายการแปลเป็นภาษาไทย „…ที่…“')}`,
pool:[
 M('die Studie, die im Jahr 2020 veröffentlicht wurde = die im Jahr 2020 ___ Studie','Partizip II','งานวิจัยที่ตีพิมพ์ในปี 2020',['veröffentlichte','veröffentlichende','veröffentlicht','veröffentlichten'],['passiv → Partizip II; die + Nom.: -e.','ถูกกระทำ → Partizip II; หลัง die: -e']),
 M('die Kinder, die im Garten spielen = die im Garten ___ Kinder','Partizip I · Plural','เด็ก ๆ ที่กำลังเล่นอยู่ในสวน',['spielenden','gespielten','spielende','spielend'],['aktiv → Partizip I; die + Plural: -en.','ทำเอง → Partizip I; พหูพจน์: -en']),
 M('ein Problem, das schnell gelöst werden muss = ein schnell ___ Problem','zu + Partizip I','ปัญหาที่ต้องแก้ไขอย่างเร่งด่วน',['zu lösendes','gelöstes','lösendes','zu lösende'],['muss … werden → zu + Partizip I; ein + neutral: -es.','ต้อง … → zu + Partizip I; ein + das: -es']),
 M('Welcher Relativsatz entspricht „der seit Jahren leer stehende Laden“?','Partizip I','ร้านที่ว่างมาหลายปี',['der Laden, der seit Jahren leer steht','der Laden, der seit Jahren leer gestellt wurde','der Laden, den man seit Jahren leer stellen muss'],['Partizip I = aktiv: der Laden steht leer.','Partizip I = ร้านว่างอยู่เอง']),
 M('Welcher Relativsatz entspricht „die von der Regierung geplante Reform“?','Partizip II','การปฏิรูปที่รัฐบาลวางแผนไว้',['die Reform, die von der Regierung geplant wurde','die Reform, die die Regierung plant zu ändern','die Reform, die gegen die Regierung plant'],['Partizip II = passiv: die Reform wurde geplant.','Partizip II = ถูกวางแผน']),
 M('der Zug, der aus München kommt = der aus München ___ Zug','Partizip I','รถไฟที่มาจากมิวนิก',['kommende','gekommene','kommender','kommenden'],['kommt (jetzt) → Partizip I; der + Nom.: -e.','กำลังมา → Partizip I; หลัง der: -e']),
 M('Die Zahl der in Deutschland ___ Studierenden steigt.','Studierende, die in Deutschland leben','จำนวนนักศึกษาที่อาศัยอยู่ในเยอรมนีเพิ่มขึ้น',['lebenden','gelebten','lebende','lebend'],['Partizip I; Genitiv Plural nach der: -en.','Partizip I; Genitiv พหูพจน์: -en']),
 M('Bitte beachten Sie die unten ___ Hinweise.','die Hinweise, die unten aufgeführt sind','โปรดอ่านคำแนะนำที่ระบุไว้ด้านล่าง',['aufgeführten','aufführenden','aufgeführte','aufgeführt'],['Partizip II; die + Plural: -en.','Partizip II; พหูพจน์: -en']),
 M('die Aufgaben, die noch erledigt werden müssen = die noch ___ Aufgaben','zu + Partizip I','งานที่ยังต้องทำให้เสร็จ',['zu erledigenden','erledigten','zu erledigende','erledigenden'],['müssen … werden → zu + Partizip I; Plural: -en.','ต้อง … → zu + Partizip I; พหูพจน์: -en']),
 O('Wir|besuchen|das|vor kurzem|eröffnete|Museum','พวกเราไปชมพิพิธภัณฑ์ที่เพิ่งเปิดไม่นาน',['Artikel + Erweiterung + Partizip + Nomen: das vor kurzem eröffnete Museum.','คำนำหน้านาม + ส่วนขยาย + Partizip + คำนาม'],['besuchen','eröffnete'])
]});

/* ---- 3. Subjektive Modalverben ---- */
topic({id:'modalsubj', level:'C1', de:'Modalverben: subjektive Bedeutung', th:'Modalverb แสดงการคาดเดาและข่าวลือ', desc:'Er soll reich sein. · Sie muss zu Hause sein.',
learn:()=>`
${LEAD('Modalverben können auch zeigen, <b>wie sicher</b> der Sprecher ist oder <b>woher</b> er die Information hat.','Modalverb ยังใช้บอกได้ว่าผู้พูด<b>มั่นใจแค่ไหน</b> หรือได้ข้อมูล<b>มาจากไหน</b>')}
${TBL(['Modalverb','Bedeutung','ภาษาไทย','Beispiel'],[
 ['muss','_fast sicher (ca. 90 %)','_ต้อง … แน่ ๆ','Er <b>muss</b> zu Hause sein.'],['dürfte','_wahrscheinlich','_คงจะ','Sie <b>dürfte</b> schon da sein.'],
 ['kann / könnte','_möglich','_อาจจะ','Das <b>kann</b> stimmen.'],['soll','!andere sagen es (Gerücht)','_ได้ยินมาว่า / มีรายงานว่า','Er <b>soll</b> sehr reich sein.'],
 ['will','!er/sie selbst behauptet es','_อ้างว่า','Er <b>will</b> nichts gesehen haben.'],['mag','_Zugeständnis','_อาจจะ … ก็จริง (แต่)','Das <b>mag</b> sein, aber …']])}
${P('Vergangenheit: Modalverb + <b>Partizip II + haben/sein</b>: Sie soll in Japan gelebt haben. Der Täter muss durch das Fenster geflohen sein.','อดีต: Modalverb + <b>Partizip II + haben/sein</b>')}
${TIP('Achtung: <b>soll</b> = die Information kommt von anderen. <b>will</b> = die Person sagt es über sich selbst, und der Sprecher zweifelt.','ระวัง: <b>soll</b> = คนอื่นพูด, <b>will</b> = เจ้าตัวอ้างเอง และผู้พูดไม่ค่อยเชื่อ')}`,
pool:[
 M('Das Licht ist an. Er ___ zu Hause sein.','Ich bin mir sicher.','ไฟเปิดอยู่ เขาต้องอยู่บ้านแน่ ๆ',['muss','soll','will','darf'],['fast sicher: muss.','มั่นใจมาก: muss']),
 M('Der Schauspieler ___ sehr reich sein.','Man sagt es.','ได้ยินมาว่านักแสดงคนนั้นรวยมาก',['soll','will','muss','darf'],['Gerücht / Hörensagen: soll.','ข่าวลือ: soll']),
 M('Er ___ das Geld nicht genommen haben.','Er behauptet es selbst.','เขาอ้างว่าเขาไม่ได้เอาเงินไป',['will','soll','muss','dürfte'],['eigene Behauptung: will.','เจ้าตัวอ้าง: will']),
 M('Es ist schon 20 Uhr. Sie ___ jetzt zu Hause sein.','wahrscheinlich','สองทุ่มแล้ว ตอนนี้เธอคงอยู่บ้านแล้ว',['dürfte','soll','will','muss'],['wahrscheinlich: dürfte.','น่าจะ: dürfte']),
 M('Das ___ stimmen, aber ich bin nicht sicher.','möglich','อาจจะจริง แต่ฉันไม่แน่ใจ',['kann','muss','will','soll'],['möglich: kann / könnte.','เป็นไปได้: kann']),
 M('Was bedeutet: „Sie soll in Japan gelebt haben.“?','soll','ได้ยินมาว่าเธอเคยอาศัยอยู่ญี่ปุ่น',['Man sagt, dass sie in Japan gelebt hat.','Sie behauptet, dass sie in Japan gelebt hat.','Sie musste in Japan leben.','Es ist sicher, dass sie in Japan gelebt hat.'],['soll = andere sagen es.','soll = คนอื่นบอกมา']),
 M('Was bedeutet: „Er will den Unfall gesehen haben.“?','will','เขาอ้างว่าเห็นอุบัติเหตุ',['Er behauptet, dass er den Unfall gesehen hat.','Man sagt, dass er den Unfall gesehen hat.','Er möchte den Unfall sehen.','Er hat den Unfall sicher gesehen.'],['will = er behauptet es selbst.','will = เจ้าตัวอ้างเอง']),
 M('Der Täter ___ durch das Fenster geflohen sein.','Die Polizei ist sich fast sicher.','คนร้ายต้องหนีออกทางหน้าต่างแน่ ๆ',['muss','will','soll','mag'],['fast sicher: muss + Partizip II + sein.','มั่นใจมาก: muss … geflohen sein']),
 M('Er ___ zwar Recht haben, aber sein Ton war unhöflich.','Zugeständnis','เขาอาจจะพูดถูก แต่ท่าทีของเขาไม่สุภาพ',['mag','muss','will','soll'],['Zugeständnis: mag … zwar, aber.','ยอมรับบางส่วน: mag … zwar, aber']),
 M('Sie ist nicht ans Telefon gegangen. Sie ___ schon geschlafen haben.','wahrscheinlich','เธอไม่รับโทรศัพท์ คงจะหลับไปแล้ว',['dürfte','will','soll','mag'],['wahrscheinlich: dürfte + Partizip II + haben.','น่าจะ: dürfte … geschlafen haben']),
 O(['Der Minister|soll|von dem Plan|gewusst|haben','Von dem Plan|soll|der Minister|gewusst|haben'],'มีรายงานว่ารัฐมนตรีรู้เรื่องแผนนี้',['soll auf Position 2, gewusst haben am Ende.','soll ตำแหน่ง 2, gewusst haben ท้ายประโยค'],['soll','haben'])
]});

/* ---- 4. Funktionsverbgefüge ---- */
topic({id:'fvg', level:'C1', de:'Nomen-Verb-Verbindungen', th:'สำนวนคำนาม + กริยา (Funktionsverbgefüge)', desc:'eine Entscheidung treffen · zur Verfügung stehen',
learn:()=>`
${LEAD('In Nomen-Verb-Verbindungen trägt das <b>Nomen</b> die Bedeutung, das Verb hat wenig eigene Bedeutung. Sie sind typisch für formelle Sprache und müssen als feste Ausdrücke gelernt werden.','ในสำนวนแบบนี้ <b>คำนาม</b>เป็นตัวบอกความหมาย ส่วนกริยาแทบไม่มีความหมายของตัวเอง พบมากในภาษาทางการ ต้องจำเป็นชุด')}
${TBL(['Ausdruck','Bedeutung','ภาษาไทย'],[
 ['eine Entscheidung treffen','entscheiden','_ตัดสินใจ'],['in Kraft treten','gültig werden','_มีผลบังคับใช้'],['zur Verfügung stehen / stellen','verfügbar sein / bereitstellen','_พร้อมให้ใช้ / จัดให้'],
 ['Rücksicht nehmen auf','berücksichtigen','_เกรงใจ / คำนึงถึง'],['zum Ausdruck bringen','ausdrücken','_แสดงออก'],['in Frage kommen','möglich sein','_เป็นไปได้ / เข้าข่าย'],
 ['Kritik üben an','kritisieren','_วิจารณ์'],['einen Antrag stellen','beantragen','_ยื่นคำร้อง'],['Maßnahmen ergreifen','handeln','_ดำเนินมาตรการ'],['eine Rolle spielen','wichtig sein','_มีบทบาท / สำคัญ']])}
${TIP('Lernen Sie immer den ganzen Ausdruck mit Präposition und Artikel: <b>zur</b> Verfügung, <b>zum</b> Ausdruck, <b>in</b> Kraft.','ให้จำทั้งชุดพร้อมบุพบทและคำนำหน้านาม: <b>zur</b> Verfügung, <b>zum</b> Ausdruck, <b>in</b> Kraft')}`,
pool:[
 M('Wir müssen bis morgen eine Entscheidung ___.','entscheiden','พวกเราต้องตัดสินใจภายในพรุ่งนี้',['treffen','machen','nehmen','geben'],['eine Entscheidung treffen.','eine Entscheidung treffen']),
 M('Das neue Gesetz tritt im Januar in ___.','gültig werden','กฎหมายใหม่มีผลบังคับใช้ในเดือนมกราคม',['Kraft','Geltung','Wirkung','Macht'],['in Kraft treten.','in Kraft treten']),
 M('Der Raum steht allen Studierenden zur ___.','verfügbar sein','ห้องนี้เปิดให้นักศึกษาทุกคนใช้',['Verfügung','Benutzung','Hilfe','Nutzung'],['zur Verfügung stehen.','zur Verfügung stehen']),
 M('Bitte nehmen Sie ___ auf die anderen Gäste.','berücksichtigen','กรุณาเกรงใจแขกคนอื่นด้วย',['Rücksicht','Achtung','Vorsicht','Sorge'],['Rücksicht nehmen auf + Akkusativ.','Rücksicht nehmen auf + Akk.']),
 M('Er hat seine Dankbarkeit zum ___ gebracht.','ausdrücken','เขาแสดงความขอบคุณออกมา',['Ausdruck','Sprache','Wort','Kenntnis'],['zum Ausdruck bringen.','zum Ausdruck bringen']),
 M('Diese Lösung kommt für uns nicht in ___.','nicht möglich sein','วิธีนี้ไม่ใช่ทางเลือกสำหรับพวกเรา',['Frage','Antwort','Rede','Ordnung'],['in Frage kommen.','in Frage kommen']),
 M('Die Opposition übt scharfe ___ an der Regierung.','kritisieren','ฝ่ายค้านวิจารณ์รัฐบาลอย่างรุนแรง',['Kritik','Meinung','Klage','Kontrolle'],['Kritik üben an + Dativ.','Kritik üben an + Dat.']),
 M('Sie hat einen Antrag auf ein Stipendium ___.','beantragen','เธอยื่นคำร้องขอทุนการศึกษา',['gestellt','gemacht','gegeben','gelegt'],['einen Antrag stellen.','einen Antrag stellen']),
 M('Welches Verb entspricht „zur Verfügung stellen“?','Bedeutung','จัดหาให้',['bereitstellen','verfügen','stellen','verstellen'],['zur Verfügung stellen = bereitstellen.','zur Verfügung stellen = จัดหาให้']),
 M('Die Regierung hat neue Maßnahmen ___.','handeln','รัฐบาลดำเนินมาตรการใหม่',['ergriffen','gemacht','genommen','gezogen'],['Maßnahmen ergreifen.','Maßnahmen ergreifen']),
 M('Geld spielt für ihn keine ___.','nicht wichtig sein','สำหรับเขาเงินไม่สำคัญ',['Rolle','Bedeutung','Frage','Sache'],['eine Rolle spielen.','eine Rolle spielen'])
]});

/* ---- 5. Modalpartikeln ---- */
topic({id:'modalpartikeln', level:'C1', de:'Modalpartikeln', th:'คำเสริมอารมณ์ในภาษาพูด', desc:'doch, ja, mal, denn, halt, wohl …',
learn:()=>`
${LEAD('Modalpartikeln ändern nicht den Inhalt, sondern den <b>Ton</b>: freundlich, überrascht, ungeduldig, resigniert. Sie stehen meist im Mittelfeld und sind unbetont.','Modalpartikeln ไม่เปลี่ยนเนื้อหา แต่เปลี่ยน<b>น้ำเสียงและอารมณ์</b> คล้ายคำลงท้ายภาษาไทย เช่น นะ สิ ล่ะ นี่ หรอก')}
${TBL(['Partikel','Funktion','ภาษาไทย (ประมาณ)','Beispiel'],[
 ['doch','_freundliche Aufforderung; Erinnerung','_สิ / ก็ … อยู่แล้วนี่','Komm doch mit! Du weißt doch …'],
 ['ja','_Bekanntes; Überraschung','_นี่ / … จริง ๆ','Das ist ja toll!'],
 ['mal','_Bitte weniger direkt','_หน่อย','Komm mal her!'],
 ['denn','_interessierte Frage','_ล่ะ','Wie heißt du denn?'],
 ['halt / eben','_nicht zu ändern','_ก็ … นั่นแหละ','Das ist halt so.'],
 ['wohl','_Vermutung','_คงจะ','Er ist wohl krank.'],
 ['schon','_beruhigen','_หรอก / แน่','Das wird schon klappen.'],
 ['etwa','_überraschte Frage','_หรือ … เหรอ','Hast du etwa keine Zeit?'],
 ['bloß / nur','_Warnung; Wunsch','_เด็ดขาด / ก็ดีสิ','Mach das bloß nicht!']])}
${TIP('denn und etwa stehen nur in Fragen, ja nicht in Fragen. mal und doch stehen oft in Aufforderungen.','denn และ etwa ใช้ในคำถามเท่านั้น ja ไม่ใช้ในคำถาม ส่วน mal และ doch มักใช้ในประโยคขอร้อง')}`,
pool:[
 M('Wie heißt du ___?','freundliche Frage','เธอชื่ออะไรล่ะ',['denn','ja','eben','mal'],['denn macht Fragen freundlich / interessiert.','denn ทำให้คำถามฟังเป็นกันเอง']),
 M('Komm ___ her!','Bitte, weniger direkt','มานี่หน่อย',['mal','denn','wohl','etwa'],['mal schwächt Aufforderungen ab.','mal ทำให้คำสั่งนุ่มลง']),
 M('Das Wetter ist heute ___ schön!','Überraschung','วันนี้อากาศดีจริง ๆ เลย',['ja','denn','mal','etwa'],['ja drückt Überraschung aus (Aussagesatz).','ja แสดงความประหลาดใจ']),
 M('Er ist nicht gekommen. Er ist ___ krank.','Vermutung','เขาไม่มา คงจะป่วย',['wohl','denn','mal','etwa'],['wohl = Vermutung.','wohl = คงจะ']),
 M('Welche Funktion hat „doch“ in: „Du weißt doch, dass ich keine Zeit habe!“?','doch','เธอก็รู้อยู่แล้วนี่ว่าฉันไม่มีเวลา',['an etwas Bekanntes erinnern (mit leichtem Vorwurf)','eine Frage freundlicher machen','eine Vermutung ausdrücken','Überraschung über etwas Neues'],['doch: Der Hörer sollte es schon wissen.','doch: ผู้ฟังน่าจะรู้อยู่แล้ว']),
 M('Welche Funktion hat „halt“ in: „Das ist halt so.“?','halt','มันก็เป็นอย่างนี้แหละ',['Man kann es nicht ändern.','Eine Bitte höflicher machen.','Eine Frage interessierter machen.','Eine starke Warnung.'],['halt / eben = Resignation.','halt / eben = เปลี่ยนแปลงไม่ได้']),
 M('Welche Funktion hat „bloß“ in: „Vergiss bloß nicht den Schlüssel!“?','bloß','อย่าลืมกุญแจเด็ดขาดนะ',['Warnung','Vermutung','Überraschung','freundliche Frage'],['bloß / nur in Aufforderungen = Warnung.','bloß ในประโยคคำสั่ง = เตือน']),
 M('Das wird ___ klappen, keine Sorge.','beruhigen','ต้องสำเร็จแน่ ไม่ต้องห่วง',['schon','denn','etwa','mal'],['schon = beruhigen.','schon = ปลอบใจ']),
 M('Hast du ___ keine Zeit?','überraschte Frage','นี่เธอไม่มีเวลาหรอกเหรอ',['etwa','ja','eben','schon'],['etwa = überraschte (oft negative) Frage.','etwa = คำถามด้วยความแปลกใจ']),
 M('Welche Funktion hat „ja“ in: „Sie wissen ja, wie das ist.“?','ja','คุณก็รู้อยู่แล้วว่ามันเป็นยังไง',['Der Sprecher erwartet, dass der Hörer es schon weiß.','Der Sprecher stellt eine Frage.','Der Sprecher warnt.','Der Sprecher ist unsicher.'],['ja = gemeinsames Wissen.','ja = เรื่องที่ทั้งสองฝ่ายรู้อยู่แล้ว']),
 M('Wenn ich ___ mehr Zeit hätte!','Wunsch','ถ้าฉันมีเวลามากกว่านี้ก็ดีสิ',['nur','denn','mal','wohl'],['nur / bloß im Wunschsatz.','nur / bloß ในประโยคแสดงความปรารถนา'])
]});

/* ---- 6. Konnektoren C1 ---- */
topic({id:'konnektorenc1', level:'C1', de:'Konnektoren C1', th:'คำเชื่อมระดับ C1', desc:'zumal, wohingegen, es sei denn, geschweige denn …',
learn:()=>`
${LEAD('Auf C1-Niveau braucht man präzise Konnektoren für Argumentation und Textzusammenhang.','ระดับ C1 ต้องใช้คำเชื่อมที่แม่นยำ สำหรับการให้เหตุผลและเชื่อมโยงเนื้อหา')}
${TBL(['Konnektor','Bedeutung','ภาษาไทย','Verb'],[
 ['zumal','_zusätzlicher Grund','_ยิ่งไปกว่านั้น เพราะ','!Nebensatz · am Ende'],['wohingegen / während','_Gegensatz','_ในขณะที่ / ส่วน','!Nebensatz · am Ende'],
 ['sofern / falls','_Bedingung','_หาก','!Nebensatz · am Ende'],['dadurch, dass','_Mittel / Grund','_ด้วยการที่ / เพราะ','!Nebensatz · am Ende'],
 ['es sei denn','_Ausnahme','_เว้นแต่','_Hauptsatz (Position 2)'],['geschweige denn','_noch weniger','_ไม่ต้องพูดถึง','_ohne Verb · ไม่ต้องมีกริยา'],
 ['infolgedessen / folglich','_Folge','_ด้วยเหตุนี้ / ดังนั้น','_Position 1 → Verb Position 2'],['dennoch / nichtsdestotrotz','_Gegengrund','_ถึงกระนั้น','_Position 1 → Verb Position 2']])}
${EXS(ex('Ich komme mit, es sei denn, es regnet.','ฉันจะไปด้วย เว้นแต่ฝนจะตก'), ex('Er spricht kaum Englisch, geschweige denn Chinesisch.','เขาแทบพูดภาษาอังกฤษไม่ได้ ไม่ต้องพูดถึงภาษาจีน'))}`,
pool:[
 M('Ich komme morgen, ___ es regnet.','Ausnahme','พรุ่งนี้ฉันจะมา เว้นแต่ฝนจะตก',['es sei denn','zumal','sofern','folglich'],['Ausnahme: es sei denn.','ข้อยกเว้น: es sei denn']),
 M('Er spricht kaum Englisch, ___ Chinesisch.','noch weniger','เขาแทบพูดภาษาอังกฤษไม่ได้ ไม่ต้องพูดถึงภาษาจีน',['geschweige denn','es sei denn','zumal','wohingegen'],['geschweige denn = noch weniger.','geschweige denn = ไม่ต้องพูดถึง']),
 M('Ich nehme das Angebot nicht an, ___ es sehr schlecht bezahlt ist.','zusätzlicher Grund','ฉันไม่รับข้อเสนอ ยิ่งไปกว่านั้นค่าตอบแทนก็ต่ำมาก',['zumal','geschweige denn','es sei denn','wohingegen'],['zusätzlicher Grund: zumal.','เหตุผลเพิ่มเติม: zumal']),
 M('Mein Bruder ist sehr ordentlich, ___ ich eher chaotisch bin.','Gegensatz','พี่ชายฉันเป็นคนเป็นระเบียบ ส่วนฉันค่อนข้างยุ่งเหยิง',['wohingegen','zumal','sofern','folglich'],['Gegensatz: wohingegen.','ตรงกันข้าม: wohingegen']),
 M('Die Firma machte Verluste. ___ wurden 200 Stellen gestrichen.','Folge','บริษัทขาดทุน ด้วยเหตุนี้จึงตัดตำแหน่งงาน 200 ตำแหน่ง',['Infolgedessen','Zumal','Wohingegen','Sofern'],['Folge: infolgedessen + Verb auf Position 2.','ผลลัพธ์: infolgedessen + กริยาตำแหน่ง 2']),
 M('Die Kritik war berechtigt. ___ hat er sich nicht entschuldigt.','Gegengrund','คำวิจารณ์สมเหตุสมผล ถึงกระนั้นเขาก็ไม่ขอโทษ',['Dennoch','Folglich','Zumal','Sofern'],['Gegengrund: dennoch.','ถึงกระนั้น: dennoch']),
 M('___ Sie Fragen haben, wenden Sie sich bitte an uns.','Bedingung','หากคุณมีคำถาม โปรดติดต่อเรา',['Sofern','Zumal','Wohingegen','Geschweige denn'],['Bedingung: sofern.','เงื่อนไข: sofern']),
 M('Das Projekt war erfolgreich, ___ alle gut zusammengearbeitet haben.','Grund / Mittel','โครงการสำเร็จเพราะทุกคนร่วมมือกันดี',['dadurch dass','geschweige denn','es sei denn','wohingegen'],['dadurch, dass = Mittel / Grund.','dadurch, dass = ด้วยการที่']),
 M('Welcher Satz ist richtig?','es sei denn','ฉันจะช่วยเธอ เว้นแต่ฉันจะป่วย',['Ich helfe dir, es sei denn, ich bin krank.','Ich helfe dir, es sei denn, ich krank bin.','Ich helfe dir, es sei denn ich bin krank sein.'],['es sei denn + Hauptsatz (Verb auf Position 2).','es sei denn + ประโยคหลัก (กริยาตำแหน่ง 2)']),
 O(['Es|gab|keinen Zug|,|folglich|kamen|wir|zu spät','Es|gab|keinen Zug|,|wir|kamen|folglich|zu spät'],'ไม่มีรถไฟ ดังนั้นพวกเราจึงมาสาย',['folglich auf Position 1 → Verb auf Position 2 (oder im Mittelfeld).','folglich ตำแหน่ง 1 → กริยาตำแหน่ง 2'],['gab','kamen'])
]});

/* ---- 7. als ob ---- */
topic({id:'alsob', level:'C1', de:'Irreale Vergleichssätze: als ob', th:'ประโยคเปรียบเทียบสิ่งที่ไม่จริง', desc:'Er tut so, als ob er nichts wüsste.',
learn:()=>`
${LEAD('Mit <b>als ob / als wenn / als</b> vergleicht man mit einer Situation, die <b>nicht</b> real ist. Man benutzt den Konjunktiv II.','<b>als ob / als</b> ใช้เปรียบเทียบกับสถานการณ์ที่<b>ไม่จริง</b> เทียบได้กับ „ราวกับว่า“ ใช้ Konjunktiv II')}
${TBL(['Form','Verbposition','Beispiel'],[
 ['als ob / als wenn','!Verb am Ende','Er tut so, als ob er nichts <b>wüsste</b>.'],
 ['als','!Verb direkt nach als','Er tut so, als <b>wüsste</b> er nichts.'],
 ['Vergangenheit','_hätte / wäre + Partizip II','Er tut so, als ob er nichts gehört <b>hätte</b>.']])}
${TIP('Mit „als“ allein steht das Verb sofort danach: als <b>wäre</b> nichts passiert. Mit „als ob“ steht es am Ende: als ob nichts passiert <b>wäre</b>.','ถ้าใช้ als อย่างเดียว กริยาตามมาทันที แต่ถ้าใช้ als ob กริยาอยู่ท้ายสุด')}`,
pool:[
 M('Er tut so, als ob er krank ___.','sein','เขาทำเหมือนกับว่าป่วย',['wäre','war','würde','wären'],['als ob + Konjunktiv II am Ende: wäre.','als ob + Konjunktiv II ท้ายประโยค: wäre']),
 M('Sie tut so, als ___ sie mich nicht kennen.','würde + Infinitiv','เธอทำเหมือนกับว่าไม่รู้จักฉัน',['würde','wird','würden','werde'],['als + Verb sofort: würde … kennen.','als + กริยาตามมาทันที: würde']),
 M('Er sah aus, als ___ er die ganze Nacht nicht geschlafen.','Vergangenheit','เขาดูเหมือนกับไม่ได้นอนทั้งคืน',['hätte','hatte','hat','wäre'],['schlafen mit haben → hätte … geschlafen.','schlafen ใช้ haben → hätte']),
 M('Es sieht so aus, als ob es gleich regnen ___.','würde + Infinitiv','ดูเหมือนว่าฝนกำลังจะตก',['würde','würden','wäre','wurde'],['als ob … würde (am Ende).','als ob … würde (ท้ายประโยค)']),
 M('Welcher Satz ist richtig?','als + Verb','เขาพูดราวกับว่ารู้ทุกอย่าง',['Er redet, als wüsste er alles.','Er redet, als er alles wüsste.','Er redet, als ob wüsste er alles.','Er redet, als wüsste alles er.'],['als + Verb direkt danach.','als + กริยาตามมาทันที']),
 M('Du benimmst dich, als ob du allein auf der Welt ___.','sein · du','เธอทำตัวราวกับว่าอยู่คนเดียวในโลก',['wärst','wäre','bist','wärt'],['du → wärst.','du → wärst']),
 M('Sie lachte, als ___ sie den Witz verstanden.','Vergangenheit','เธอหัวเราะราวกับว่าเข้าใจมุก',['hätte','wäre','hat','würde'],['verstehen mit haben → hätte … verstanden.','verstehen ใช้ haben → hätte']),
 M('Mir ist, als ___ ich ihn schon einmal gesehen.','Vergangenheit','ฉันรู้สึกราวกับว่าเคยเห็นเขามาก่อน',['hätte','hat','wäre','würde'],['sehen mit haben → hätte … gesehen.','sehen ใช้ haben → hätte']),
 M('Der Hund bellte, als ___ ein Dieb im Haus.','sein','สุนัขเห่าราวกับว่ามีขโมยอยู่ในบ้าน',['wäre','würde','war','ist'],['als + wäre.','als + wäre']),
 O('Er|tut|so|,|als|ob|er|nichts|gehört|hätte','เขาทำเหมือนกับว่าไม่ได้ยินอะไรเลย',['als ob: hätte ganz am Ende.','als ob: hätte อยู่ท้ายสุด'],['tut','hätte'])
]});

/* ---- 8. Korrelate ---- */
topic({id:'korrelate', level:'C1', de:'Korrelate: es, darauf, davon …', th:'คำที่ชี้ไปยังอนุประโยค', desc:'Ich freue mich darauf, dass …',
learn:()=>`
${LEAD('Ein <b>Korrelat</b> im Hauptsatz zeigt auf den folgenden dass-Satz oder Infinitivsatz: <b>es</b> oder <b>da(r) + Präposition</b>.','<b>Korrelat</b> คือคำในประโยคหลักที่ชี้ไปยังอนุประโยค dass หรือ zu + Infinitiv ที่ตามมา ได้แก่ <b>es</b> หรือ <b>da(r) + บุพบท</b>')}
${TBL(['Typ','Beispiel','ภาษาไทย'],[
 ['es','Es freut mich, dass du kommst.','_ฉันดีใจที่เธอมา'],['es','Ich finde es wichtig, dass alle mitmachen.','_ฉันคิดว่าสำคัญที่ทุกคนจะมีส่วนร่วม'],
 ['da(r) + Präp.','Ich freue mich <b>darauf</b>, dass du kommst. (sich freuen auf)','_ฉันรอคอยที่เธอจะมา'],
 ['da(r) + Präp.','Es hängt <b>davon</b> ab, ob wir Zeit haben. (abhängen von)','_ขึ้นอยู่กับว่าพวกเรามีเวลาไหม'],
 ['da(r) + Präp.','Denk <b>daran</b>, die Tür abzuschließen. (denken an)','_อย่าลืมล็อกประตู']])}
${TIP('Steht der Nebensatz am Anfang, fällt <b>es</b> weg: Dass du kommst, freut mich.','ถ้าอนุประโยคขึ้นต้นประโยค ให้ตัด <b>es</b> ออก: Dass du kommst, freut mich.')}
${TIP('Die Präposition kommt vom Verb: warten auf → dar<b>auf</b>, sich beschweren über → dar<b>über</b>, überzeugt sein von → da<b>von</b>.','บุพบทมาจากกริยา: warten auf → darauf, sich beschweren über → darüber')}`,
pool:[
 M('Ich freue mich ___, dass du mich besuchst.','sich freuen auf (Zukunft)','ฉันรอคอยที่เธอจะมาเยี่ยม',['darauf','dafür','daran','davon'],['sich freuen auf → darauf.','sich freuen auf → darauf']),
 M('Er hat sich ___ beschwert, dass das Essen kalt war.','sich beschweren über','เขาบ่นว่าอาหารเย็นชืด',['darüber','darauf','dafür','daran'],['sich beschweren über → darüber.','sich beschweren über → darüber']),
 M('Es hängt ___ ab, ob wir genug Geld haben.','abhängen von','ขึ้นอยู่กับว่าพวกเรามีเงินพอหรือไม่',['davon','darauf','dafür','daran'],['abhängen von → davon.','abhängen von → davon']),
 M('Denk bitte ___, die Tür abzuschließen.','denken an','อย่าลืมล็อกประตูนะ',['daran','darauf','davon','dafür'],['denken an → daran.','denken an → daran']),
 M('Ich finde ___ wichtig, dass alle mitmachen.','Korrelat','ฉันคิดว่าสำคัญที่ทุกคนจะมีส่วนร่วม',['es','ihn','sich','dafür'],['finden + es + Adjektiv + dass-Satz.','finden + es + คำคุณศัพท์ + dass']),
 M('Dass du kommst, freut ___ sehr.','Nebensatz am Anfang','ฉันดีใจมากที่เธอมา',['mich','es mich','mich es','sich'],['Nebensatz am Anfang → kein es.','อนุประโยคขึ้นต้น → ไม่ใช้ es']),
 M('Mir ist ___ egal, ob du mitkommst.','Korrelat','ฉันไม่สนว่าเธอจะไปด้วยหรือไม่',['es','sich','ihm','davon'],['Korrelat es vor dem ob-Satz.','Korrelat es ชี้ไปยังอนุประโยค ob']),
 M('Sie interessiert sich sehr ___, wie Sprachen entstehen.','sich interessieren für','เธอสนใจมากว่าภาษาเกิดขึ้นได้อย่างไร',['dafür','darauf','daran','davon'],['sich interessieren für → dafür.','sich interessieren für → dafür']),
 M('Wir sind ___ gewöhnt, früh aufzustehen.','gewöhnt sein an','พวกเราชินกับการตื่นเช้า',['daran','darauf','dafür','davon'],['gewöhnt sein an → daran.','gewöhnt sein an → daran']),
 M('Ich bin ___ überzeugt, dass das richtig ist.','überzeugt sein von','ฉันเชื่อมั่นว่านั่นถูกต้อง',['davon','darauf','daran','dafür'],['überzeugt sein von → davon.','überzeugt sein von → davon']),
 M('Er bat mich ___, ihm zu helfen.','bitten um','เขาขอให้ฉันช่วยเขา',['darum','darauf','dafür','daran'],['bitten um → darum.','bitten um → darum']),
 M('Welcher Satz ist richtig?','warten auf','ฉันรอให้เธอโทรมา',['Ich warte darauf, dass du anrufst.','Ich warte auf, dass du anrufst.','Ich warte auf das, dass du anrufst.','Ich warte worauf, dass du anrufst.'],['warten auf + Nebensatz → darauf, dass …','warten auf + อนุประโยค → darauf, dass …'])
]});
