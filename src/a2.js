
/* =====================================================================
   A2  (Menschen A2 · Schritte plus Neu 3–4 · Grammatik aktiv A2)
   ===================================================================== */

/* ---- 1. Präteritum: sein, haben, Modalverben ---- */
topic({id:'praetkurz', level:'A2', de:'Präteritum: war, hatte, konnte', th:'อดีตของ sein, haben, Modalverben', desc:'ich war, ich hatte, ich konnte …',
learn:()=>`
${LEAD('Bei <b>sein</b>, <b>haben</b> und den <b>Modalverben</b> benutzt man auch beim Sprechen meistens das Präteritum: Ich war krank. Ich hatte keine Zeit. Ich konnte nicht kommen.',
'เวลาเล่าเรื่องในอดีต <b>sein</b>, <b>haben</b> และ <b>Modalverben</b> นิยมใช้รูป Präteritum แม้ในภาษาพูด ส่วนกริยาอื่นมักใช้ Perfekt')}
${TBL(['','sein','haben','können','müssen','wollen','dürfen'],[
 ['ich','!war','!hatte','!konnte','!musste','!wollte','!durfte'],['du','warst','hattest','konntest','musstest','wolltest','durftest'],
 ['er/sie/es','!war','!hatte','!konnte','!musste','!wollte','!durfte'],['wir','waren','hatten','konnten','mussten','wollten','durften'],
 ['ihr','wart','hattet','konntet','musstet','wolltet','durftet'],['sie/Sie','waren','hatten','konnten','mussten','wollten','durften']])}
${UL([['ich und er/sie/es haben dieselbe Form: ich war, er war.','ich และ er/sie/es ใช้รูปเดียวกัน: ich war, er war'],
 ['Modalverben: <b>kein Umlaut</b> + -te: können → konnte, müssen → musste, dürfen → durfte.','Modalverben: <b>ตัดเครื่องหมาย Umlaut</b> แล้วเติม -te'],
 ['möchten hat kein Präteritum → man benutzt <b>wollte</b>.','möchten ไม่มีรูปอดีต ใช้ <b>wollte</b> แทน']])}
${TIP('es gibt → <b>es gab</b>: Früher gab es hier kein Kino.','es gibt (มี) → <b>es gab</b> (เคยมี)')}`,
pool:[
 W('Gestern ___ ich krank.','sein','เมื่อวานฉันป่วย','war',['sein: ich war.','sein ในอดีต: ich war']),
 W('Wo ___ du am Wochenende?','sein','สุดสัปดาห์ที่แล้วเธออยู่ที่ไหน','warst',['sein: du warst.','sein ในอดีต: du warst']),
 W('Wir ___ keine Zeit.','haben','พวกเราไม่มีเวลา (ตอนนั้น)','hatten',['haben: wir hatten.','haben ในอดีต: wir hatten']),
 W('___ ihr Hunger?','haben','พวกเธอหิวไหม (ตอนนั้น)','hattet',['haben: ihr hattet.','haben ในอดีต: ihr hattet']),
 W('Als Kind ___ ich nicht schwimmen.','können','ตอนเด็ก ๆ ฉันว่ายน้ำไม่เป็น','konnte',['können → konnte (ohne Umlaut + -te).','können → konnte (ตัด Umlaut + -te)']),
 W('Er ___ gestern lange arbeiten.','müssen','เมื่อวานเขาต้องทำงานดึก','musste',['müssen → musste.','müssen → musste']),
 W('Sie ___ Ärztin werden.','wollen · sie = เธอ','เธออยากเป็นหมอ (ในอดีต)','wollte',['wollen → wollte.','wollen → wollte']),
 W('Früher ___ wir abends nicht fernsehen.','dürfen','สมัยก่อนพวกเราไม่ได้รับอนุญาตให้ดูทีวีตอนเย็น','durften',['dürfen → durften (wir).','dürfen → durften']),
 W('Das Wetter ___ wunderbar.','sein','อากาศดีมาก (ในอดีต)','war',['sein: es war.','sein: es war']),
 W('Du ___ recht.','haben','เธอพูดถูก (ตอนนั้น)','hattest',['haben: du hattest.','haben: du hattest']),
 M('Früher ___ es hier kein Kino.','es gibt','สมัยก่อนที่นี่ไม่มีโรงหนัง',['gab','gibt','gebt','gegeben'],['es gibt → es gab.','es gibt → es gab']),
 M('Ich ___ eigentlich ins Kino gehen, aber ich war zu müde.','möchten (Vergangenheit)','จริง ๆ ฉันอยากไปดูหนัง แต่เหนื่อยเกินไป',['wollte','möchtete','mochte','möchte'],['möchten → Präteritum: wollte.','möchten ในอดีตใช้ wollte'])
]});

