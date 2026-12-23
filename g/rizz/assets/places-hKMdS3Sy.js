const Y={hilfe:"Hilfe am falschen Ort",witz:"Witz im falschen Moment",ehrlich:"Zu viel des Guten",profil:"Karte falsch gelesen",frage:"Eine Frage zu viel",da:"Da war mehr drin",tschuess:"Zu früh gegangen",lob:"Lob daneben",rat:"Ungefragter Rat",ueber:"Über dich statt über sie",buzz:"Buzzword-Alarm",spruch:"Standardspruch",angeber:"Angegeben",flag:"Red Flag",lahm:"Zu wenig",draeng:"Nein heißt nein",klassiker:"Kennt sie schon"},b={"+":"top","~":"ok","-":"flop"},k={top:"charmed",ok:"neutral",flop:"unimpressed"};function D(h,d){const e=/^([+~-])([!x]*)\s+([a-z]+)\s*\|\s*(.+?)\s*\|\s*(.+)$/.exec(h);if(!e)throw new Error(d+": answer not readable: "+h);const c=b[e[1]],i={t:e[4],k:c,s:e[3],r:e[5].trim(),e:e[2].includes("!")?"amused":k[c]};return e[2].includes("x")&&(i.x=!0),i}function t(h,d){const e=[];for(const c of h.replace(/\r/g,"").split(/\n\s*\n/)){const i=c.split(`
`).map(u=>u.trim()).filter(Boolean);if(!i.length)continue;const l=d+" "+i[0].slice(0,40);let a=i.shift();const m=/ first$/.test(a);m&&(a=a.replace(/ first$/,""));const r=/^(\d+) ([123]) (karte|tisch|laune|wort|vorhin)(?::(\d+))?(?: (.+))?$/.exec(a);if(!r)throw new Error(l+": head line not readable");const f=u=>d+String(u).padStart(2,"0"),n={id:f(r[1]),d:+r[2],q:"",hint:{k:r[3]},a:[]};m&&(n.first=!0),r[3]==="karte"?n.hint.ref=(r[5]||"").trim():n.hint.t=(r[5]||"").trim(),r[4]&&(n.cb=f(r[4]));for(const u of i){const o=u[0],g=u.slice(1).trim();if(o==="<")n.pre=g;else if(o==="@"){const w=g.indexOf(" ");n.see={icon:g.slice(0,w),t:g.slice(w+1).trim()}}else if(o==="^")n.face=g;else if(o==="?")n.q=g;else if(b[o])n.a.push(D(u,l));else throw new Error(l+": line not readable: "+u)}n.needsProfile=r[3]==="karte",e.push(n)}return e}function s(h,d){return h.replace(/\r/g,"").split(/\n\s*\n/).map(e=>e.split(`
`).map(c=>c.trim()).filter(Boolean)).filter(e=>e.length).map((e,c)=>{const i={id:d+(c+1),q:"",a:[]};for(const l of e){if(l[0]==="?"){i.q=l.slice(1).trim();continue}const a=/^([+-])(!?)\s+(.+?)\s*\|\s*(.+)$/.exec(l);if(!a)throw new Error(d+(c+1)+": check line not readable: "+l);const m=b[a[1]];i.a.push({t:a[3],k:m,r:a[4].trim(),e:a[2]?"amused":k[m]})}return i})}const z=t(`
1 1 karte mag0 first
? Ich such das D3. Ist das ein Gebäude oder ein Hörsaal?
+ hilfe | Ein Gebäude. Komm, ich bring dich hin. | Echt jetzt? Mega! Du bist ab heute mein Navi. Ich geh aber vorne.
~ witz | Beides, wenn man lang genug sucht. | Haha. Ich such seit 20 Minuten. Es wird langsam weniger lustig.
-x angeber | Das findest du. Ich bin im 9. Semester. | Neun Semester und du sagst mir nicht, wo das D3 ist?

2 1 karte mag1
? Wo gibt’s hier Gratis-Kulis? Ich hab erst sieben.
+ hilfe | Nimm meine drei. Dann hast du zehn. | Zehn! Ur viele! Okay, du darfst mit zum nächsten Zelt.
~ frage | Wofür brauchst du denn sieben Kulis? | Für die STEOP! Und zum Verschenken. Und weil sie gratis sind.
-x angeber | Ich schreib seit Jahren nur digital. | Ah, digital. Meine Kulis und ich gehen dann mal weiter.

3 1 karte mag2
? Was ist eigentlich die STEOP? Klingt gefährlich.
+ hilfe | Die erste Hürde. Ich erklär dir, was zählt. | Was zählt! Endlich sagt das wer. Warte, ich hol einen Kuli.
~! witz | Ein Endgegner mit fünf Buchstaben. | Haha, ur beruhigend. Und wie besiegt man den jetzt?
-x angeber | Hab ich nebenbei geschafft. War nichts. | Cool für dich. Ich such wen mit Tipps, nicht wen mit Pokal.

4 1 tisch Der Lageplan steht auf dem Kopf
@plan Sie hält den Lageplan verkehrt herum.
? Laut Plan steh ich gerade im Teich. Gibt’s hier einen Teich?
+ hilfe | Dreh den Plan einmal um. Dann stimmt’s. | Oh. OH. Ich bin ur schlau, nur halt verkehrt herum. Danke!
~ witz | Nein, aber Pfützen. Willkommen in Wien. | Haha. Aber wo bin ich jetzt? Im Plan ist alles so blau.
- hilfe | Lad dir lieber die App runter. | Mein Akku ist bei vier Prozent. Deswegen ja der Plan.

5 1 vorhin „Ich kenn hier niemanden.“
< Ich bin ehrlich gesagt ur nervös. Ich kenn hier niemanden.
? Ist das normal, dass sich alle schon kennen?
+ ehrlich | Die tun nur so. Mir ging’s auch so. | Echt? Dann kennen wir jetzt schon mal wen. Dich. Mega.
~ rat | Geh zur Fachschaft, die haben Events. | Okay. Da kenn ich aber dann auch niemanden. Noch.
-x angeber | Ich kenn hier alle. Frag mich was. | Alle. Okay. Ich wollt eigentlich nur, dass mich wer versteht.

6 1 karte mag0
? Wie komm ich vom TC zur Bib? Ich lauf seit 20 Minuten.
+ hilfe | Geradeaus, dann beim Raumschiff rein. | Beim Raumschiff! Endlich eine Wegbeschreibung, die ich versteh.
~ witz | Folg den Leuten mit den Bib-Sackerln. | Die laufen alle in verschiedene Richtungen. Hm. Okay.
- frage | Zwanzig Minuten? Wo bist du denn lang? | Wenn ich das wüsst, wär ich schon dort. Ich brauch den Weg.

7 1 tisch Ihr Sackerl reißt gleich
@tasche Ihr Sackerl reißt. Flyer fallen raus.
? Und dann hat der vom Infostand gesagt… äh. Wo war ich?
+ da | (Flyer aufheben und weiter zuhören.) | Oh, danke! Genau: Der hat gesagt, ich soll mir Zeit lassen. Mega.
~ frage | Beim Infostand. Was hat der gesagt? | Dass ich… warte, meine Flyer! Halt mal. Nein, den anderen.
-x ueber | Am Infostand war ich auch mal. Damals. | Okay. Und währenddessen verlier ich hier mein ganzes Studium.

8 1 wort „Ehrliche Antwort, bitte.“
? Muss ich echt in jede VO? Ehrliche Antwort, bitte.
+ ehrlich | In die PI schon. VO, sagen wir, flexibel. | PI ja, VO flexibel. Ich schreib’s mir auf den Arm.
~ lahm | Kommt drauf an. | Das sagen hier alle! Was heißt das?!
- witz | Ja. In jede. Sie zählen. Mit Drohnen. | Echt?! … Das war ein Witz, oder? Ich bin leicht zu erschrecken.

9 1 laune Sie freut sich gerade
^charmed
? Ich hab den Ausweis! Ich bin jetzt offiziell Studentin!
+ lob | Gratuliere! Offiziell! Zeig her! | Schau! Mit Nummer! Ich bin eine Nummer, aber eine offizielle!
~ rat | Pass gut drauf auf. Ersatz kostet. | Okay, Mama. Aber ja. Ich pass auf.
- ueber | Meinen hab ich seit Jahren. Egal eigentlich. | Egal?! Das ist der beste Moment meiner Woche!

10 1 karte flag
? Wieso schauen die Höhersemestrigen alle so wissend?
+ ehrlich | Tun wir nur so. Ich such das D3 auch noch. | Echt? Dann suchen wir zusammen. Ich führ. Ich hab den Plan.
~ witz | Das ist keine Weisheit. Das ist Schlafmangel. | Haha. Okay. Das nehm ich mit in mein Tagebuch.
- angeber | Weil wir wissen, was auf euch zukommt. | Das klingt wie eine Drohung. Mit Vorsprung. Ich geh mal weiter.

11 1 tisch Ein leerer Becher in der Hand
@becher Ein leerer Becher. Sie schaut sich um.
? Sag, gibt’s hier irgendwo so ein… na, du weißt schon?
+ hilfe | Mistkübel? Gleich hinter dir, beim Baum. | Du kannst Gedanken lesen! Oder Becher. Danke!
~ frage | Meinst du ein Klo? | Nein! Also ja, später. Jetzt geht’s um den Becher.
- witz | WLAN? Sinn? Einen freien Platz? | Haha, alles davon. Aber vor allem einen Mistkübel.

12 2 vorhin „Mein Kopf ist voll.“
< Alle haben mir heute schon Tipps gegeben. Mein Kopf ist voll.
? Und du? Hast du auch noch was für mich?
+ da | Nein. Für heute reicht’s, oder? | Ja! Danke! Der erste Tipp, der nichts dazutut.
~ hilfe | Altfragen. Die sind wirklich wichtig. | Tipp Nummer elf. Ist gespeichert. Also fast. Also nein.
- rat | Ja! Drei Sachen. Pass auf, erstens … | Erstens ist mein Kopf voll. Zweitens auch. Tut mir ur leid.

13 1 karte mag1
? Ich hab meinen Kuli verloren. Den blauen. Er war besonders.
+ hilfe | Ich hab drei blaue. Such dir einen aus. | Drei?! Okay, das wird jetzt emotional. Ich nehm den mittleren.
~! witz | Mein Beileid. Er war sicher ein guter. | Der beste. Er hat zwei Minuten gehalten. Danke.
-x lahm | Ist doch nur ein Kuli. | Nur?! Du warst noch nie bei einem Gratis-Zelt, oder?

14 2 laune Sie ist schon halb weg
@uhr Sie schaut auf die Uhr und wippt.
? Ur spannend! Erzähl weiter! Nur … ich hab um zehn Einführung.
+ tschuess | Dann lauf! Den Rest erzähl ich dir später. | Danke! Du bist ur lieb. Wo ist nochmal … ach, ich find’s!
~ hilfe | Wo musst du hin? Ich geh mit. | Äh, links? Okay, aber schnell. Und leise, ich muss denken.
- ueber | Dauert nur kurz! Also, im 3. Semester … | Es ist 9:58! Kurz gibt’s bei Höhersemestrigen nicht, gell?

15 2 wort „Sag jetzt nichts.“
? Ich hab den Stundenplan laminiert. Sag jetzt nichts.
+ da | (Nichts sagen. Daumen hoch.) | Danke. Genau richtig. Ich weiß, dass er sich ändert.
~ rat | Der ändert sich aber noch dreimal. | Ich hab gesagt: nichts sagen. Dreimal?! Echt?!
- lob | Laminiert! Das ist so lieb von dir. | „So lieb.“ Das sagt meine Oma auch immer. Hm.

16 1 karte mag2
? Gibt’s STEOP-Tipps, die nicht nur „lernen“ heißen?
+ hilfe | Altfragen. Und eine Lerngruppe, früh. | Eine Lerngruppe! Ich hatte noch nie eine. Ich bin die Chefin, okay?
~ lahm | Schlafen. Unterschätzt jeder. | Ich schreib’s auf. Ganz unten auf die Liste.
-x angeber | Ich hab einfach Talent gehabt. | Gratuliere. Ich wollt Tipps, keine Siegerehrung.

17 2 wort „Stimmt es, dass …“: Das hat ihr wer erzählt
? Stimmt es, dass man im ersten Semester schon alles verhauen kann?
+ frage | Wer hat dir denn das erzählt? | Einer im 11. Semester. … Okay. Jetzt wo ich’s laut sag.
~ ehrlich | Einiges. Aber man darf wiederholen. | Wiederholen. Okay. Das ist ein bisschen beruhigend. Ein bisschen.
- witz | Ja. Aber dafür hast du ja noch neun mehr. | Neun?! Ich wollt in sechs fertig sein!

18 1 tisch Es regnet und sie hat keinen Schirm
@schirm Draußen regnet’s. Sie hat keinen Schirm.
? Na super. Und die Führung ist draußen. In fünf Minuten.
+ hilfe | Nimm meinen Schirm. Ich bleib eh drin. | Echt?! Ich bring ihn zurück! Ich weiß nur noch nicht, wohin.
~ witz | Eine Führung mit Wasserspielen. | Haha. Mein Stadtplan löst sich schon beim Drandenken auf.
- rat | In Wien braucht man immer einen Schirm. | Das hätt mir wer vor zehn Minuten sagen müssen. Also netter.

19 2 wort „beim Eingang“: Da fehlt die halbe Nachricht
? Treffpunkt ist „beim Eingang“. Hier gibt’s ur viele Eingänge!
+ frage | Was steht noch in der Nachricht? | „Beim orangen Gebäude.“ Oh! Das ist das D3, oder? Ich lern schon!
~ hilfe | Wir gehen sie einfach alle ab. | Alle?! In vier Minuten? Ich mag deinen Optimismus.
- hilfe | Sicher der vom LC. Der ist am größten. | Da war ich schon. Da ist nur Security. Die war aber nett.

20 2 vorhin Eine halbe Stunde Praktikum hatte sie schon
^unimpressed
< Der vor dir hat mir eine halbe Stunde sein Praktikum erklärt.
? Und was machst du so?
+! witz | Ich verlauf mich. Hauptberuflich. | Haha! Endlich wer Normaler. Komm, wir verlaufen uns gemeinsam.
~ ehrlich | BWL, 5. Semester. Nichts Besonderes. | Nichts Besonderes klingt nach der letzten halben Stunde ur gut.
- ueber | Lustig, ich mach auch gerade ein Praktikum! | Oh nein. Nicht noch eins. Ich hol mir schnell einen Kuli. Weit weg.

21 1 laune Sie will die Geschichte loswerden
? Ich hab in der falschen VO gesessen. Neunzig Minuten. Auf Englisch.
+ frage | Neunzig?! Wann hast du’s gemerkt? | Nach fünf Minuten. Aber ich saß in der Mitte! In der Mitte!
~! witz | Dann bist du jetzt quasi BBE. | Haha. Ich hab sogar mitgeschrieben. „Equilibrium“. Ur schön.
- da | (Nicken und aufs Handy schauen.) | Neunzig Minuten auf Englisch, und du … okay. Interessante Mails?

22 2 karte flag
? Du bist sicher schon ur weit, oder? Wievieltes Semester?
+ ehrlich | Siebtes. Und noch immer falsche Hörsäle. | Siebtes und trotzdem verloren! Ich fühl mich gleich viel besser.
~ lahm | Ach, irgendwo in der Mitte. | Irgendwo? Weißt du’s nicht mehr? Ist das schlimm?
- angeber | Siebtes. In sechs wär’s auch gegangen. | Aha. Und warum sagst du mir das dazu?

23 1 tisch Zwei Krapfen und ein Blick zu dir
@krapfen Zwei Krapfen. Sie schaut dich an.
? Die waren gratis! Ich hab aus Versehen zwei genommen.
+ frage | Aus Versehen? Und wem gehört der zweite? | Dir! Also wenn du willst. Das war der Plan. Also das Versehen.
~ witz | Zwei ist die Mindestmenge bei gratis. | Genau! Endlich versteht das wer. Magst du auch einen?
- rat | Nimm lieber nur einen. Die schauen schon. | Oh. Okay. Ich leg ihn zurück. … Er war schon für wen gedacht.

24 2 wort Alles, nur nicht „das Netzwerk“
? Was ist das Beste an der WU? Und sag nicht „das Netzwerk“.
+ ehrlich | Mittwoch ist Schnitzeltag. | Schnitzeltag?! Das steht nirgends im Folder! Mittwoch. Notiert.
~ ehrlich | Die Leute, die man so kennenlernt. | Das ist „das Netzwerk“ in nett. Aber in ur nett. Okay.
- buzz | Die Connections für später. | Das war „das Netzwerk“ auf Englisch!

25 1 vorhin Sie heißt Emma. Nicht Anna
< Ich heiß Emma. Nicht Anna. Heute sagen alle Anna.
? Also, wie sagst du morgen Hallo zu mir?
+ da | Hallo, Emma. | Yes! Richtig! Du bist der erste Mensch heute. Mega.
~! witz | Hallo, Nicht-Anna. | Haha! Okay, das lass ich gelten. Aber nur von dir.
- lob | Hallo, Anna! Den Namen merk ich mir. | Nein! Das war ein Test! Und du hast ihn ur verhaut.

26 1 laune Sie ist nervös, nicht krank
? Sorry, ich red so viel. Das mach ich, wenn ich nervös bin.
+ ehrlich | Passt. Ich hör gern zu. | Echt? Okay. Also, heute in der Früh, da bin ich … setz dich.
~ witz | Ich auch. Nur umgekehrt, ich werd stumm. | Dann passt das ur gut. Einer redet, einer erholt sich.
- tschuess | Kein Stress. Dann lass ich dich mal. | Oh. Jetzt hab ich schon wieder zu viel geredet. Typisch ich.

27 2 tisch Sie hat den Weg selbst eingezeichnet
@plan Auf ihrem Plan ist alles eingezeichnet.
? Ich glaub, zum AD geht’s links. Oder? Ich bin mir fast sicher.
+ lob | Links stimmt. Du brauchst mich gar nicht. | Ich hab’s GEWUSST! Erster Tag und ich kann links!
~ hilfe | Komm, ich bring dich schnell hin. | Lieb, aber ich wollt’s selber schaffen. Gehst du hinter mir?
- hilfe | Warte, ich schau lieber schnell am Handy. | Traust du mir links nicht zu? Ich hab das eingezeichnet!

28 1 karte mag2
? Stimmt’s, dass bei der STEOP die Hälfte durchfällt?
+ hilfe | Manche. Ich schick dir, womit ich gelernt hab. | Schicken! Ja! Ur gern! Ich bin ab jetzt unverwundbar.
~ ehrlich | Weiß ich nicht. Ich hatte auch Angst davor. | Du auch? Okay. Dann ist Angst anscheinend Teil vom Lehrplan.
- witz | Ja, aber du klingst nach oberer Hälfte. | Du kennst mich seit vier Minuten. Ich hab heut gegen eine Drehtür verloren.

29 2 tisch Ihre Mama ruft an
@handy Ihr Handy läutet. „Mama“.
? Oh. Äh. Die ruft heute schon zum vierten Mal an.
+ da | Heb ab. Ich wart kurz da drüben. | Danke! … „Ja, Mama, ich hab schon wen kennengelernt.“
~ witz | Meine schickt Sprachnachrichten. Lange. | Ur lang? Meine auch! Mit Husten am Anfang! Warte, ich heb ab.
- frage | Viermal? Ist die immer so? | Sie macht sich halt Sorgen. Ich mir ja auch.

30 2 wort Alle fragen nur nach dem Beruf
? Soll ich WiSo überhaupt machen? Alle fragen: Und was wird man da?
+ frage | Was hat dich denn dran gereizt? | Dass man versteht, warum Leute tun, was sie tun. … Oh. Stimmt.
~ ehrlich | Das wissen bei uns die wenigsten. | Echt? Alle schauen so, als hätten sie einen Plan. Laminiert.
- rat | Mit BWL hast du halt mehr Auswahl. | Genau das sagt mein Onkel auch. Jedes Weihnachten.

31 2 tisch Sieben Kulis und keiner zum Schreiben?
@kuli Sieben Kulis in ihrer Brusttasche.
? Hast du zufällig was zum Schreiben für mich?
+! frage | Und die sieben in deiner Tasche? | Die sind zum Sammeln! Nicht zum Schreiben! Aber gut geschaut.
~ hilfe | Klar, hier. Bitte zurückgeben. | Zurück? Oh. Ich dachte … ich hab da eine gewisse Vorgeschichte.
- witz | Wer braucht heute noch Kulis? | Ich! Ur viele! Das ist ungefähr mein ganzer Charakter!

32 2 wort „Musst nicht.“ Sie will ein echtes Ja
? Ich geh heute noch auf drei Infostände. Kommst mit? Musst nicht.
+ ehrlich | Auf einen gern. Dann hab ich PI. | Ein Stand! Perfekt. Such aus. Aber nicht den mit den Versicherungen.
~ lahm | Wenn du willst. | Ich hab ja gefragt, also will ich. Aber willst du? Das ist so schwer!
- lob | Für dich auch auf zehn! | Zehn?! Es gibt nur sechs. Und du hast ur sicher was anderes vor.

33 1 karte flag
? Der Typ da vorne sagt, die WU ist „eh easy“. Stimmt das?
+ ehrlich | Manches ist schwer. Und dann geht’s doch. | Okay. Das glaub ich dir mehr als ihm. Der hat eine Weste an.
~! witz | Eh easy sagt man, bis der Juni kommt. | Haha. Was ist im Juni? … Warum schaust du so?
- angeber | Für manche schon. Ich bin gut durch. | Für manche. Okay. Und die anderen fragen halt dich nie wieder.

34 2 vorhin:21 Falsche VO, neunzig Minuten
? Okay, nächste VO. Was schau ich diesmal zuerst nach?
+! witz | Welche Sprache sie reden. | Haha! Du hast zugehört! Und dann setz ich mich an den Rand.
~ hilfe | Den Raum im LPIS. | Stimmt. Raum. Und die Sprache, nach heute.
- hilfe | Ob’s eine Mitschrift gibt. | Mitschrift hilft nix, wenn’s die falsche VO ist. Schon wieder.

35 1 laune Sie will nicht allein gehen
? Ist das peinlich, wenn man am ersten Tag allein in die Mensa geht?
+ hilfe | Gar nicht. Ich geh um zwölf. Kommst mit? | Um zwölf! Ich bin um elf dort. Nur damit ich’s find.
~ ehrlich | Nein. Das macht jeder irgendwann. | Irgendwann. Okay. Heute ist halt irgendwann. Ur schnell.
-x witz | Nur wenn du das Tablett fallen lässt. | Das war genau meine Angst! Danke, jetzt hab ich sie in Farbe.

36 2 karte mag1
? Welcher Kuli ist schöner? Der grüne oder der mit dem Licht?
+ frage | Was kann das Licht? | Es leuchtet! Wenn man klickt! Schau! … Okay, du bist super.
~ ehrlich | Der grüne. Schlicht. | Schlicht. Hm. Der grüne freut sich. Der andere leuchtet trotzdem.
- lahm | Sind doch beide gratis. | Eben! Das macht’s ja so schwer!
`,"ersti-r"),S=s(`
? Was sammel ich heute?
+ Gratis-Kulis | Ja! Sieben Stück! Wie hast du das gemerkt? Ach so. Die Tasche.
-! Gratis-Krapfen | Die auch. Aber die halten nicht so lang wie Kulis.
- Altfragen | Noch nicht! Ich weiß nicht mal, was das ist. Kulis!

? Was studier ich, und wie lang schon?
+ WiSo, 1. Semester | Erstes! Seit ungefähr drei Stunden. Mega.
- BWL, 1. Semester | Erstes stimmt! Aber WiSo. Mein Onkel wünscht sich BWL.
-! WiSo, 3. Semester | Drittes?! Schau ich so aus, als wüsst ich, wo ich bin?

? Welche Tipps will ich am liebsten?
+ Tipps für die STEOP | Ja! Hast du welche? Bitte sag, du hast welche.
- Tipps für die Mensa | Auch gut. Aber zuerst muss ich die STEOP überleben.
- Tipps für die Bib | Ich find die Bib ja nicht einmal. STEOP!

? Zwischen welchen Gebäuden irr ich herum?
+ Zwischen TC und D3 | Genau dazwischen. Seit Stunden. Es ist ur windig hier.
- Zwischen LC und AD | Da war ich auch schon! Aber auf der Karte steht TC und D3.
-! Zwischen D1 und D2 | Es gibt ein D1 UND ein D2?! Das wird ja immer schlimmer.

? Wer nervt mich am meisten?
+ Höhersemestrige, die angeben | Ja! Und du hast es gesagt, ohne anzugeben. Ur gut.
- Höhersemestrige, die nichts wissen | Die sind super! Die verlaufen sich wenigstens mit mir.
- Erstis, die drängeln | Hey! Das war ich. Bei den Kulis. Einmal.

? Was hör ich lieber als jedes Kompliment?
+ Eine gute Wegbeschreibung | Mega. Links, rechts, geradeaus. Das ist Poesie.
- Eine gute Playlist | Auch schön. Aber dann steh ich mit Musik im Teich.
-! Eine gute Ausrede | Haha, vielleicht im Juni. Heute brauch ich den Weg.

? Was ist heute überhaupt?
+ Welcome Day | Richtig! Der echte! Ich hab extra nachgefragt.
- Tag der offenen Tür | Offen ist viel. Nur nicht die Tür, die ich such.
- Prüfungstag | WAS?! Nein. Bitte nein. Welcome Day!

? Was ist auf meiner Karte KEIN „Mag“?
+ Höhersemestrige, die angeben | Genau! Das ist meine Red Flag. Du liest genau. Ur genau.
- Gratis-Kulis | Doch! Kulis sind quasi mein Ganzes!
- Wegbeschreibungen | Doch, doch, doch! Bitte immer her damit!
`,"ersti-c"),I={id:"ersti",lore:{before:"Erster Tag, Ersti-Tasche voller Flyer. Glaubt noch an den Stundenplan.",after:"Hat die STEOP beim ersten Antritt geschafft. Sagt, wegen dir. Sagt sie zumindest."},opener:["Hi! Weißt du, wo das D3 ist? Oder was das ist?","Sorry, ist das hier der Welcome Day? Der echte?","Ur viele Zelte. Wo gibt’s die Gratis-Kulis?","Hallo! Bist du vom Infostand oder auch verloren?","Okay, das Gebäude da ist schief. Muss das so?"],exchanges:z,checks:S,win:{s3:["Okay, du bist ab heute mein Navi. Ich geh vorne. Mittwoch Schnitzeltag?","Ich hab dir einen Gratis-Kuli aufgehoben. Den blauen. Das heißt was."],s2:["Du darfst mir das D3 morgen nochmal zeigen. Ich vergess es sicher.","Mega. Du kriegst einen Kuli. Einen normalen. Noch."],s1:["Okay! Ich frag dich wieder, wenn ich mich verlauf. Also gleich.","Kurz angeberisch, aber hilfreich. Ich nehm’s. Bis zur STEOP."]},lose:{hearts:["Sorry, ich frag lieber wen anderen. Den mit dem Lageplan.","Okay, ich glaub, ich verlauf mich lieber allein."],out:["Oh nein, meine Einführung fängt an! Wo war die nochmal?","Ich muss los. In den falschen Hörsaal, wahrscheinlich."],time:["Sorry, die Führung geht weiter. Ohne dich, glaub ich?"]},share:{win:"Ich hab am Welcome Day eine Ersti zum D3 gebracht und dafür den blauen Gratis-Kuli gekriegt. Rizz-Story",lose:"Ich hab der Ersti am Welcome Day von meinem 9. Semester erzählt. Sie verläuft sich lieber allein."}},p=t(`
1 1 karte mag0 first
? Du stehst seit einer Minute da. Was ist?
+ ehrlich | (Flüstern:) Ist der Platz noch frei? | Geflüstert. Der erste Mensch heute. Ja. Setz dich. Langsam.
~ witz | Ich hab extra auf eine Pause gewartet. | Die Pause war um zehn. Die nächste ist um eins. Setz dich.
-x flag | Hey! Na, auch am Lernen? | Das haben jetzt alle bis zur Stiege gehört. Ja. Auch. Bis jetzt.

2 1 tisch Nur ein Stöpsel ist draußen
@kopfhoerer Ein Stöpsel ist draußen. Nur einer.
? Ja?
+ frage | Kurze Frage: Steckdose frei? | Kurz. Eine Frage. Links unten. So macht man das hier.
~ lob | Respekt, du sitzt ja schon ewig da. | Seit 7:58. Das weiß ich selbst. Der Stöpsel wartet.
- ueber | Du, ich hab gestern was Arges erlebt! | Gestern ist lang her. Ich hab noch 40 Folien und einen Stöpsel.

3 1 tisch Ihr Becher ist leer
@becher Ihr Becher ist leer. Nur noch Eis.
? Noch vier Kapitel. Ich geh nicht runter. Ich geh sicher nicht runter.
+ hilfe | Ich geh eh runter. Iced Latte? | Du gehst eh. Sicher. Groß, bitte. Und leise die Stiege.
~ rat | Eine Pause würd dir guttun. | Eine Pause würd mir den Platz kosten. Aber lieb gemeint.
- witz | Vier Kapitel? Das schaffst nie. | Ich mag dich nicht mehr. Vier Kapitel lang.

4 1 karte mag1
? Ich find Kapitel sieben nicht. Es fehlt. Einfach weg.
+ hilfe | Ich hab’s. Soll ich’s dir kopieren? | Kapitel sieben. Auf Papier. Ohne Ton. Ich bin fast gerührt.
~ witz | Dann kommt’s sicher auch nicht zur Prüfung. | Darauf bau ich seit dem 1. Semester. Einmal hat’s gestimmt.
- da | (Mitfühlend nicken.) | Nett. Davon kommt es aber nicht zurück.

5 1 tisch Die Pausenuhr zeigt noch zwei Minuten
@uhr Ihre Pausenuhr zeigt noch zwei Minuten.
? Ich hab noch genau zwei Minuten Pause. Was willst du?
+ frage | Nur eins: Wie läuft’s bei dir? | Kapitel vier. Schleppend. Danke. Das fragt sonst keiner. Noch 1:40.
~ witz | Zwei Minuten Schweigen. Zu zweit. | Das war schön. Jetzt sind’s nur noch anderthalb.
- tschuess | Dann geh ich lieber wieder. | Zwei Minuten hab ich gesagt. Nicht null. Jetzt ist es eine.

6 2 wort „Nein.“ Mehr steht da nicht
? Nein, ich komm nicht mit zur Party. Ich lern bis acht.
+ tschuess | Passt. Dann viel Erfolg bis acht. | Kein „Ach komm“. Kein Seufzen. Du darfst wieder fragen. Im Sommer.
~ frage | Und nach acht? | Nach acht schlaf ich. Das war knapp an „Ach komm“ vorbei.
- draeng | Ach komm, einmal lebt man nur! | Einmal. Und zweimal tritt man an. Ich bleib sitzen.

7 1 karte flag
? Der neben mir telefoniert. Seit zehn Minuten.
+ hilfe | Ich schreib ihm einen Zettel. | Ein Zettel. Analog und lautlos. Du verstehst dieses Stockwerk.
~ witz | Vielleicht lernt er ja fürs Telefonat. | Dann kann er’s jetzt. Ich kann’s auch schon auswendig.
- flag | (Laut:) Geht’s noch? Ruhezone! | Danke. Jetzt sind’s zwei. Und alle schauen zu mir.

8 1 karte mag1
? 300 Folien. Und ich weiß nicht, welche davon zählen.
+ hilfe | Hier, mein Skriptum. Das Wichtige ist gelb. | Gelb. Sauber. Du darfst dich setzen. Bis Kapitel vier.
~ ehrlich | Ich hab auch einfach alle gelernt. | Alle. Und? … Sag nichts. Dein Blick war laut genug.
-x buzz | Du brauchst einen Growth-Mindset-Hack. | Ich brauch 300 Folien weniger. Und dich leiser.

9 2 vorhin „Was anderes als Kostenrechnung.“
< Red leise, aber red. Ich brauch was anderes als Kostenrechnung.
? Also. Erzähl was.
+! witz | Unten streiten zwei ums letzte Croissant. | Wer gewinnt? … Bleib dran. Leise. Das ist besser als Deckungsbeitrag.
~ frage | Was magst du denn hören? | Egal was. Du hättest einfach anfangen können. Aber höflich.
- hilfe | Kostenrechnung kann ich! Also, pass auf … | Ich hab gesagt: was anderes. Du hast „Kostenrechnung“ gehört.

10 1 tisch Akku bei drei Prozent
@akku Akku bei drei Prozent, Kabel in der Hand.
? Die Steckdose da drüben gehört seit Stunden ihm. Und er schläft.
+ hilfe | Ich hab eine Powerbank. Nimm. | Zwanzig Prozent. Das reicht bis Kapitel fünf. Danke. Leise.
~! witz | Träumt er wenigstens vom Skriptum? | Er lächelt. Also nein.
- hilfe | Ich weck ihn auf. Kurz rütteln. | Und dann red ich mit ihm? Nein. Schlafende sind leise.

11 2 wort „Ohne reden.“
? Wir könnten zusammen lernen. Also nebeneinander. Ohne reden.
+ da | (Nicken. Buch auf. Nichts sagen.) | … … Das war die beste Stunde dieser Woche.
~ ehrlich | Perfekt. Ich red eh nicht gern. | Dafür war der Satz schon relativ lang. Setz dich.
- hilfe | Super! Und ich frag dich dann immer ab, ja? | Nebeneinander. Ohne reden. Abfragen hat so viel Reden drin.

12 1 karte mag0
? Kennst du einen Platz, wo’s noch ruhiger ist als hier?
+ hilfe | Ganz hinten, bei den alten Zeitschriften. | Dort kommt nie wer hin. Woher weißt du das? Egal. Zeig’s mir. Leise.
~ witz | Mein Postfach im August. | Das ist traurig. Und ruhig. Ich nehm’s zur Kenntnis.
- lahm | Das Café unten ist eigentlich eh ganz okay. | Da läuft eine Milchaufschäummaschine. Den ganzen Tag.

13 2 laune Sie schenkt dir was. Lautlos
^amused
@keks Sie schiebt dir einen Keks hin. Sagt nichts.
? …
+ da | (Nehmen. Lächeln. Leise kauen.) | Leise gekaut. Das können nicht viele.
~ lob | Danke! Das ist so nett von dir! | Psst. Nett ist lautlos. Aber bitte.
- frage | Für mich? Echt? Womit hab ich das verdient? | Jetzt schauen drei Leute. Es war ein Keks. Kein Antrag.

14 2 karte revier
? Alle fragen, wie ich den Fensterplatz krieg. Wie wohl?
+ profil | Du bist um 7:58 da. Jeden Tag. | Auf die Minute. Das ist der ganze Trick. Sag’s nicht weiter.
~ witz | Bestechung mit Iced Latte? | Security trinkt Tee. Hab ich geprüft.
- lob | Du hast halt einfach immer so ein Glück! | Glück hat keinen Wecker auf 6:20.

15 2 vorhin „Keiner setzt sich.“
< Vier Leuten hab ich den Platz angeboten. Keiner setzt sich.
? Und du? Auch gleich wieder weg?
+ da | (Hinsetzen. Buch auspacken.) | Oh. Okay. Hallo. … Schön, dass da wer sitzt.
~ ehrlich | Ich trau mich nicht recht. Du wirkst streng. | Ich bin nicht streng. Ich bin nur leise. Das verwechseln alle.
- hilfe | Ich wollt nur fragen, ob du was brauchst. | Nummer fünf. Nein. Ich brauch nichts. Nur halt wen am Platz.

16 1 wort „Nein, leiser.“
? Flüster mal. Nein, leiser. So hört dich noch das Erdgeschoss.
+ da | (Noch leiser:) So? | Genau so. Das ist meine Lieblingslautstärke.
~! witz | (Nur die Lippen bewegen.) | Das war jetzt gar nichts. Aber sehr höflich gar nichts.
- angeber | Ich hab halt eine Radiostimme. | Dann sende bitte aus dem Erdgeschoss.

17 2 tisch „Antritt Nr. 3“ und kein Wort drüber
@buch Auf dem Buch klebt: „Antritt Nr. 3“.
? Montag ist Prüfung. Ich red da nicht gern drüber.
+ tschuess | Okay. Ich drück dir am Montag die Daumen. | Danke. Das war genau die richtige Menge.
~ hilfe | Falls du wen zum Abfragen brauchst: ich. | Merk ich mir. Heute nicht. Aber ich merk’s mir.
- frage | Dritter Antritt? Was war denn das Problem? | Nicht gern heißt nicht gern. Auch mit Fragezeichen.

18 2 laune Sie lacht selbst zu laut
^amused
@lachen Sie lacht. Laut. In der Ruhezone.
? Oh Gott. Hat das wer gehört?
+! witz | Nur der 5. Stock. Und Graz. | Hör auf. Nicht nochmal. … Graz. Ich muss raus. Kurz.
~ da | (Kopf schütteln. Ganz ernst.) | Danke fürs Lügen. Der da hinten schaut uns an.
- rat | Na, na. Ruhezone, gell? | Ausgerechnet. Einmal in fünf Semestern. Einmal.

19 1 laune Sie ist müde
@muede Sie reibt sich die Augen.
? Ich les den Satz zum fünften Mal. Er bleibt gleich.
+ hilfe | Zehn Minuten raus? Ich halt deinen Platz. | Du hältst ihn. Wirklich. Zehn Minuten. Ich stell dir die Uhr.
~ tschuess | Soll ich dich lieber allein lassen? | Mich nicht. Den Satz vielleicht.
- rat | Du musst dich halt besser konzentrieren. | Ah. Konzentrierter. Fünf Semester, und niemand sagt’s mir.

20 2 wort Sie erzählt was über sich
? Ich mag die Bib lieber als die meisten Menschen. Ist das schlimm?
+ frage | Was kann die Bib besser? | Sie unterbricht nicht. Du übrigens auch nicht. Fällt mir gerade auf.
~ ehrlich | Nein. Ich versteh das total. | Total. Hm. Das sagen die meisten Menschen. Aber okay.
- witz | Nur, wenn du sie heiratest. | Dann bräucht ich eine Ruhezone mit Torte. … Nein.

21 1 karte mag0
? Du tippst. Auf einer mechanischen Tastatur. In der Ruhezone.
+ ehrlich | Oh, sorry. Ich nehm Papier. | Keine Ausrede. Einfach Papier. Du darfst bleiben.
~ witz | Ich dachte, das klingt wie Regen. | Wie Hagel. Auf Blech. Aber der Gedanke war schön.
- rat | Kopfhörer würden dir da helfen. | Mir. Helfen. Gegen dich.

22 2 karte flag
? Du kannst ruhig laut reden. Mich stört das überhaupt nicht.
+ da | (Weiter flüstern:) Sicher. | Sehr gut. Das war eine Falle.
~ frage | Echt jetzt? | Nein. Aber du hast gefragt, bevor du’s probiert hast.
- flag | Na endlich! Also, pass auf … | Das war eine Falle. Und du bist mit Anlauf rein.

23 2 vorhin Schmatzen macht sie wahnsinnig
< Ich hab dem da hinten dreimal gesagt, er soll nicht schmatzen.
? Du packst jetzt aber nichts Raschelndes aus, oder?
+ da | (Das Sackerl wieder zumachen.) | Gute Reflexe.
~ ehrlich | Nur einen Apfel. | Ein Apfel ist eine Explosion mit Schale. Iss ihn draußen.
- witz | Nur Chips. Aber ganz, ganz leise Chips. | Es gibt keine leisen Chips. Das ist Physik.

24 1 karte mag2
? Unten haben sie nur noch heißen Kaffee. Im Juli.
+ hilfe | Im TC gibt’s noch kalten. Ich geh. | Du gehst. Für kalten Kaffee. Durch die Sonne. Ich halt deinen Platz.
~ witz | Fünf Minuten warten, dann ist er lau. | Lau ist kein Getränk. Lau ist ein Zustand.
- rat | Heißes kühlt den Körper eigentlich besser. | Eigentlich. Das Wort sagt immer wer mit heißem Kaffee.

25 2 wort „Ich sag’s nur leise.“
? Ich hab die Prüfung geschafft. Ich sag’s nur leise.
+ lob | (Ganz leise:) Juhu! | „Juhu“ in Zimmerlautstärke. Perfekt dosiert. Danke.
~ frage | Echt? Mit was? | Mit einem Dreier. Und vier Skripten. Ich bin zufrieden.
- flag | WAS? GRATULIERE! | Danke. Jetzt weiß es auch die Security. Und sie kommt.

26 2 tisch Zwei Jacken: Da kommt wer
@jacke Zwei Jacken auf dem Sessel neben ihr.
? Der Platz? Der ist … also, eigentlich …
+ tschuess | Da kommt wer, oder? Ich such mir was. | Meine Schwester. In fünf Minuten. Danke, dass du geschaut hast.
~ frage | Eigentlich frei oder eigentlich besetzt? | Eigentlich besetzt. Gute Frage, blöde Antwort.
- witz | Eigentlich heißt frei! | Eigentlich heißt: Meine Schwester sitzt da. Gleich auf dir.

27 2 laune Sie erzählt’s als Witz
^amused
? Meine Oma glaubt, ich studier Tourismus. Weil „international“.
+! witz | Sag ihr, du reist viel. Zwischen zwei Stöcken. | Vom vierten in den fünften. Sie wär stolz. Ich mag das.
~ frage | Hast du’s ihr mal erklärt? | Zweimal. Jetzt fragt sie mich nach Hotels.
- da | (Ernst nicken.) | Das war ein Witz. Ich mach genau einen pro Semester.

28 2 tisch Die Pausenuhr steht jetzt auf einer Stunde
@uhr Sie stellt die Pausenuhr neu. Eine Stunde.
? Du kannst noch bleiben. Wenn du willst.
+ da | (Sitzen bleiben. Skriptum aufmachen.) | Gute Stunde. Ich sag das nicht oft. Ich sag überhaupt nicht oft was.
~ ehrlich | Gern. Ich bin auch ganz leise. | Das hast du jetzt laut gesagt. Aber ich nehm dich beim Wort.
- frage | Störe ich eh nicht? | Ich hab die Uhr gestellt. Auf eine Stunde. Das war die Antwort.

29 3 tisch Sie lernt heute ohne Papier
@handy Sie lernt vom Tablet. Ohne Papier.
? Skripten? Hab ich heute alle verschenkt.
+ frage | Alle? Was ist passiert? | Bachelorarbeit abgegeben. Ich brauch sie nicht mehr. … Komisch, oder?
~ hilfe | Magst du eins von mir? | Nein. Zum ersten Mal nicht. Aber schau, wie schnell du warst.
- tschuess | Okay. Dann stör ich dich nicht weiter. | Ich hab heute mein halbes Leben verschenkt. Frag halt wer.

30 3 laune Sie will gerade nichts
@fenster Sie schaut aus dem Fenster. Buch zu.
? Ich bin nicht müde. Ich schau nur.
+ da | (Mitschauen. Nichts sagen.) | … Da hinten ist ein Rad umgefallen. Vor zehn Minuten. Keiner hebt’s auf.
~ frage | Und was siehst du? | Nichts. Das ist gerade das Schöne.
- hilfe | Soll ich dir einen Kaffee holen? | Das ist lieb. Aber dann müsst ich wieder was wollen.

31 1 wort „Fünf Minuten.“ Sie verlässt sich drauf
? Kannst du kurz auf meine Sachen aufpassen? Fünf Minuten.
+ da | Klar. Ich bleib sitzen, bis du da bist. | Du bist noch da. Das ist mehr, als meine Lerngruppe schafft.
~ witz | Fünf Bib-Minuten oder echte? | Echte. Ich bin keine von denen mit der Jacke.
-x lahm | Solang ich nicht aufs Klo muss. | Ich merk schon. Ich nehm den Laptop mit.

32 2 vorhin:8 300 Folien, und welche zählen
? Weißt du noch, was ich heute vorhab? Nur so.
+ da | 300 Folien. Und wissen, welche zählen. | Du hast zugehört. Beim ersten Satz. Das macht nicht mal mein Skriptum.
~ witz | Den Fensterplatz verteidigen. | Das ist Nebenjob. Hauptjob: 300 Folien.
- hilfe | Kostenrechnung, oder? Ich helf dir. | Nein. Aber schön, dass du mir gleich hilfst. Bei was anderem.

33 2 vorhin:3 Vorhin fehlten vier Kapitel
? Rate, wie viele jetzt noch fehlen.
+ da | Vorhin waren’s vier. Also drei? | Zweieinhalb. Aber du hast dir die Vier gemerkt. Das zählt.
~ witz | Zu viele. | Stimmt immer. Aber die Zahl hatte ich dir gesagt.
- lob | Bei dir? Sicher keins mehr! | Nett. Falsch. Ich hab’s dir vorhin gesagt.

34 3 wort Sie sagt’s in einem Satz
? Du hast vorhin ziemlich laut deine Flasche fallen lassen.
+ ehrlich | Stimmt. Tut mir leid. | Kurz. Ohne Roman. Angenommen.
~! witz | Sie ist gesprungen. Ich hab’s gesehen. | Sie hatte Gründe. Trotzdem: leise jetzt.
- ehrlich | Sorry, wirklich, echt, so was von peinlich! | Die Flasche war kürzer.

35 2 karte mag0
? Die Gruppe da hinten fragt, ob wir mitlernen. Zu acht.
+ frage | Magst du das? | Nein. Danke. Du bist die erste Person, die das zuerst fragt.
~ witz | Acht Leute, ein Thema, null Folien. | Und zwei Stunden Pizza-Abstimmung. Genau.
- buzz | Super, das ist Networking und Lernen in einem! | Ich hab genug Netzwerk. Es heißt WLAN. Deswegen sitz ich hier.

36 1 tisch Sie hat ein Sackerl Nüsse
@tasche Ein Sackerl Nüsse. Sie sieht deinen Blick.
? Hast du schon was gegessen? Du schaust seit einer Stunde her.
+ ehrlich | Nein. Darf ich eine? | Eine. Nimm drei. Aber einzeln. Und mit Pausen.
~ witz | Ich lern Stochastik. Mit Nüssen. | Dann rechne aus, wie wahrscheinlich es ist, dass ich teile. Hoch.
- angeber | Ich esse beim Lernen nie. Disziplin. | Dein Bauch hat gerade widersprochen. Laut. In der Ruhezone.
`,"bib-r"),W=s(`
? Seit wann sitz ich da?
+ Seit 7:58 Uhr | Auf die Minute. Die Security und ich kommen gemeinsam.
-! Seit 8:57 Uhr | Um 8:57 ist der Platz seit einer Stunde weg. An mich.
- Seit 7:38 Uhr | Da ist noch zu. Ich hab’s probiert.

? In welchem Stock sind wir?
+ Im 4. Stock | Im vierten. Im fünften sitzt eine andere. Die kennt jeder.
- Im 5. Stock | Einen zu hoch. Dort oben ist Glas. Hier ist Ruhe.
- Im 3. Stock | Einen zu tief. Dort reden sie. Hörst du’s?

? Was studier ich?
+ IBW, 5. Semester | Richtig. Meine Oma glaubt: Tourismus.
- BWL, 5. Semester | Fünftes stimmt. Aber IBW. Mit mehr Vokabeln.
- IBW, 3. Semester | Im dritten hab ich noch geschlafen. Fünftes.

? Was trink ich beim Lernen?
+ Iced Latte | Kalt, groß, leise. In dieser Reihenfolge.
- Matcha mit Hafermilch | Das ist die vom Sonnentisch. Ich brauch Koffein.
- Schwarzen Filterkaffee | Schwarz ist mir zu ernst. Und heiß ist mir zu laut.

? Was stört mich hier am meisten?
+ Lärm in der Ruhezone | Ja. Und du hast es geflüstert. Das ist Stil.
-! Besetzte Steckdosen | Auch schlimm. Aber eine Steckdose telefoniert nicht.
- Kaputte Rolltreppen | Ich geh nie runter. Also: nein. Lärm.

? Womit macht man mir eine Freude?
+ Mit einem guten Skriptum | Papier, gelb markiert, gratis. Romantischer wird’s nicht.
- Mit einer guten Lerngruppe | Eine Gruppe ist Lärm mit Terminen. Skriptum.
- Mit einer guten Playlist | Ich hab Stille. Die läuft in Dauerschleife.

? Welcher Platz ist meiner?
+ Der am Fenster | Der am Fenster. Er weiß es auch.
- Der bei der Steckdose | Schön wär’s. Da schläft einer. Fenster.
- Der beim Drucker | Neben dem Drucker? Freiwillig? Fenster.

? Was davon steht auf meiner Karte?
+ Ruhe | Ruhe. Ganz oben. Danke, dass du’s leise sagst.
- Geduld | Hab ich. Steht aber nicht drauf. Ruhe schon.
- Pünktlichkeit | Hab ich auch. Steht da aber nicht. Ruhe.
`,"bib-c"),M={id:"bib",lore:{before:"Sitzt seit 7:58 am Fensterplatz. Hat das 1v1 im 4. Stock noch nie verloren.",after:"Neben ihrer Pausenuhr liegt seitdem eine zweite. Die gilt für deinen Platz."},opener:["Psst. Das hier ist die Ruhezone.","Du hast genau eine Pausenuhr. Flüster.","Ich lerne seit 7:58. Mach’s kurz. Und leise.","Der Platz ist frei. Der daneben auch. Die Stille nicht.","Setz dich. Aber so, dass man es nicht hört."],exchanges:p,checks:W,win:{s3:["Na gut. Du darfst mir den Platz freihalten. Ab morgen. Um 7:57.","Du hast mich kein einziges Mal gestört. Komm morgen wieder. Leise."],s2:["Okay. Du darfst meine Pausenuhr halten. Nur halten.","Setz dich. Und flüster so wie am Schluss, nicht wie am Anfang."],s1:["Fünf Minuten neben mir. Die Pausenuhr läuft. Kein Wort.","Gerade noch. Du darfst hier lernen. Mit einem Sessel Abstand."]},lose:{hearts:["Psst. Das war’s. Die Ruhezone hat entschieden.","Ich stell dir eine Pausenuhr. Auf null."],out:["Meine Pausenuhr ist abgelaufen. Deine auch.","Kapitel vier wartet. Du nicht mehr."],time:["Zeit um. Ich hab in der Zeit eine ganze Seite gelernt."]},share:{win:"Ich hab im 4. Stock geflüstert und darf jetzt der Bib-Dauercamperin den Platz freihalten. Rizz-Story",lose:"Ich hab in der Ruhezone geredet. Die Bib-Dauercamperin hat mir die Pausenuhr auf null gestellt."}},A=t(`
1 1 karte mag0 first
? Mein Glas ist leer. Das ist kein gutes Zeichen für dich.
+ hilfe | Matcha mit Hafer? Ich geh eh zur Theke. | Mit Hafer. Du hast Due Diligence gemacht. Tatsächlich.
~ witz | Oder es ist schon halb voll? | Leer ist leer. Das ist Buchhaltung, keine Philosophie.
- hilfe | Ich hol dir schnell einen Iced Latte. | Iced Latte. Spannend. Für wen auch immer der gedacht war.

2 1 karte mag1
? Ich hab 400 Zeilen. Und die Maus ist mir zu langsam.
+ hilfe | Strg und Pfeil runter. Eine Sekunde. | Strg und Pfeil. Tatsächlich. Du sprichst meine Sprache.
~! ehrlich | 400? Ich hör meistens bei 40 auf. | Bei 40 fängt es bei mir an. Aber danke für die Offenheit.
- hilfe | Nimm meine Maus, die ist schneller. | Eine Maus. Für mich. Das ist fast eine Beleidigung. Fast.

3 1 wort „Kurz, bitte.“
? Und was machst du so? Kurz, bitte.
+ ehrlich | BWL. Und dir gerade in der Sonne stehen. | Kurz und wahr. Geh einen Schritt nach links. Dann reden wir.
~ lahm | Ach, dies und das. | Dies und das. Klingt nach einem sehr breiten Portfolio.
- buzz | Ich baue gerade meine Personal Brand auf. | Ich hab drei Praktika in Private Equity. Erzähl mir nichts von Brand.

4 2 vorhin Zwanzig Minuten Karriere hatte sie heute schon
^unimpressed
< Heute hat mir schon wer seine Karriere erklärt. Zwanzig Minuten.
? Spannend, oder? Und wie schaut dein Fünfjahresplan aus?
+! witz | Heute: sitzen. Der Rest ist offen. | Ein Plan mit Puffer. Der erste heute, der mich nicht müde macht.
~ ehrlich | Master vielleicht. Mehr weiß ich nicht. | Mehr weiß niemand. Du gibst es nur zu.
- angeber | Erst Beratung, dann mein eigener Fonds. | Nummer zwei heute. Wortgleich. Ihr solltet euch zusammentun.

5 1 karte flag
? Der Tisch in der Sonne ist jeden Tag meiner. Fragst du dich, wie?
+ frage | Ja. Wann musst du dafür da sein? | Um 7:30. Kein Nachname, nur ein Wecker. Gute Frage.
~ lob | Respekt. Beste Lage am ganzen Campus. | Lage, Lage, Lage. Du hast nur nicht gefragt, was sie kostet.
- flag | Reserviert den dein Papi? | Den reserviert ein Wecker. Mein Vater schläft da noch.

6 2 tisch „London, 11:00“ steht am Handy
@handy Ihr Handy vibriert: „London, 11:00“.
? Erzähl ruhig weiter. Ich hab noch … zwei Minuten.
+ tschuess | Dann viel Glück mit London. Bis später. | Danke. Du hast mitgelesen. Ausnahmsweise finde ich das gut.
~ frage | Ist das wegen dem Praktikum? | Ja. Und jetzt sind es noch neunzig Sekunden. Frag mich um zwölf.
- ueber | Perfekt! Zwei Minuten reichen mir locker. | Dir schon. Mir nicht. Das war das Problem.

7 2 tisch Sie dreht den Laptop zu dir
@laptop Sie dreht den Laptop ein Stück zu dir.
? Das ist nur eine kleine Tabelle. Nichts Besonderes.
+ frage | Was rechnet die da ganz rechts? | Den Zinseszins über zehn Jahre. … Setz dich. Das dauert.
~ lob | Schaut echt super aus! | „Super“ sagt man zu Kuchen. Aber gut, du hast hingeschaut.
- tschuess | Dann lass ich dich in Ruhe rechnen. | Ich hab den Laptop zu dir gedreht. Zu DIR.

8 1 karte mag2
? Nächste Woche bin ich weg. Endlich Schnee.
+ frage | Kitzbühel? Wie liegt’s denn heuer? | Achtzig Zentimeter am Berg. Tatsächlich. Du fragst das Richtige.
~! ehrlich | Ich kann nur rodeln. Und das schlecht. | Rodeln ist ehrlich. Man sieht sofort, wer übertreibt.
- angeber | Ich fahr ja nur noch abseits der Piste. | Natürlich. Die Bergrettung kennt solche Sätze auswendig.

9 2 wort „Oder?“ Sie testet, ob du es zugibst
? Du weißt eh, was ein LBO ist, oder?
+ ehrlich | Nein. Erklärst du’s mir? | Gern. Man kauft etwas mit Geld, das man nicht hat. Setz dich.
~! witz | Irgendwas mit Schulden und Mut? | Grob richtig. Spannend grob. Aber richtig.
- angeber | Klar. Damit hab ich täglich zu tun. | Dann sag mir, wofür das L steht. … Dachte ich mir.

10 2 vorhin Zwanzig Stunden Nebenjob
< Ich arbeite zwanzig Stunden neben der Uni. Glaubt mir niemand.
? Rate, was die Leute stattdessen denken.
+ ehrlich | Dass dir jemand alles zahlt. Nervt sicher. | Seit fünf Semestern. Du bist der erste Mensch, der „nervt“ sagt.
~ witz | Dass du nie schläfst? | Das stimmt zumindest. Das andere nicht.
- flag | Dass Papi zahlt. Und, zahlt er? | Ich hab dir die Antwort vorher gegeben. In Stunden pro Woche.

11 1 tisch Sie blinzelt in die Sonne
@blick Die Sonne steht tief. Sie blinzelt.
? Ich seh den halben Bildschirm nicht mehr. Aber ich geh nicht weg.
+ hilfe | Soll ich mich kurz davorstellen? | Du bist mein Sonnenschirm. Spannend. Bleib genau so.
~ witz | Der Tisch wandert. Du bleibst. | Die Erde dreht sich. Ich hab reserviert.
- da | (Solidarisch mitblinzeln.) | Sehr solidarisch. Den Bildschirm seh ich tatsächlich trotzdem nicht.

12 2 laune Sie ist stolz und sagt es nicht
^amused
? Ich hab die Zusage. Aus London. Es ist aber keine große Sache.
+ lob | Doch. Gratuliere. Das ist groß. | … Danke. Du bist der erste Mensch, der mir widerspricht.
~ frage | Und wann geht’s los? | Im Juli. Aber du hast das Gratulieren übersprungen.
- da | (Kurz nicken und weitertippen.) | … Genau. Keine große Sache. Danke fürs Nicken.

13 1 karte mag1
? Du hast gerade mit der Maus kopiert. Ich hab es gesehen.
+ ehrlich | Erwischt. Zeigst du mir, wie’s besser geht? | Strg C. Strg V. Und atmen. Du lernst schnell. Tatsächlich.
~! witz | Die Maus und ich, wir sind noch frisch. | Dann ist der Abschied leichter. Leg sie weg. Langsam.
- rat | Hauptsache, das Ergebnis passt. | Das sagt jeder, bevor er drei Stunden länger braucht als ich.

14 2 wort „Aus Höflichkeit“: Sie will es kurz
? Wo warst du im Sommer? Ich frag aus Höflichkeit.
+ witz | Im Keller vom LC. Zwei Wochen Vollpension. | Prüfungswoche all inclusive. Das nächste Mal frag ich mit Interesse.
~ ehrlich | Daheim. Es war ruhig. | Ruhig. Höfliche Frage, höfliche Antwort. Wir sind quitt.
- ueber | Oh, also, zuerst Kroatien, dann Bali … | Ich hatte „aus Höflichkeit“ gesagt. Das war der Warnhinweis.

15 2 tisch Zwei Gläser stehen da
@glas Zwei Matcha auf dem Tisch. Einer ist voll.
? Setz dich ruhig. Der ist … also, der wird sonst kalt.
+ frage | Ist der für jemand Bestimmten? | Er war für jemanden. Der kommt nicht. Jetzt ist er deiner. Mit Hafer.
~ da | (Hinsetzen und trinken.) | Du hättest fragen können. Aber gut. Weg ist weg.
- witz | Trinkst du immer doppelt? | Nein. Ich hab auf jemanden gewartet. Danke fürs Nachbohren.

16 1 wort Sie will was Konkretes
? Alle sagen, sie „interessieren sich für Finance“. Und du?
+ ehrlich | Ich mag Tabellen. Der Rest kommt noch. | Tabellen zuerst. So hat es bei mir auch angefangen.
~ frage | Was genau fragen die Leute da so? | „Kannst du mich wo empfehlen?“ Du fragst wenigstens schlauer.
- buzz | Ich brenne für Zahlen und Impact. | Wer brennt, hat keine Reserven. Nächster.

17 2 karte flag
? Mein Vater kommt heute auf den Campus. Frag nicht.
+ da | (Nicken.) Willst du noch einen Matcha? | Danke. Du kannst tatsächlich zuhören. Ja, bitte. Mit Hafer.
~! witz | Ich hab nichts gehört. | Gut. Ich hab auch nichts gesagt.
- flag | Oh, was macht der eigentlich beruflich? | „Frag nicht“ hatte zwei Wörter. Du hast beide überlesen.

18 2 wort „Ich brauch keine Lösung“
? Ich brauch keine Lösung. Ich will mich nur kurz aufregen.
+ da | Bitte. Ich hab Zeit. | Dieses Modell. Dieser Mensch. DIESE Schriftart. … Danke. Weiter geht’s.
~ frage | Über wen? | Über eine Excel-Datei. Mit verbundenen Zellen. Du verstehst.
- hilfe | Okay, hast du’s schon neu gestartet? | Ich hab „keine Lösung“ gesagt. Du bist wie ein Helpdesk mit Schuhen.

19 2 vorhin:2 Vierhundert Zeilen, ohne Maus
? Meine Tabelle ist übrigens fertig. Rate, wie lang ich gebraucht hab.
+ da | Für 400 Zeilen? Ohne Maus zehn Minuten. | Neun. Und du hast dir die 400 gemerkt. Spannend.
~ witz | Länger, als du zugibst? | Kürzer, als du glaubst. Neun Minuten.
- lob | Bei dir? Sicher nur eine Sekunde! | 400 Zeilen. Ich bin gut, nicht magisch. Neun Minuten.

20 3 vorhin:12 Die Zusage aus London
? Ich überleg, ob ich absage. Alle sagen, das wäre verrückt.
+ frage | London absagen? Was hält dich hier? | Dass mich hier niemand mit einem Lebenslauf verwechselt. Gute Frage.
~ ehrlich | Ich wüsst es auch nicht. | Beruhigend. Ich dachte, das geht nur mir so.
- rat | Mach’s! So eine Chance kommt nie wieder. | Du klingst wie alle. Ich hab alle schon gefragt.

21 1 karte mag0
? Sie haben hier nur noch Kuhmilch. Dienstag. Mitten in Europa.
+ hilfe | Der Kiosk im TC hat Hafer. Ich schau. | Du gehst wegen Hafer zum TC. Das nenne ich Marktrecherche.
~ witz | Eine Lieferkettenkrise. Um 10:40. | Du machst Witze. Ich hab einen Notfallplan. Er heißt Tee.
- rat | Probier halt einmal normale Milch. | „Normal.“ Spannend, wie viel in einem Wort stecken kann.

22 2 laune Sie ist müde und lächelt trotzdem
@muede Sie lächelt. Der dritte Matcha ist leer.
? Alles bestens. Drei Fristen, zwei Interviews, null Schlaf.
+ frage | Und wie geht’s dir wirklich? | … Müde. Tatsächlich sehr. Danke, dass du „wirklich“ gesagt hast.
~ hilfe | Magst du noch einen Matcha? | Der vierte. Dann vibriert der Tisch. Aber lieb gedacht.
- lob | Wahnsinn, wie du das alles schaffst! | Ich schaff es ja gerade nicht. Aber schön, dass es so aussieht.

23 1 wort Drei Worte, nicht fünf
? Beschreib dich in drei Worten. Ich hab nicht viel Zeit.
+! ehrlich | Pleite. Pünktlich. Lernwillig. | Pleite und lernwillig. Ich seh Potenzial. Und kein Vermögen.
~ lahm | Nett. Höflich. Normal. | Klingt wie eine Hotelbewertung. Drei Sterne.
- buzz | Visionär. Disruptiv. Skalierbar. | Die drei Worte aus jedem Deck, das ich abgelehnt hab.

24 2 tisch Auf dem Laptop klebt „ATMEN“
@zettel Eine Haftnotiz am Laptop: „ATMEN“.
? Nervös? Ich? Vor einem Gespräch? Bitte.
+ witz | Der Zettel da ist auch nur Deko, oder? | … Der Zettel gehört dem Laptop. Er ist nervös. Danke.
~ ehrlich | Ich wär’s an deiner Stelle. | Du bist ja auch ein Mensch. Ich übe noch.
- angeber | Ich bin da immer völlig ruhig. | Schön. Das hilft mir jetzt ungefähr gar nicht.

25 2 karte mag2
? Ich überleg, ob ich Ski fahr oder das Modell fertig rechne.
+ witz | Das Modell rechnest du im Lift. | Im Lift rechnen. Du hast Kitzbühel verstanden. Und mich.
~ frage | Wann ist denn die Abgabe? | Am Freitag. Du fragst wie meine innere Stimme. Lästig, aber richtig.
- rat | Zuerst die Arbeit, dann das Vergnügen. | Das stand auf dem Kalender meiner Volksschule. Im Februar.

26 1 karte mag1
? Kannst du mir bei einer Formel helfen? Ganz kurz.
+ frage | Zeig her. Was soll am Ende rauskommen? | „Was soll rauskommen.“ So fängt ein Mensch an, der Excel mag.
~ hilfe | Ich glaub, da hilft ein SVERWEIS. | Glauben hilft bei Excel nicht. Aber die Richtung stimmt.
- hilfe | Gib her, ich klick mich schnell durch. | Klicken. Ich hör im Kopf ein Mausrad und es tut weh.

27 2 wort „Ehrlich“ sagt sie nur einmal
? Findest du mich arrogant? Du darfst ehrlich sein. Einmal.
+ ehrlich | Am Anfang ja. Seit der Tabelle nicht. | Seit der Tabelle. Damit kann ich arbeiten. Danke.
~ witz | Nur vor dem ersten Matcha. | Vor dem ersten Matcha bin ich gar nichts. Nicht einmal arrogant.
- lob | Nein! Du bist perfekt, so wie du bist! | Ich hab dir einen Gutschein gegeben. Du hast ihn verschenkt.

28 2 vorhin Sie mag kein Handy am Tisch
< Wer hier als Nächstes sein Handy auf den Tisch legt, zahlt.
? Also. Wo waren wir? Dein Handy leuchtet übrigens.
+ da | (Handy umdrehen und einstecken.) | Ohne hinzuschauen. Selbstbeherrschung. Schwer zu finden.
~ witz | Das leuchtet nur vor Freude. | Es darf sich in deiner Tasche weiterfreuen.
- ehrlich | Sorry, ganz kurz, das ist wichtig. | Ganz kurz kostet einen Matcha. Mit Hafer. Danke.

29 3 karte mag0
@becher Vor ihr steht schwarzer Kaffee.
? Schau nicht so. Heute halt einmal Kaffee.
+ frage | Was ist passiert? | Das Modell ist abgestürzt. Um vier Uhr früh. Matcha war zu sanft.
~ da | (Nicken. Nichts über Matcha sagen.) | Du hast es gemerkt und geschwiegen. Halbe Punktzahl. Mit Stil.
- hilfe | Moment, ich hol dir schnell Matcha! | Ich hab mir den Kaffee ausgesucht. Karten erklären nicht alles.

30 3 karte mag2
? Ich fahr heuer nicht nach Kitzbühel. Ich fahr zu meiner Oma.
+ lob | Klingt nach dem besseren Winter. | Tatsächlich. Sie hat keinen Lift, aber Strudel. Du verstehst das.
~ frage | Und wo wohnt die? | In Zwettl. Es gibt dort Schnee, aber kein Netz. Herrlich.
- witz | Oje! Ist das Geld aus? | Nein. Die Zeit mit ihr wird weniger. Das ist etwas anderes.

31 2 wort Sie sagt Nein, höflich
? Nächste Woche? Eher nicht. Ich hab Prüfungen.
+ tschuess | Alles klar. Dann viel Erfolg dabei. | Kein Nachverhandeln. Selten. Frag mich nach dem 20. noch einmal.
~ frage | Und danach? | Danach ist ein weites Feld. Aber du hast gefragt, nicht gedrängt.
- draeng | Einen Kaffee kriegst du sicher unter. | Ich hab ein Nein geschickt. Du hast ein Gegenangebot gelesen.

32 3 laune Sie ist zu freundlich
^amused
? Oh, erzähl mir mehr von deiner Krypto-Strategie. Bitte. Alles.
+! witz | Kaufen, weinen, löschen. Das war alles. | Ein vollständiger Zyklus. So ehrlich steht das in keinem Prospekt.
~ ehrlich | Das war gerade Ironie, oder? | Ja. Du hast sie erkannt. Das schützt dich vor vielem.
- angeber | Gern! Also, eingestiegen bin ich 2021 … | „Alles“ war nicht ernst gemeint. Spannend, wie verlässlich das klappt.

33 1 tisch Sie packt zusammen
@tasche Sie klappt den Laptop zu und packt ein.
? Es war tatsächlich ganz nett.
+ tschuess | Fand ich auch. Komm gut ins Seminar. | Kurz, freundlich, kein Anhang. So verabschiedet man sich.
~ frage | Sitzt du morgen wieder da? | Ich sitz immer da. Die Frage war rhetorisch, ich nehm sie trotzdem.
- draeng | Warte, nur noch fünf Minuten! | Mein Laptop ist zu. Das ist bei mir eine Unterschrift.

34 2 vorhin Sie hat das Wort „Netzwerk“ satt
< Wenn heute noch wer „Netzwerk“ sagt, trink ich allein weiter.
? Und warum bist du eigentlich stehen geblieben?
+ ehrlich | Der Tisch war der einzige mit Sonne. | Die Sonne also. Ein nachvollziehbares Motiv. Setz dich an den Rand.
~ lob | Du hast nett geschaut. | Hab ich nicht. Aber ich lass es heute so stehen.
- buzz | Man soll ja neue Kontakte knüpfen. | Das war „Netzwerk“ in einem Mantel. Ich hab es erkannt.

35 2 laune Sie hat einen Fehler gemacht
@laptop In der Tabelle steht: #DIV/0!
? Schau nicht hin. Das ist … Absicht.
+! witz | Klar. Eine sehr moderne Zahl. | Zeitgenössisch. Ich nenn es Kunst. Und jetzt dreh dich kurz um.
~ hilfe | Da ist irgendwo eine Null im Nenner. | Ich weiß. Ich weiß es seit einer Stunde. Aber du hast recht.
- ueber | Das passiert mir ja zum Glück nie. | Dann rechnest du zu wenig. Wer viel teilt, teilt auch durch null.

36 2 wort Worüber redet DU?
? Alle reden mit mir über Geld. Worüber redest du?
+ frage | Was würdest du lieber hören? | … Das hat noch niemand gefragt. Musik. Oder Strudelrezepte.
~ witz | Über Geld. Aber nur, weil’s fehlt. | Der Mangel als Thema. Immerhin eine neue Perspektive.
- profil | Über Kitzbühel! Das magst du doch! | Du liest ab. Man hört die Karte rascheln.
`,"sophia-r"),E=s(`
? Was trink ich, wenn ich gute Laune hab?
+ Matcha mit Hafermilch | Tatsächlich. Du bist besser vorbereitet als mein Lerngruppen-Chat.
- Matcha mit Mandelmilch | Knapp. Mandel ist letztes Jahr. Hafer.
- Iced Latte mit Hafermilch | Hafer stimmt. Der Rest gehört in den 4. Stock.

? Wo bin ich im Winter?
+ In Kitzbühel | Richtig. Du darfst mich danach nach dem Schnee fragen.
-! In St. Anton | Das ist die Konkurrenz. Sag das nie auf der Piste.
- In London | Das ist der Sommer. Mit Regen. Kitzbühel.

? Was fragt man mich besser nicht?
+ Was mein Vater macht | Genau. Und du hast nicht gefragt. Das merk ich mir.
- Was ich verdiene | Zu wenig, wie alle im Praktikum. Aber die Frage geht.
- Wann ich gehe | Jederzeit. Die Frage ist erlaubt. Die Antwort nicht immer.

? Was ist meine SBWL?
+ Finance | Finance. Natürlich. Was sonst.
- Accounting | Der Nachbartisch. Nette Leute. Weniger Sonne.
- Entrepreneurship | Ich investiere in Gründerinnen. Ich bin keine.

? Wie bedien ich Excel?
+ Ohne Maus | Ohne Maus. Schneller, als du schauen kannst.
-! Ohne Fehler | Schön wär’s. Aber so steht es nicht auf der Karte. Ohne Maus.
- Ohne Formeln | Dann wär es Word. Bitte.

? Welcher Tisch ist meiner?
+ Der in der Sonne | Mein Tisch. Du darfst in seinen Schatten.
- Der beim Eingang | Zugluft. Und Erstis. Nein.
- Der neben der Theke | Dort stellt man sich an. Ich sitze. In der Sonne.

? Welches Gebäude? Hier. Jetzt.
+ Campus-Café | Tatsächlich. Du weißt, wo du bist. Das können hier nicht alle.
- Gründerzentrum | Dort gibt es Filterkaffee. Ich hab Standards.
- TC-Lernzone | Zu laut, zu schattig, zu wenig Milchschaum.

? Was von meiner Karte kann ein Computer?
+ Excel | Excel. Und ich, ohne Maus. In dieser Reihenfolge.
- PowerPoint | Folien sind für Leute ohne Zahlen. Excel.
- Python | Kann ich auch. Steht aber nicht da. Genau lesen.
`,"sophia-c"),v={id:"sophia",lore:{before:"Sitzt seit dem 1. Semester am Sonnentisch. Niemand weiß, wie sie ihn reserviert.",after:"Hat dir ihre Excel-Vorlage geschickt. Ohne Begleittext. Das ist bei ihr Zuneigung."},opener:["Spannend. Du stehst in meiner Sonne.","Tatsächlich. Jemand traut sich an meinen Tisch.","Du hast drei Minuten. Mein Matcha wird kalt.","Der Sessel ist frei. Tatsächlich. Noch.","Du schaust auf meine Tabelle. Mutig."],exchanges:A,checks:E,win:{s3:["Spannend. Du darfst morgen wieder an meinen Tisch. In die Sonne, sogar.","Ich schick dir meine Excel-Vorlage. Ohne Begleittext. Das ist viel bei mir."],s2:["Tatsächlich ganz nett. Du darfst meinen Matcha tragen. Bis zur Theke.","Okay. Ein Kaffee. Ich zahl. Und ich such den Tisch aus."],s1:["Knapp. Wie ein Deal, der gerade noch durchgeht. Fünf Minuten.","Du bist ein Risiko. Aber ein kleines. Setz dich an den Rand."]},lose:{hearts:["Spannend. Dieses Gespräch hat einen negativen Kapitalwert.","Ich steig aus. Ohne Rendite. Tatsächlich schade."],out:["Mein Matcha ist leer. Unser Gespräch auch.","Ich hab um 11 ein Recruiting-Gespräch. Ein echtes."],time:["Zeit um. Die Sonne ist weitergewandert. Ich auch."]},share:{win:"Ich hab BWL-Sophia-Amalia mit Excel-Shortcuts beeindruckt. Ohne Maus. Ohne Papi-Frage. Rizz-Story",lose:"Ich hab Sophia-Amalia gefragt, ob das der Papi zahlt. Sie sitzt jetzt allein in der Sonne. Zu Recht."}},F=t(`
1 1 karte mag0 first
? Hast du dieses Buch gelesen? Überleg gut, was du sagst.
+ ehrlich | Zwölf Seiten. Und den Buchrücken. | Zwölf Seiten plus Rücken. Eine belastbare Aussage. Weiter.
~! witz | Nur die Fußnoten. | Nur die Fußnoten. Der beste Teil. Ich glaub dir kein Wort.
- flag | Klar. Ich lese immer alles. | „Immer alles.“ Zwei Wörter, zwei Einsprüche.

2 1 karte mag1
? Mein grüner Marker ist leer. Grün ist die Ausnahme.
+ hilfe | Ich hab einen grünen. Bitte sehr. | Die Ausnahme ist gerettet. Und damit das ganze Strafrecht.
~ rat | Nimm so lang Türkis. | Türkis ist eine Auslegung von Grün. Vertretbar.
- witz | Dann gibt’s heute halt keine Ausnahmen. | Ohne Ausnahmen hab ich kein Studium. Und keine Laune.

3 1 karte flag
? Kommst du pünktlich zur Lerngruppe?
+ ehrlich | Meistens. Am Dienstag eher nicht. | „Meistens“, mit Ausnahme. Das ist ein Satz, dem ich glaube.
~ lahm | Ich bemüh mich. | Bemühen schuldet keinen Erfolg. Aber gut, vermerkt.
- flag | Immer! Auf mich ist Verlass! | „Immer.“ Ich brauch nur einen Dienstag, dann bist du widerlegt.

4 1 karte mag2
? Meine längste Fußnote ist länger als der Text drüber.
+ frage | Und was steht drin? | Das, was ich eigentlich sagen wollte. Endlich fragt das wer.
~! witz | Dann ist der Text die Fußnote. | Eine Umkehr der Beweislast. Elegant. Das merk ich mir.
- tschuess | Dann lass ich dich einmal weiterschreiben. | Ich hatte eine Rückfrage erwartet. Eine kleine. Mit Stern.

5 2 vorhin Sie wurde heute siebenmal unterbrochen
< Im Seminar haben mich heute sieben Leute unterbrochen.
? Also, was ich eigentlich sagen wollte, war …
+ da | (Warten, bis sie fertig ist.) | … dass man mich ausreden lassen kann. Beweis erbracht. Danke.
~ frage | War was? | Fast. Du hast eine halbe Sekunde zu früh gefragt.
- witz | „Es kommt drauf an“? | Unterbrechung Nummer acht. Sie war lustig. Gezählt wird sie trotzdem.

6 2 tisch Das Buch rutscht, und sie sagt Nein
@buch Das Gesetzbuch rutscht ihr vom Arm.
? Ich brauch keine Hilfe. Das ist ein Gleichgewicht.
+ da | (Ihr nur die Tür aufhalten.) | Die Tür war nicht Teil meines Neins. Sauber gelöst.
~ witz | Ein Gleichgewicht mit 2.000 Seiten. | 2.340. Und es hält. Noch.
- hilfe | (Ihr das Buch abnehmen.) | Ich sagte Nein. Das war eine Willenserklärung, kein Vorschlag.

7 1 karte mag0
? Du meldest dich „bald“. Definier „bald“.
+ ehrlich | Donnerstag. Bis 18 Uhr. | Datum und Uhrzeit. Ich hab Gänsehaut. Juristische.
~ lahm | In ein paar Tagen. | „Ein paar“ ist zwischen drei und verjährt. Akzeptiert, knapp.
- flag | So schnell es geht. Wie immer! | „Wie immer.“ Das beruhigt mich überhaupt nicht.

8 1 laune Sie freut sich, ganz leise
^charmed
? Wir haben den Moot Court gewonnen. Knapp. Aber gewonnen.
+ lob | Gewonnen ist gewonnen. Gratuliere! | Danke. Kein „aber“. Das ist heute das schönste Urteil.
~ frage | Wie knapp? | Zwei Punkte. Präzise Nachfrage. Gratulieren wär auch gegangen.
- da | (Anerkennend die Augenbraue heben.) | Fürs Protokoll: eine Augenbraue. Keine Worte.

9 2 wort „Rein hypothetisch“ ist es sicher nicht
? Rein hypothetisch: Würdest du mit wem wie mir einen Kaffee trinken?
+! witz | Rein hypothetisch: Donnerstag, sechs Uhr? | Hypothetisch ja. Praktisch auch. Schreib es dir auf.
~ ehrlich | Ja. Auch nicht hypothetisch. | Du überspringst die Theorie. Mutig. Ich mag die Theorie.
- spruch | Mit dir? Überallhin und für immer! | Ich hab Kaffee gesagt. Du hast einen unbefristeten Vertrag gelesen.

10 3 wort Eine Suggestivfrage
? Du findest doch auch, dass Jus das schwerste Studium ist, oder?
+! witz | Einspruch. Suggestivfrage. | … Stattgegeben. Du bist der erste Mensch, der das merkt.
~ ehrlich | Kommt drauf an, wen man fragt. | Mein Satz. In deinem Mund. Fast hätte er gewirkt.
- lob | Ja, sicher! Das allerschwerste! | Das war ein Test. Du hast ihn mit Schleife zurückgegeben.

11 2 vorhin „Das bleibt unter uns.“
< Ich sag das genau einmal, und es bleibt unter uns.
? Ich hab bei einer Verhandlung gekichert. Laut. Im Publikum.
+ da | Welche Verhandlung? Ich hab nichts gehört. | Verschwiegenheit ohne Vertrag. Du bist ein seltener Fund.
~ frage | Worüber denn? | Der Beklagte hieß Kläger. … Reicht das als Milderungsgrund?
- witz | Das muss ich sofort allen erzählen! | Du hattest eine einzige Pflicht. Eine.

12 1 karte mag1
? Gelb ist die Frist, Blau die Definition. Rate, was Rot ist.
+ witz | Alles, was sicher zur Prüfung kommt? | Und jede Seite ist rot. Du hast das System verstanden. Leider.
~ frage | Die Ausnahme von der Ausnahme? | Das ist Orange. Aber du denkst in die richtige Richtung.
- lob | Deine Lieblingsfarbe! | Lieblingsfarbe. Das ist kein Malbuch. Es ist ein System.

13 2 tisch Sie bittet dich nur zu lesen
@handy Am Handy: „Sehr geehrter Vermieter …“
? Kannst du kurz drüberlesen? Nur lesen.
+ da | (Lesen.) Klar formuliert. Schick’s ab. | Klar formuliert. Das hat mein Vermieter noch nie zu mir gesagt.
~ hilfe | Den dritten Satz würd ich streichen. | „Nur lesen.“ … Aber der dritte Satz ist wirklich überflüssig.
- rat | Schreib netter, dann hilft er dir eher. | Seit Oktober schreib ich nett. Seit Oktober tropft es.

14 1 wort „Ja oder nein.“
? Hast du je die AGB gelesen? Ja oder nein.
+ ehrlich | Nein. | Ein Wort, ein Geständnis. So rasch gesteht hier selten wer.
~! witz | Den Anfang. Also den Titel. | „Allgemeine“. Immerhin. Damit liegst du über dem Schnitt.
- lahm | Das kommt ganz auf die AGB an. | Das ist fast mein Satz. Und hier passt er zum ersten Mal nicht.

15 2 karte flag
@uhr Es ist 15:50. Ausgemacht war 15:40.
? Du hast geschrieben: „Ich komm nie zu spät.“
+ ehrlich | Zehn Minuten. Tut mir leid. | Tatbestand, Einsicht, fertig. So kurz entschuldigt sich niemand.
~! witz | Das „nie“ zieh ich hiermit zurück. | Widerruf angenommen. Das Wort war ohnehin nicht zu halten.
- ehrlich | Die U2! Und dann die Rolltreppe! Und … | Drei Ausreden sind schwächer als eine. Und viel schwächer als keine.

16 2 laune Sie ärgert sich. Sie sucht keinen Trost
^unimpressed
? Zwei Punkte haben gefehlt. Zwei. Ich nehm Einsicht.
+ da | Zwei Punkte. Das ist echt bitter. | Bitter. Genau das Wort. Danke, dass du nichts dranhängst.
~ hilfe | Magst du, dass ich mitkomm? | Als seelischer Beistand? Ich überleg’s. Bring Schokolade mit.
- rat | Beim nächsten Antritt klappt’s sicher. | Du verhandelst schon den nächsten Fall. Ich bin noch bei diesem.

17 2 wort Sie will eine Definition, kein Lob
? Meine Mitbewohnerin sagt, ich sei „streng“. Definier das.
+! witz | Du bringst zu Monopoly die Regeln mit. | Mit Kommentar. Zweite Auflage. … Gut, ich bin streng.
~ frage | Wie definiert sie’s denn? | „Du hast den Putzplan nummeriert.“ Ein schwaches Argument.
- lob | Du? Du bist doch gar nicht streng! | Nett. Und in drei Minuten widerlegt. Ich wollte eine Definition.

18 1 karte mag0
? Wo treffen wir uns? Und sag nicht „irgendwo im D3“.
+ hilfe | D3, Erdgeschoss, linke Tür, 16 Uhr. | Ort, Tür, Zeit. Das könnte man einklagen. Wunderschön.
~ lahm | Beim Eingang vom D3. | Das D3 hat mehrere. Dein Satz ist anfechtbar.
- flag | Wir finden uns schon. Immer noch! | „Immer noch.“ Ich hab um eine Adresse gebeten, nicht um Schicksal.

19 2 vorhin:14 Die AGB, die niemand liest
? Du hast gerade wieder bei etwas auf „Zustimmen“ gedrückt.
+! ehrlich | Ungelesen. Zweites Geständnis. | Du bist rückfällig, aber kooperativ. Ich sehe von einer Anzeige ab.
~ frage | Was hab ich diesmal unterschrieben? | Vermutlich deine Seele. Artikel sieben. Ich schau nach.
- flag | Diesmal hab ich’s gelesen. Wie immer. | Vorhin war es noch ein Nein. Du widersprichst deiner eigenen Aussage.

20 2 tisch Die VO fängt gleich an
@uhr Die VO beginnt in einer Minute.
? Ich hätte da noch drei Anmerkungen zu deinem letzten Satz.
+ tschuess | Nach der VO. Ich wart hier draußen. | Vertagt, mit Termin. Du achtest auf Fristen. Angenehm.
~ frage | Welche ist die wichtigste? | Die zweite. Der Rest folgt schriftlich. Ich muss rein.
- ueber | Gern! Ich hab auch fünf zu deinem. | In einer Minute. Acht Anmerkungen. Rechne das bitte nach.

21 1 laune Sie erzählt es gern
^amused
? Heute hat mich wer „Frau Magister“ genannt. Ich bin noch nicht fertig.
+ frage | Und? Hast du widersprochen? | Nach elf Sekunden. Es waren schöne elf Sekunden.
~ witz | Zählt als Vorschuss. | Ein Vorschuss mit Rückzahlungspflicht. Ich lerne ja schon.
- rat | Das hättest du gleich klarstellen sollen. | Ich wollte dir eine Anekdote erzählen. Kein Verfahren eröffnen.

22 2 karte revier
? Du hast mich gesucht. Wo hast du zuerst geschaut?
+ profil | Im D3, vor dem Hörsaal. | Zutreffend. Ich stehe dort so oft, dass man mich nach dem Weg fragt.
~! witz | Dort, wo das Buch Schatten wirft. | Es wirft tatsächlich einen. Erstis setzen sich gern hinein.
- hilfe | In der Bib natürlich, im 4. Stock. | Dort sitzt Lena. Falsche Person, falsches Gebäude.

23 3 tisch Das Fenster ist offen und sie friert
@fenster Das Fenster ist offen. Sie fröstelt.
? Mir ist nicht kalt. Das ist nur die Lüftung.
+ da | (Aufstehen und das Fenster zumachen.) | Du hast den Sachverhalt geprüft statt meine Aussage. Danke.
~! witz | Die Lüftung heißt Jänner. | Ich nehm den Jänner ins Protokoll auf. Kalt ist mir trotzdem nicht.
- da | Okay. Dann lass ich’s offen. | Formal korrekt. Menschlich ein Fehlurteil.

24 2 wort „Beweisbar.“
? Sag was Nettes. Aber bitte etwas Beweisbares.
+ lob | Du hast vorhin drei Leuten die Tür gehalten. | Drei. Mit Zeugen. Dagegen kann ich nichts vorbringen.
~ lob | Du erklärst Sachen echt gut. | Schön. Beleg fehlt. Ich nehm’s mit einer Fußnote.
- spruch | Du bist die Beste. Für immer. | Behauptung, Superlativ, „immer“. Dreimal durchgefallen.

25 1 tisch Blau und Grün sind vertauscht
@marker Fünf Textmarker. Zwei liegen falsch herum.
? Irgendwer hat Blau und Grün vertauscht.
+ ehrlich | Das war ich. Ich hab was markiert. | Geständnis vor der Anklage. Das mildert die Strafe deutlich.
~ witz | Ein Fall für die Spurensicherung. | Die Spur führt zu deinem blauen Daumen. Ich warte.
- lahm | Ist doch egal, oder? | Für dich. Ich hab gerade eine Frist als Definition gelernt.

26 2 vorhin Sie hat schon Nein gesagt
< Meine Mitschrift geb ich nicht her. Das ist ein Grundsatz.
? Du schaust, als hättest du noch eine Frage.
+ tschuess | Nein. Grundsatz ist Grundsatz. | Kein Widerspruch. … Gut, dann erklär ich dir was. Freiwillig.
~! frage | Gibt’s zum Grundsatz eine Ausnahme? | Es gibt zu jedem eine. Zu diesem kenn nur ich sie. Netter Versuch.
- draeng | Nur dieses eine Mal? Bitte? | „Nur dieses eine Mal“ steht über jedem Grundsatz, der starb.

27 2 karte mag2
? Mein Betreuer will weniger Fußnoten. WENIGER.
+! witz | Mein Beileid. Zu jeder einzelnen. | Zu allen 214. Danke. Die Trauerfeier ist am Freitag.
~ frage | Von wie vielen auf wie viele? | Von 214 auf 90. Präzise Frage. Schmerzhafte Antwort.
- tschuess | Dann lass ich dich in Ruhe kürzen. | „Ruhe“. „Kürzen“. Zwei Wörter, die ich heute nicht hören wollte.

28 3 wort „Rein theoretisch“ fällt ihr das schwer
? Angenommen, ich lag vorhin falsch. Rein theoretisch. Was sagst du?
+ da | Nichts. Passiert mir dauernd. | Kein Triumph, keine Fußnote. Rein theoretisch: danke.
~! witz | Fürs Protokoll: Donnerstag, 15:52 Uhr. | Das Protokoll geht in meine Tasche. Und dort bleibt es.
- angeber | Siehst du! Hab ich doch gleich gesagt! | Ich wollte mich entschuldigen. Theoretisch. Der Antrag ist zurückgezogen.

29 2 vorhin:8 Sie hat den Moot Court gewonnen
? Jetzt wollen alle, dass ich nächstes Jahr wieder antrete.
+ frage | Beim Moot Court? Willst du denn? | Das hat bisher niemand gefragt. Ich glaub, ich will schlafen.
~ lob | Kein Wunder. Ihr habt ja gewonnen. | Mit zwei Punkten. Das vergessen alle. Du fast nicht.
- rat | Sicher! Das musst du ausnutzen! | „Müssen“ steht in keinem Paragrafen. Ich hab nachgesehen.

30 1 karte mag0
? Wie war die Prüfung? Und sag nicht „eh gut“.
+ ehrlich | Drei von vier Fragen. Die vierte war arg. | Ein Ergebnis mit Quote. Genau so spricht man mit mir.
~ lahm | Besser als gedacht. | Dafür müsste ich wissen, was du gedacht hast. Lückenhaft.
- flag | Super! Wie immer! | Ich glaub dir das „super“. Das „immer“ kostet dich Punkte.

31 2 laune Sie macht sich über sich selbst lustig
^amused
? Gestern hab ich eine Speisekarte auf Widersprüche geprüft.
+! witz | Und? Hält sie vor Gericht? | „Hausgemacht“ war nicht haltbar. Der Rest war köstlich.
~ frage | Und was hast du bestellt? | Die Suppe. Nach zwanzig Minuten Aktenstudium.
- da | (Besorgt nicken.) | Das war ein Scherz. Beweisstück A: Ich hab gelächelt.

32 1 tisch Hundert bunte Zettel im Buch
@buch Im Buch stecken hundert bunte Zettel.
? Frag mich was. Paragraf egal.
+ frage | Welchen magst du am liebsten? | Den über gefundene Schätze. Es gibt ihn wirklich. Setz dich.
~ frage | Was steht beim grünen Zettel? | Eine Ausnahme. Und beim nächsten auch. Ab da wird’s spannend.
- angeber | Nicht nötig. Die wichtigsten kenn ich. | Es gibt tausende. Welche waren das, die wichtigsten? … Eben.

33 2 wort Drei Sätze. Sie zählt mit
? Du hast drei Sätze. Der erste war „Hallo“.
+! witz | Dann nehm ich zwei kurze. Fertig. | Exakt ausgeschöpft. Ich gewähre dir eine Verlängerung.
~ frage | Zählt eine Frage auch als Satz? | Ja. Und jetzt hast du noch einen. Teure Erkenntnis.
- ueber | Okay, also, ich bin in Linz geboren, und … | Und, und, und. Ein Satz ohne Punkt ist trotzdem zu lang.

34 3 karte flag
? Ich sag immer, was ich denke. … Moment.
+! witz | Zu Protokoll: Du hast „immer“ gesagt. | … Erwischt. Vom eigenen Paragrafen. Ich lade dich auf was ein.
~ da | (Warten und nichts sagen.) | Ich hab’s selbst gehört. Danke, dass du es mich hast hören lassen.
- lob | Das find ich so super an dir! | Du hast den Fehler gelobt. Ausgerechnet den.

35 3 vorhin:16 Zwei Punkte und eine Einsicht
? Die Einsicht war heute. Du darfst fragen.
+ frage | Wegen der zwei Punkte? Und? | Einen hab ich bekommen. Einen. Es ist kompliziert. Gut gemerkt.
~ da | Magst du drüber reden? | Eigentlich ja. Aber du hättest einfach fragen dürfen.
- lob | Du hast sicher recht bekommen! | Zur Hälfte. Und jetzt muss ich deine Freude enttäuschen.

36 2 tisch Blumen ohne Absender
@blume Ein kleiner Blumenstrauß. Kein Zettel.
? Kein Absender. Das ist ein Indiz, kein Beweis.
+ frage | Und? Freut’s dich oder stört’s dich? | … Es freut mich. Das stand noch gar nicht zur Debatte.
~! witz | Ich beantrage eine Schriftprobe. | Ohne Schrift? Kühn. Aber der Eifer gefällt mir.
- spruch | Rate mal, wer da an dich gedacht hat. | Meine Oma. Sie vergisst jedes Mal den Zettel. Falsche Fährte.
`,"recht-r"),N=s(`
? Welche zwei Wörter hör ich am wenigsten gern?
+ „Immer“ und „nie“ | Zutreffend. Und in Anführungszeichen. Sehr sauber.
- „Vielleicht“ und „eventuell“ | Die liebe ich. Die lassen Luft. Falsch.
- „Morgen“ und „gleich“ | Das ist die Allergie einer Projektraum-Bewohnerin. Nicht meine.

? Wie viele Farben haben meine Textmarker?
+ Fünf | Fünf. Jede mit Zuständigkeit. Genau gelesen.
- Vier | Dann fehlt die Ausnahme von der Ausnahme. Fünf.
-! Sechs | Sechs wär Prahlerei. Fünf.

? Was lese ich in jedem Buch zuerst?
+ Die Fußnoten | Dort steht die Wahrheit. Klein gedruckt.
- Das Vorwort | Das Vorwort ist Höflichkeit. Fußnoten sind Substanz.
- Den Klappentext | Der Klappentext ist Werbung. Bitte.

? Was studier ich, und in welchem Semester?
+ Wirtschaftsrecht, 7. Semester | Beides richtig. Teilrichtig hätte nicht gereicht.
- Wirtschaftsrecht, 5. Semester | Fach richtig, Semester falsch. Teilweise stattgegeben: nein.
-! Volkswirtschaft, 7. Semester | Nur ein Wort daneben. Aber was für eines.

? Wo steh ich meistens?
+ Im D3, vor dem Hörsaal | Mit Buch unterm Arm. Ortsangabe vollständig.
- Im D2, vor dem Hörsaal | Ein Gebäude daneben. Frist versäumt.
- Im LC, vor dem Kopierer | Der Kopierer und ich reden nicht mehr miteinander.

? Welchen Satz mag ich am meisten?
+ „Donnerstag, 16 Uhr, D3.“ | Präzise Formulierung. Du hast die Karte ausgelegt. Lebensnah.
- „Wir sehen uns schon irgendwann.“ | Irgendwann ist keine Frist. Irgendwann ist eine Drohung.
- „Ich bin immer für dich da.“ | Lieb. Und mit „immer“ leider unhaltbar.

? Was klemmt unter meinem Arm?
+ Ein Gesetzbuch | Zwei Kilo Verantwortung. Richtig.
- Ein Laptop | Ein Laptop hat keine Fußnoten zum Anfassen.
- Ein Regenschirm | Ich trage die Rechtslage, nicht die Wetterlage.

? Was davon steht NICHT auf meiner Karte?
+ Pünktlichkeit | Korrekt. Ich setze sie voraus. Darum steht sie nicht dort.
- Fußnoten | Doch. Als drittes „Mag“. Bitte genau lesen.
- Präzise Formulierungen | Doch. Gleich als erstes. Das tat weh.
`,"recht-c"),K={id:"recht",lore:{before:"Gesetzbuch in Regenbogenfarben beklebt. Antwortet auf „Hallo“ mit einer Gegenfrage.",after:"Hat dich in ihrer Seminararbeit erwähnt. Fußnote 37. Unter Vorbehalt."},opener:["Es kommt drauf an, wer fragt. Also?","Ich hab um 16 Uhr Prüfung. Zur Sache.","Hallo. Vorbehaltlich weiterer Prüfung.","Guten Tag. Das ist noch keine Zusage.","Du hast eine Frage. Ich habe drei Rückfragen."],exchanges:F,checks:N,joker:{t:"Es kommt drauf an…",r:["Es kommt drauf an. Korrekt. Das ist die richtige Antwort auf fast alles.","Schon wieder? Korrekt. Aber ich hab’s bereits einmal protokolliert.","Ein drittes Mal. Das ist keine Argumentation mehr. Das ist ein Textbaustein."]},win:{s3:["Antrag angenommen. Kaffee, morgen, 15:50, D3. Die Frist ist verbindlich.","Ich erwähne dich in einer Fußnote. Das ist mehr, als die meisten kriegen."],s2:["Vorbehaltlich weiterer Prüfung: Du darfst mich zum Hörsaal begleiten.","Im Wesentlichen überzeugend. Ein Kaffee. Mit Frist."],s1:["Knapp. Das Verfahren wird nicht eingestellt. Kaffee, kurz.","Ich lasse dich zu. Unter Auflagen."]},lose:{hearts:["Klage abgewiesen. Kostenpflichtig.","Ich hab genug gehört. Die Beweisaufnahme ist geschlossen."],out:["Die Frist ist abgelaufen. Ich hab jetzt Prüfung.","Der Hörsaal geht auf. Das Gespräch ist vertagt. Auf unbestimmte Zeit."],time:["Fristversäumnis. Das kann ich leider nicht heilen."]},share:{win:"Ich hab die Wirtschaftsrechtlerin ohne ein einziges „immer“ überzeugt. Antrag angenommen. Rizz-Story",lose:"Ich hab der Wirtschaftsrechtlerin gesagt, dass ich nie zu spät bin. Klage abgewiesen, kostenpflichtig."}},B=t(`
1 1 karte mag0 first
? Kannst du bitte langsam reden? Mein Kopf ist literally voll.
+ da | Klar. Sag, wenn’s zu schnell wird. | Okay, das war perfekt. Tempo UND Notbremse. Setz dich.
~! witz | Klar. Ich. Rede. Ganz. Langsam. | Haha, okay, nicht SO langsam. Honestly.
- hilfe | Kein Problem, let’s switch to English! | No way. Ich will Deutsch üben. Englisch hab ich den ganzen Tag.

2 1 karte mag2
? Mathe für Business. Ich versteh literally nichts.
+ hilfe | Zeig her. Wir gehen’s langsam durch. | „Langsam“ und „wir“. Das sind meine zwei Lieblingswörter.
~! witz | Dann leiden wir heute zu zweit. | Gemeinsam leiden. Honestly, das ist schon mal ein Plan.
-x flag | Das ist doch easy. Nur Logik. | Okay. Wow. Das hat mir beim Aufnahmetest auch keiner gesagt. Bye.

3 1 karte mag1
? Am Donnerstag kochen wir in der WG. Kommst du?
+ hilfe | Gern! Was soll ich mitbringen? | Nachtisch! Du hast gefragt! Meine Mitbewohnerin liebt dich schon.
~ ehrlich | Gern. Ich kann aber nur Nudeln. | Das ist die Hälfte aller WG-Rezepte. Du passt rein.
- lahm | Wenn nichts anderes reinkommt, ja. | „Wenn nichts anderes.“ Okay. Dann kommen die Linsen ohne dich.

4 2 vorhin Sie will Deutsch üben, kein Englisch
< Bitte kein Englisch. Ich üb Deutsch. Auch wenn es weh tut.
? Wie sagt man … „I’m looking forward to it“?
+ hilfe | „Ich freu mich drauf.“ | Ich freu mich drauf. Ich. Freu. Mich. DRAUF. Oh, das ist schön.
~! witz | „Endlich Freitag.“ | Haha, das ist nicht dasselbe. Oder? In Wien vielleicht schon.
- hilfe | Sag’s ruhig auf Englisch, passt schon. | Du bist nett. Und genau so lern ich seit zwei Jahren nichts.

5 2 wort „Richtig?“ Sie fragt wirklich
? Ich hab geschrieben: „Der Regen ist mich egal.“ Richtig?
+ hilfe | Fast. „Mir egal.“ Sonst perfekt. | Mir! Danke. Endlich sagt’s wer. Alle anderen nicken immer.
~ ehrlich | Man versteht dich auf jeden Fall. | Okay, also falsch. Du bist höflich. Ich hab’s gehört.
- lob | Perfekt! Besser als die meisten hier! | Meine Mitbewohnerin lacht seit zehn Minuten. Es ist „mir“, oder?

6 2 laune Sie hat Heimweh
@handy Sie schaut auf ein Familienfoto.
? Zu Hause ist heute ein Fest. Alle sind da. Fast alle.
+ frage | Was gibt’s denn heute dort zu essen? | Oh. Alles. Und meine Tante singt. Okay, setz dich, ich erzähl’s dir.
~ da | Das ist sicher schwer heute. | Ja. Bisschen. Danke, dass du nicht „Kopf hoch“ sagst.
- rat | Zu Weihnachten siehst du sie eh wieder. | In zwei Monaten. Das Fest ist heute. Aber danke.

7 1 wort Sie sammelt Wiener Wörter
? Was heißt eigentlich „Das geht sich aus“? Alle sagen das.
+ hilfe | Es reicht. Zeit oder Platz. Gerade so. | Gerade so! Das ist mein ganzes Studium. Es geht sich aus!
~! witz | Das ist bei uns eine Religion. | Okay, und wo ist die Kirche? Bei der U2?
- rat | Das lernst du mit der Zeit schon noch. | Mit der Zeit. Wenn es sich ausgeht. Haha. Warte. Hab ich’s?

8 1 tisch Ihr Schirm ist kaputt
@schirm Ihr Schirm ist umgeklappt. Für immer.
? Regen seit drei Tagen. Und mein Schirm hat aufgegeben.
+ hilfe | Meiner reicht für zwei, bis zur U2. | Für zwei. Okay, das war smooth. Aber ich halt den Schirm.
~! witz | Keine Sorge, morgen ist’s nur windig. | Wind UND Regen? Das stand in keinem Welcome-Guide.
- angeber | Das ist doch kein Regen. Das nieselt. | Mein Schuh ist ein Aquarium. Aber schön, dass du trocken bist.

9 2 tisch Auf dem Laptop ist noch ein Platz frei
@laptop Vierzig Sticker. Genau ein Platz ist frei.
? Der letzte Platz. Ich überleg seit Wochen.
+ frage | Was muss der Sticker denn können? | Mich zum Lachen bringen. In einer Klausur. Wow, gute Frage.
~ hilfe | Ich hab einen dabei. Magst du ihn? | Süßer Sticker. Aber der Platz ist heilig. Er kommt auf die Flasche.
- rat | Lass ihn frei, wirkt professioneller. | Professioneller. Ich hab eine Banane mit Sonnenbrille drauf.

10 2 vorhin Woher sie kommt, wurde sie heute dreimal gefragt
< Heute haben mich schon drei Leute gefragt, woher ich komme.
? Und was willst du über mich wissen?
+ frage | Was kochst du am Donnerstag? | Oh. Linsen! Und du fragst was Neues! Okay, du kriegst extra viel.
~ frage | Wie lang bist du schon in Wien? | Die kleine Schwester von der anderen Frage. Zwei Jahre.
- frage | Und, woher kommst du jetzt wirklich? | Nummer vier. Mit „wirklich“. Das ist die Deluxe-Version.

11 1 karte flag
? Der Prof hat gesagt, die Ableitung ist „trivial“.
+! witz | Trivial heißt: Er hat’s auch vergessen. | Haha! Okay, das erklärt so viel. Literally alles.
~ hilfe | Schauen wir sie uns zusammen an? | Gleich. Zuerst muss ich noch kurz beleidigt sein.
- flag | Na ja, die ist auch wirklich easy. | Okay. Dann bist du ab jetzt auch „trivial“ für mich.

12 2 laune Sie lacht über sich selbst
^amused
? Ich hab dem Prof heute eine Mail geschrieben. Mit „Bussi, Ana“.
+! witz | Und? Hat er zurückgebusselt? | „MfG.“ Honestly, es war das kälteste MfG meines Lebens.
~ hilfe | Schreib kurz eine Korrektur, passt schon. | Ich hab’s versucht. Die Korrektur war auch mit Bussi. Automatisch.
- da | (Verständnisvoll nicken.) | Nicht nicken! Lachen! Es ist doch lustig! Bussi!

13 2 wort „Sag nichts.“
@heft Eine ganze Seite Rechnung. Fast fertig.
? Warte. Sag nichts. Ich glaub, ich hab’s gleich.
+ da | (Warten.) | … Vier. Es ist vier! ICH hab das gemacht! Allein! Fast allein!
~ lob | Du schaffst das! | Danke! Aber jetzt hab ich die Zeile verloren. Moment.
- hilfe | Vier. x ist vier. | Ich war zwei Sekunden davor. ZWEI. Das war mein Moment.

14 1 karte mag1
? Kochabend für sechs Leute. Ich hab zwölf Euro. Idee?
+ hilfe | Linsencurry. Das reicht sogar für morgen. | Du bist literally ein Finanzgenie. Du schneidest die Zwiebeln.
~! witz | Für zwölf Leute sechs Euro wär schlimmer. | Stimmt. Haha. Du findest immer das Positive. Und kein Rezept.
- rat | Bestellt doch was, das ist einfacher. | Bestellen. Das ist das Gegenteil von einem Kochabend.

15 3 karte mag0
? Heute bitte schnell. Echt. Am Freitag hab ich Hörverstehen.
+ da | Passt, dann red ich ab jetzt ganz normal. | Okay WOW. Ich hab die Hälfte. Das ist mehr als letzte Woche!
~ frage | Echt? Sicher? | Ja! Du bist lieb. Aber die Prüfung fragt mich das auch nicht.
- da | Ich. Rede. Trotzdem. Lieber. Langsam. | Ich hab „schnell“ gesagt. Die Karte ist von letzter Woche.

16 2 vorhin „Bitte nicht süß sagen.“
< Bitte nicht „süß“ sagen, wenn ich ein Wort falsch mach.
? Mir ist „Regenschirmfriedhof“ eingefallen. Gibt’s das Wort?
+! witz | Ab heute schon. | Ich hab ein deutsches Wort gemacht! Der Duden soll sich melden!
~ ehrlich | Nein, aber man versteht’s sofort. | Okay. Das ist die schönste Art von Nein.
- lob | Haha, wie süß ist das denn! | … Ich hab’s dir vor zehn Sekunden gesagt. Vor ZEHN.

17 2 wort „Nein, sorry.“
? Heute Abend? Nein, sorry. Ich telefonier mit meiner Mama.
+ tschuess | Dann schönen Abend euch zwei. | Danke! Sie wird fragen, wer du bist. Ich sag: wer Netter.
~ frage | Und morgen? | Morgen vielleicht. Aber erst nach dem Ausschlafen vom Telefonat.
- draeng | Die kannst du doch auch später anrufen. | Meine Mama? Später? Du kennst meine Mama nicht.

18 1 tisch Eine Dose Eintopf und zwei Löffel
@topf Eine Dose Eintopf. Und zwei Löffel.
? Ich hab wieder zu viel gekocht. Wie jeden Tag.
+ frage | Für wen ist der zweite Löffel? | Für wen auch immer das fragt! Hier. Vorsicht, scharf.
~ lob | Riecht super! | Danke! Und? … Siehst du den zweiten Löffel? Er schaut dich an.
- tschuess | Mahlzeit! Dann lass ich dich in Ruhe essen. | Zwei Löffel. ZWEI. Für eine Person ist das komisch.

19 2 karte mag2
? Erklärst du’s mir nochmal? Das wär dann das vierte Mal. Sorry.
+ hilfe | Klar. Diesmal zeichne ich’s dir auf. | Eine Zeichnung. OH. Das ist ein Dreieck! Warum sagt das keiner?!
~ frage | Bei welcher Zeile steigst du aus? | Bei der ersten. Und bei der letzten. Dazwischen auch.
- witz | Viermal? Fünfmal ist aber Limit! | Haha. … Okay. Dann frag ich lieber nicht mehr. Sorry.

20 3 tisch Ein Kopfhörer sitzt schon
@kopfhoerer Ein Kopfhörer sitzt schon. Der andere fast.
? Alles gut. Red ruhig weiter. Echt.
+ tschuess | Ich lass dich lernen. Bis später! | Oh. Danke. Du hast die Kopfhörer gesehen. Bis später, echt jetzt.
~ frage | Echt gut oder Wiener gut? | Wiener gut. Haha. Du lernst Ana. Schneller als ich Deutsch.
- ueber | Super, also, dann hat der Typ gesagt … | Mhm. … Mhm. … Sorry, was? Ich hab Statistik im Ohr.

21 2 vorhin:6 Das Fest daheim
? Am Donnerstag koch ich doch keine Linsen.
+ frage | Gibt’s was vom Fest bei dir daheim? | Ja. Das Rezept von meiner Tante. Du hast dir das gemerkt. Wow.
~ hilfe | Egal was, ich bring den Nachtisch. | Deal. Aber frag mich ruhig, was. Ich platz sonst.
- rat | Bleib lieber bei dem, was du kannst. | Oh. Okay. Ich kann’s aber. Seit ich sechs bin.

22 2 karte flag
? Sag ehrlich: Ist Statistik schwer?
+ ehrlich | Am Anfang ja. Dann wird’s besser. | Am Anfang ja. DANKE. Alle lügen immer. Du nicht.
~! witz | Mit 95 Prozent Sicherheit. | Haha. Warte. Das war ein Statistik-Witz! Ich hab ihn verstanden!
- flag | Geht. Das meiste kennst du aus der Schule. | Das ist „easy“ mit einem Mantel an. Ich hab’s erkannt.

23 1 laune Sie strahlt
^charmed
? Ich hab Mathe! Eine Vier! Eine wunderschöne Vier!
+ lob | Bestanden ist bestanden! Gratuliere! | BESTANDEN! Ich rahm sie ein. Sie kriegt den letzten Sticker-Platz.
~ frage | Wie viele Punkte hast du gehabt? | Genau genug! Es ging sich aus! … Ich hab das Wort benutzt!
- da | (Lächeln und weiterlernen.) | Eine VIER! Ich hab drei Monate dafür geweint! Sag was!

24 2 wort Sie fragt, ob man sie lustig findet
? In meinem Kopf bin ich auf Deutsch auch lustig. Glaubst du mir?
+ lob | Heute schon zweimal. Ich hab mitgezählt. | Zweimal! Auf Deutsch! Ich ruf meine Deutschlehrerin an.
~! witz | In meinem Kopf bin ich’s auch. | Haha. Dann treffen sich unsere Köpfe mal auf einen Kaffee.
- lob | Dein Akzent ist doch eh schon lustig! | Oh. Ich meinte meine Witze. Nicht mich.

25 1 tisch Der WG-Putzplan
@plan Der Putzplan der WG. Bei „Klo“ steht Ana.
? Ich bin diese Woche Klo. Das ist jetzt mein Titel.
+! witz | Eure Majestät. | Endlich zeigt wer Respekt. Du darfst mir die Handschuhe reichen.
~ da | Mein aufrichtiges Beileid. | Danke. Die Trauerfeier ist jeden Sonntag. Mit Chlor.
- rat | Tausch doch einfach mit wem. | Mit wem? Vier Leute, ein Klo. Honestly, das ist Spieltheorie.

26 3 vorhin:11 Das Lieblingswort vom Prof
? Der Prof hat heute wieder DAS Wort gesagt. Rate.
+ da | „Trivial“? | TRIVIAL! Dreimal! Und du hast es dir gemerkt. Honestly: danke.
~ witz | „Pause“? | Haha, schön wär’s. Nein. Das andere. Das böse.
- frage | Welches Wort? | Ich hab’s dir vorhin erzählt. Es fängt mit T an und tut weh.

27 2 wort Eine Meinung haben schon alle
? Nach dem Bachelor bleiben oder gehen? Alle haben eine Meinung.
+ frage | Und was ist deine? | … Bleiben. Glaub ich. Es hat nur noch niemand gefragt.
~ ehrlich | Ich fänd’s schön, wenn du bleibst. | Oh. Das ist lieb. Das ist jetzt Meinung Nummer neun, aber lieb.
- rat | Geh nach London, dort verdienst du mehr. | Meinung Nummer neun. Ich schreib sie zu den anderen acht.

28 2 laune Es ist ihr peinlich
? Ich hab in der PI was gesagt. Und dann haben alle geschaut.
+ frage | Geschaut wie? | Hm. Eigentlich … interessiert. Oh. Vielleicht war’s ja gut?
~ ehrlich | Kenn ich. Ich werd da immer rot. | Du auch? Okay. Dann sind wir zwei Tomaten. Danke.
- tschuess | Oh. Dann lass ich dich kurz allein. | Allein hab ich es schon neunmal im Kopf abgespielt. Bleib, bitte.

29 2 tisch Ihr Bus kommt gleich
@uhr Ihr Bus fährt in drei Minuten.
? Und dann hat meine Mitbewohnerin gesagt … oh.
+ tschuess | Dein Bus! Den Rest erzählst du morgen. | MEIN BUS! Du bist ein guter Mensch! Morgen! Fortsetzung!
~ frage | Was hat sie gesagt? | Sie hat gesagt … nein, der Bus! Halt den Gedanken! Bye!
- da | (Weiter zuhören. Kopf schief.) | … und jetzt ist er weg. Du kannst gut zuhören. Zu gut.

30 1 wort „Ehrlich.“
? Was ist dein bestes Rezept? Ehrlich.
+ ehrlich | Eierspeis. Dafür mit viel Gefühl. | Eierspeis! Das Wort allein macht mich satt. Du kochst nächstes Mal.
~! witz | Die Nummer vom Lieferdienst. | Haha. Okay, du wäschst ab. Das ist auch ein Talent.
- angeber | Ich koch eigentlich auf Haubenniveau. | „Eigentlich.“ Unsere WG hat einen Topf. Einen. Viel Glück.

31 2 wort Sie will es wirklich wissen
? Was ist der Unterschied zwischen „gleich“ und „sofort“?
+! witz | „Sofort“ kommt. „Gleich“ vielleicht. | Haha! Deshalb wart ich auf meine Mitbewohner seit Oktober!
~ hilfe | „Sofort“ ist schneller. | Okay. Im Wörterbuch steht’s auch so. In der WG nicht.
- lahm | Das spürt man halt irgendwie. | Spüren. Ich spür bei Deutsch nur Artikel. Und Schmerz.

32 3 tisch Heute steht IHRE Lösung an der Tafel
@tafel An der Tafel steht ihre Lösung. Sie stimmt.
? Setz dich. Heute erklär ich.
+ frage | Okay. Warum teilst du da durch zwei? | Weil es zwei Hälften sind! Ha! Ich hab gewartet, dass wer fragt!
~ lob | Wow, das stimmt ja wirklich alles! | „Wirklich“? Haha. Ja. Wirklich. Ich bin auch überrascht.
- hilfe | Warte, ich zeig dir einen kürzeren Weg. | Heute bin ICH die geduldige Mathe-Person. Setz. Dich.

33 2 vorhin Drei Stunden Schlaf
< Sorry, ich bin heute langsam. Ich hab drei Stunden geschlafen.
? Was war nochmal deine Frage?
+ da | Nicht so wichtig. Magst du Tee? | Tee. Ja. Das ist die beste Frage, die du heute hattest.
~ witz | Ob du wach bist. | Haha. Nein. Nächste Frage bitte. Oder keine.
- ueber | Egal, ich erzähl’s nochmal ganz von vorn. | Von vorn. Okay. Ich mach nur kurz die Augen zu. Red ruhig.

34 2 karte mag2
? Meine Nachhilfe sagt immer: „Das sieht man doch.“ Ich seh nichts.
+ ehrlich | Ich seh’s auch nicht. Schauen wir zu zweit? | Du auch nicht?! Okay. Vier Augen. Honestly, ich fühl mich normal.
~! witz | Vielleicht steht’s auf der Rückseite. | Hab ich geschaut. Da ist ein Kaffeefleck. Er ist auch keine Lösung.
- angeber | Man braucht halt ein Auge dafür. | Ich hab zwei. Beide müde. Und beide schauen dich jetzt so an.

35 1 wort Sie fragt nach echten Leuten
? Worüber redet man in Wien, wenn man sich nicht kennt?
+! witz | Übers Wetter. Dann beschwert man sich. | Das kann ich! Der Regen! Diese Frechheit! Bin ich jetzt Wienerin?
~ ehrlich | Ehrlich gesagt: gar nicht. | Haha. Okay, das erklärt meine ersten drei Monate.
- buzz | Man networkt. Was machst du beruflich? | Beruflich hab ich morgen Statistik. Viel Spaß beim Networken.

36 2 laune Sie hat nur einen Spaß gemacht
^amused
? Ich bin gut in Mathe. … Haha, sorry. Ich wollt’s nur mal hören.
+ lob | Klang gut. Sag’s ruhig nochmal. | Ich bin gut in Mathe. … Okay, jetzt muss ich aufpassen. Es wirkt.
~! witz | Ich bin reich. Stimmt, das macht Spaß. | Haha! Wir sind beide reich und gut in Mathe. Literally ein Traum.
- flag | Kannst du werden! Ist ja echt easy! | Du warst so nah dran. SO nah. Und dann dieses Wort.
`,"bbe-r"),L=t(`
1 1 laune Panik. Sie braucht Ruhe, keine Lösung
? Wait. Flashback. Aufnahmetest, Frage 17. Ich atme nicht.
+ da | Einatmen. Ausatmen. Ich zähl mit. | Eins. Zwei. Okay. Danke. Du bist honestly mein Notfallkontakt.
~ hilfe | Frage 17 ist lang vorbei. | Vorbei. Stimmt. Mein Kopf weiß das. Mein Puls noch nicht.
-x flag | Frage 17 war doch easy. | Bitte geh. Langsam. Aber geh.

2 1 tisch Draußen regnet es
@fenster Der Regen tickt ans Fenster.
? Ich hör die Uhr ticken. Literally die Uhr vom Aufnahmetest.
+ hilfe | Das ist der Regen. Hör genau hin. | Der Regen. … Oh. Der Regen. Okay. Sag’s nochmal. Langsam.
~ hilfe | Willst du meine Kopfhörer? | Lieb. Aber die Uhr ist in meinem Kopf. Die ist inklusive.
- angeber | Ich war damals zehn Minuten früher fertig. | Danke. Jetzt hör ich zwei Uhren.

3 2 karte mag2
? Prozentrechnung! Ich weiß nicht mehr, wie Prozentrechnung geht!
+ hilfe | Eine Pizza, vier Stücke. Eins ist 25. | Pizza. Okay. Ich kann wieder atmen. Zu 25 Prozent.
~ ehrlich | Ich gerade auch nicht. Taschenrechner? | Ehrlich. Okay. Der Taschenrechner und ich sind in Therapie.
- rat | Das kann man sich doch schnell herleiten. | „Schnell“ und „herleiten“ in einem Satz. Mein Puls sagt danke.

4 2 laune Eine alte Angst, kein echtes Problem
? Was, wenn ich den Test nochmal machen muss? Nochmal!
+ da | Musst du nicht. Du bist längst drin. | Längst drin. Stimmt. Drittes Semester. Wow. Okay.
~ hilfe | Dann lernen wir zu zweit. | Das ist lieb. Aber jetzt seh ich uns schon beide dort sitzen!
- rat | Dann fängst du halt früher zu lernen an. | Früher. Danke. Jetzt hab ich Panik mit Zeitplan.

5 1 tisch An der Tafel steht eine Wurzel
@tafel An der Tafel: ein Wurzelzeichen.
? Da ist eine Wurzel. Warum ist da eine Wurzel?
+ da | (Zur Tafel gehen und sie wegwischen.) | Du hast sie weggewischt. Das Netteste, was Mathe je erlebt hat.
~! witz | Nur Deko. Glaub ich. | Deko. Okay. Ich entscheide mich, das zu glauben.
- angeber | Wurzel aus 144 ist zwölf. | Ich hab nicht nach dem Ergebnis gefragt. Ich hab um Hilfe geschrien.

6 2 laune Sie braucht einen Ausweg aus der Aufgabe
? Überall Textaufgaben. Ein Zug fährt ab … er fährt ab!
+! witz | Lass ihn fahren. Wir nehmen die U2. | Haha. Okay. Die U2 kommt nie in Textaufgaben vor. Danke.
~ da | Schau mich an. Du bist im TC. | Im TC. Okay. Hier fahren keine Züge. Nur Lifte.
- hilfe | Weg durch Zeit. Mehr brauchst du nicht. | Du hast die Aufgabe gelöst. Ich wollte, dass sie weggeht.

7 2 wort „Alle haben bessere Stifte.“
? So viele Leute. So wenige Plätze. Alle haben bessere Stifte.
+ profil | Und einen von den Plätzen hast jetzt du. | … Ich hab einen Platz. Mit einem schlechten Stift. Ich bin gut.
~! witz | Stifte können nicht rechnen. | Stimmt. Meiner hat’s auch nicht getan. Haha. Okay.
- lahm | Ja, das war schon ziemlich knapp damals. | Knapp. Das ist das falsche Wort zur falschen Zeit. Honestly.

8 1 laune Sie ist nicht hier, sondern im Test
? „Noch fünf Minuten“, sagt die Aufsicht. Noch fünf Minuten!
+ da | Da ist keine Aufsicht. Nur ich. Und Regen. | Nur du. Und Regen. Okay. Den Regen nehm ich ausnahmsweise gern.
~ frage | Was siehst du auf deinem Blatt? | Kästchen. Leere Kästchen. … Okay, das hat’s kurz schlimmer gemacht.
-! witz | Vier Minuten fünfzig. Vier vierzig … | NEIN! Haha. Nein! Hör auf! Das ist nicht lustig! Bisschen.

9 2 laune Kein Mathe jetzt. Bitte
? Das Volumen von einem Kegel! WARUM fragt man das? WARUM?
+! witz | Denk an Eis. Hast du Hunger? | Eis. Ein Kegel ist ein Eis. Okay. Ja. Ich hab Hunger.
~ ehrlich | Weiß ich auch nicht. Wirklich nicht. | Niemand weiß es. Das ist irgendwie beruhigend.
- hilfe | Grundfläche mal Höhe durch drei. | Du hast geantwortet. ES WAR KEINE FRAGE.

10 2 wort Das ist seit zwei Jahren vorbei
? Ich hab B angekreuzt. Es war C. Es war sicher C.
+ da | Und du bist trotzdem hier. | … Trotzdem hier. Ich mach mir ein T-Shirt damit.
~ frage | Welche Frage war das? | Die elfte. Ich weiß noch jedes Komma. Ist das normal?
- rat | Immer beim ersten Gefühl bleiben. | Danke. Bitte sag das der Ana von vor zwei Jahren.
`,"bbe-f"),G=s(`
? Welcher Satz macht mich sofort traurig?
+ „Mathe ist doch easy“ | Ja. Du hast ihn gelesen und nicht benutzt. Danke.
- „Deutsch ist doch easy“ | Auch frech! Aber auf der Karte steht Mathe.
-! „Kochen ist doch easy“ | Das stimmt sogar. Nein, der Satz mit Mathe.

? Was mach ich am liebsten mit meiner WG?
+ Kochen | Ja! Donnerstag. Und du bringst Nachtisch.
- Putzen | Haha. Nein. Ich bin diese Woche Klo. Das ist kein Hobby.
- Lernen | Wir haben’s probiert. Nach zehn Minuten war’s ein Kochabend.

? In welchem Semester bin ich?
+ Im dritten | Yes. Drei. Und noch immer in der Lernzone.
- Im ersten | Schon überlebt! Drittes.
- Im fünften | Oh, danke fürs Vertrauen. Drittes.

? In welcher Sprache studier ich?
+ Auf Englisch | Yes. Und Deutsch üb ich mit dir. Langsam.
- Auf Deutsch | Honestly, noch nicht. Ich schaff kaum den Aushang.
-! Auf Denglisch | Haha. Ja. Aber auf der Karte steht: Englisch.

? Wie soll dein Deutsch bei mir sein?
+ Langsam | Langsam. Danke. Du bist schon besser als mein Prof.
- Fehlerfrei | Fehlerfrei? Dann darf ich ja auch nicht mitreden. Langsam!
- Laut | Laut hilft nicht. Alle glauben, laut hilft. Langsam.

? Wer darf mir Mathe erklären?
+ Wer Geduld hat | Geduld. Sehr viel davon. Hast du genug mit?
- Wer immer eine Eins hatte | Die sind am schlimmsten. „Das sieht man doch.“ Geduld!
- Wer schnell ist | Schnell war der Aufnahmetest. Nie wieder. Geduld.

? Was klebt auf meinem Laptop?
+ Sticker | Vierzig. Jeder hat eine Geschichte. Setz dich.
- Haftnotizen | Die sind vom Gründerzentrum. Bei mir: Sticker.
- Ein Putzplan | Der hängt am Kühlschrank. Leider. Sticker!

? Wo lern ich meistens?
+ In der TC-Lernzone | Ja. Da ist es laut genug, dass niemand mich fluchen hört.
- In der Bib, 4. Stock | Zu leise. Ich trau mich dort nicht atmen.
- Im D3, vor dem Hörsaal | Da steht eine mit einem Buch. Sie macht mir Angst. TC!
`,"bbe-c"),H={id:"bbe",lore:{before:"Hat den Aufnahmetest überlebt. Spricht drei Sprachen und flucht in allen über Mathe.",after:"Du bist jetzt zu ihren WG-Kochabenden eingeladen. Honestly eine große Ehre."},opener:["Hi! Sorry, mein Deutsch ist… work in progress.","Honestly, dieser Regen. Setz dich, wenn du willst.","Okay, aber bitte langsam reden. Ich bin müde.","Hallo! Moment, ich muss noch diesen Satz fertig denken.","Servus! Sagt man das? Ich probier es heute aus."],exchanges:B,checks:G,flash:L,win:{s3:["Okay. Donnerstag, WG-Kochabend. Du kommst. Ich hab nicht gefragt.","Du erklärst mir Mathe, ich erklär dir Gemütlichkeit. Deal. Honestly."],s2:["Du darfst morgen neben mir lernen. Langsam. Mit Geduld.","Okay, du darfst einen Platz für deinen Sticker aussuchen. Einen."],s1:["Knapp. Aber du hast nie „easy“ gesagt. Das zählt.","Okay. Ein Kaffee. Aber du erklärst mir Prozentrechnung."]},lose:{hearts:["Okay, ich brauch jetzt Kopfhörer. Und Abstand. Literally.","Sorry, das war zu viel Mathe-Energie für mich."],out:["Mein Bus fährt. Wie in einer Textaufgabe. Bye.","Ich muss kochen gehen. Ohne dich, sorry."],time:["Okay, die Zeit ist um. Ich hasse Zeitdruck. Aufnahmetest-Vibes."]},share:{win:"Ich hab der BBE-Internationalen Prozentrechnung erklärt. Langsam. Jetzt darf ich zum WG-Kochabend.",lose:"Ich hab der BBE-Internationalen gesagt, Mathe ist doch easy. Sie hat jetzt Kopfhörer auf."}},U=t(`
1 1 karte flag first
? Lass mich raten: BWL. Und du glaubst, Wachstum löst alles.
+ ehrlich | BWL ja. Beim Wachstum bin ich unsicher. | Unsicher! Das ist der Anfang von Wissenschaft. Setz dich.
~! witz | Nur bei Pflanzen. | Gut pariert. Die Wiese stimmt dir zu.
- flag | Na ja, das meiste regelt schon der Markt. | Ich hab das Buch gerade wieder aufgemacht. Merkst du’s?

2 1 tisch Der y-Achse fehlt der Name
@heft Eine Skizze. Die y-Achse hat keinen Namen.
? Mein Diagramm. Sag was dazu.
+ hilfe | Die y-Achse hat noch keinen Namen. | … Ich hasse, dass du recht hast. Ich mag es auch.
~ lob | Schaut echt sauber aus. | Sauber und falsch. Schau links. Noch weiter links.
- buzz | Klarer Aufwärtstrend! Sieht man sofort! | Das ist eine Angebotskurve. Kein Aktienchart. Setz dich wieder.

3 1 karte mag2
? Am Flohmarkt hab ich heute ein Lehrbuch von 1987 gefunden.
+ frage | Mit Randnotizen? | Mit WÜTENDEN Randnotizen. Seite 40: „Unsinn!“ Ich liebe diesen Menschen.
~! witz | Da war die Inflation noch jung. | Und das Papier war besser. Nicht schlecht für jemanden im Schatten.
- tschuess | Dann viel Spaß beim Lesen! Bis bald! | Ich wollte dir gerade den Stempel zeigen. Na gut. Tschüss.

4 2 vorhin Alle stimmen ihr zu, und das langweilt sie
< Heute stimmen mir alle zu. Es ist zum Einschlafen.
? Ich find, Prüfungen gehören abgeschafft. Komplett.
+ ehrlich | Seh ich anders. Ohne Prüfung lern ich nie. | Endlich! Ein Gegenargument! Mit Selbstanzeige! Weiter, weiter.
~ frage | Und wie merkt man dann, wer was kann? | Gute Frage. Fast ein Widerspruch. Trau dich ganz.
- lob | Voll. Da bin ich komplett deiner Meinung. | Nummer sechs heute. Ich hör mein Buch rufen.

5 2 karte mag1
? Wer kriegt hier eigentlich die guten Plätze in der Bib?
+ ehrlich | Wer früh Zeit hat. Also nicht, wer arbeitet. | Genau! Ein Verteilungsproblem mit Fensterblick. Du siehst es.
~! witz | Lena. Immer Lena. | Ein natürliches Monopol. Mit Iced Latte. Ich schreib ein Paper.
- flag | Wer früher aufsteht, hat’s verdient. | Das ist „der Markt regelt das“ um sieben Uhr früh. Nein danke.

6 1 tisch Ihr Rad hat einen Platten
@rad Ihr altes Rad. Der Hinterreifen ist platt.
? Siebzehn Jahre alt. Es darf auch einmal müde sein.
+ hilfe | Ich hab Flickzeug mit. Zehn Minuten? | Reparieren statt ersetzen. Du redest wie mein Lieblingskapitel.
~! witz | Voll abgeschrieben, würd ich sagen. | Buchwert null, Gefühlswert unendlich. Siehst du, BWL hat Grenzen.
- rat | Gönn dir halt endlich einmal ein ordentliches. | „Gönn dir.“ Der kürzeste Werbespruch einer Welt, die ich kritisiere.

7 2 tisch Ihr Finger steckt noch im Buch
@buch Ihr Finger steckt auf Seite 200 im Buch.
? Ja?
+ tschuess | Lies fertig. Ich setz mich inzwischen da hin. | … Drei Seiten später: Danke. Jetzt hast du mich ganz.
~ frage | Ist da auf der Decke noch Platz? | Ja. Leise hinsetzen. Der Finger bleibt im Kapitel.
- frage | Worum geht’s denn in dem dicken Buch da so? | Um Unterbrechungen. Und ihre Kosten. Kapitel eins läuft gerade.

8 2 wort Sie spricht Modell, nicht Alltag
? Ceteris paribus: Wie geht’s dir?
+! witz | Alles andere gleich? Dann gut. | Du kannst Latein und Gefühle. Das ist hier selten in einem Satz.
~ ehrlich | Müde. Und du? | Auch. Müdigkeit ist erstaunlich gleich verteilt.
- buzz | Top! Voll im Flow, volle Energie! | Das war eine Pressemitteilung. Ich hatte nach dir gefragt.

9 2 laune Sie ärgert sich über einen Brief
^unimpressed
? Die Miete geht wieder rauf. Dritter Brief heuer.
+ frage | Der dritte? Wie viel ist es jetzt? | 61 Euro mehr. Seit Jänner. Danke, dass du eine Zahl willst.
~! witz | Schreibt er wenigstens schön? | „Mit freundlichen Grüßen“. Die Grüße sind gratis.
- da | (Mitfühlend seufzen.) | Schön geseufzt. Die Miete hat’s leider nicht gehört.

10 3 vorhin:9 Drei Briefe über die Miete
? Ich schreib jetzt zurück. Rate, an wen.
+ da | An den Vermieter. Nach Brief drei. | Mit Zahlen, Quellen und beschrifteten Achsen. Gut aufgepasst.
~! witz | An den Markt? | „Lieber Markt, ich hätte da ein paar Fragen.“ … Das mach ich noch.
- lahm | Keine Ahnung. An wen denn? | Drei Briefe hab ich heute erwähnt. Drei. Ich red wohl zu leise.

11 1 laune Sie findet’s selbst lustig
^amused
? Ein Ersti hat mich gerade gefragt, was ich hier „verkaufe“.
+! witz | Und? Gab’s Mengenrabatt? | Zwei Meinungen zum Preis von einer. Er hat eine genommen.
~ frage | Was hast du gesagt? | „Zweifel.“ Er ist nachdenklich weitergegangen. Ich bin stolz.
- ueber | Ich bin ja auch BWL. Aber anders. | „Aber anders“ steht auf jedem zweiten BWL-Pullover.

12 2 wort Sie bestellt Widerspruch
? Gib mir ein Gegenargument. Egal wozu. Mir ist fad.
+ ehrlich | Ich find Filme meistens besser als Bücher. | Falsch, aber mutig! Seite 1 meiner Antwort beginnt jetzt.
~ frage | Wozu genau? | Egal wozu. Du fragst nach der Aufgabe, statt sie zu machen.
- lob | Dir kann man ja eh nie wirklich widersprechen. | Und schon ist mir wieder fad. Danke für den Rückfall.

13 3 karte flag
? Na ja. Der Markt regelt das schon, oder?
+! witz | Wer bist du, und wo ist Johanna? | Ha! Test bestanden. Ich hatte beim Aussprechen Zahnweh.
~ ehrlich | Glaub ich nicht. | Gut. Aber hast du gemerkt, dass das eine Falle war?
- flag | Endlich! Genau das sag ich seit Jahren! | Das war eine Falle. Mit Schild. Und Blinklicht.

14 1 karte mag1
? Was wär für dich ein gerechter Mensa-Preis?
+ ehrlich | Einer, der sich am 28. auch noch ausgeht. | Am 28. Du kennst das Monatsende. Ich mag dich ein bisschen.
~! witz | Schnitzel. Jeden Tag. Gratis. | Utopie mit Panier. Ich widersprech nur aus Prinzip.
- buzz | Dynamic Pricing, je nach Nachfrage. | Um zwölf kostet Hunger dann doppelt. Merkst du’s selbst?

15 2 laune Sie schaut in die Sonne und sagt nichts
^charmed
@blick Die Sonne geht unter. Sie schaut hin.
? …
+ da | (Hinsetzen. Mitschauen.) | … So. Weg ist sie. Das war das beste Gespräch des Tages.
~! witz | (Leise:) Öffentliches Gut. | (Leise:) Nicht rival. Nicht ausschließbar. … Psst.
- angeber | Auf Santorini ist der ja viel schöner. | Dann nimm die nächste Fähre. Hier war er gerade perfekt.

16 2 vorhin Kein Wort über Zinsen
< Drei Stunden hab ich heute über Zinsen geredet. Genug.
? Red du. Irgendwas ohne Prozent.
+! witz | Mein Toaster kennt nur Stufe sechs. | Ein Toaster ohne Kompromiss! Erzähl alles. Von vorn.
~ frage | Was liest du sonst so gern? | Krimis. Da ist wenigstens klar, wer’s war.
- frage | Nur kurz: Warum steigen die eigentlich? | Ich hab eine Grenze gezogen. Du bist mit Anlauf drüber.

17 2 wort „Nein, ich bleib lieber da.“
? Ins Café? Nein, ich bleib lieber auf der Wiese.
+ tschuess | Dann genieß sie. Ich schau morgen vorbei. | Ohne Überredung. Du respektierst Präferenzen. Bis morgen.
~ hilfe | Soll ich dir was mitbringen? | Lieb. Ein Tee wär schön. In einem Häferl, nicht im Becher.
- draeng | Ach komm, ein Matcha bringt dich nicht um. | Ich hab eine Präferenz geäußert. Du verhandelst mit ihr.

18 2 tisch Ein altes Ticket in der Jackentasche
@ticket Ein altes Kinoticket aus der Jackentasche.
? Die Jacke ist secondhand. Und das war drin.
+ frage | Für welchen Film? | 2009, Reihe sieben, zwei Plätze. Den Film sucht mein Kopf seit Tagen.
~! witz | Dann war die Jacke öfter im Kino als ich. | Und offenbar in besserer Begleitung. Oder allein, mit zwei Sitzen.
- tschuess | Schön. Du, ich muss dann eh weiter. | Schade. Ich wollte gerade von 1994 erzählen.

19 1 karte mag0
? Wer beschriftet eine Achse mit „Wert“? Nur „Wert“.
+! witz | In welcher Einheit? Gefühl? | Kilogefühl pro Quartal. Ich leih mir das. Für immer.
~ da | Mein Beileid an die Grafik. | Danke. Sie war jung. Sie hatte noch zwei Balken.
- lahm | Man weiß doch eh, was gemeint ist. | „Man weiß eh“ ist der Grund, warum Brücken einstürzen.

20 2 wort Sie fragt nach, wen du meinst
? Du hast gesagt: „Die Wirtschaft will das.“ Wer ist das?
+ ehrlich | Stimmt. Ich mein eigentlich die Firmen. | Eigentlich die Firmen. Siehst du, schon haben wir ein Gespräch.
~! witz | Eine ältere Dame mit Hut. | Ha. Und sie will immer weniger Steuern. Ich kenn sie.
- lahm | Na ja, die Wirtschaft halt. Uns alle eben. | „Halt“ ist kein Akteur. Frag die Dame, wer sie bezahlt.

21 3 karte mag2
@schuh Nagelneue Schuhe. Das Preisschild hängt noch.
? Sag nichts. Die hat’s gebraucht nicht gegeben.
+ da | Ich hab nichts gesagt. | Und nichts geschaut. Fast. Danke. Es ist mir unangenehm genug.
~! witz | In zehn Jahren sind sie secondhand. | Ein intertemporaler Trost. Den schreib ich mir auf.
- lob | Na endlich mal was Ordentliches! | „Ordentlich.“ Du hast gerade mein halbes Leben unordentlich genannt.

22 2 wort „Zwei fehlen noch.“
? 198 Unterschriften für meine Büchertauschbörse. Zwei fehlen noch.
+ hilfe | Hier ist eine. Die zweite hol ich dir. | 199! Und ein Laufbursche für die gute Sache. Schnell, es wird dunkel.
~ lob | 198? Das ist echt stark. | Danke. Und du hast zufällig zwei Hände und einen Namen.
- buzz | Und was ist das Geschäftsmodell dahinter? | Dass Leute Bücher haben. Das ist das Modell. Das ganze.

23 2 vorhin Ihre Schwester fängt mit BWL an
< Meine kleine Schwester fängt im Herbst an. Mit BWL.
? Sag jetzt was Nettes.
+ lob | Dann kriegt BWL endlich gute Fragen. | … Das war wirklich nett. Zu uns beiden. Setz dich näher ans Rad.
~! witz | Du kannst sie ja am Wochenende besuchen. | Ha. Mit Obst und Fachliteratur. Durchs Gitter vom D4.
- rat | Da verdient sie später wenigstens gut. | Ich hatte um was Nettes gebeten. Nicht um eine Gehaltstabelle.

24 2 karte revier
? Warum sitzen die BWL-Leute eigentlich alle im Schatten?
+! witz | Damit man die Laptops besser sieht. | Gemein. Empirisch belegt. Und du sitzt in der Sonne. Interessant.
~ ehrlich | Weil die Sonne schon dir gehört. | Die Wiese gehört allen. Aber netter Versuch. Fast ein Argument.
- buzz | Strategische Positionierung. | Du meinst das ernst. Das ist das Traurigste daran.

25 1 tisch Eine Sonnenblume am Lenker
@blume Eine Sonnenblume steckt am Lenker.
? Gefunden. Nicht gepflückt. Ich betone: gefunden.
+! witz | Ich bezeug das vor jedem Gericht. | Du bist jetzt mein Alibi. Das ist eine Lebensaufgabe.
~ da | (An der Blume riechen.) | Sie riecht nach Fahrradkeller. Aber ein schöner Versuch.
- rat | Die braucht aber schnell Wasser. | Ich wollte den Moment genießen. Du hast ihn gegossen.

26 3 tisch Sie hat das Buch wieder aufgeschlagen
@buch Sie blättert um. Während du redest.
? Nein, nein. Red ruhig weiter von deinen Aktien.
+ tschuess | Ich glaub, dein Buch gewinnt gerade. | Knapp, aber ja. Dass du’s merkst, gibt dir Punkte fürs Rückspiel.
~ frage | Zu viel Aktien? | Zu viel Aktien. Aber du hast gefragt. Es gibt Hoffnung.
- ueber | Okay! Also, mein ETF ist im Jänner … | Mhm. Mhm. Seite 214. Wirklich fesselnd. Das Buch.

27 2 wort Außer wann? Sie will ein Argument
? Der Nutzen von Gesprächen sinkt mit der Zeit. Außer?
+! witz | Außer es gibt Kekse. | Ein exogener Schock! Mit Schokolade? Dann revidier ich mein Modell.
~ ehrlich | Außer man hört sich zu. | Schön. Ein bisschen Kalender, aber schön.
- spruch | Außer mit dir. | Das ist kein Argument. Das ist ein Kühlschrankmagnet.

28 1 karte mag1
? Eine Pizza, sechs Leute, eine zahlt. Jeden Freitag dasselbe.
+ frage | Und die eine bist jedes Mal du? | Jedes Mal! Du bist die erste Person, die das Muster erkennt.
~ hilfe | Am Freitag zahl ich. | Umverteilung in Echtzeit. Ich nehm die mit Artischocken.
- rat | Dann zahlt halt getrennt. | Mit wem? Fünf Leute sind da schon am Klo.

29 3 vorhin:23 Ihre Schwester und BWL
? Am Wochenende fahr ich heim. Ich soll wen „beraten“.
+ da | Deine Schwester? Wegen BWL? | Genau die. Du merkst dir Menschen, nicht nur Pointen. Notiert.
~! witz | Den Familienrat zur Verteilung der Torte? | Auch. Die Torte ist seit Jahren ungerecht. Aber es geht um BWL.
- rat | Nimm unbedingt Geld dafür. | Von meiner eigenen Schwester. Du bist ein Kapitel in meinem Buch.

30 2 tisch Es wird dunkel, ihr Licht spinnt
@rad Ihr Rücklicht flackert. Es wird dunkel.
? Mein Licht geht nur, wenn es will. Ich respektier das.
+ hilfe | Nimm meins mit. Ist auch gebraucht. | Gebraucht! Du verleihst Licht. Das ist fast schon Poesie.
~! witz | Ein Licht mit eigener Meinung. | Es ist das ehrlichste Mitglied unserer Fachschaft.
- rat | Ohne Licht darfst du gar nicht fahren. | Danke fürs Protokoll. Ich wollte Hilfe, keinen Strafzettel.

31 2 wort Ein Beispiel, bitte
? Was ist ein Grenznutzen? Mit Beispiel, bitte.
+! witz | Das zweite Schnitzel freut mich weniger. | Und das dritte tut weh. Besser steht’s in keinem Lehrbuch.
~ ehrlich | Vergessen. Erklärst du’s mir? | Gern. Lang. Mit Skizze. Du hast es so gewollt.
- angeber | Kinderspiel. Hatte ich damals mit einer Eins. | Eine Eins ist kein Beispiel. Es ist eine Zahl. Ohne Einheit.

32 2 laune Sie ist stolz und spielt es herunter
@zettel Eine Zeitungsseite. Ihr Name steht drauf.
? Mein erster Artikel. Es ist aber nur die Unizeitung.
+ lob | Dein Name! Gedruckt! Kann ich’s lesen? | Seite sieben. Die Achsen sind beschriftet. Sag mir, wo es hakt.
~ frage | Worum geht’s? | Um die Mensa. Aber du hättest dich ruhig kurz freuen dürfen.
- da | (Anerkennend nicken.) | Drei Monate Arbeit. Einmal nicken. Das ist ein schlechter Tausch.

33 2 wort Sie will keine Karriereberatung
? Forschung, Politik oder Flohmarkt? Ich kann mich nicht entscheiden.
+ frage | Wo vergisst du die Zeit? | … Am Flohmarkt. Beim Bücherstand. Oh. Das ist eigentlich Forschung.
~! witz | Flohmarkt. Der hat Lampen. | Das stärkste Argument bisher. Und es ist eine Lampe.
- rat | Forschung. Sicherer Job, passt zu dir. | Du kennst mich seit dem Sonnenuntergang. Er ist noch nicht vorbei.

34 2 karte flag
? Mein Onkel sagt: „Wer arm ist, ist selber schuld.“ Jedes Fest.
+ frage | Und was sagst du ihm dann? | Heuer hab ich ihm eine Grafik gebacken. Als Keks. Mit Achsen.
~! witz | Setz ihn neben die Oma. | Sie dreht das Hörgerät ab. Weise Frau.
- flag | Na ja, ein bisserl stimmt’s schon. | Grüß meinen Onkel. Ihr sitzt sicher gut nebeneinander.

35 1 laune Sie ist in Fahrt und weiß es
^amused
? Ich red seit zehn Minuten über Zölle. Du darfst mich bremsen.
+ da | Bremsen? Du warst gerade beim Stahl. | Beim STAHL! Genau! Du bist dabei! Also, der Stahl …
~ ehrlich | Noch zwei Minuten, dann brauch ich Pause. | Fair. Ein Preisschild auf meiner Redezeit. Das respektier ich.
- witz | Endlich! Ich dachte, du fragst nie. | Autsch. Ich hab’s ja angeboten. Der Stahl ist trotzdem gekränkt.

36 2 vorhin „Ja, eh“ ist verboten
< „Ja, eh“ ist das Ende von jeder Diskussion.
? Ich find, man sollte höchstens vier Tage arbeiten.
+ frage | Und wer macht dann den Freitag? | Ha! Der Freitag! Genau da wird’s interessant. Rutsch näher.
~ ehrlich | Mir würden drei reichen. | Du überbietest mich von links. Das passiert mir selten.
- lahm | Ja, eh. | … Du hast es gesagt. Es war verboten. Und du hast es GESAGT.
`,"vwl-r"),P=s(`
? Welchen Satz darf man bei mir nicht ernst meinen?
+ „Der Markt regelt das“ | Richtig. Zitieren ist erlaubt. Knapp.
- „Der Staat regelt das“ | Darüber kann man streiten. Beim anderen streit ich gar nicht mehr.
-! „Der Onkel regelt das“ | Den gibt’s bei mir jedes Weihnachten. Aber die Karte sagt: Markt.

? Was braucht jede Grafik, die ich sehen darf?
+ Beschriftete Achsen | Beide. Mit Einheit. Danke. Mein Puls sinkt.
- Beschriftete Balken | Balken sind Deko, solang die Achsen schweigen.
- Einheitliche Schrift | Das will die Chefin im Projektraum. Ich will Achsen.

? Wievieltes Semester bin ich?
+ Im sechsten | Im sechsten. Mit zwei Ehrenrunden im Herzen.
- Im siebten | Das ist die mit dem Gesetzbuch. Ich bin im sechsten.
- Im vierten | Da hab ich noch an Gleichgewichte geglaubt. Sechstes.

? Was studier ich NICHT?
+ Betriebswirtschaft | Danke, dass du den Unterschied kennst. Das können hier wenige.
- Volkswirtschaft | Doch! Genau das! Bitte die Karte ganz lesen.
- Beides nicht | Die Hälfte davon stimmt. Die falsche.

? Was steht neben mir auf der Wiese?
+ Mein Fahrrad | Siebzehn Jahre alt und klüger als ich. Ja.
- Mein Laptop | Auf der Wiese? Ich bin doch nicht im Schatten.
- Mein Whiteboard | Das steht im Gründerzentrum und schreit. Fahrrad.

? Was heißt bei mir „Verteilungsfragen“?
+ Wer was kriegt, und warum | Wer, was, warum. Drei Wörter, ein ganzes Studium.
- Wer wo sitzt, und warum | Das ist die Sitzordnung in der VO. Obwohl … nein.
- Wer wann redet, und warum | Ich. Oft. Das ist aber keine Verteilungsfrage. Oder doch?

? Woher hab ich meine Sachen am liebsten?
+ Vom Flohmarkt | Secondhand. Mit Vorgeschichte. Gut gelesen.
- Vom Outlet | Neu mit Rabatt ist immer noch neu.
- Vom Onlineshop | Der schickt mir seit Jahren Mails. Ich antworte nie.

? Wo ist meine Wiese?
+ Hinterm Campus | Hinterm Campus. Vorne ist Beton. Hinten ist Meinung.
- Vorm LC | Dort sitzen die Laptops. Hinterm Campus.
- Im Prater | Nah dran. Aber dort will wer Langos verkaufen.
`,"vwl-c"),y={id:"vwl",lore:{before:"Liest auf der Wiese Fachliteratur zum Vergnügen. Hält BWL für eine Nebenwirkung.",after:"Hat deine Achsenbeschriftung kontrolliert. Urteil: „passt“. Höchste Stufe bei ihr."},opener:["Lass mich raten. BWL? Ich hab ein Buch dabei.","Goldene Stunde. Mein Buch hat Vorrang. Also?","Ceteris paribus: Du störst. Aber red ruhig.","Die Wiese ist ein öffentliches Gut. Also bitte.","Setz dich. Der Schatten ist hier fair verteilt."],exchanges:U,checks:P,win:{s3:["Okay. Nächste Woche bringst du mir ein Gegenargument mit. Ein gutes.","Ich leih dir mein Buch. Secondhand. Mit Randnotizen. Bring es zurück."],s2:["Ceteris paribus: Du darfst wiederkommen. Mit beschrifteten Achsen.","Okay. Zehn Minuten Sonnenuntergang. Ich red, du hörst zu."],s1:["Knapp über dem Gleichgewicht. Du darfst kurz neben dem Rad sitzen.","Ich roll nur halb mit den Augen. Das ist viel."]},lose:{hearts:["Ich hab genug Augen gerollt für ein ganzes Semester.","Der Grenznutzen dieses Gesprächs ist offiziell negativ."],out:["Es ist dunkel. Ich fahr. Das Buch kommt mit, du nicht.","Die goldene Stunde ist vorbei. Das Gespräch auch."],time:["Zeit um. Opportunitätskosten. Ich les weiter."]},share:{win:"Ich hab der VWL-Idealistin ihre unbeschriftete Achse gezeigt. Sie war wütend. Und beeindruckt. Rizz-Story",lose:"Ich hab der VWL-Idealistin gesagt: Der Markt regelt das. Sie ist mit dem Rad weg. Ceteris paribus."}},T=t(`
1 1 karte mag1 first
? Du hast 30 Sekunden. Warum bist du hier?
+ hilfe | Ich hab deine App getestet. Drei Bugs. | Drei Bugs?! Notiert. Du kriegst 30 Sekunden extra.
~! ehrlich | Gratis-Kaffee. Ganz ehrlich. | Ehrlich. Damit bist du schon weiter als die halbe Jury.
- flag | Ich hätt da auch so eine App-Idee. | Natürlich hast du die. Deine 30 Sekunden sind um. Seit eben.

2 1 karte mag0
@laptop Folie vier. Ungefähr neunzig Wörter.
? Mein Pitch-Deck. Und jetzt ehrlich.
+ hilfe | Folie vier ist zu voll. Der Rest sitzt. | Folie vier. Ich wusste es. Endlich wer, der nicht nur nickt.
~ lahm | Schöne Farben. Sehr lila. | Lila ist kein Feedback. Aber okay, es ist sehr lila.
- lob | Perfekt! Würd ich mir sofort alles kaufen! | „Perfekt“ ist Höflichkeit. Folie vier hat neunzig Wörter. NEUNZIG.

3 1 karte mag2
? Kaffee? Ich hab nur schwarzen Filter.
+ ehrlich | Gern. Schwarz passt genau. | Schwarz. Ohne Verhandlung. Du bist offiziell pflegeleicht.
~! witz | Hält der wach bis Donnerstag? | Bis Freitag. Dann kommt die Rechnung.
- frage | Hast du dazu auch Hafermilch? | „Nur schwarzen“ war die ganze Speisekarte. Du hast sie überlesen.

4 2 vorhin Sie will Fehler, kein Lob
< Bitte keine Komplimente mehr. Ich brauch Fehler.
? Also: Was stört dich an meiner App?
+ ehrlich | Der Login. Ich hab dreimal aufgegeben. | Dreimal. Das ist eine Zahl! Ich könnt dich umarmen. Mach ich nicht.
~ frage | Am Handy oder am Laptop? | Beides. Gute Frage. Aber du hast noch keinen Fehler geliefert.
- lob | Gar nichts! Die ist wirklich richtig gut! | Das war ein Kompliment. Ich hatte die heute abbestellt.

5 2 wort „Ja oder nein.“
? Ja oder nein: Würdest du dafür zahlen?
+ ehrlich | Nein. Noch nicht. | „Noch nicht.“ Zwei Wörter, mit denen ich arbeiten kann. Danke.
~ frage | Wie viel denn? | Drei Euro. Und das war weder ja noch nein. Aber klug.
- lob | Ja, sicher! Sofort! | Das sagen alle. Bezahlt hat bisher meine Oma.

6 2 laune Drei Minuten vorher abgesagt
^unimpressed
? Die Jury hat abgesagt. Drei Minuten vorher.
+ da | Drei Minuten vorher. Autsch. | Autsch. Genau. Danke. Mehr wollt ich gar nicht hören.
~ frage | Und was machst du jetzt? | Atmen. Dann fluchen. Dann Plan B. Wir sind bei Schritt eins.
- buzz | Jedes Scheitern ist eine Chance! | Die Chance hatte einen Termin. Er wurde gerade abgesagt.

7 2 tisch „Call in 1 min“
@uhr Ihre Uhr vibriert: „Call in 1 min“.
? Red weiter. Ich hör zu. Quasi.
+ tschuess | Geh in den Call. Ich bin nachher da. | Du hast auf meine Uhr geschaut. Zeitmanagement ist Zuneigung.
~! witz | Dann red ich quasi weiter. | Quasi witzig. Halt den Gedanken. Zehn Minuten.
- ueber | Super! Also, Punkt eins von insgesamt fünf … | Fünf Punkte, sechzig Sekunden. Das ist nicht mal ein Pitch.

8 1 karte mag1
? Ich brauch zehn Leute zum Testen. Heute noch.
+ hilfe | Ich bin Nummer eins. Wo klick ich? | Da. Genau da. Und schimpf laut. Du bist Gold.
~ hilfe | Ich frag am Montag meine Lerngruppe. | Montag ist lieb. Heute wär heute.
- rat | Frag deine Freunde, die sind nett. | Nett ist das Problem. Ich brauch Leute, die schimpfen.

9 3 laune Hinter dem Witz ist sie müde
@becher Vier leere Becher. Es ist halb neun.
? Schlaf steht auf meiner Roadmap. Drittes Quartal.
+ frage | Und was hält dich heute wach? | … Die Miete vom Büro. Hat noch keiner gefragt. Setz dich.
~! witz | Verschieb ihn nicht aufs vierte. | Zu spät. Er ist im Backlog. Gleich neben „Urlaub“.
- buzz | Genau diesen Hustle braucht’s! | Hustle ist ein Wort für „müde mit WLAN“.

10 2 karte flag
? Hier hat jeder eine Idee. Was hast du?
+! witz | Dicke Daumen. Ich find jeden Bug. | Dicke Daumen! Die perfekte Zielgruppe. Hier, mein Handy.
~ ehrlich | Keine Idee. Ist das schlimm? | Es ist erholsam. Du bist mein Ruheraum.
- flag | Eine bessere! Magst du sie hören? | Nein. Und mein Puls hat jetzt eine eigene Folie.

11 2 vorhin Ihre Mitgründerin ist heute weg
< Meine Mitgründerin ist heute ausgestiegen. Per Mail.
? Egal. Weiter. Nächster Punkt.
+ frage | Warte. Wie geht’s dir damit? | … Mies. Danke. Eine Minute, dann mach ich weiter.
~ da | (Ihr wortlos einen Kaffee hinstellen.) | Schwarz. … Okay. Das hat jetzt mehr geholfen als die Mail.
- hilfe | Okay! Dann also zu Punkt zwei. | Du bist effizient. Heute wär mir ein Mensch lieber gewesen.

12 2 karte mag0
? Warum sollte ich dich ins Team holen? Drei Punkte.
+ ehrlich | Ehrlich. Pünktlich. Folien kann ich nicht. | Zwei Stärken, eine Warnung. Besser als jeder Lebenslauf.
~! witz | Ich bring sogar meinen eigenen Drehsessel mit. | Büromöbel als Einstieg. Das senkt die Fixkosten.
- buzz | Vision. Drive. Ownership. | Das steht auf jeder Bewerbung, die ich nicht fertig lese.

13 2 tisch Elf Projekte, elfmal „Prio 1“
@tafel Am Whiteboard: elf Projekte. Alle „Prio 1“.
? Eines muss weg. Was streichst du?
+ frage | Welches würdest du vermissen? | … Drei. Nur drei. Du hast mir gerade acht Projekte geschenkt.
~ ehrlich | Nummer neun. Das versteh ich nicht. | Ich auch nicht mehr. Weg damit. Bleiben zehn.
- lob | Keines! Die klingen alle super! | Elf mal super ist einmal Burnout. Danke für nichts.

14 1 wort „Sag’s. Schnell.“
? Red ich zu schnell? Sag’s. Schnell.
+ ehrlich | Ja. | Ein Wort. Datenpunkt des Tages. Ich red jetzt lang … sam.
~! witz | Ich bin noch bei „Hallo“. | Hallo. So. Jetzt sind wir synchron.
- lob | Nein, das ist voll motivierend! | „Motivierend“ heißt: Du hast nichts verstanden. Nochmal von vorn.

15 3 vorhin:11 Ihre Mitgründerin ist ausgestiegen
? Morgen ist der Pitch. Allein auf der Bühne. Wird schon.
+ hilfe | Ohne sie. Soll ich in Reihe eins sitzen? | … Ja. Bitte. Und schau freundlich. Du hast zugehört.
~ lob | Du kannst das auch allein. | Können ja. Wollen ist die andere Folie.
- rat | Allein wirkst du eh fokussierter. | Fokussiert. Ich hab heute wen verloren, keine Folie.

16 1 laune Sie freut sich über zwei
^charmed
? Fünfzig Leute benutzen es! Vor einer Stunde waren’s 48!
+ lob | Zwei in einer Stunde! Gratuliere! | ZWEI! Endlich versteht wer kleine Zahlen!
~ frage | Und wie viele kommen wieder? | Die wichtigste Frage. Stell sie mir in fünf Minuten. Jetzt feier ich.
- angeber | Bei uns waren’s nach zwei Tagen tausend. | Bei „uns“. Klar. Und wie viele davon warst du?

17 2 wort „Nein. Ich bau noch.“
? Mitkommen auf ein Getränk? Nein. Ich bau noch.
+ tschuess | Dann bau. Ich drück dir die Daumen. | Kein Drama, kein Pitch. Frag nächste Woche wieder. Ernsthaft.
~ hilfe | Soll ich dir was zu essen dalassen? | … Ja. Essen. Das war das dritte Ding, das ich vergessen hab.
- draeng | Komm schon, ein einziges geht doch immer! | „Nein“ ist ein fertiger Satz. Mit Release-Datum.

18 2 karte mag0
? Die App heißt „Zettelwirtschaft“. Dein erster Gedanke?
+ ehrlich | Klingt wie ein Beisl. | Ein Beisl! Das sagen drei von fünf! Ich muss das umbenennen.
~ lob | Den Namen merkt man sich. | Ja. Als Beisl. Aber danke.
- buzz | Mega disruptiv! | Disruptiv ist mein Schlafrhythmus. Der Name ist ein Beisl.

19 3 laune Heute lädt sie dich dazu ein
^amused
? Okay. Pitch mir was. Irgendwas. Zehn Sekunden.
+! witz | Ein Wecker, der dich schlafen lässt. | Finanziert. Sofort. Ich nehm zwei. Du darfst wieder pitchen.
~ da | Lieber nicht. Ich hab deine Karte gelesen. | Ha! Vorsichtig. Heute war es aber wirklich eine Einladung.
- flag | Endlich! Also: Meine App ist wie … | „Ist wie.“ Zwei Wörter. Schneller hat noch keiner verloren.

20 1 tisch Zwei Prozent, und das Kabel liegt bei dir
@akku Akku: zwei Prozent. Das Kabel liegt bei dir.
? Moment, Moment, ich muss nur noch schnell speichern!
+ hilfe | (Ihr das Kabel hinüberschieben.) | Drei Prozent. VIER. Du hast gerade ein Unternehmen gerettet.
~! witz | Zwei Prozent? Mehr als mein Sparbuch. | Haha. Kabel. Bitte. Kabel!
- rat | Automatisch speichern wär halt gut. | Steht auf Whiteboard drei. Punkt vierzig. KABEL!

21 2 wort Sie macht einen Witz über Geld
^amused
? Meine Burn Rate ist höher als mein Puls.
+! witz | Und beides ist nicht profitabel. | Haha. Das kommt auf Folie eins. Mit deinem Namen. Klein.
~ frage | Wie viele Monate hast du noch? | Vier. Wenn ich nichts esse: fünf. Aber gut gefragt.
- flag | Dafür hätt ich zufällig eine App-Idee! | Du auch. Heute schon vier Leute. Alle mit App. Alle ohne App.

22 2 wort „Erst nach dem Kaffee.“
@becher Der Kaffee ist noch zu heiß.
? Ich will dein Feedback. Alles. Aber erst nach dem Kaffee.
+ da | (Warten, bis der Becher leer ist.) | Vier Minuten Ruhe. Seltener als ein Investment. Und jetzt: los.
~! witz | Dann trink langsam. Es sind drei Seiten. | Drei?! Ich bestell noch einen.
- ehrlich | Kurz vorab: Die Farben sind furchtbar. | Du hattest recht mit den Farben. Und unrecht mit der Uhrzeit.

23 3 karte mag1
@handy Sie liest deine Testnotizen. Laut.
? „Lädt so langsam wie ein Amt im August.“ Das ist hart.
+ ehrlich | Stimmt leider. Die Suche ist dafür super. | Hart und fair. Ich hab’s ausgedruckt. Es hängt am Whiteboard.
~ ehrlich | Sorry. Das war vielleicht zu direkt. | Nicht zurückrudern! Du warst gerade so nützlich.
- tschuess | Oh. Ich geh dann lieber einmal. | Bleib! Das ist die nützlichste Seite seit Montag!

24 2 vorhin Tipps ohne eigene Firma hatte sie schon
< Heute hat mir schon wer erklärt, wie man gründet. Ohne Firma.
? Und? Was rätst du mir?
+ da | Nichts. Ich hab auch keine Firma. | Der beste Rat des Abends. Ich zitier dich auf Folie zwei.
~ frage | Was war der schlimmste Tipp? | „Einfach viral gehen.“ Ich hab ihn eingerahmt.
- rat | Fokus! Und nie vergessen: Weniger ist mehr! | Nummer zwei heute. Ihr habt dasselbe Buch gelesen. Den Umschlag.

25 1 karte revier
? Weißt du, warum ich immer Whiteboard drei nehm?
+! witz | Weil eins und zwei schon voll sind. | Von mir. Seit Oktober. „Nicht abwischen!“ steht sogar drauf.
~ frage | Nein. Warum? | Weil eins und zwei voll sind. Von mir. Gut, dass du fragst.
- buzz | Weil drei die Zahl der Gewinner ist? | Drei ist die Zahl der leeren Whiteboards. Es war nur eines.

26 2 karte mag0
? Mein Side Hustle hat jetzt einen Side Hustle. Zu viel?
+ ehrlich | Ja. | … Das hat gesessen. Ein Wort. Ich streich den zweiten. Vielleicht.
~ frage | Welcher macht dir noch Spaß? | Der kleine. Hm. Das ist eine ziemlich fiese Frage. Danke.
- angeber | Zu viel? Ich hab vier. | Vier. Und wie viele davon hat schon wer getestet? Eben.

27 2 tisch Ein Muffin mit einer Kerze
@keks Neben dem Laptop: ein Muffin mit Kerze.
? Ein Jahr Firma. Hätt ich fast vergessen.
+ lob | Ein Jahr! Blas aus. Ich sing leise. | Leise und falsch. Es war das schönste Meeting des Quartals.
~ frage | Und? War’s ein gutes? | Es war ein langes. Frag mich nach dem Muffin.
- buzz | Dann ist es Zeit für die nächste Runde! | Es ist Zeit für einen Muffin. Der Rest kann warten. EIN Muffin.

28 3 vorhin:16 Fünfzig waren es vorhin
? Jetzt sind’s 49.
+ frage | Von fünfzig? Weißt du, warum? | Noch nicht. Aber ich ruf an. Du merkst dir meine Zahlen!
~! witz | Der ist sicher nur kurz am Klo. | Ha. Falls er wiederkommt, kriegt er ein Handtuch gratis.
- rat | Einer ist doch völlig egal. | Bei fünfzig sind das zwei Prozent. Mir ist keiner egal.

29 2 wort „Sag nicht einfach Ja.“
? Kannst du ein Geheimnis behalten? Sag nicht einfach Ja.
+! witz | Kommt drauf an, wie gut es ist. | Es ist gut. Ich schlaf in Raum zwei. Sag’s keinem.
~ ehrlich | Drei Tage schaff ich sicher. | Eine realistische Zahl. In drei Tagen ist es eh öffentlich.
- lahm | Ja. | Du hast genau das gesagt. GENAU das.

30 2 tisch Ein Zettel klebt an ihrem Ärmel
@zettel An ihrem Ärmel klebt ein Zettel: „ESSEN“.
? Ich hab was vergessen. Ich hab sicher was vergessen.
+ hilfe | Das Essen. Steht auf deinem Ärmel. | … Auf meinem Ärmel. Seit Mittag. Ich bin mein eigener Bug.
~ hilfe | Magst du die Hälfte von meinem Weckerl? | Ja. JA. Warum hab ich so Hunger? Ah. Der Zettel.
- frage | Hm. Vielleicht den Laptop? | Den hab ich in der Hand. Schau noch einmal. Langsam.

31 3 wort Etwas, das hier niemand sagt
? Sag mir was, das mir hier niemand sagt.
+ ehrlich | Du klingst müde. Nicht begeistert. | … Autsch. Stimmt. Das hat noch keiner gemerkt. Setz dich her.
~ ehrlich | Folie drei ist langweilig. | Das sagen mir hier alle. Aber leiser. Danke fürs Laut.
- buzz | Wow! Du wirst sicher das nächste Einhorn! | Das sagen hier ALLE. Es gibt sogar einen Sticker.

32 2 laune Sie ist mit dem Kopf woanders
@blick Sie schaut an dir vorbei zur Bühne.
? Mhm. Ja. Spannend. Mhm.
+ tschuess | Geh ruhig schauen. Wir reden später. | Danke! Das ist die Konkurrenz! Ich komm zurück. Mit Notizen.
~ frage | Wer pitcht da gerade? | Die mit der besseren Idee. Leider. Psst.
- ueber | Und jetzt, pass auf, kommt das Beste: … | Mhm. … Hast du was gesagt? Es war sicher das Beste.

33 1 karte mag1
@handy Ihre App ist offen. Das Handy zeigt zu dir.
? Klick da. Und sag laut, was du denkst.
+ ehrlich | „Wo geht’s hier zurück?“ | Zurück! Der Knopf fehlt! Seit MÄRZ! Danke!
~ da | (Klicken und nichts sagen.) | Laut! Denk laut! Ich seh sonst nur einen Daumen!
- rat | Ich hätt das ganz anders gebaut. | Dann bau’s. Ich brauch gerade Augen, keinen zweiten Chef.

34 2 wort Die Frage nach dem Geld kennt sie
? Frag mich was. Nur nicht: „Und davon kann man leben?“
+ frage | Was war das schönste Feedback bisher? | „Ich hab damit die STEOP geschafft.“ … Jetzt wein ich fast. Danke.
~ frage | Wie bist du auf die Idee gekommen? | In der U2. Gute Frage. Kommt halt in jedem Interview.
- frage | Und was sagt deine Familie dazu? | „Und davon kann man leben?“ Du hast die Frage nur verkleidet.

35 2 karte mag2
@becher Die Kanne ist leer. Dein Becher ist voll.
? Irgendwer hat den letzten Filterkaffee genommen.
+ ehrlich | Ich. Ich koch sofort neuen. | Geständnis und Lösung in einem Satz. Du bist eingestellt.
~ hilfe | (Den eigenen Becher hinüberschieben.) | Das ist rührend. Und ein Geständnis. Er ist noch warm.
- witz | Rätselhaft. Wer macht denn so was? | Dein Becher dampft. Das Rätsel hat einen Henkel.

36 3 laune Sie meint es ernst
? Du bist heute der erste Mensch, der nichts von mir will.
+! ehrlich | Fast nichts. Den Kaffee würd ich nehmen. | Ha. Schwarz, ohne Vertrag. Den hast du dir verdient.
~ da | (Lächeln und nichts dazu sagen.) | Siehst du. Schon wieder nichts. Langsam wirst du mir unheimlich.
- spruch | Na ja. Deine Nummer vielleicht? | Und schon stehst du in derselben Schlange wie alle.
`,"gruenderin-r"),Z=s(`
? Welchen Satz will ich heute nicht hören?
+ „Ich hab da auch eine App-Idee“ | Genau den. Und du hast ihn nur zitiert. Gerade noch.
- „Ich hab da einen Bug gefunden“ | Den Satz lieb ich! Sag ihn nochmal. Mit Bug.
- „Ich hab deine App gelöscht“ | Der tut weh, aber er ist ehrlich. Der andere ist schlimmer.

? Was trink ich?
+ Schwarzen Filterkaffee | Schwarz. Literweise. Gut gelesen.
- Schwarzen Tee | Farbe richtig, Wirkung falsch. Filterkaffee.
-! Filterkaffee mit Milch | Milch braucht einen Kühlschrank. Der ist voll mit Prototypen.

? Was brauch ich dringender als Geld?
+ Testnutzer | Testnutzer. Echte. Mit Daumen. Bist du dabei?
- Investoren | Die bringen Geld. Du hast die Frage überlesen.
- Praktikanten | Dann müsst ich jemanden einschulen. Ich schul mich selbst noch ein.

? Welches Whiteboard ist meins?
+ Nummer drei | Nummer drei. Die anderen sind auch von mir. Aber voll.
- Nummer eins | Voll. Seit Oktober. Von mir.
- Nummer zwei | Auch voll. Auch von mir. Drei!

? Welches Feedback mag ich?
+ Ehrliches | Ehrlich. Hart. Konkret. Ja.
- Positives | Positives hab ich genug. Es zahlt keine Rechnungen.
- Schriftliches | Nehm ich. Aber nur, wenn’s ehrlich ist.

? Welche SBWL hab ich gewählt?
+ Entrepreneurship | Richtig. Mit drei Projekten nebenbei.
- Finance | Das ist die mit dem Matcha. Die investiert, ich verbrenn.
- Marketing | Mach ich auch. Nachts. Aber nein.

? Wo findest du mich heute?
+ Im Gründerzentrum | Seit acht Uhr früh. Ich glaub, ich wohn hier.
- Im Projektraum im LC | Dort schreibt man für Noten. Ich schreib für Rechnungen.
- In der Hofburg | Mit dem Laptop zum Walzer? Verlockend. Nein.

? Was davon steht NICHT unter „Mag“?
+ Networking-Abende | Richtig. Die ertrag ich nur. Mit Filterkaffee.
- Testnutzer | Doch! Ohne die bin ich nur eine Frau mit Laptop.
- Ehrliches Feedback | Doch. Und das gerade war welches.
`,"gruenderin-c"),O={id:"gruenderin",lore:{before:"Drei Start-ups, zwei Side Hustles, eine Burn Rate. Schlaf steht auf der Roadmap.",after:"Du bist jetzt in ihrer Testgruppe. Zeile eins. Fett markiert."},opener:["Du hast 30 Sekunden. Los.","Kurz: Wer bist du, was willst du, warum jetzt?","Pitch-Abend. Ich hab zwei Minuten Pause. Eine für dich.","Hi! Der Sessel wackelt, der Laptop auch. Setz dich!","Du kommst genau richtig. Oder viel zu spät. Egal."],exchanges:T,checks:Z,win:{s3:["Okay. Du bist in meiner Testgruppe. Zeile eins. Fett markiert.","Ein Kaffee und zehn Minuten. Ungeteilt. Das ist bei mir ein Term Sheet."],s2:["Gutes Feedback. Du darfst nächsten Pitch-Abend wiederkommen.","Ich nehm dich auf die Liste. Nicht ganz oben. Aber auf die Liste."],s1:["Knapp. Du bist ein Pivot. Aber ein interessanter.","Okay, ein Kaffee. Schwarz. Fünf Minuten. Die Uhr läuft."]},lose:{hearts:["Danke, ich hab genug Daten. Leider negative.","Ich muss pivotieren. Weg von diesem Gespräch."],out:["Die Jury ruft. Deine Zeit ist um. Wie bei jedem Pitch.","Ich hab einen Call. Mit meiner Burn Rate. Sie wartet nicht."],time:["Zeit um. Im Pitch hättest du jetzt verloren. Hier auch."]},share:{win:"Ich hab der Gründerin drei Bugs in ihrer App gezeigt. Jetzt bin ich in ihrer Testgruppe. Zeile eins.",lose:"Ich hab der Gründerin meine App-Idee gepitcht. Sie hat pivotiert. Weg von mir. Rizz-Story"}},R=t(`
1 1 karte mag0 first
? Wer macht das Intro? Ich frag zum siebten Mal.
+ hilfe | Ich. Gib mir fünf Minuten. | Fünf Minuten. Eine echte Zahl. Ich wein gleich. Vor Freude.
~ frage | Wie lang soll’s denn werden? | Eine Folie. Drei Sätze. Und jetzt fehlt nur noch ein „Ich“.
- flag | Ich! Gleich morgen in der Früh. | Abgabe ist um 23:59. Es gibt kein Morgen. Es gibt nur jetzt.

2 1 tisch Folie vier schaut anders aus
@laptop Folie vier hat eine andere Schrift.
? Fällt dir was auf? Bitte sag, dir fällt was auf.
+ da | Folie vier. Die Schrift. | Du siehst es. Du SIEHST es. Ich bin nicht allein.
~ lob | Dass da viel Arbeit drinsteckt. | Das auch. Schau auf Folie vier. Schau genau.
- hilfe | Ich stell dir gern noch ein Bild dazu. | Ein Bild. Zu zwei Schriften. Schau nochmal. Bitte.

3 1 karte flag
? Das Literaturverzeichnis fehlt. Wann machst du’s?
+ hilfe | Jetzt. Schick mir die Datei. | Jetzt! Das schönste Wort der deutschen Sprache. Ist unterwegs.
~ ehrlich | In zwanzig Minuten kann ich. | In zwanzig Minuten ist es 0:01. Ehrlich, aber eine Tragödie.
- rat | Das liest doch eh niemand. Lass es weg. | Ich. Ich les das. Und der Prof. Zuerst das.

4 2 vorhin Max ist seit Stunden „gleich da“
< Max schreibt: „Bin gleich da.“ Zum vierten Mal.
? Er tippt schon wieder. Rate, was kommt.
+! witz | „Bin gleich da.“ Mit Daumen hoch. | … Mit Daumen hoch. Du kannst die Zukunft lesen. Oder Max.
~ hilfe | Egal. Ich übernehm einfach seinen Teil. | Seinen Teil! Das sind zwei Folien und ein leeres Dokument.
- rat | Gib ihm halt noch eine Chance. | Er hatte vier. Heute. Ich verteil keine mehr.

5 2 wort „Jetzt keine Lösung.“
? Jetzt bitte keine Lösung. Ich muss nur kurz jammern.
+ da | Bitte. Ich hör zu. | Max. Schrift. WLAN. Max. … So. Danke. Weiter.
~! witz | Mit Timer oder ohne? | Mit. Vierzig Sekunden. … Haha. Okay, das hat schon gereicht.
- hilfe | Hast du’s schon mit einem Plan probiert? | Ich BIN der Plan. Seit Oktober. Er jammert gerade.

6 2 tisch Ihr fallen die Augen zu
@muede Ihr fallen die Augen zu.
? Ich mach nur kurz … ganz kurz … Folie neun …
+ hilfe | Augen zu. Folie neun mach ich. | Fünf Minuten. Weck mich um … zzz … Folie … danke.
~ hilfe | Magst du noch schnell einen Kaffee? | Noch einer und ich hör Farben. Aber lieb.
- frage | Und welche kommt nach Folie neun? | Zehn. Meistens. … Hast du mich das gerade wirklich gefragt?

7 1 laune Panik. Sie braucht jetzt Ruhe
? Ein Tippfehler. Auf Folie eins. FOLIE EINS!
+ da | Zwölf Minuten. Welche Zeile? | Zeile drei. Zwölf Minuten. Stimmt. Du bist mein Blutdruckmittel.
~! witz | Die liest keiner. Alle warten auf zwei. | Haha. Nein. NEIN. Zeile drei. Bitte.
- frage | Wie ist denn das passiert? | Um 23:47. Mit müden Händen. Willst du ein Protokoll?

8 2 wort „Eine Sache.“ Sie will nicht alles verteilen
? Eine Sache kannst du mir abnehmen. Such dir eine aus.
+ frage | Welche nervt dich am meisten? | … Die Fußnoten. Seit drei Stunden. Das fragt mich nie wer.
~ hilfe | Den Schluss. | Der Schluss ist gut. Der war aber mein Lieblingsteil. Okay.
- lahm | Mir egal. Gib mir einfach irgendwas. | „Irgendwas“ muss ich dir dann erklären. Das ist noch eine Aufgabe.

9 1 karte mag1
? Blau oder Dunkelblau? Und sag nicht „egal“.
+ frage | Was haben denn die anderen Folien? | Dunkelblau. ALLE. Du hast die richtige Frage gestellt. Ich glüh.
~ ehrlich | Dunkelblau. | Ja. Glück gehabt. Aber ein schönes Glück.
- lob | Sind doch beide schön! Nimm, was du magst. | Schön ist keine Kategorie. Gleich ist eine Kategorie.

10 2 tisch 43 neue Nachrichten
@handy Der Gruppenchat: 43 neue Nachrichten.
? Ich schau da jetzt nicht rein. Was steht drin?
+ da | (Lesen.) Nichts, was du brauchst. | Du hast gefiltert. Für mich. Ich stell dich in jede Gruppe.
~! ehrlich | Dreimal Max, vierzig Daumen. | Vierzig Daumen und keine einzige Hand. Typisch.
- hilfe | Okay! „Tom, 22:04: Hat wer den Link?“ | Stopp. STOPP. Ich wollte genau das nicht.

11 2 laune Sie hat Hunger und keine Zeit
? Seit 14 Uhr nichts gegessen. Dafür ist jetzt keine Zeit.
+ hilfe | Ich halt dir das Weckerl. Du tippst. | Links beißen, rechts tippen. Das ist Teamarbeit. ENDLICH.
~ hilfe | Ich hol dir was vom Automaten. | Bitte was mit Salz. Und ohne Entscheidung.
- rat | Du musst besser auf dich schauen. | Das kommt auf die Liste. Punkt 41. Gleich nach „Schlaf“.

12 2 vorhin Es ist 23:50 und es reicht
< Ab jetzt keine neuen Ideen mehr. Es ist 23:50.
? Folie sieben. Letzter Blick. Was sagst du?
+ da | Passt so. Lass sie. | „Lass sie.“ Ich wusste nicht, dass man das darf. Erledigt.
~ ehrlich | Ein Beistrich fehlt. Sonst passt sie. | Ein Beistrich. Kein Konzept. Du kennst die Uhrzeit.
- rat | Und wenn wir noch ein Video einbauen? | Das war eine Idee. Eine NEUE. Um 23:50.

13 2 karte mag2
? Hochladen oder nochmal alles lesen? Es ist 23:52.
+ ehrlich | Hochladen. Und dann in Ruhe lesen. | Vor der Frist UND in Ruhe. Du sprichst die Sprache meines Herzens.
~ hilfe | Ich les noch schnell alles. Zwei Minuten. | Zwei. Ich stopp mit. … Okay. Das ging sich aus.
- flag | Bis 23:59 ist doch noch ewig Zeit. | „Ewig“ sind sieben Minuten. Und ein WLAN aus Papier.

14 3 wort „Geht schon“ geht gar nicht
? Ich mach’s allein. Geht schneller. Geht schon.
+ hilfe | Ich nehm die Fußnoten. Du den Rest. | … Okay. OKAY. Geht wirklich schneller. Sag’s niemandem.
~ frage | Sicher? | Nein. Aber ich hab’s gesagt, und jetzt steht’s im Raum.
- tschuess | Okay, super. Dann geh ich jetzt schlafen. | „Geht schon“ war kein Ja. Das war ein Hilferuf in höflich.

15 2 wort Sie weiß die Antwort schon
? Max hat nichts gemacht. Kommt sein Name auf Folie eins?
+ frage | Was wär für dich fair? | … Klein. Aber drauf. Danke, dass du nicht für mich entscheidest.
~! witz | In Schriftgröße eins. | Verlockend. Aber dann ist es nicht einheitlich. Verdammt.
- rat | Sei nicht so. Der Max ist eh nett. | Nett ist er. Seit 19 Uhr. Von zu Hause aus.

16 1 laune Der schönste Satz des Semesters
^charmed
@laptop Am Bildschirm: „Upload erfolgreich.“
? Lies das bitte laut vor. Ich glaub’s sonst nicht.
+ da | „Upload erfolgreich.“ | Nochmal. … Nein, passt. Einmal war wunderschön.
~! witz | „Upload erf …“ Spaß! „Erfolgreich“! | Mein Herz stand kurz. Mach das nie wieder. Haha. Nie.
- rat | War das eh die richtige Datei? | … Du hast den Satz gerade zerstört. Er war so jung.

17 2 wort „Nein.“ Mit Datum
? Morgen Frühstück? Nein. Morgen schlaf ich bis Dienstag.
+ tschuess | Dann schlaf gut bis Dienstag. | Danke. Du hast mein Nein sofort gespeichert. Einheitlich.
~! witz | Mittwoch ist Schnitzeltag. Nur so. | … Mittwoch bin ich wieder ein Mensch. Trag’s vorsichtig ein.
- draeng | Ganz kurz? Das hast du dir verdient! | Verdient hab ich Schlaf. Du hast mein Nein umformatiert.

18 2 karte mag1
? Elf Überschriften sind fett. Zwölf sind es nicht. Warum?!
+ hilfe | Ich mach alle fett. Du schaust drüber. | Alle. Fett. Und ich kontrollier. Das ist fast ein Date. Fast.
~ frage | Was gilt? Fett oder nicht fett? | Fett. Danke, dass du fragst. Max hätte gewürfelt.
- lahm | Das merkt doch niemand. | Ich merk’s. Mein linkes Auge merkt’s auch. Es zuckt.

19 3 vorhin:11 Sie hat seit 14 Uhr nichts gegessen
? Mein Kopf tut weh. Keine Ahnung, warum.
+ hilfe | Du hast seit Mittag nichts gegessen. Da. | … Seit 14 Uhr. Stimmt. Hab ich gesagt. Du hast es dir gemerkt.
~ hilfe | Trink einmal ein Glas Wasser. | Gute Idee. Halbe Ursache. Mein Bauch meldet sich gerade auch.
- rat | Du schaust zu viel auf den Bildschirm. | Auf dem Bildschirm ist die Abgabe. Wo soll ich sonst hinschauen?

20 2 laune Sie kichert ohne Grund
^amused
@lachen Sie kichert. Es ist fast Mitternacht.
? „Zielgruppe“. Haha. Ziel. Gruppe. Das ist doch lustig, oder?
+! witz | Sehr. Und jetzt sag „Stakeholder“. | Stake… HAHAHA. Aufhören. Ich krieg keine Luft. Nochmal.
~ da | (Mitkichern.) | Endlich lacht wer mit. Die Folien haben nur geschaut.
- rat | Ich glaub, du solltest schlafen gehen. | Um 0:01 gern. Jetzt war kurz Spaß. Kurz.

21 2 tisch 80 Prozent, und es ist 23:57
@uhr 23:57. Der Balken steht bei 80 Prozent.
? Nicht atmen. Das WLAN merkt das.
+ da | (Nicht atmen.) | … 85 … 90 … Du bist der einzige Mensch, der das ernst nimmt.
~! witz | (Flüstern:) Los, Kleiner. | … 90! Es reagiert auf dich! Weiter! Flüster weiter!
- rat | Mit Kabel ginge das schneller. | Such ein Kabel. In zwei Minuten. In diesem Gebäude. Viel Glück.

22 1 karte mag0
? Wer redet morgen vor der Gruppe? Freiwillig, bitte.
+ hilfe | Ich mach Intro und Schluss. | Intro UND Schluss. Das ist der schönste Satz des Semesters.
~ ehrlich | Das Intro. Mehr trau ich mich nicht. | Das Intro reicht. Das Intro ist alles, was ich je wollte.
- buzz | Ich bin eher fürs Networking danach. | Danach gibt’s kein Networking. Danach gibt’s Schlaf.

23 2 wort „Noch nicht bös.“
? Wer hat Folie sechs gelöscht? Ich bin nicht bös. Noch nicht.
+ ehrlich | Ich. Sie ist schon zurück. | Gesagt, getan, repariert. In einem Atemzug. Wo warst du seit März?
~ hilfe | Ich stell sie gleich wieder her. | Danke. Und wer war’s? … Du bist rot. Okay. Passt.
- witz | Das war sicher der Max! | Max ist nicht hier. Das ist ja das ganze Problem.

24 2 karte mag2
? Nächstes Mal fangen wir früher an. Oder?
+ ehrlich | Ja. Montag, zwanzig Minuten. | Ein Termin. Kein Vorsatz. Ich glaub, ich hab dich erfunden.
~! witz | Sicher. Wie jedes Mal. | Haha. Autsch. Wie jedes Mal.
- hilfe | Ich mach dann einfach alles für alle! | Das hab ich im Oktober auch gesagt. Schau mich an.

25 2 vorhin Nicht ihre Mutter
< Ich bin nicht eure Mutter. Ich bin nur die Einzige mit Plan.
? Hast du eh alles gespeichert? Zweimal?
+! witz | Ja, Mama. Äh. Chefin. | Ich hab’s gehört. Ich lass es durchgehen. Einmal.
~ ehrlich | Ja. Zweimal. | Zweimal. Einheitlich. Ich hab nichts zu ergänzen.
- lahm | Äh. Wo speichert man das genau? | … Ich bin nicht deine Mutter. Links oben. Das Kästchen.

26 3 laune Sie schaut lang auf die Namen
@blick Sie schaut auf die Namen. Dann auf dich.
? Sag … du bist gar nicht in meiner Gruppe, oder?
+ ehrlich | Nein. Falscher Raum. Und dann blieb ich. | Falscher Raum. Und du hast die Fußnoten gemacht. Bleib. Für immer.
~! witz | Jetzt schon. | Haha. Stimmt eigentlich. Tom ist raus. Du bist jetzt Tom.
- angeber | Doch! Ich war der strategische Teil! | Es gibt keinen strategischen Teil. Es gibt Folien. Und Lügen.

27 1 tisch Drei leere Dosen
@glas Drei leere Dosen neben dem Laptop.
? Holst du mir noch eine? Oder ist das eine schlechte Idee?
+ ehrlich | Schlechte Idee. Ich hol dir Wasser. | Du hast Nein gesagt. Zu mir. Um diese Uhrzeit. Respekt.
~ hilfe | Ich hol dir eine. Aber nur eine kleine. | Eine kleine. Diplomatisch. Meine Hand zittert schon einheitlich.
- witz | Vier gewinnt! | Haha. Mein Herz hat gerade mitgespielt. Und verloren.

28 2 wort „Irgendwas Gutes.“
? Sag mir irgendwas Gutes. Über die Folien.
+ lob | Man findet alles in drei Sekunden. | … Drei Sekunden. Genau dafür hab ich drei Wochen gebraucht.
~ lob | Es sind richtig schöne Folien. | „Schön“ nehm ich. Heute nehm ich alles.
- buzz | Da steckt echt starkes Storytelling drin. | Da steckt ein Kreisdiagramm drin. Und mein Wochenende.

29 3 vorhin:4 Der mit „Bin gleich da“
? Schau zur Tür. Er ist da. Er ist wirklich da.
+ da | Max? DER Max? „Gleich da“-Max? | Um 23:58. Mit Pizza. Ich weiß nicht, ob ich schrei oder ess.
~! witz | Hat er wenigstens einen Daumen dabei? | Zwei. Beide oben. Ich ess jetzt seine Pizza.
- frage | Wer denn? | Wer. WER. Ich red seit Stunden von niemand anderem.

30 2 karte flag
? Die Reflexion fehlt noch. Eine Seite. Wer?
+ hilfe | Ich fang an. Du liest gegen. | Anfangen. Gegenlesen. Zwei Verben. Du bist ein ganzes Team.
~ frage | Bis wann genau? | 23:59. Heute. Es ist immer heute.
- flag | Reicht die nicht auch noch morgen? | Du hast das Wort gesagt. Alle Lichter sind kurz ausgegangen.

31 2 wort Sie nimmt es sofort zurück
? Du machst das falsch. … Nein, warte. Ich bin nur müde.
+ da | Passt schon. Zeig mir, wie du’s meinst. | So. … Danke, dass du nicht beleidigt bist. Es ist spät.
~! witz | Beides kann stimmen. Falsch und müde. | Haha. Ja. Es stimmt auch beides.
- ehrlich | Hey. Ich hab mir echt Mühe gegeben! | Ich hab’s ja zurückgenommen. Jetzt sind wir zwei Müde.

32 2 tisch Die Heizung ist aus
@jacke Sie hat sich in ihre Jacke gewickelt.
? Um zehn drehen sie die Heizung ab. Jedes Mal.
+ hilfe | Nimm meinen Schal. Ich brauch ihn nicht. | Er ist grün. Meine Folien sind blau. Mir ist es egal. Danke.
~ hilfe | Soll ich dir einen Tee holen? | Ja. Zum Halten. Trinken kommt später.
- rat | Zieh dich beim nächsten Mal halt wärmer an. | Nächstes Mal bring ich einen Ofen. Und ein anderes Team.

33 1 karte mag1
? Die Datei heißt „final_final_v7“. Ist das schlimm?
+ hilfe | Ich mach eine v8. Mit Datum. | Mit DATUM. Das Schönste, was ich heute gehört hab.
~! witz | Meine heißt „final_wirklich_jetzt“. | Wir sind beide verloren. Aber zusammen. Okay.
- lahm | Hauptsache, sie geht auf. | „Hauptsache“ ist der Anfang von jedem Gruppenprojekt-Unglück.

34 3 wort Alles, nur nicht „kein Problem“
? Danke. Und sag jetzt nicht „kein Problem“.
+ ehrlich | Gern. Für dich hat sich’s ausgezahlt. | … Das war besser. Viel besser. Ich schau jetzt schnell weg.
~! witz | Ein klitzekleines Problem war’s schon. | Haha. Ein mittleres. Danke trotzdem.
- lahm | Ja, eh. Kein Problem! | Vier Wörter. Zwei davon waren verboten.

35 2 laune „Frag nicht.“
@musik Sie hört dasselbe Lied. Immer wieder.
? Neunzehnmal. Dasselbe Lied. Frag nicht.
+ da | (Mit dem Kopf mitwippen.) | … Zwanzig. Zu zweit geht’s schneller. Und lauter.
~! witz | Ab zwanzig sing ich die zweite Stimme. | Du kannst nicht singen. Ich hör’s an der Ankündigung. Mach es.
- frage | Wieso hörst du das so oft? | „Frag nicht“ war der ganze Text. Refrain inklusive.

36 2 vorhin Sie wollte kündigen
< Wenn das durchgeht, kündige ich alle Gruppenarbeiten.
? Nächstes Semester wieder? Selbe Gruppe?
+! witz | Du wolltest doch gerade kündigen. | Das war vor zehn Sekunden. Da kannte ich deine Fußnoten noch nicht.
~ hilfe | Sofort. Und das Intro mach wieder ich. | Unterschreib das. Hier. Und hier. Und hier.
- angeber | Nur, wenn ich dann das Sagen hab! | Du kannst die Verantwortung haben. Sie heißt Max.
`,"chefin-r"),j=s(`
? Welchen Satz sagst du bei mir besser nicht?
+ „Mach ich morgen“ | Danke. Dieser Satz hat drei Gruppenarbeiten auf dem Gewissen.
- „Mach ich gleich“ | Max sagt das. „Gleich“ ist schlimm. „Morgen“ ist schlimmer.
- „Mach ich allein“ | Den sag ich selbst. Leider jede Woche.

? Wofür such ich Freiwillige?
+ Fürs Intro | Ja. Bist du freiwillig? Bitte sag ja.
- Fürs Fazit | Das Fazit schreib ich gern. Es ist das Ende.
- Für die Fußnoten | Die nehm ich auch. Aber auf der Karte steht: Intro.

? Wann geb ich ab?
+ Vor der Frist | Vor der Frist. Mit Puffer. Du hast gelesen.
- Genau zur Frist | Genau zur Frist ist zu spät. Das WLAN hat Gefühle.
-! Kurz nach der Frist | Sag das nie wieder in diesem Raum.

? Wie spät ist es, laut meiner Karte?
+ 23:41 Uhr | 23:41. Und jetzt schon später. Weiter.
- 23:14 Uhr | Da hatte ich noch Hoffnung. Und Akku.
-! 0:41 Uhr | Da schlaf ich. Oder wein. 23:41!

? Was muss bei Folien einheitlich sein?
+ Die Formatierung | Eine Schrift. Eine Farbe. Ein Traum.
- Die Meinung | Meinungen dürfen verschieden sein. Schriften nicht.
- Die Länge | Die Länge ist mir egal. Die Schriftgröße nicht.

? In welchem Gebäude sitzen wir?
+ Im LC | Projektraum, LC. Du hast hergefunden. Max nicht.
- Im TC | Dort ist geheizt. Wir sind im LC.
- Im D4 | Das D4 sperrt zu. Wir nicht. LC.

? Was steht bei mir unter „Studium“?
+ IBW | IBW. Mit Gruppenarbeit. Leider.
- BWL | Knapp. Zwei Buchstaben stimmen. Reihenfolge auch wichtig.
- BBE | Auf Englisch wär Max auch nicht pünktlich. IBW.

? Was mag ich laut Karte NICHT?
+ Kreative Schriftarten | RICHTIG. Ich hab beim Lesen Gänsehaut gekriegt. Die schlechte.
- Freiwillige fürs Intro | Doch! Das steht ganz oben!
- Abgaben vor der Frist | Doch. Das steht sogar in meinem Kalender. Täglich.
`,"chefin-c"),V={id:"chefin",lore:{before:"Drei Teammitglieder sind „gleich da“. Seit 19 Uhr. Sie macht inzwischen alles.",after:"Dein Name steht jetzt auf Folie eins. Fett. In derselben Schriftart wie alles andere."},opener:["23:41. Wer bist du, und kannst du Folien?","Sag nicht Hallo. Sag, was du übernimmst.","Die anderen sind „gleich da“. Du bist da. Bleib.","Achtzehn Minuten. Vier Leute. Eine davon bin ich.","Tür zu, bitte. Die Panik zieht sonst raus."],exchanges:R,checks:j,chat:["Max: bin gleich da","Max: wer macht eigentlich das Intro?","Lisa: hat wer die Angabe?","Tom: sorry, U2 steht","Lisa: final_final_v7 oder v8??","Max: welche Schriftart nehmen wir","Tom: ich mach meinen Teil morgen früh","Lisa: Folie 4 schaut komisch aus","Max: bin fast da","Tom: ist die Abgabe HEUTE??","Lisa: muss ich auch präsentieren?","Max: kann wer meinen Teil machen","Tom: wer hat den Link","Lisa: Daumen hoch"],win:{s3:["Abgegeben um 23:50. Du machst ab jetzt jedes Intro. Das ist kein Angebot.","Du darfst in jede Gruppe mit mir. Ich trag dich ganz oben ein."],s2:["Abgegeben. Du darfst morgen präsentieren. Das ist bei mir Zuneigung.","Danke. Ich formatier deinen Namen fett. Einheitlich fett."],s1:["Abgegeben um 23:58. Knapp. Wie wir zwei.","Okay. Du warst hilfreich. Größtenteils. Gute Nacht."]},lose:{hearts:["Raus. Ich mach’s allein. Wie jedes Semester.","Ich hab keine Kraft mehr für dich. Nur noch für Folie neun."],out:["Ich geb jetzt ab. Ohne deinen Namen auf Folie eins.","Die anderen sind da. Endlich. Du kannst gehen."],time:["23:59. Abgegeben. Ohne dein Intro."]},share:{win:"Ich hab um 23:41 das Intro übernommen. Die Gruppenarbeits-Chefin hat meinen Namen fett formatiert.",lose:"Ich hab der Gruppenarbeits-Chefin um 23:41 gesagt: „Mach ich morgen.“ Abgegeben ohne mich. Rizz-Story"}},J=t(`
1 1 karte mag0 first
? Tanzt du Linkswalzer, oder stehst du nur elegant herum?
+ ehrlich | Langsam. Und mit Ansage. | Mit Ansage. Das ist mir lieber als Mut ohne Können.
~! witz | Ich stehe. Aber sehr elegant. | Sehr elegant, zugegeben. Stehen ist auch eine Kunst. Eine kleine.
- flag | Klar! Folg mir einfach! | „Einfach.“ Die drei Paare hinter dir sehen das anders.

2 1 karte mag2
@schuh Sie steigt von einem Fuß auf den anderen.
? Ich stehe seit 21 Uhr. Was bietest du an?
+ hilfe | Einen Sessel. Säule drei, noch warm. | Säule drei. Du kennst die Hofburg. Und meine Füße.
~ hilfe | Ein Glas Wasser? | Aufmerksam. Oben ist mir jetzt geholfen. Unten nicht.
- flag | Einen Walzer! Ich führe! | Geführt. Von dir. Meine Füße erheben Einspruch.

3 1 karte mag1
? Die zweite Quadrille ist um zwei. Wann bist du da?
+ ehrlich | Um zehn vor zwei. | Zehn Minuten Puffer. Die Quadrille dankt. Ich auch. Ein wenig.
~ ehrlich | Um Punkt zwei. Versprochen. | Um Punkt stehen dort schon achthundert Leute. Aber korrekt gemeint.
- lahm | Wenn’s halt losgeht. | „Halt.“ So entstehen Karambolagen im Festsaal.

4 2 laune Sie ist nicht böse, nur Ballkönigin
^amused
? Du bist mir auf den Fuß gestiegen. Bemerkenswert.
+ ehrlich | Verzeih. Ab jetzt zähl ich laut mit. | Eins, zwei, drei. Demütig. Mehr Walzer als die meisten hier.
~ frage | Oje. Tut’s weh? | Nur beim Lachen. Danke der Nachfrage.
- ehrlich | Oh Gott! Nein! Verzeih! Ist er gebrochen? | Es war ein Fuß, kein Staatsakt. Atme. Und eins, zwei, drei.

5 2 vorhin „Prinzessin“ hört sie heute dauernd
< Dreimal hat mich heute schon wer „Prinzessin“ genannt.
? Und wie nennst du mich?
+ da | Valerie. | Mein Name. So einfach. Und du bist heute der erste Mensch damit.
~ frage | Wie hättest du’s denn gern? | Eine höfliche Frage. Valerie genügt. Danke.
- spruch | Königin! Das ist ja noch mehr! | Ein Titel höher, dieselbe Schublade. Nummer vier.

6 2 tisch Der Fächer knallt zu
@faecher Sie klappt den Fächer zu. Laut.
? Ach. Noch ein Walzer. Wie … entzückend.
+ tschuess | Den lassen wir aus, oder? | Du hast den Fächer gehört. Den Wink versteht sonst nur das Orchester.
~ frage | Magst du überhaupt noch? | Nein. Danke, dass du fragst, statt zu ziehen.
- flag | Herrlich! Komm, wir sind dran! | „Entzückend“ hatte Anführungszeichen. Man hat sie gehört.

7 2 wort „Nein danke. Der ist vergeben.“
? Nein danke. Diesen Tanz hab ich schon vergeben.
+ tschuess | Dann viel Vergnügen. | Ohne Schmollen. Eine seltene Figur. Komm nach der Polka wieder.
~ frage | Und den übernächsten? | Der ist frei. Ich sag nicht, für wen.
- draeng | Ach, das merkt doch keiner. | Ich merke es. Und meine Tanzkarte auch. Guten Abend.

8 1 laune Sie genießt gerade
^charmed
@musik „Alles Walzer!“ Der ganze Saal dreht sich.
? Ich liebe diesen Moment. Jedes Jahr.
+ da | (Zuschauen. Nichts sagen.) | … So. Jetzt darfst du wieder reden. Danke fürs Warten.
~ ehrlich | Ich hab kurz Gänsehaut. | Kurz ist erlaubt. Ich hab sie seit Oktober.
- witz | Klingt wie der Klingelton von meiner Oma. | Deine Oma hat Geschmack. Der Moment ist trotzdem weg.

9 2 tisch Eine Zeile ist noch leer
@zettel Ihre Tanzkarte. Eine Zeile ist leer.
? Meine Tanzkarte ist so gut wie voll.
+! witz | „So gut wie“ hat genau eine Zeile. | Du liest genau. Trag dich ein. In Bleistift.
~ frage | Darf ich mich wo eintragen? | Höflich. Such die leere Zeile. Es gibt nur eine.
- tschuess | Dann will ich nicht länger stören. | „So gut wie.“ Die Karte lag aufgeschlagen vor dir.

10 2 karte flag
? Und wer von uns führt?
+ ehrlich | Du. Ich kann’s nicht. | Vier Worte. So würdevoll hat hier noch niemand kapituliert.
~ frage | Wer kann’s denn besser? | Ich. Das war rhetorisch, hoffe ich. Aber sehr höflich.
- flag | Na ich. Das gehört sich so. | Es gehört sich, dass man es kann. Der Rest ist Gedränge.

11 2 wort „Überleg gut.“ Danach wird getanzt
? Linksherum oder rechtsherum? Überleg gut.
+ ehrlich | Rechts. Links üb ich noch. | Klug. Rechts ist ein Anfang. Links ist eine Haltung. Kommt noch.
~ profil | Links. Den magst du doch. | Ich ja. Aber du musst ihn jetzt auch tanzen. Mutig.
- angeber | Egal. Ich kann beides blind. | Blind. Das erklärt die Säule vorhin.

12 2 vorhin Sie organisiert das seit Oktober
< Diesen Ball organisiere ich seit Oktober. Seit OKTOBER.
? Und? Wie gefällt er dir?
+ lob | Die Quadrille war auf die Minute pünktlich. | Auf die Minute! Das schönste Kompliment, das man machen kann.
~ lob | Sehr schön! Wirklich! | Danke. „Sehr schön“ trag ich ein. Neben den anderen neunzig.
- rat | Bei der Garderobe könnte man was tun. | Man könnte im Komitee sein. Seit Oktober. Freitags um acht.

13 3 tisch Ihr Blick geht zur Tanzfläche
@sessel Ein Sessel ist frei. Sie schaut zum Parkett.
? Drei Uhr. Und da ist sogar ein Sessel. Hm.
+ frage | Sitzen? Oder doch noch einmal tanzen? | … Einmal noch. Der Sessel wartet. Der letzte Walzer nicht.
~ da | (Den Sessel zurechtrücken.) | Galant. Gleich. Nur … hörst du? Das ist der letzte Walzer.
- hilfe | Endlich! Setz dich, ich hol dir Wasser. | Du hast meine Karte gelesen. Aber nicht mein Gesicht.

14 2 wort „Formell, bitte.“
? Fordere mich auf. Formell, bitte.
+! witz | Darf ich bitten? Du führst. | Die beste Aufforderung des Abends. Ich führe, du lernst.
~ lahm | Möchtest du mit mir tanzen? | Korrekt. Wie ein Formular. Aber ein höfliches.
- spruch | Bist du vom Luster gefallen, Engel? | Die Luster sind aus dem 19. Jahrhundert. Dein Satz auch.

15 2 laune Das Lächeln war fürs Foto
@blick Sie lächelt fürs Foto. Danach nicht mehr.
? Bezaubernd. Ganz bezaubernd. Alles bezaubernd.
+ frage | Und jetzt ohne Kamera: Wie geht’s? | … Meine Füße brennen und ich hab Hunger. Danke fürs Fragen.
~ hilfe | Soll ich dir eine Pause organisieren? | Fünf Minuten, hinter Säule drei. Du bist ein Schatz.
- tschuess | Dann stör ich dich nicht beim Feiern. | Feiern. … Ich hatte gehofft, du siehst den Unterschied.

16 1 tisch Vierzig Leute vor der Garderobe
@ticket Die Garderobe. Vierzig Leute stehen an.
? In meinem Mantel sind die flachen Schuhe. In MEINEM Mantel.
+ hilfe | Gib mir die Marke. Ich stell mich an. | Vierzig Leute. Für meine Schuhe. Das ist wahre Ritterlichkeit.
~! witz | Barfuß wär’s schneller. | Schneller und sehr unformell. Führ mich nicht in Versuchung.
- rat | Die hätt ich ja gleich ganz am Anfang geholt. | Hinterher tanzt jeder perfekt.

17 3 vorhin:12 Seit Oktober im Komitee
? Um fünf ist alles vorbei. Und dann?
+ frage | Seit Oktober. Worauf freust du dich jetzt? | … Auf einen Sonntag ohne Liste. Du hast wirklich zugehört.
~! witz | Dann fährt die U2 wieder. | Im Ballkleid, um fünf, U2. Die wahre Ballkultur.
- lahm | Dann geht’s weiter! Afterparty! | Ich hab diese Nacht vier Monate lang geplant. Dann ist Schlaf.

18 2 wort „Sag nichts Dummes.“
? Wie tanze ich? Und sag jetzt nichts Dummes.
+ lob | So klar, dass sogar ich weiß, wo eins ist. | Wo eins ist. Ein Kompliment vom Fach. Das behalte ich.
~ lob | Sehr gut. | Kurz und gefahrlos. Klug, wenn auch nicht mutig.
- spruch | Wie ein Engel auf einer Wolke. | Ich hatte um etwas nicht Dummes gebeten.

19 3 karte flag
? Du darfst heute ausnahmsweise führen.
+ ehrlich | Lieb. Aber dann enden wir an der Säule. | Ha. Test bestanden. Ich führe. Die Säule dankt.
~ frage | Traust du dir das wirklich zu? | Mir schon. Dir nicht. Gut, dass du fragst.
- flag | Na endlich! Halt dich gut fest, es geht los! | „Festhalten“ ist kein Tanzschritt. Das war ein Test.

20 1 tisch Ihr Wasserglas ist leer
@glas Ihr Wasserglas ist leer.
? Zwei Stunden Leute begrüßt. Mein Hals ist aus Staub.
+ hilfe | Wasser? Ich bin in zwei Minuten da. | Du bist in einer da. Ich hab mitgezählt. Im Dreivierteltakt.
~ lob | Zwei Stunden? Respekt. | Respekt ist trocken. Aber danke.
- ueber | Ich hab auch schon ganz trockene Lippen. | Dann sind wir zwei. Nur dass ich weiterreden muss.

21 2 laune Sie lacht über sich
^amused
? Vorhin bin ich gestolpert. Vor dem gesamten Komitee.
+! witz | Das war doch die Eröffnungsfigur, oder? | Ab sofort ja. Ich trag sie ins Programm ein. Mit Verbeugung.
~ ehrlich | Ich heute schon zweimal. | Zweimal! Dann sind wir fast ein Ensemble.
- da | (Diskret wegschauen.) | So diskret weggeschaut, dass es wirklich jeder gemerkt hat.

22 2 karte mag1
@uhr 1:56. Du hältst noch ein halbes Brötchen.
? Vier Minuten bis zur Quadrille.
+ da | (Brötchen weg.) Welche Reihe? | Reihe zwei. Du hast ein Brötchen geopfert. Das vergesse ich nicht.
~! witz | Drei Bissen. Dann bin ich da. | Zwei. Und nicht auf meinen Handschuh.
- lahm | Ah, da ist ja noch ewig Zeit. | Vier Minuten sind auf einem Ball eine Schrecksekunde.

23 3 vorhin:5 Den Titel mag sie nicht
? Gleich stellt mich der Moderator vor. Rate, als was.
+ da | „Prinzessin“. Zum vierten Mal. | Zum vierten Mal. Du hast mitgezählt. Halt bitte meinen Fächer.
~! witz | Als Beauftragte für Sessel? | Das wäre die Wahrheit. Er wird „Prinzessin“ sagen.
- lob | Als Prinzessin vom WU Ball! Passt doch! | Du hast es richtig geraten und falsch gefunden. Erstaunlich.

24 2 wort Man sagt es. Man tut es nicht
? Man sagt „Küss die Hand“. Man tut es aber nicht.
+! witz | Dann sag ich’s. Und bleib auf Abstand. | Perfekte Distanz. Perfekte Verbeugung. Das üben manche Jahre.
~ frage | Und was tut man stattdessen? | Man verbeugt sich. Ungefähr so tief, wie man es ernst meint.
- draeng | (Ihr die Hand küssen.) | Ich hatte den Satz gerade beendet. Mit „nicht“.

25 2 tisch Die Kapelle spielt eine schnelle Polka
@musik Die Kapelle wird schneller. Viel schneller.
? Oh. Oh nein. Das ist die Schnellpolka.
+ frage | Sitzen wir die aus? | Mit Vergnügen. Man soll wissen, wann man Publikum ist.
~! witz | Meine Beine haben gerade gekündigt. | Fristlos. Ich nehme die Kündigung an. Komm zur Seite.
- flag | Die schaff ich! Ich führ! | Dann schaff sie allein. Ich winke von Säule drei.

26 1 wort Zwei Wörter, eine ehrliche Antwort
? Erster Ball?
+ ehrlich | Ja. Merkt man’s? | An der Garderobenmarke am Revers. Sehr charmant. Bleib in meiner Nähe.
~! witz | Zweiter. Der erste war in der Volksschule. | Als was? … Sag nichts. Als Baum. Man sieht es an der Haltung.
- angeber | Nein, ich geh jedes Jahr auf fünf. | Fünf. Und auf keinem hat dir wer den linken Fuß gezeigt.

27 2 vorhin Sie hat im Wohnzimmer tanzen gelernt
< Walzer hab ich von meinem Vater gelernt. Im Wohnzimmer.
? Und du? Wo hast du tanzen gelernt?
+ ehrlich | Gestern. Von einem Video. Mit dem Sofa. | Das Sofa führt vermutlich gut. Wohnzimmer verbindet. Komm.
~ frage | Im Wohnzimmer? War da Platz? | Für zwei Schritte. Beim dritten kam der Christbaum. Schöne Frage.
- angeber | Tanzschule. Goldkurs. Mit Auszeichnung. | Gold. Dann war das auf meinem Fuß also Absicht.

28 3 laune Sie meint das kein bisschen ernst
^amused
? Ein Uhr früh. Erzähl mir doch von deinem Netzwerk.
+! witz | Es besteht aus Garderobenmarke 214. | Ein stabiles Netzwerk. Es führt dich immerhin zum Mantel.
~ ehrlich | Das war Ironie, oder? | Im Dreivierteltakt, ja. Gutes Gehör.
- buzz | Gern! Kennst du schon meinen Mentor? | Ich hab um ein Uhr früh einen Mentor bekommen. Das ist neu.

29 3 tisch Eine ältere Dame braucht den Sessel
@sessel Eine Dame schaut auf den freien Sessel.
? Die ältere Dame da fragt, ob der noch frei ist. Nun?
+ hilfe | Bitte sehr. Dir such ich einen anderen. | So. Genau so. Den nächsten Tanz schenk ich dir. Ohne Liste.
~ frage | Teilen wir ihn uns auf? | Zu dritt auf einem Sessel. Rührend. Und statisch bedenklich.
- profil | Tut mir leid, der ist leider schon reserviert. | Für mich. Ich weiß. Und trotzdem ist das die falsche Antwort.

30 1 wort Sie hat dich gehört
? Du zählst. Ich kann dich zählen hören.
+ ehrlich | Eins, zwei, drei. Sonst verlier ich dich. | Lauter. Dann verlier auch ich dich nicht.
~! witz | Das ist mein innerer Dirigent. | Er ist etwas hinten. Aber er bemüht sich.
- angeber | Ich? Nein, nein. Ich spür nur die Musik. | Die Musik hat gerade „vier“ gesagt. Es gibt keine Vier.

31 2 laune Sie erzählt etwas, das ihr wichtig ist
^charmed
? Meine Großmutter hat ihren ersten Ball auch hier getanzt.
+ frage | Hat sie auch links getanzt? | Nur links! Sie sagte: Rechts ist fürs Gemüse. … Danke. Weiter.
~ lob | Schön, dass du jetzt hier stehst. | Ja. Das denk ich mir jedes Jahr auf derselben Stiege.
- da | (Höflich nicken.) | Höflich. Meine Großmutter hätte gesagt: Frag, Kind, oder tanz.

32 1 karte flag
? Siehst du das Paar da? Seit drei Runden gegen dieselbe Säule.
+! witz | Die Säule folgt halt schlecht. | Ha. Sie ist seit dem 18. Jahrhundert in Ausbildung.
~ da | Arme Säule. | Sie hat schon Schlimmeres erlebt. Den Jahrgang vor uns.
- angeber | Das kann ich viel besser! Komm! | Das hat er zu ihr auch gesagt. Vor drei Runden.

33 2 tisch Die Krone rutscht und sie merkt es nicht
@krone Ihre Krone rutscht. Sie merkt es nicht.
? Gleich kommt das große Komitee-Foto. Bin ich pünktlich?
+ hilfe | Ja. (Leise:) Die Krone. Links. | … Danke. Diskret. Du hast gerade die Monarchie gerettet.
~ ehrlich | Auf die Minute. | Natürlich. … Warum schaust du so? Was ist? WAS?
- da | (Grinsen und nichts sagen.) | Das Foto hängt jetzt ein Jahr im LC. Schief. Danke dafür.

34 3 vorhin:7 Der Tanz war vergeben
? So. Da bin ich wieder. Der Tanz war … lang.
+ frage | Der vergebene? Hat er geführt? | Er hat geführt. Ohne zu können. Drei Säulen. Frag nicht weiter.
~ hilfe | Magst du dich kurz hinsetzen? | Ja. Sofort. Und dann erzähl ich dir von den Säulen.
- draeng | Dann jetzt ich! Sofort! Komm! | Meine Füße sind noch beim letzten. Der Nächste, bitte. Später.

35 2 wort „Ganz dringend.“
? Ich muss auf die Bühne. Jetzt. Ganz dringend.
+ tschuess | Los, los. Ich halt hier die Stellung. | Haltung UND Verständnis. In zehn Minuten bin ich wieder da.
~ frage | Darf ich zuschauen? | Reihe drei, links. Aber lauf. Ich lauf auch.
- draeng | Nur noch schnell diesen einen Walzer! | „Dringend“ dauert keinen Walzer. Es dauert genau null.

36 3 wort Wähl sie, und sie wählt nicht
? Damenwahl. Und wenn ich jemand anderen wähle?
+ ehrlich | Dann schau ich zu und lern was. | … Und genau deshalb wähle ich dich. Ich führe. Komm.
~! witz | Dann tanz ich mit dem Sessel. | Der Sessel wäre geschmeichelt. Ich überlege noch.
- spruch | Tust du nicht. Das ist Schicksal. | Das Schicksal hat eine Tanzkarte. Du stehst nicht drauf.
`,"ball-r"),C=s(`
? Welchen Walzer mag ich?
+ Den Linkswalzer | Links. Weil er schwerer ist. Gut gelesen.
- Den Rechtswalzer | Den tanzen alle. Links tanzen wenige. Links!
- Den Langsamen Walzer | Der ist für später. Und für müde Füße. Links.

? Wozu muss man bei mir pünktlich sein?
+ Zur Quadrille | Zur Quadrille. Nicht zu irgendwas. Zur Quadrille.
- Zur Eröffnung | Da steh ich schon. Seit einer Stunde. Quadrille!
- Zur Damenwahl | Da warte ich gern ein wenig. Bei der Quadrille nicht.

? Was wünsch ich mir um 3 Uhr?
+ Einen freien Sessel | Einen Sessel. Mehr nicht. Ein Königreich dafür.
- Einen freien Tisch | Ein Tisch ist unbequem. Ich hab es probiert. Sessel.
-! Ein freies Taxi | Um fünf. Um drei brauch ich einen Sessel.

? Wer sollte auf dem Parkett besser nicht führen?
+ Wer es nicht kann | Genau. Und du hast es nicht versucht. Klug.
- Wer zählen muss | Zählen ist ehrlich. Nur führen muss man können.
- Wer zu groß ist | Größe ist egal. Das steht auch auf keiner Karte.

? Wo steh ich heute?
+ Mitte der Tanzfläche | In der Mitte. Wo sonst.
- Am Rand der Tanzfläche | Am Rand stehen die Säulen. Ich steh in der Mitte.
- Hinter Säule drei | Pssst. Nur in der Pause. Offiziell: Mitte.

? Was studier ich, wenn kein Ball ist?
+ BWL | BWL. Und Komitee. Schlaf ist optional.
- Volkswirtschaft | Die VWL rollt mit den Augen. Ich roll im Dreivierteltakt.
- Wirtschaftsrecht | Ich les keine Fußnoten. Ich les Tanzkarten. BWL.

? Wo findet der WU Ball statt?
+ In der Hofburg | In der Hofburg. Du stehst gerade drin.
- Im Rathaus | Das ist ein anderer Ball. Mit weniger Quadrille.
- Im LC, Forum | Schöne Idee für die Reinigung. Hofburg.

? In welchem Komitee bin ich?
+ Im Ballkomitee | Seit Oktober. Jeden Freitag. Freiwillig. Meistens.
- Im Festkomitee der Mensa | Verlockend. Schnitzeltag mit Kapelle. Nein.
- Im Prüfungskomitee | Dann hätt ich weniger Freunde. Ball!
`,"ball-c"),x={id:"ball",lore:{before:"Seit 21 Uhr auf den Beinen, seit Oktober im Komitee. Krone gegen Sessel? Sofort.",after:"Du stehst auf ihrer Tanzkarte. In Bleistift. Aber du stehst drauf."},opener:["Damenwahl ist erst um eins. Du bist früh dran.","Hier wird pünktlich getanzt. Du kommst gerade recht.","Hier redet man im Dreivierteltakt. Bitte.","Guten Abend. Schöne Schuhe zählen heute nicht. Takt schon.","Sie stehen auf meiner Schleppe. Du, meine ich. Guten Abend."],exchanges:J,checks:C,bonus:["Alles Walzer!","Dreivierteltakt!","Bravo, Linkswalzer!"],win:{s3:["Du stehst auf meiner Tanzkarte. Linkswalzer, 3 Uhr. Danach sitzen wir.","Damenwahl. Ich wähl dich. Ich führe. Das ist die Abmachung."],s2:["Ein Walzer. Rechts, damit du überlebst. Ich führe.","Du darfst mich zum Sessel begleiten. Eine Ehre. Eine kleine."],s1:["Ein Walzer. Langsam. Ich zähle.","Du darfst neben meinem Sessel stehen. Das ist Etikette."]},lose:{hearts:["Die Polonaise ruft. Ohne dich.","Mein Fächer und ich ziehen uns zurück."],out:["Die Musik ist aus. Das Gespräch auch.","Es ist fünf. „Alles Walzer“ ist vorbei. Für uns beide."],time:["Der Walzer ist zu Ende. Du hast zu lang gezählt."]},share:{win:"Ich hab der Ballkönigin um 3 Uhr einen Sessel freigehalten. Jetzt steh ich auf ihrer Tanzkarte.",lose:"Ich wollt die Ballkönigin führen. Ohne es zu können. Ihr Fächer hat entschieden. Rizz-Story"}},$=t(`
1 2 karte flag first
? Und? Welche Zusammenfassung hast du mit?
+ ehrlich | Keine. Nur Nervosität. | Ehrlich. Das hab ich diese Woche noch nicht gehört.
~! witz | Deine. Die hat eh jeder. | Die zirkuliert seit Jahren. Okay. Das war fast witzig.
- klassiker | Die gute! Mit allen Altfragen! | Kenn ich. Vierzigmal diese Woche. Einmal davon war sie sogar richtig.
- angeber | Brauch ich nicht. Hatte alles mit Eins. | Ich auch. Steht auf meiner Karte. Nächster Satz.

2 3 wort „Ehrlich.“
? Was willst du eigentlich von mir? Ehrlich.
+ ehrlich | Weiß ich noch nicht. Reden, glaub ich. | „Glaub ich.“ Kein Plan. Das ist fast erholsam. Red.
~ ehrlich | Wissen, wie du zu dem Platz kommst. | Er ist einfach frei. Ich hab nie gefragt, warum.
- klassiker | Dir einen Bib-Platz freihalten. | Für mich ist immer einer frei. Steht auf meiner Karte. Gelesen?
- spruch | Deine Nummer. Und dein Herz. | In dieser Reihenfolge. Das sagt eigentlich alles.

3 3 karte mag1
? Alle reden. Keiner hört zu. Und du?
+ da | (Nicken und warten.) | … Oh. Du wartest wirklich. Gut. Dann red ich jetzt. Kurz.
~ frage | Worüber reden sie denn so? | Über sich. Meistens über sich. Aber gut, dass du fragst.
- klassiker | Ich kann sogar im Kopf flüstern. | Der Satz aus dem 4. Stock. Den hat Lena erfunden.
- ueber | Ich kann das super! Letztens zum Beispiel … | „Ich.“ „Ich.“ Du bist gerade das Beispiel.

4 2 karte mag2
? Was ist das Peinlichste, das dir an der WU passiert ist?
+! witz | Ich bin auf der Stiege gestolpert. Vor dir. | Ich weiß. Ich hab’s gesehen. Der beste Moment meines Tages.
~! witz | Eine ganze VO im falschen Hörsaal. | Neunzig Minuten? Und du bist geblieben? Aus Höflichkeit?
- angeber | Peinlich? Mir passiert so was nicht. | Doch. Gerade eben. Dieser Satz.
- klassiker | Dass ich deinen Iced Latte vergessen hab. | Der fünfte heute. Ich komm mit dem Trinken nicht nach.

5 3 vorhin Vierzig Sprüche in einer Woche
< Vierzig Sprüche hab ich diese Woche gehört. Ich führ eine Liste.
? Und wie geht deiner?
+ ehrlich | Ich hab keinen. Hallo. | Kein Spruch. Nur Hallo. Der beste von 41.
~! witz | Schlechter als die vierzig. Versprochen. | Selbstironie. Dann ist er schon besser als dreißig davon.
- spruch | Bist du ein Kredit? Du hast mein Interesse. | Zinsen-Witz. Nummer 41. Und der schwächste.
- klassiker | Im 4. Stock wär ein Platz für dich. | Ich sitz im fünften. Und das war Nummer 37.

6 3 tisch Das Ladekabel hängt neben der Dose
@akku Ihr Ladekabel hängt neben der Steckdose.
? Ich sag jetzt nichts. Ich schau nur, was du machst.
+ da | (Das Kabel einstecken.) | Du hast hingeschaut, statt zu reden. Das ist neu. Danke.
~ frage | Wart ich auf was Bestimmtes? | Nein. Aber fragen ist besser als raten. Zwei Prozent, übrigens.
- ueber | Okay, dann erzähl ich dir halt von mir! | Das war die Stille. Du hast sie zugedeckt.
- klassiker | Iced Latte, Matcha oder Filterkaffee? | Du hast alle Bestellungen auswendig. Nur nicht meine.

7 3 wort Nichts, was alle sagen
? Sag was Nettes über mich. Nichts, was alle sagen.
+ lob | Du lässt Leute fertig reden. | … Das hat wirklich noch keiner gesagt. Weil keiner aufhört.
~ lob | Du bist lustiger, als man hört. | Man hört also was. Okay. Ich nehm’s. Mit Vorsicht.
- spruch | Du bist halt die WU Baddie. | Das ist ein Titel. Kein Satz über mich.
- klassiker | Du bist präzise wie eine Fußnote. | Das ist Viktorias Kompliment. Sie will es zurück.

8 3 wort „Heute nicht.“
? Nein. Heute nicht. Ich will einfach nur hier sitzen.
+ tschuess | Okay. Schönen Sonnenuntergang. | … Warte. Das macht sonst keiner. Setz dich. Fünf Minuten.
~ da | Dann sitz ich da drüben. Ganz still. | Da drüben ist okay. Still auch. Du verhandelst nicht. Gut.
- draeng | Fünf Minuten! Du wirst es nicht bereuen! | Ich bereue schon die zehn Sekunden.
- klassiker | Soll ich dir den Platz bewachen? | Er ist nicht in Gefahr. Nur besetzt. Von mir.

9 3 tisch „Übungstest: 4 von 10“
@heft Auf ihrem Heft steht: „Übungstest: 4 von 10“.
? Alle glauben, ich kann das eh schon alles.
+ frage | Und welche von den zehn war die ärgste? | Die siebte. … Du hast aufs Heft geschaut statt auf die Karte.
~ hilfe | Magst du, dass ich dich abfrag? | Vielleicht. Aber nur, wenn du es keinem sagst.
- lob | Kannst du ja auch! Alles mit Auszeichnung! | Die Karte sagt das. Das Heft sagt vier von zehn.
- klassiker | Ich erklär’s dir. Langsam. So oft du willst. | Das gehört Ana. Und zu ihr passt es.

10 3 wort „Wenn ich Nein sag?“
? Was machst du, wenn ich jetzt Nein sag?
+! witz | Danke sagen, gehen und kurz stolpern. | Auf der Stiege. Natürlich. Bleib. Das will ich nicht verpassen.
~ ehrlich | Kurz traurig sein. Dann Mensa. | Realistisch. Mit Beilage. Das ist ein gesunder Plan.
- angeber | Du sagst nicht Nein. | Nein. Siehst du. Ganz einfach.
- draeng | In einer Stunde nochmal fragen. | Dann sag ich es in einer Stunde nochmal. Nur lauter.

11 2 karte mag2
? Deine schlechteste Eigenschaft. Bitte keine aus dem Bewerbungsbuch.
+! witz | Ich üb Sätze vorm Spiegel. Den hier auch. | Den auch? Und so ist er geworden? Ich mag das.
~! ehrlich | Ungeduld. Nächste Frage? | Ha. Beweis gleich mitgeliefert. Okay.
- buzz | Ich bin zu perfektionistisch. | Seite eins. Bewerbungsbuch. Ich hatte extra gefragt.
- klassiker | Ich markier zu viel. In fünf Farben. | Das ist die aus dem D3. Und bei ihr ist es eine Stärke.

12 3 vorhin:9 Vier von zehn beim ersten Mal
? Ich hab den Übungstest nochmal gemacht. Rate.
+ da | Mehr als vier von zehn? | Acht. Und du hast dir die Vier gemerkt. Ohne sie zu erwähnen.
~ frage | Und? Wie war’s? | Besser. Ich wollte eigentlich, dass du rätst.
- lob | Zehn von zehn! Was sonst! | Acht. Und jetzt klingt acht nach wenig. Danke.
- klassiker | Egal. Ich hab eine Zusammenfassung für dich. | Kenn ich. Sie war der Grund für die Vier.

13 3 tisch Nur ein Stöpsel ist draußen
@kopfhoerer Sie nimmt einen Stöpsel raus. Nur einen.
? Du hast einen Satz. Dann hör ich das Lied fertig.
+ da | Hör’s zuerst fertig. Ich wart. | … Zwei Minuten vierzig. Du hast gewartet. Wirklich gewartet.
~ frage | Welches Lied ist es? | Eines ohne Text. Aus Gründen. Aber gute Frage.
- spruch | Ist das vielleicht unser Lied? | Wir haben kein Lied. Wir haben noch nicht einmal einen Satz.
- ueber | Die Band kenn ich. Von ganz früher. | Es ist Regen. Zehn Stunden Regen.

14 3 laune Sie schaut in die Sonne, nicht zu dir
^charmed
@blick Sie schaut in den Sonnenuntergang.
? Schön, oder?
+ da | (Nicken. Weiter hinschauen.) | … So. Weg. Das war das längste Gespräch heute. Ganz ohne Wort.
~ ehrlich | Ja. | Ein Wort. Das richtige. Fast schon zu laut.
- spruch | Hab ich extra für dich bestellt. | Dann bestell ab. Er war vorher besser.
- klassiker | Ein öffentliches Gut. | Johanna würde das gefallen. Ich wollte nur schauen.

15 2 wort Etwas, das nicht im Lebenslauf steht
? Erzähl was, das nicht in deinem Lebenslauf steht.
+ ehrlich | Ich bin zweimal durch die STEOP gefallen. | Zweimal. Und du sagst es einfach. Mehr wert als der ganze Rest.
~! witz | Ich ess Leberkässemmeln in vier Bissen. | Eine Kernkompetenz. Unterschätzt. Okay.
- angeber | Mein Praktikum in einer großen Kanzlei. | Das steht ganz sicher im Lebenslauf. Ganz oben. Fett.
- klassiker | Ich mach in jeder Gruppe das Intro. | Nina hat’s mir erzählt. Sie hat dabei geweint. Vor Freude.

16 3 vorhin Die Platzfrage hört sie von allen
< Alle fragen mich, wie ich immer einen Platz krieg.
? Na los. Frag ruhig.
+ frage | Wer darf eigentlich neben dir sitzen? | … Wer nicht nach dem Platz fragt. Setz dich.
~! witz | Danke. Ich steh gern. | Du stehst gern. Auf dem Glasboden. Mutig. Okay.
- frage | Okay: Wie kriegst du immer einen Platz? | Nummer 41. Ich hab dir die Falle sogar vorher gezeigt.
- klassiker | Magst du vielleicht meinen? | Du hast keinen. Das ist ja das Rührende.

17 3 karte mag0
? Bist du nervös?
+ ehrlich | Ja. Sehr. | Zwei Wörter. Und schon bist du’s weniger. Merkst du?
~! witz | Nein. Ich zitter immer so. | Haha. Okay. Halb ehrlich. Der Becher in deiner Hand weiß mehr.
- angeber | Ich? Nie. | „Nie“ ist ein großes Wort für so eine kleine Stimme.
- frage | Warum? Schau ich so aus? | Eine Gegenfrage. Der Notausgang der Nervösen.

18 3 laune Hinter dem Satz ist sie müde
@muede Sie reibt sich die Schläfen.
? Alles gut. Ich bin nur seit vier Semestern „die Beste“.
+ frage | Und wer fragt dich, wie’s dir geht? | … Du. Seit gerade eben. Moment. Darauf hab ich keine Antwort geübt.
~ da | Klingt anstrengend. | Ist es. Danke, dass du nicht „beneidenswert“ gesagt hast.
- lob | Wow! Das musst du mir beibringen! | Lektion eins: Man wird müde. Lektion zwei: Keiner merkt’s.
- klassiker | Setz dich. Bei Säule drei ist was frei. | Das ist der Satz für die Hofburg. Ich sitz schon.

19 2 karte flag
? Fang an. Ich sag „kenn ich“, sobald ich’s kenn.
+! witz | Dann red ich lieber sehr schnell. | Haha. Kenn ich … nicht. Okay. Weiter.
~ da | (Nichts sagen.) | … Taktisch. Das kenn ich zwar, aber selten so ruhig.
- klassiker | Also: Ich hätt da Altfragen und ein … | Kenn ich. Nach drei Wörtern. Neuer Rekord.
- spruch | Glaubst du an Liebe auf den ersten Klick? | Kenn ich. Ich glaub an Rückgaberecht.

20 3 wort Was hätte geholfen?
? Der Mensch vor dir hat vor Aufregung nur gehustet. Dein Rat?
+ ehrlich | Einfach sagen, dass man aufgeregt ist. | Hat er am Schluss. Dann war es ein nettes Gespräch.
~ hilfe | Zuerst ein Glas Wasser geben. | Hab ich ihm gegeben. Du denkst mit. Das ist schon was.
- rat | Üben. So wie ich. | Du hast geübt? Dann bin ich jetzt neugierig, wofür.
- spruch | „Du raubst mir den Atem“ wär besser. | Den hatte ich am Montag. Und am Mittwoch.

21 3 vorhin:5 Auf ihrer Liste stehen vierzig Sprüche
? Auf der Liste ist noch genau eine Zeile frei. Vorschlag?
+! witz | Nach vierzig Sprüchen? Lass sie frei. | Eine leere Zeile. Das ist der eleganteste Eintrag bisher.
~! witz | Schreib: „Hat nur Hallo gesagt.“ | Haha. Das ist fast ein Kompliment an dich selbst.
- spruch | „Die Liebe meines Lebens.“ | Steht schon da. Zeile neun. Und siebzehn.
- klassiker | Schreib: „Bringt immer Skripten mit.“ | Zeile zwei bis acht. Die Bib war fleißig.

22 3 tisch Fünf geschenkte Becher
@becher Vor ihr stehen fünf volle Becher. Geschenkt.
? Hast du mir auch was mitgebracht?
+! hilfe | Nein. Aber ich trag dir drei davon weg. | Der erste Mensch, der was mitnimmt. Nimm den Matcha.
~ ehrlich | Nein. Sorry. | Kein Grund für „sorry“. Schau dir den Tisch an.
- klassiker | Klar! Iced Latte! Groß! | Nummer sechs. Ich eröffne demnächst ein Café.
- frage | Welcher schmeckt dir am besten? | Der, den ich mir selbst gekauft hab. Er ist nicht dabei.

23 3 wort Sie will es wirklich wissen
? Was stört dich an mir? Sag nicht „nichts“.
+ ehrlich | Dass du mich die ganze Zeit testest. | … Stimmt. Alte Gewohnheit. Okay. Der nächste Satz zählt nicht.
~ ehrlich | Ich weiß nie, was du grad denkst. | Ich auch nicht. Das bleibt unter uns.
- lob | Dass du zu perfekt bist. | Das war „nichts“ in einem Abendkleid.
- da | (Nichts sagen.) | Das war „nichts“ in Zeitlupe.

24 2 laune Sie lacht gerade über etwas anderes
^amused
@handy Sie liest etwas am Handy und lacht.
? Haha. … Entschuldige. Der war nicht von dir.
+! witz | Schade. Richte aus: Der war gut. | Mach ich. Es war meine kleine Schwester. Sie wird unerträglich.
~ frage | Darf ich mitlachen? | Vielleicht. Er ist ohne Kontext sehr dumm. Hier.
- witz | Ich hab auch einen! Kommt ein Betriebswirt … | Und geht wieder. Den kenn ich. Alle kennen den.
- angeber | Warte, bis du meine hörst. | Ich warte. … Ich warte noch immer. Er kommt nicht, oder?

25 3 vorhin Ihr Satz ist noch nicht fertig
< Ich mag es überhaupt nicht, wenn wer meine Sätze …
? …
+ da | (Warten.) | … fertig redet. Und du hast es nicht getan. Bravo.
~! witz | … auf Kaffeebecher druckt? | Haha. Knapp vorbei. Aber den lass ich gelten.
- hilfe | … fertig redet! Voll, ich auch! | Du hast es gesagt. Und getan. Gleichzeitig. Respekt, irgendwie.
- ueber | Das passiert mir auch dauernd, weil … | Mir auch. Gerade eben. Von dir.

26 3 karte mag0
? Hast du meine Karte vorher gelesen? Ja oder nein.
+ ehrlich | Ja. Zweimal. | Zweimal. Und du gibst es zu. Das steht sogar drauf: Ehrlichkeit.
~! witz | Nur die Red Flag. Aus Angst. | Vernünftig. Die meisten lesen sie erst danach.
- spruch | Nein. Ich spür einfach, wer du bist. | Du hältst die Karte noch in der Hand.
- klassiker | Das kommt ganz drauf an. | Auf nichts. Ja oder nein. Das D3 lässt grüßen.

27 3 laune Sie packt schon zusammen
@tasche Sie hängt sich die Tasche um.
? Ich geh dann. War ein langer Tag.
+ tschuess | Komm gut heim. | Kein Nachsatz. Das ist so selten, dass ich morgen wiederkomm.
~ ehrlich | Schade. Aber ja, war’s. | Ehrlich und kurz. Okay. „Schade“ nehm ich mit.
- draeng | Warte! Ich hab noch einen Satz! | Ich hab gleich noch einen Lift. Er wartet auch nicht.
- spruch | Geh nicht. Sonst geht die Sonne auch. | Sie geht jeden Tag. Ohne deine Erlaubnis.

28 3 wort „Noch nie.“
? Frag mich was, das mich hier noch nie wer gefragt hat.
+ frage | Was würdest du gern öfter hören? | „Kein Stress.“ … Okay. Das war gut. Ich ärger mich fast.
~ frage | Welcher Spruch war der ärgste? | Zeile neunzehn. Mit Handpuppe. Frag nicht weiter.
- frage | Bist du öfter hier? | Das fragt man mich hier. Öfter.
- klassiker | Was brauchst du für die Prüfung? | Schlaf. Und einen Abend ohne diese Frage.

29 3 tisch Ihre Tasche steht auf dem Sessel
@sessel Neben ihr ist ein Platz. Drauf: ihre Tasche.
? Für mich ist immer ein Platz frei. Und für dich?
+ frage | Darf die Tasche kurz auf den Boden? | Sie darf. Du hast sie gefragt, nicht verschoben. Setz dich.
~ ehrlich | Meistens nicht. | Traurig, aber sauber gesagt. Die Tasche überlegt noch.
- draeng | (Die Tasche wegstellen und hinsetzen.) | Meine Tasche. Mein Platz. Deine Abreise.
- tschuess | Schon gut, ich such mir woanders was. | Ich hab gefragt, ob du einen Platz hast. Höflich. Und weg bist du.

30 3 vorhin:22 Fünf Becher standen da
? Rate, wie viele Becher es jetzt sind.
+ da | Vorhin waren’s fünf. Also sieben? | Sechs. Aber du hast mitgezählt. Das tun sonst nur die Becher.
~! witz | Einer mehr, als du trinken kannst. | Das waren sie schon beim ersten. Aber ja.
- klassiker | Moment, ich hol noch einen! | Sechs. SECHS stehen da. Bitte hilf mir.
- lahm | Keine Ahnung. Zwei? | Sie stehen vor dir. Alle.

31 3 wort Was „man“ sagt
? Was erzählt man sich so über mich?
+ ehrlich | Viel. Ich frag lieber dich. | … Das ist die beste Quelle. Nutzt nur keiner. Frag.
~ ehrlich | Dass man bei dir keine Chance hat. | Eine Chance worauf? Reden kann jeder. Zuhören ist der Haken.
- da | (Vielsagend lächeln.) | Vielsagend heißt: nichts sagen, nur länger.
- spruch | Dass wir zwei gut zusammenpassen. | Das hat genau eine Person gesagt. Gerade eben.

32 3 tisch Drei Anrufe von daheim
@handy Ihr Handy leuchtet: „Mama (3)“.
? Egal. Weiter. Du warst gerade bei …
+ tschuess | Ruf zuerst zurück. Ich lauf nicht weg. | Drei Minuten. … Sie wollte wissen, ob ich gegessen hab. Danke.
~ frage | Ist alles okay? | Ich glaub schon. Aber ja, ich schau besser nach.
- ueber | Bei mir, genau! Also, wie gesagt … | Du hast das Handy gesehen. Ich hab gesehen, dass du’s gesehen hast.
- witz | Hat die auch so eine Liste? | Sie hat eine über Männer mit Witzen am falschen Ort. Lang.

33 3 wort Der Vorwurf stimmt vielleicht
? Du hörst doch nur zu, weil das auf meiner Karte steht.
+ ehrlich | Am Anfang schon. Jetzt nicht mehr. | „Am Anfang schon.“ Das hätte jeder abgestritten. Du nicht.
~! witz | Die Karte war ein guter Tipp. | Stimmt. Ich hab sie selbst geschrieben. Mit Absicht.
- angeber | Nein! Ich hör immer allen zu! | Immer. Allen. Und wie hat der Mensch vor mir geheißen?
- profil | Genau! Zuhören! Dein zweites „Mag“! | Du hast gerade laut abgelesen. Das ist das Gegenteil davon.

34 2 karte mag2
? Warum ausgerechnet du?
+! witz | Der Lift war kaputt. Ich war als Erstes oben. | Fünf Stockwerke zu Fuß. Für diesen Satz. Er war’s fast wert.
~ ehrlich | Keine Ahnung, ehrlich gesagt. | Keine Ahnung, aber ehrlich. Damit kann ich mehr anfangen als du.
- ueber | Weil ich anders bin als die anderen. | Das haben die anderen auch gesagt. Wortgleich.
- buzz | Weil ich echten Mehrwert schaffe. | Dann schaff ihn. Leise. Woanders.

35 3 wort Sie verrät die Frage nicht
^amused
? Eine Frage hab ich noch. Aber ich verrat sie nicht.
+ da | Okay. Ich wart. | … Du hältst das aus. Gut. Dann war’s das schon mit der Frage.
~! witz | Dann ist meine Antwort: vielleicht. | Passt erstaunlich gut. Du hast keine Ahnung, wie gut.
- frage | Was denn? Sag! Bitte! Welche? | Vier Fragen für eine. Der Wechselkurs ist schlecht.
- spruch | Die Antwort ist Ja. Für dich: Ja. | Die Frage war, ob du mich nach Hause gehen lässt. Danke.

36 3 wort „Kein Spiel.“
? Und wenn ich heute nur reden will? Kein Spiel. Keine Punkte.
+ ehrlich | Gern. Mir ist eh nichts mehr eingefallen. | Perfekt. Mir auch nicht. Dann fängt es ja jetzt erst an.
~ frage | Worüber denn? | Egal. Über Suppe. Über nichts. Das klingt schon gut.
- witz | Kein Spiel? Das hier ist Level zehn! | Dann leg es kurz weg. … Nein? Okay. Schade.
- spruch | Mit dir ist alles ein Gewinn. | Da war es wieder. Das Spiel. Du hast es mitgebracht.
`,"baddie-r"),Q=s(`
? Was steht bei mir ganz oben unter „Mag“?
+ Ehrlichkeit | Ehrlichkeit. Und du hast nicht geraten. Gut.
- Ehrliches Feedback | Fast. Das ist Chiara. Ich brauch kein Feedback. Nur Ehrlichkeit.
- Zuhören | Das ist der zweite Punkt. Sehr knapp.
- Ruhe | Ruhe ist der 4. Stock. Einen tiefer.

? Was ist meine Red Flag?
+ Sprüche, die ich schon kenn | Und das sind fast alle. Du hast es dir gemerkt.
- Sprüche, die ich nicht kenn | Die such ich ja. Lies es nochmal. Genau umgekehrt.
- Lärm in der Ruhezone | Lärm stört mich nicht. Wiederholung schon.
-! Leute ohne Zusammenfassung | Die sind mir lieber. Glaub mir.

? Wo sitz ich?
+ 5. Stock, Glasplatz | Für mich ist immer einer frei. Jetzt weißt du es auch.
- 5. Stock, Fensterplatz | Hier ist alles Fenster. Darum heißt es Glasplatz.
- 4. Stock, Glasplatz | Ein Stock zu tief. Dort sitzt Lena. Leise.
- 5. Stock, beim Lift | Beim Lift stehen die, die sich nicht trauen.

? Und was studier ich?
+ Alles. Mit Auszeichnung. | Alles. Und trotzdem hör ich dir zu. Merk dir das.
- Alles. Ohne Schlaf. | Auch wahr. Steht aber nicht auf der Karte.
- BWL mit Auszeichnung | Zu eng. Viel zu eng.
- Fast alles | „Fast“ war nie meine Stärke.

? Was ist mein drittes „Mag“?
+ Selbstironie | Selbstironie. Weil sonst keiner über mich lacht. Ich schon.
- Ironie | Halb richtig. Das „Selbst“ ist der schwierige Teil.
- Selbstbewusstsein | Davon hab ich hier oben genug gesehen.
- Zuhören | Das ist Nummer zwei. Du hörst fast gut zu.

? Was mag ich außer Ehrlichkeit und Selbstironie?
+ Zuhören | Zuhören. Du machst es gerade. Weiter so.
- Reden | Reden tun alle. Genau darum geht’s.
- Überraschungen | Es kommt drauf an, sagt man im D3. Zuhören.
- Komplimente | Ich hab eine Liste davon. Sie ist lang und traurig.

? Wie viele Punkte hat mein „Mag“?
+ Drei | Drei. Wie bei allen. Aber du hast gezählt.
- Zwei | Zählen gehört zu „alles mit Auszeichnung“. Drei.
- Vier | Der vierte bist du auch nicht. Netter Versuch. Drei.
- Keinen einzigen | Doch. Schau. Sogar drei. Ich bin kein Monster.

? Wie heiß ich, laut meiner Karte?
+ Einfach nur „Sie“ | „Sie“. Meinen Namen sag ich, wenn ich mag. Nicht vorher.
- Einfach nur „Du“ | Das bist du. Ich bin „Sie“. Philosophisch, aber falsch.
- Baddie. Mit Nachnamen Baddie. | Haha. Nein. Auf der Karte steht „Sie“.
- Steht nicht drauf | Doch. Drei Buchstaben. Schau genau.
`,"baddie-c"),q={id:"baddie",lore:{before:"Hat jede Zeile schon gehört. Zweimal. Für sie ist im 5. Stock immer ein Platz frei.",after:"Hat dir zugehört. Bis zum Schluss. Das hat vor dir noch niemand geschafft."},opener:["Lass mich raten. Du hast eine Zusammenfassung.","Sonnenuntergang, 5. Stock. Du hast ein paar Sätze.","Ich hör zu. Das ist selten. Nutz es.","Setz dich. Die meisten reden im Stehen. Und schnell.","Du bist heute Nummer sechs. Überrasch mich."],exchanges:$,checks:Q,phases:[{name:"Vibe-Check",line:"Zuerst schau ich, ob du meine Karte gelesen hast. Nicht die der anderen."},{name:"Zeitdruck",line:"Okay. Gelesen hast du. Jetzt schneller. Ich hab nicht ewig."},{name:"Das letzte Wort",line:"Letzte Runde. Und das letzte Wort hab ich. Das weißt du."}],win:{s3:["Okay. Du darfst morgen neben mir sitzen. Für dich ist jetzt auch einer frei.","Das war kein Spruch. Das war ein Gespräch. Komm wieder. Ich sag dir, wann."],s2:["Ich hab zugehört. Du auch. Das reicht für einen Kaffee. Ich such ihn aus.","Nicht schlecht. Du darfst mir morgen Hallo sagen. Nur Hallo."],s1:["Knapp. Aber ehrlich. Ich merk mir deinen Namen. Vielleicht.","Gerade so. Das sag ich dir, weil’s stimmt."]},lose:{hearts:["Kenn ich. Alles davon. Danke, nächste.","Das war Spruch 41. Ich hör jetzt wieder Musik."],out:["Die Sonne ist weg. Du hattest deine Sätze.","Zwölf Versuche. Ich hab mitgezählt."],time:["Zu lang überlegt. Ich hab inzwischen meinen Kaffee ausgetrunken."]},share:{win:"Ich hab die WU Baddie ohne einen einzigen Klassiker überzeugt. Sie hat zugehört. Bis zum Schluss.",lose:"Ich hab der WU Baddie die AMC-Zusammenfassung angeboten. Sie hat sie schon. Vierzigmal. Rizz-Story"}},X={ersti:I,bib:M,sophia:v,recht:K,bbe:H,vwl:y,gruenderin:O,chefin:V,ball:x,baddie:q},_=[{id:"welcome",name:"Welthandelsplatz",time:"Welcome Day, 9:15",tone:{sky:"#8FD3FF",key:"#FFE08A",dark:!1},art:"A sunny modern university plaza on a spring morning during a student welcome fair: white booth tents, colourful balloons and bunting, a few blurred students far away, a futuristic white-and-dark-grey library building with a big cantilevered overhang in the background, blossoming cherry trees, clear light-blue sky."},{id:"bib",name:"Bibliothek, 4. Stock",time:"Prüfungswoche, 12:10",tone:{sky:"#F6E7CF",key:"#E8C79A",dark:!1},art:"Inside a bright modern university library reading room at noon: long wooden study desks with lamps and laptops, tall bookshelves on the left, a wall of huge windows on the right with cherry blossoms outside, warm wood and cream tones, a few blurred students studying far away, calm sunlight."},{id:"cafe",name:"Campus-Café",time:"Dienstag, 10:40",tone:{sky:"#EAF2DF",key:"#C9D8A9",dark:!1},art:"A chic campus café terrace on a late sunny morning: small round marble tables, rattan chairs, cream parasols, potted olive trees, a pastry counter seen through a glass front, sage green and cream tones, soft sunlight, elegant and airy."},{id:"d3",name:"D3, Gang vor dem Hörsaal",time:"Donnerstag, 15:50",tone:{sky:"#FFE2C2",key:"#F28C4B",dark:!1},art:"A long modern university corridor in the afternoon whose walls are covered with vertical wooden slats painted in a gradient of orange, red and yellow, big lecture-hall doors, a bench, polished concrete floor, low warm sunlight raking through a window at the end."},{id:"tc",name:"TC-Lernzone",time:"Regentag, 17:20",tone:{sky:"#BFD9E6",key:"#5DB7B0",dark:!1},art:"An open student learning lounge on a rainy late afternoon: teal sofas, round tables, hanging pendant lamps glowing warm, a huge window streaked with rain with a grey-blue wet campus outside, a wall of light wood slats, cosy teal and coral tones."},{id:"wiese",name:"Wiese hinterm Campus",time:"Goldene Stunde, 18:45",tone:{sky:"#FFD9A0",key:"#9CBF6B",dark:!1},art:"A green meadow at the edge of a city park in golden-hour light: tall grass and wildflowers, big old chestnut trees, a distant giant ferris wheel silhouette against an orange-gold sky, picnic blankets far away, long warm shadows."},{id:"lab",name:"Gründerzentrum",time:"Pitch-Abend, 20:30",tone:{sky:"#3B2A63",key:"#FFD23F",dark:!0},art:"A start-up co-working loft in the evening: a big whiteboard covered in colourful sticky notes and arrows (no readable text), exposed brick, hanging filament bulbs, bean bags, a purple and magenta dusk sky through industrial windows, violet and warm yellow lighting."},{id:"projekt",name:"Projektraum im LC",time:"Abgabe um 23:59",tone:{sky:"#0F1E36",key:"#5ED8FF",dark:!0},art:"A small glass-walled group study room late at night: a table crowded with laptops, cables and paper cups, a whiteboard with a bar-chart schedule (no readable text), dark blue night outside with a few lit windows, cold cyan glow from the screens and one warm desk lamp."},{id:"hofburg",name:"WU Ball, Hofburg",time:"Ballnacht, 0:30",tone:{sky:"#4A2A12",key:"#FFD77A",dark:!0},art:"A grand imperial Viennese ballroom at night: enormous crystal chandeliers, gilded stucco, red velvet drapes, tall mirrors, a polished parquet dance floor with blurred waltzing couples far away, warm golden candle-like light, festive and majestic."},{id:"dach",name:"5. Stock, Glasfront",time:"Sonnenuntergang, Finale",tone:{sky:"#FF7FB0",key:"#7B3FE4",dark:!0},art:"The top floor of a futuristic library behind a huge sloped glass front at sunset: a dramatic magenta, pink and violet sky, the city skyline and a giant ferris wheel far below, single designer desk lamps, cherry petals swirling in the air, cinematic rim light, the feeling of a final boss arena."},{id:"mensa",name:"Mensa",time:"Speed-Dating, 12:30",tone:{sky:"#FFF0D6",key:"#FF9F5A",dark:!1},art:"A bright university cafeteria set up for a speed-dating event at lunchtime: rows of small tables for two with numbered table stands (numbers only), paper hearts garlands, trays, big windows, warm cream and orange tones, lively and friendly."},{id:"spritzer",name:"Am Spritzerstand",time:"Feierabend, 19:10",tone:{sky:"#FFB37A",key:"#FF7A1A",dark:!1},art:"A university plaza at dusk with a small bright-orange drinks kiosk booth, string lights, high tables, a DJ desk, blurred silhouettes far away, an orange-pink evening sky, modern buildings around, relaxed after-lecture mood."},{id:"u2",name:"U2-Bahnsteig",time:"Nach der VO, 13:05",tone:{sky:"#D9D2F0",key:"#A05BD6",dark:!1},art:"A modern metro platform in daylight: a purple line stripe along the wall, a silver train with open doors, a yellow safety line, a station clock, tiled walls, a blurred crowd far away, cool lilac and silver tones."},{id:"audimax",name:"Audimax",time:"Kurz vor der Prüfung",tone:{sky:"#E7C79C",key:"#B9773A",dark:!1},art:"A very large modern lecture hall seen from the front rows: walls and ceiling of warm wooden slats, rising rows of seats with fold-out desks, a big blank projection screen, soft ceiling lights, warm honey-wood tones."},{id:"title",name:"Campus im Frühling",time:"",tone:{sky:"#8FD3FF",key:"#FFB7CE",dark:!1},art:"A dreamy modern university campus in spring: in the distance, fully visible and recognisable, a futuristic library building made of leaning white and light-grey horizontal concrete bands with long ribbon windows, and on its top a huge dark-grey slab that hangs far out over the plaza and ends in one giant slanted window; to its right a rounded building with bands of yellow and orange behind raw wooden planks; a pale beige paved plaza with low concrete benches and a lawn, blurred students sitting far away, a small ferris wheel on the horizon, masses of pink cherry blossom branches framing the top and both sides, a bright blue sky with soft clouds, petals in the air. No castle, no old stone building, no arches, no sculptures, no globes, no signs."},{id:"map",name:"Semester",time:"",tone:{sky:"#CDEBFF",key:"#FFC2D6",dark:!1},art:"A soft pastel bird's-eye illustration of a winding garden path through a blossoming cherry-tree park beside modern university buildings, pale pink and sky blue, lots of calm empty space in the middle, gentle and decorative like a storybook map."}],ee=Object.fromEntries(_.map(h=>[h.id,h])),ie=["mensa","spritzer","u2","audimax","bib","cafe","tc","wiese","d3","hofburg"];export{X as D,ie as E,ee as P,Y as T};