/* ---- 2. Wechselpräpositionen ---- */
topic({id:'wechselpraep', level:'A2', de:'Wechselpräpositionen', th:'บุพบทที่ใช้ได้ทั้ง Dativ และ Akkusativ', desc:'Wo? + Dativ · Wohin? + Akkusativ',
learn:()=>`
${LEAD('Neun Präpositionen stehen mit Dativ <b>oder</b> Akkusativ: <b>in, an, auf, über, unter, vor, hinter, neben, zwischen</b>. Die Frage entscheidet: <b>Wo?</b> → Dativ, <b>Wohin?</b> → Akkusativ.',
'บุพบท 9 ตัวนี้ใช้ได้ทั้ง Dativ และ Akkusativ ให้ดูจากคำถาม: <b>Wo?</b> (อยู่ที่ไหน ไม่มีการเคลื่อนที่) → Dativ, <b>Wohin?</b> (ไปที่ไหน มีทิศทาง) → Akkusativ')}
${TBL(['Frage','Kasus','Verben','Beispiel'],[
 ['Wo?<br><small class="muted">อยู่ที่ไหน</small>','!Dativ','liegen, stehen, hängen, sitzen, sein','Das Buch liegt auf <b>dem</b> Tisch.'],
 ['Wohin?<br><small class="muted">ไปที่ไหน</small>','!Akkusativ','legen, stellen, hängen, setzen, gehen','Ich lege das Buch auf <b>den</b> Tisch.']])}
${EXS(ex('Die Kinder sind in der Schule.','เด็ก ๆ อยู่ที่โรงเรียน (Wo? → Dativ)'), ex('Die Kinder gehen in die Schule.','เด็ก ๆ ไปโรงเรียน (Wohin? → Akkusativ)'))}
${TIP('Kurzformen: in dem = <b>im</b>, in das = <b>ins</b>, an dem = <b>am</b>, an das = <b>ans</b>.','คำย่อ: in dem = <b>im</b>, in das = <b>ins</b>, an dem = <b>am</b>, an das = <b>ans</b>')}`,
pool:[
 M('Das Buch liegt auf ___ Tisch.','der Tisch · Wo?','หนังสืออยู่บนโต๊ะ',['dem','den','der','das'],['Wo? (liegen) → Dativ: dem Tisch.','ถาม Wo? → Dativ: dem']),
 M('Ich lege das Buch auf ___ Tisch.','der Tisch · Wohin?','ฉันวางหนังสือลงบนโต๊ะ',['den','dem','der','das'],['Wohin? (legen) → Akkusativ: den Tisch.','ถาม Wohin? → Akkusativ: den']),
 M('Wir gehen heute in ___ Kino.','das Kino','วันนี้พวกเราไปโรงหนัง',['das','dem','den','der'],['Wohin? → Akkusativ: in das (= ins) Kino.','Wohin? → Akkusativ: ins Kino']),
 M('Die Kinder sind in ___ Schule.','die Schule','เด็ก ๆ อยู่ที่โรงเรียน',['der','die','dem','den'],['Wo? → Dativ feminin: der.','Wo? → Dativ เพศหญิง: der']),
 M('Das Bild hängt an ___ Wand.','die Wand · Wo?','รูปแขวนอยู่บนผนัง',['der','die','dem','den'],['Wo? → Dativ: an der Wand.','Wo? → Dativ: an der Wand']),
 M('Er hängt das Bild an ___ Wand.','die Wand · Wohin?','เขาแขวนรูปบนผนัง',['die','der','dem','den'],['Wohin? → Akkusativ: an die Wand.','Wohin? → Akkusativ: an die Wand']),
 M('Die Katze schläft unter ___ Bett.','das Bett','แมวนอนอยู่ใต้เตียง',['dem','das','den','der'],['Wo? → Dativ: unter dem Bett.','Wo? → Dativ: unter dem Bett']),
 M('Stell die Flasche in ___ Kühlschrank!','der Kühlschrank','เอาขวดใส่ตู้เย็นด้วย',['den','dem','der','das'],['stellen (Wohin?) → Akkusativ: den.','stellen (Wohin?) → Akkusativ: den']),
 M('Das Auto steht vor ___ Haus.','das Haus','รถจอดอยู่หน้าบ้าน',['dem','das','den','der'],['Wo? → Dativ: vor dem Haus.','Wo? → Dativ: vor dem Haus']),
 M('Setz dich neben ___ Opa!','der Opa · Wohin?','นั่งข้าง ๆ คุณตาสิ',['den','dem','der','des'],['sich setzen (Wohin?) → Akkusativ.','sich setzen (Wohin?) → Akkusativ: den Opa']),
 M('Der Supermarkt ist zwischen ___ Bank und ___ Post.','die Bank · die Post','ซูเปอร์มาร์เก็ตอยู่ระหว่างธนาคารกับไปรษณีย์',['der … der','die … die','dem … dem','den … der'],['Wo? → Dativ: zwischen der Bank und der Post.','Wo? → Dativ: der … der']),
 M('Am Wochenende fahren wir an ___ Meer.','das Meer · Wohin?','สุดสัปดาห์พวกเราจะไปทะเล',['das','dem','den','der'],['Wohin? → Akkusativ: an das (= ans) Meer.','Wohin? → Akkusativ: ans Meer'])
]});

/* ---- 3. Dativ: Pronomen und Verben ---- */
topic({id:'dativverben', level:'A2', de:'Verben mit Dativ', th:'กริยาที่ใช้ Dativ และสรรพนาม mir, dir …', desc:'Das gefällt mir. Ich gebe es ihm.',
learn:()=>`
${LEAD('Einige Verben haben ein Dativobjekt: <b>helfen, danken, gefallen, gehören, schmecken, passen, gratulieren</b>. Die Personalpronomen im Dativ sind: mir, dir, ihm, ihr …',
'กริยาบางตัวใช้กรรมรูป Dativ เช่น <b>helfen</b> (ช่วย), <b>gefallen</b> (ถูกใจ), <b>gehören</b> (เป็นของ) และต้องใช้สรรพนามรูป Dativ: mir, dir, ihm, ihr …')}
${TBL(['Nominativ','Akkusativ','Dativ','ภาษาไทย'],[
 ['ich','mich','!mir','_ฉัน'],['du','dich','!dir','_เธอ'],['er','ihn','!ihm','_เขา'],['sie','sie','!ihr','_เธอ (ผู้หญิง)'],['es','es','!ihm','_มัน'],
 ['wir','uns','!uns','_พวกเรา'],['ihr','euch','!euch','_พวกเธอ'],['sie','sie','!ihnen','_พวกเขา'],['Sie','Sie','!Ihnen','_คุณ (สุภาพ)']])}
${H('Person im Dativ, Sache im Akkusativ','ผู้รับใช้ Dativ สิ่งของใช้ Akkusativ')}
${P('Bei <b>geben, schenken, zeigen, bringen, erklären</b>: Wer bekommt etwas? → Dativ. Was? → Akkusativ.','กริยา <b>geben, schenken, zeigen, bringen, erklären</b>: ผู้รับ → Dativ, สิ่งของ → Akkusativ')}
${EXS(ex('Ich schenke meiner Mutter Blumen.','ฉันให้ดอกไม้แก่แม่'), ex('Das Kleid gefällt mir.','ฉันชอบชุดนี้ (ชุดนี้ถูกใจฉัน)'))}
${TIP('Zwei Pronomen: Akkusativ <b>vor</b> Dativ: Ich gebe <b>es ihm</b>.','เมื่อมีสรรพนามสองตัว Akkusativ มาก่อน Dativ: Ich gebe <b>es ihm</b>.')}
${TIP('Achtung: Bei gefallen ist die Sache das Subjekt und die Person steht im Dativ: <b>Der Film</b> gefällt <b>mir</b>.','ระวัง: gefallen โครงสร้างกลับกับภาษาไทย สิ่งของเป็นประธาน คนเป็น Dativ: <b>Der Film</b> gefällt <b>mir</b> = ฉันชอบหนังเรื่องนี้')}`,
pool:[
 M('Kannst du ___ helfen?','ich','เธอช่วยฉันได้ไหม',['mir','mich','ich','mein'],['helfen + Dativ: ich → mir.','helfen + Dativ: ich → mir']),
 M('Der Pullover gefällt ___ sehr.','sie (เธอ)','เธอชอบเสื้อสเวตเตอร์ตัวนี้มาก',['ihr','sie','ihm','ihnen'],['gefallen + Dativ: sie → ihr.','gefallen + Dativ: sie → ihr']),
 M('Ich danke ___ für das Geschenk.','du','ขอบคุณเธอสำหรับของขวัญ',['dir','dich','du','dein'],['danken + Dativ: du → dir.','danken + Dativ: du → dir']),
 M('Das Auto gehört ___.','er','รถคันนี้เป็นของเขา',['ihm','ihn','er','ihr'],['gehören + Dativ: er → ihm.','gehören + Dativ: er → ihm']),
 M('Wie geht es ___, Frau Weber?','Sie (สุภาพ)','คุณเวเบอร์ สบายดีไหมคะ',['Ihnen','Sie','Ihr','ihnen'],['Wie geht es + Dativ: Sie → Ihnen.','Wie geht es + Dativ: Sie → Ihnen']),
 M('Schmeckt ___ die Suppe, Kinder?','ihr (พวกเธอ)','เด็ก ๆ ซุปอร่อยไหม',['euch','ihr','uns','euer'],['schmecken + Dativ: ihr → euch.','schmecken + Dativ: ihr → euch']),
 M('Ich gebe ___ das Buch.','er','ฉันให้หนังสือแก่เขา',['ihm','ihn','er','sein'],['Person im Dativ: ihm.','ผู้รับใช้ Dativ: ihm']),
 M('Kannst du ___ das Foto zeigen?','wir','เธอช่วยให้พวกเราดูรูปหน่อยได้ไหม',['uns','unser','wir','euch'],['zeigen: wem? → uns.','zeigen: ให้ใครดู → uns']),
 M('Die Schuhe passen ___ nicht.','ich','รองเท้าคู่นี้ใส่ไม่พอดีกับฉัน',['mir','mich','mein','ich'],['passen + Dativ: mir.','passen + Dativ: mir']),
 M('Ich schenke ___ Blumen.','sie (พวกเขา)','ฉันให้ดอกไม้แก่พวกเขา',['ihnen','sie','ihr','Ihnen'],['sie (Plural) → ihnen.','sie (พวกเขา) → ihnen']),
 M('Welcher Satz ist richtig?','ประโยคไหนถูกต้อง','ฉันให้มันแก่เขา',['Ich gebe es ihm.','Ich gebe ihm es.','Ich gebe ihn es.'],['Zwei Pronomen: Akkusativ vor Dativ.','สรรพนามสองตัว: Akkusativ มาก่อน Dativ']),
 M('Ich gratuliere ___ zum Geburtstag!','du','สุขสันต์วันเกิดนะ',['dir','dich','du','deine'],['gratulieren + Dativ: dir.','gratulieren + Dativ: dir'])
]});

/* ---- 4. Nebensätze ---- */
topic({id:'nebensaetze', level:'A2', de:'Nebensätze: weil, dass, wenn, ob', th:'อนุประโยค', desc:'กริยาไปอยู่ท้ายสุด',
learn:()=>`
${LEAD('In Nebensätzen mit <b>weil, dass, wenn, ob</b> steht das konjugierte Verb <b>am Ende</b>. Vor dem Nebensatz steht ein Komma.',
'ในอนุประโยคที่ขึ้นต้นด้วย <b>weil, dass, wenn, ob</b> กริยาที่ผันแล้วจะอยู่<b>ท้ายสุด</b> และมีจุลภาคคั่นหน้าอนุประโยค')}
${TBL(['Konnektor','Bedeutung','ภาษาไทย'],[
 ['weil','_Grund','_เพราะว่า'],['dass','_nach sagen, denken, wissen, hoffen …','_ว่า'],['wenn','_Bedingung / Zeit','_ถ้า / เมื่อ'],['ob','_indirekte Ja/Nein-Frage','_ว่า … หรือเปล่า']])}
${EXS(ex('Ich bleibe zu Hause, weil ich krank bin.','ฉันอยู่บ้านเพราะว่าฉันป่วย'), ex('Ich weiß nicht, ob er heute kommt.','ฉันไม่รู้ว่าวันนี้เขาจะมาหรือเปล่า'))}
${H('Nebensatz am Anfang','อนุประโยคอยู่หน้า')}
${P('Steht der Nebensatz zuerst, beginnt der Hauptsatz mit dem Verb: <b>Verb, Verb</b>.','ถ้าอนุประโยคขึ้นต้น ประโยคหลักจะเริ่มด้วยกริยาทันที เกิดรูปแบบ <b>กริยา , กริยา</b>')}
${EXS(ex('Wenn ich Zeit habe, komme ich.','ถ้าฉันมีเวลา ฉันจะมา'))}
${TIP('Im Thailändischen bleibt die Wortstellung nach „เพราะว่า“ gleich. Im Deutschen wandert das Verb ans Ende: weil ich krank <b>bin</b>.','ภาษาไทยหลัง „เพราะว่า“ เรียงคำเหมือนเดิม แต่ภาษาเยอรมันต้องย้ายกริยาไปท้าย: weil ich krank <b>bin</b>')}`,
pool:[
 O('Ich|bleibe|zu Hause|,|weil|ich|krank|bin','ฉันอยู่บ้านเพราะว่าป่วย',['weil: Verb (bin) am Ende.','weil: กริยา bin อยู่ท้ายสุด'],['bleibe','bin']),
 O('Ich|weiß|,|dass|du|Deutsch|lernst','ฉันรู้ว่าเธอเรียนภาษาเยอรมัน',['dass: Verb (lernst) am Ende.','dass: กริยา lernst อยู่ท้ายสุด'],['weiß','lernst']),
 O(['Wenn|ich|Zeit|habe|,|komme|ich','Ich|komme|,|wenn|ich|Zeit|habe'],'ถ้าฉันมีเวลา ฉันจะมา',['Nebensatz zuerst → Verb, Verb: habe, komme.','อนุประโยคขึ้นก่อน → กริยา , กริยา: habe, komme'],['habe','komme']),
 O('Ich|weiß|nicht|,|ob|er|heute|kommt','ฉันไม่รู้ว่าวันนี้เขาจะมาหรือเปล่า',['ob: Verb am Ende.','ob: กริยาอยู่ท้ายสุด'],['weiß','kommt']),
 O('Sie|lernt|Deutsch|,|weil|sie|in Berlin|studieren|möchte','เธอเรียนภาษาเยอรมันเพราะอยากเรียนต่อที่เบอร์ลิน',['Im Nebensatz steht das konjugierte Verb (möchte) ganz am Ende, nach dem Infinitiv.','ในอนุประโยค กริยาที่ผันแล้ว (möchte) อยู่ท้ายสุด หลังกริยารูปเต็ม'],['lernt','möchte']),
 M('Ich gehe nicht zur Party, ___ ich müde bin.','Grund · เหตุผล','ฉันไม่ไปปาร์ตี้เพราะเหนื่อย',['weil','dass','wenn','ob'],['Grund → weil.','บอกเหตุผล → weil']),
 M('Ich hoffe, ___ das Wetter morgen schön ist.','hoffen','ฉันหวังว่าพรุ่งนี้อากาศจะดี',['dass','weil','wenn','ob'],['hoffen, denken, glauben, wissen + dass.','hoffen, denken, glauben, wissen + dass']),
 M('___ es regnet, bleiben wir zu Hause.','Bedingung · เงื่อนไข','ถ้าฝนตก พวกเราจะอยู่บ้าน',['Wenn','Weil','Dass','Ob'],['Bedingung → wenn.','เงื่อนไข → wenn']),
 M('Weißt du, ___ der Supermarkt heute geöffnet ist?','Ja/Nein-Frage','เธอรู้ไหมว่าวันนี้ซูเปอร์มาร์เก็ตเปิดหรือเปล่า',['ob','dass','wenn','weil'],['indirekte Ja/Nein-Frage → ob.','คำถามแบบใช่/ไม่ใช่ทางอ้อม → ob']),
 M('Welcher Satz ist richtig?','ประโยคไหนถูกต้อง','ฉันเรียนภาษาเยอรมันเพราะอยากทำงานในเยอรมนี',['Ich lerne Deutsch, weil ich in Deutschland arbeiten will.','Ich lerne Deutsch, weil ich will in Deutschland arbeiten.','Ich lerne Deutsch, weil will ich in Deutschland arbeiten.'],['Nebensatz: konjugiertes Verb am Ende.','อนุประโยค: กริยาที่ผันแล้วอยู่ท้ายสุด']),
 M('Er sagt, dass er keine Zeit ___.','haben','เขาบอกว่าเขาไม่มีเวลา',['hat','haben','hast','habt'],['dass: Verb am Ende, er → hat.','dass: กริยาท้ายสุด er → hat']),
 M('Ruf mich an, ___ du in Bangkok bist!','Zeit / Bedingung','ถ้ามาถึงกรุงเทพฯ แล้วโทรหาฉันนะ',['wenn','ob','dass','weil'],['wenn = ถ้า / เมื่อ.','wenn = ถ้า / เมื่อ'])
]});

/* ---- 5. Komparativ & Superlativ ---- */
topic({id:'komparativ', level:'A2', de:'Komparativ und Superlativ', th:'การเปรียบเทียบ', desc:'größer als · am größten · so … wie',
learn:()=>`
${LEAD('<b>Komparativ</b>: Adjektiv + -er (+ als). <b>Superlativ</b>: am + Adjektiv + -sten.','<b>Komparativ</b> (กว่า): คำคุณศัพท์ + -er (+ als) <b>Superlativ</b> (ที่สุด): am + คำคุณศัพท์ + -sten')}
${TBL(['Grundform','Komparativ','Superlativ','ภาษาไทย'],[
 ['schnell','schneller','am schnellsten','_เร็ว'],['klein','kleiner','am kleinsten','_เล็ก'],['alt','!älter','!am ältesten','_เก่า / แก่'],['groß','!größer','!am größten','_ใหญ่ / สูง'],
 ['jung','!jünger','!am jüngsten','_อายุน้อย'],['teuer','teurer','am teuersten','_แพง'],['gut','!besser','!am besten','_ดี'],['viel','!mehr','!am meisten','_มาก'],
 ['gern','!lieber','!am liebsten','_ชอบ'],['hoch','!höher','!am höchsten','_สูง']])}
${UL([['Gleich: <b>so … wie</b> – Anna ist so groß wie Maria.','เท่ากัน: <b>so … wie</b>'],['Ungleich: <b>Komparativ + als</b> – Paul ist größer als Tim.','ไม่เท่ากัน: <b>Komparativ + als</b>']])}
${TIP('Kurze Adjektive mit a, o, u bekommen oft einen Umlaut: alt → älter, groß → größer, jung → jünger.','คำคุณศัพท์สั้น ๆ ที่มีสระ a, o, u มักเติม Umlaut: alt → älter')}
${TIP('Endet das Adjektiv auf -d, -t, -s, -ß, -z: am ältesten, am heißesten.','ถ้าลงท้ายด้วย -d, -t, -s, -ß, -z ให้เติม -esten: am ältesten')}`,
pool:[
 W('Berlin ist ___ als Hamburg.','groß · Komparativ','เบอร์ลินใหญ่กว่าฮัมบวร์ก','größer',['groß → größer (mit Umlaut).','groß → größer (เติม Umlaut)']),
 W('Mein Bruder ist ___ als ich.','alt · Komparativ','พี่ชายอายุมากกว่าฉัน','älter',['alt → älter.','alt → älter']),
 W('Ich trinke ___ Tee als Kaffee.','gern · Komparativ','ฉันชอบดื่มชามากกว่ากาแฟ','lieber',['gern → lieber → am liebsten.','gern → lieber (ไม่ปกติ)']),
 W('Thailändisches Essen schmeckt ___.','gut · Superlativ','อาหารไทยอร่อยที่สุด','am besten',['gut → besser → am besten.','gut → besser → am besten']),
 W('Im April ist es in Bangkok ___ als in Berlin.','heiß · Komparativ','เดือนเมษายนกรุงเทพฯ ร้อนกว่าเบอร์ลิน','heißer',['heiß → heißer.','heiß → heißer']),
 W('Wer läuft ___?','schnell · Superlativ','ใครวิ่งเร็วที่สุด','am schnellsten',['schnell → am schnellsten.','schnell → am schnellsten']),
 W('Ich habe ___ Zeit als du.','viel · Komparativ','ฉันมีเวลามากกว่าเธอ','mehr',['viel → mehr → am meisten.','viel → mehr']),
 W('Die Jacke ist ___ als der Mantel.','teuer · Komparativ','แจ็กเก็ตแพงกว่าเสื้อโค้ต','teurer',['teuer → teurer (e fällt weg).','teuer → teurer (ตัด e)']),
 M('Anna ist so groß ___ Maria.','Gleichheit','แอนนาสูงเท่ากับมาเรีย',['wie','als','wie als','dann'],['so … wie = gleich.','เท่ากัน: so … wie']),
 M('Paul ist größer ___ Tim.','Komparativ','พอลสูงกว่าทิม',['als','wie','so','dann'],['Komparativ + als.','Komparativ + als']),
 M('Der Mount Everest ist der ___ Berg der Welt.','hoch · Superlativ','เอเวอเรสต์เป็นภูเขาที่สูงที่สุดในโลก',['höchste','hohste','höheste','höchsten'],['hoch → am höchsten; vor dem Nomen: der höchste Berg.','hoch → am höchsten; หน้าคำนาม: der höchste Berg']),
 W('Meine Schwester ist ___ als ich.','jung · Komparativ','น้องสาวอายุน้อยกว่าฉัน','jünger',['jung → jünger.','jung → jünger'])
]});

/* ---- 6. Reflexive Verben ---- */
topic({id:'reflexiv', level:'A2', de:'Reflexive Verben', th:'กริยาที่ใช้กับสรรพนามสะท้อน', desc:'sich freuen, sich treffen …',
learn:()=>`
${LEAD('Reflexive Verben haben ein Reflexivpronomen: <b>sich freuen, sich waschen, sich treffen</b>. Das Pronomen bezieht sich auf das Subjekt.','กริยาบางตัวต้องมีสรรพนามสะท้อน (sich) ที่หมายถึงประธานเอง เช่น sich freuen (ดีใจ) ภาษาไทยไม่มีคำนี้ แต่ภาษาเยอรมันขาดไม่ได้')}
${TBL(['Pronomen','Reflexivpronomen','Beispiel'],[
 ['ich','!mich','Ich freue mich.'],['du','!dich','Du freust dich.'],['er/sie/es','!sich','Er freut sich.'],['wir','!uns','Wir freuen uns.'],['ihr','!euch','Ihr freut euch.'],['sie/Sie','!sich','Sie freuen sich.']])}
${TBL(['Verb','ภาษาไทย'],[['sich freuen auf / über','_รอคอย / ดีใจ'],['sich interessieren für','_สนใจ'],['sich treffen','_นัดพบกัน'],['sich beeilen','_รีบ'],
 ['sich ärgern über','_หงุดหงิด / โกรธ'],['sich erholen','_พักผ่อน'],['sich anziehen','_แต่งตัว'],['sich fühlen','_รู้สึก']])}
${TIP('Sie (höflich) → <b>sich</b> (klein): Setzen Sie sich bitte!','Sie (สุภาพ) → <b>sich</b> (ตัวเล็ก): Setzen Sie sich bitte!')}`,
pool:[
 M('Ich freue ___ auf das Wochenende.','ich','ฉันรอคอยวันหยุดสุดสัปดาห์',['mich','mir','sich','dich'],['ich → mich.','ich → mich']),
 M('Wäschst du ___ jeden Morgen?','du','เธออาบน้ำทุกเช้าไหม',['dich','dir','sich','mich'],['du → dich.','du → dich']),
 M('Er interessiert ___ für Fußball.','er','เขาสนใจฟุตบอล',['sich','ihn','ihm','mich'],['er/sie/es → sich.','er/sie/es → sich']),
 M('Wir treffen ___ um 8 Uhr.','wir','พวกเรานัดเจอกันตอนแปดโมง',['uns','sich','euch','unser'],['wir → uns.','wir → uns']),
 M('Habt ihr ___ schon angemeldet?','ihr','พวกเธอลงทะเบียนแล้วหรือยัง',['euch','sich','uns','ihr'],['ihr → euch.','ihr → euch']),
 M('Die Kinder ziehen ___ an.','sie (พวกเขา)','เด็ก ๆ แต่งตัว',['sich','ihnen','sie','uns'],['sie (Plural) → sich.','sie (พวกเขา) → sich']),
 M('Setzen Sie ___ bitte!','Sie','เชิญนั่งค่ะ',['sich','Sie','Ihnen','sie'],['Sie → sich (klein).','Sie → sich (ตัวเล็ก)']),
 M('Ich ärgere ___ über den Stau.','ich','ฉันหงุดหงิดเรื่องรถติด',['mich','mir','sich','mein'],['ich → mich.','ich → mich']),
 M('Sie erholt ___ im Urlaub.','sie = เธอ','เธอพักผ่อนในช่วงวันหยุด',['sich','ihr','sie','ihm'],['sie → sich.','sie → sich']),
 M('Du musst ___ beeilen!','du','เธอต้องรีบแล้ว',['dich','dir','sich','du'],['du → dich.','du → dich']),
 M('Welcher Satz ist richtig?','ประโยคไหนถูกต้อง','ฉันรู้สึกไม่ค่อยสบาย',['Ich fühle mich nicht gut.','Ich fühle mir nicht gut.','Ich fühle nicht gut mich.'],['sich fühlen: ich fühle mich.','sich fühlen: ich fühle mich']),
 M('Freut ihr ___ auf die Ferien?','ihr','พวกเธอรอคอยปิดเทอมไหม',['euch','sich','uns','dich'],['ihr → euch.','ihr → euch'])
]});

/* ---- 7. Adjektivdeklination (mit Artikel) ---- */
topic({id:'adjektiva2', level:'A2', de:'Adjektivdeklination', th:'คำลงท้ายของคำคุณศัพท์ (มีคำนำหน้านาม)', desc:'der alte Mann · ein alter Mann',
learn:()=>`
${LEAD('Steht ein Adjektiv <b>vor</b> einem Nomen, bekommt es eine Endung. Nach <b>der/die/das</b> ist die Endung <b>-e</b> oder <b>-en</b>.','เมื่อคำคุณศัพท์อยู่<b>หน้า</b>คำนาม จะต้องเติมคำลงท้าย (ภาษาไทยวางคำคุณศัพท์หลังคำนามและไม่เปลี่ยนรูป) หลัง der/die/das คำลงท้ายคือ <b>-e</b> หรือ <b>-en</b>')}
${H('Nach dem bestimmten Artikel','หลัง der / die / das')}
${TBL(['','<span class="g-der">maskulin</span>','<span class="g-die">feminin</span>','<span class="g-das">neutral</span>','Plural'],[
 ['_<b>Nom.</b>','der alt<b>e</b> Mann','die alt<b>e</b> Frau','das alt<b>e</b> Haus','!die alt<b>en</b> Leute'],
 ['_<b>Akk.</b>','!den alt<b>en</b> Mann','die alt<b>e</b> Frau','das alt<b>e</b> Haus','!die alt<b>en</b> Leute'],
 ['_<b>Dat.</b>','!dem alt<b>en</b> Mann','!der alt<b>en</b> Frau','!dem alt<b>en</b> Haus','!den alt<b>en</b> Leuten']])}
${H('Nach dem unbestimmten Artikel','หลัง ein / eine / kein / mein')}
${TBL(['','<span class="g-der">maskulin</span>','<span class="g-die">feminin</span>','<span class="g-das">neutral</span>'],[
 ['_<b>Nom.</b>','!ein alt<b>er</b> Mann','eine alt<b>e</b> Frau','!ein alt<b>es</b> Haus'],
 ['_<b>Akk.</b>','einen alt<b>en</b> Mann','eine alt<b>e</b> Frau','!ein alt<b>es</b> Haus'],
 ['_<b>Dat.</b>','einem alt<b>en</b> Mann','einer alt<b>en</b> Frau','einem alt<b>en</b> Haus']])}
${TIP('Nach <i>ein</i> zeigt das Adjektiv das Genus: ein alt<b>er</b> (der), ein alt<b>es</b> (das). Im Dativ und im Plural: immer <b>-en</b>.','หลัง ein คำคุณศัพท์บอกเพศแทน: -er (der), -es (das) ส่วน Dativ และพหูพจน์ใช้ <b>-en</b> เสมอ')}`,
pool:[
 M('Der ___ Mann ist mein Lehrer.','alt · Nominativ','ผู้ชายสูงอายุคนนั้นคือครูของฉัน',['alte','alten','alter','altes'],['der + Nominativ Singular: -e.','หลัง der ในประธาน: -e']),
 M('Ich kaufe den ___ Pullover.','rot · Akkusativ','ฉันซื้อเสื้อสเวตเตอร์สีแดงตัวนั้น',['roten','rote','roter','rotes'],['den + Akkusativ maskulin: -en.','กรรมเพศชาย: -en']),
 M('Das ist ein ___ Auto.','neu','นี่คือรถคันใหม่',['neues','neue','neuer','neuen'],['ein + neutral: -es.','ein + das: -es']),
 M('Er ist ein ___ Freund.','gut','เขาเป็นเพื่อนที่ดี',['guter','gute','guten','gutes'],['ein + maskulin Nominativ: -er.','ein + der (ประธาน): -er']),
 M('Ich habe eine ___ Wohnung.','klein','ฉันมีอพาร์ตเมนต์เล็ก ๆ',['kleine','kleinen','kleiner','kleines'],['feminin Nom./Akk.: -e.','เพศหญิง: -e']),
 M('Wir wohnen in einem ___ Haus.','schön · Dativ','พวกเราอาศัยอยู่ในบ้านที่สวยงาม',['schönen','schönes','schöne','schöner'],['Dativ: immer -en.','Dativ: -en เสมอ']),
 M('Die ___ Schuhe sind bequem.','neu · Plural','รองเท้าคู่ใหม่ใส่สบาย',['neuen','neue','neues','neuer'],['Plural mit Artikel: -en.','พหูพจน์หลัง die: -en']),
 M('Ich suche einen ___ Job.','interessant · Akkusativ','ฉันกำลังหางานที่น่าสนใจ',['interessanten','interessanter','interessante','interessantes'],['einen + Akkusativ maskulin: -en.','einen (กรรมเพศชาย): -en']),
 M('Sie trägt das ___ Kleid.','blau · Akkusativ','เธอสวมชุดเดรสสีน้ำเงินตัวนั้น',['blaue','blauen','blaues','blauer'],['das + neutral: -e.','หลัง das: -e']),
 M('Mit dem ___ Zug fahren wir nach Hamburg.','schnell · Dativ','พวกเรานั่งรถไฟขบวนด่วนไปฮัมบวร์ก',['schnellen','schnelle','schneller','schnelles'],['Dativ: -en.','Dativ: -en']),
 M('Das ist eine ___ Idee!','gut','เป็นความคิดที่ดี',['gute','guter','guten','gutes'],['eine + feminin: -e.','eine + die: -e']),
 M('Ich habe keinen ___ Hunger.','groß · Akkusativ','ฉันไม่ได้หิวมาก',['großen','großer','große','großes'],['keinen + Akkusativ maskulin: -en.','keinen (กรรมเพศชาย): -en'])
]});

/* ---- 8. Konjunktiv II: höflich ---- */
topic({id:'hoeflich', level:'A2', de:'Konjunktiv II: höflich', th:'การพูดอย่างสุภาพ ความปรารถนา คำแนะนำ', desc:'hätte, wäre, würde, könnte',
learn:()=>`
${LEAD('Mit dem Konjunktiv II klingen <b>Bitten</b>, <b>Wünsche</b> und <b>Ratschläge</b> höflicher.','Konjunktiv II ทำให้<b>คำขอร้อง</b> <b>ความปรารถนา</b> และ<b>คำแนะนำ</b>ฟังสุภาพขึ้น เทียบได้กับ „ช่วย … หน่อยได้ไหมคะ“ หรือ „อยากจะ …“')}
${TBL(['','haben','sein','werden','können','sollen'],[
 ['ich','!hätte','!wäre','!würde','!könnte','!sollte'],['du','hättest','wärst','würdest','könntest','solltest'],['er/sie/es','!hätte','!wäre','!würde','!könnte','!sollte'],
 ['wir','hätten','wären','würden','könnten','sollten'],['ihr','hättet','wärt','würdet','könntet','solltet'],['sie/Sie','hätten','wären','würden','könnten','sollten']])}
${TBL(['Funktion','Beispiel','ภาษาไทย'],[
 ['_Bitte · ขอร้อง','Könnten Sie mir bitte helfen?','_คุณช่วยฉันหน่อยได้ไหมคะ'],['_Bestellen · สั่ง','Ich hätte gern einen Kaffee.','_ขอกาแฟหนึ่งแก้วค่ะ'],
 ['_Wunsch · ความปรารถนา','Ich würde gern nach Japan reisen.','_ฉันอยากไปเที่ยวญี่ปุ่น'],['_Rat · คำแนะนำ','Du solltest mehr schlafen.','_เธอควรนอนให้มากขึ้น']])}
${TIP('Ratschlag: <b>An deiner Stelle würde ich …</b>','ให้คำแนะนำ: <b>An deiner Stelle würde ich …</b> = ถ้าฉันเป็นเธอ ฉันจะ …')}`,
pool:[
 M('___ Sie mir bitte helfen?','können · höflich','คุณช่วยฉันหน่อยได้ไหมคะ',['Könnten','Konnten','Kannst','Könntest'],['Höfliche Bitte: könnten.','ขอร้องอย่างสุภาพ: Könnten Sie …?']),
 M('Ich ___ gern einen Kaffee.','haben · höflich','ฉันขอกาแฟหนึ่งแก้ว',['hätte','hatte','hätten','habt'],['Bestellen: Ich hätte gern …','สั่งอาหาร: Ich hätte gern …']),
 M('Das ___ schön!','sein · Wunsch','ถ้าเป็นอย่างนั้นก็คงดี',['wäre','war','wären','würde'],['sein → wäre.','sein → wäre']),
 M('___ du mir das Salz geben?','werden · höflich','ช่วยส่งเกลือให้หน่อยได้ไหม',['Würdest','Wirst','Würde','Wurdest'],['würde + Infinitiv: du würdest.','du → würdest + กริยารูปเต็ม']),
 M('Ich ___ gern nach Japan reisen.','werden · Wunsch','ฉันอยากไปเที่ยวญี่ปุ่น',['würde','werde','wurde','würden'],['Wunsch: würde gern + Infinitiv.','ความปรารถนา: würde gern + กริยารูปเต็ม']),
 M('An deiner Stelle ___ ich zum Arzt gehen.','Ratschlag','ถ้าฉันเป็นเธอ ฉันจะไปหาหมอ',['würde','werde','wurde','wäre'],['An deiner Stelle würde ich …','An deiner Stelle würde ich …']),
 M('Du ___ mehr Wasser trinken.','sollen · Ratschlag','เธอควรดื่มน้ำให้มากขึ้น',['solltest','solltet','sollte','sollen'],['Ratschlag: solltest.','คำแนะนำ: du solltest']),
 M('Wir ___ gern mehr Zeit.','haben · Wunsch','พวกเราอยากมีเวลามากกว่านี้',['hätten','hatten','hätte','hättet'],['wir → hätten.','wir → hätten']),
 M('___ ihr morgen Zeit?','haben · höflich','พรุ่งนี้พวกเธอพอจะมีเวลาไหม',['Hättet','Hattet','Hätten','Hätte'],['ihr → hättet.','ihr → hättet']),
 M('Es ___ toll, wenn du mitkommst.','sein','ถ้าเธอมาด้วยก็คงดีมาก',['wäre','war','wären','würde'],['es → wäre.','es → wäre']),
 M('___ ich bitte die Rechnung haben?','können · höflich','ขอเช็คบิลหน่อยได้ไหมคะ',['Könnte','Konnte','Könntest','Kann'],['ich → könnte.','ich → könnte']),
 M('Ihr ___ früher ins Bett gehen.','sollen · Ratschlag','พวกเธอควรเข้านอนให้เร็วขึ้น',['solltet','solltest','sollten','sollt'],['ihr → solltet.','ihr → solltet'])
]});

/* ---- 9. Verben mit Präpositionen ---- */
topic({id:'verbpraep', level:'A2', de:'Verben mit Präpositionen', th:'กริยาที่ใช้คู่กับบุพบท', desc:'warten auf · worauf? · darauf',
learn:()=>`
${LEAD('Viele Verben haben eine feste Präposition. Lernen Sie Verb, Präposition und Kasus zusammen: <b>warten auf + Akkusativ</b>.','กริยาหลายตัวมีบุพบทประจำตัว ต้องจำกริยา บุพบท และการกพร้อมกัน เช่น <b>warten auf + Akk.</b> (รอ)')}
${TBL(['Verb','Kasus','ภาษาไทย'],[
 ['warten auf','_+ Akk.','_รอ'],['sich freuen auf','_+ Akk.','_รอคอย (อนาคต)'],['sich freuen über','_+ Akk.','_ดีใจกับ (เกิดขึ้นแล้ว)'],['sich interessieren für','_+ Akk.','_สนใจ'],
 ['denken an','_+ Akk.','_คิดถึง'],['sprechen über','_+ Akk.','_พูดเรื่อง'],['Angst haben vor','_+ Dat.','_กลัว'],['helfen bei','_+ Dat.','_ช่วยเรื่อง'],['träumen von','_+ Dat.','_ฝันถึง']])}
${H('Fragen und Antworten','คำถามและคำตอบ')}
${TBL(['','Person · คน','Sache · สิ่งของ'],[['_Frage','Auf wen wartest du?','!Worauf wartest du?'],['_Antwort','Auf meinen Freund. / Auf ihn.','!Auf den Bus. / Darauf.']])}
${TIP('Beginnt die Präposition mit einem Vokal, kommt ein <b>r</b> dazu: wo-<b>r</b>-auf, da-<b>r</b>-über. Aber: wofür, dafür.','ถ้าบุพบทขึ้นต้นด้วยสระ ให้เติม <b>r</b>: wo-r-auf, da-r-über แต่ wofür, dafür ไม่ต้องเติม')}`,
pool:[
 M('Ich warte ___ den Bus.','warten','ฉันรอรถเมล์',['auf','für','an','mit'],['warten auf + Akkusativ.','warten auf + Akk.']),
 M('Sie interessiert sich ___ Musik.','sich interessieren','เธอสนใจดนตรี',['für','an','über','auf'],['sich interessieren für.','sich interessieren für']),
 M('Wir freuen uns ___ die Ferien.','Zukunft','พวกเรารอคอยปิดเทอม',['auf','über','für','an'],['sich freuen auf = Zukunft.','sich freuen auf = สิ่งที่จะเกิดในอนาคต']),
 M('Er denkt oft ___ seine Familie.','denken','เขาคิดถึงครอบครัวบ่อย ๆ',['an','auf','über','von'],['denken an + Akkusativ.','denken an + Akk.']),
 M('Ich habe mich sehr ___ dein Geschenk gefreut.','schon passiert','ฉันดีใจมากกับของขวัญของเธอ',['über','auf','für','an'],['sich freuen über = schon passiert.','sich freuen über = สิ่งที่เกิดขึ้นแล้ว']),
 M('Wir sprechen ___ das Wetter.','sprechen','พวกเราคุยกันเรื่องอากาศ',['über','an','auf','für'],['sprechen über + Akkusativ.','sprechen über + Akk.']),
 M('Kannst du mir ___ der Arbeit helfen?','helfen','เธอช่วยงานฉันหน่อยได้ไหม',['bei','über','für','an'],['helfen bei + Dativ.','helfen bei + Dat.']),
 M('___ wartest du? – Auf meinen Freund.','Person','เธอรอใครอยู่ – รอเพื่อน',['Auf wen','Worauf','Wofür','Auf was'],['Person: Präposition + wen.','ถามถึงคน: บุพบท + wen']),
 M('___ interessierst du dich? – Für Politik.','Sache','เธอสนใจอะไร – การเมือง',['Wofür','Für wen','Worauf','Wovon'],['Sache: wo(r) + Präposition.','ถามถึงสิ่งของ: wo(r) + บุพบท']),
 M('Freust du dich auf den Urlaub? – Ja, ich freue mich sehr ___.','Sache','เธอรอคอยวันหยุดไหม – ใช่ รอคอยมาก',['darauf','auf ihn','dafür','worauf'],['Sache: da(r) + Präposition.','สิ่งของ: da(r) + บุพบท']),
 M('Ich habe Angst ___ Hunden.','Angst haben','ฉันกลัวสุนัข',['vor','von','für','mit'],['Angst haben vor + Dativ.','Angst haben vor + Dat.']),
 M('Letzte Nacht habe ich ___ dir geträumt.','träumen','เมื่อคืนฉันฝันถึงเธอ',['von','über','an','auf'],['träumen von + Dativ.','träumen von + Dat.'])
]});
