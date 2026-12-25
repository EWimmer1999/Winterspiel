/* =====================================================================
   Winterherz – Welt & Geschichte
   Hier stehen Einstellungen, Karten, Figuren und alle Texte.
   {du} und {ich} werden automatisch durch die Namen ersetzt.
   ===================================================================== */
(function(){
const WH=window.WH;

WH.KONFIG={
  du:"Jan",
  ich:"Elli",
  jahr:2026,
  testmodus:false,      // true = jeder Tag sofort spielbar. Zum Testen einfach #test an den Link hängen.
  // Der Brief, den Elli an Heiligabend überreicht. Jeder Eintrag ist ein Absatz.
  schlussbrief:[
    "Mein liebster {du},",
    "die Zeit mit dir ist so wunderschön und kostbar. Du machst einfach alles besser, sogar mich.",
    "Danke, dass du immer zu mir hältst und bei mir bist, egal was ist oder egal wie schlecht gelaunt ich mal wieder bin. Danke für jeden dummen Witz, deine Liebe und jeden normalen Dienstag, den wir gemeinsam verbringen können. Ich hoffe, dass wir das noch viel länger gemeinsam tun werden.",
    "Ich liebe dich bis zu den Sternen und wieder zurück. Du bist mein größter Schatz.",
    "Ich freu mich auf alles, was noch kommt."
  ]
};
if(location.hash==="#test")WH.KONFIG.testmodus=true;
WH.NAMEN={jan:WH.KONFIG.du,elli:WH.KONFIG.ich,bruno:"Tim",hilde:"Freddy",paula:"Gerrit",otto:"Bürgermeister Lennard",mimi:"Lady Gecklinger"};
WH.START={karte:"haus",x:3,y:4,dir:0};

/* ------------------------------ Karten ------------------------------
   .  Schnee   #  Weg    ~  Eis (fest)   T  Tanne   b  Busch   h  Stechpalme
   r  Fels     f  Zaun   l  Laterne
   Innen: w Wand  W Fenster  S Regal  F Kamin  _ Holzboden  c Teppich  x Fußmatte (Ausgang)
          B/Q Bett  t Tisch  k Theke  D Theke mit Brot  o Ofen  p Pflanze  y Bäumchen  P Paketregal */
WH.KARTEN={
  dorf:{titel:"Lichtenau",draussen:true,boden:[
    "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
    "TTT......T...........T.......T.T",
    "T.........T...........T.......TT",
    "T..............................T",
    "T........T.....................T",
    "T.....................T........T",
    "TT......h...h..##..h...h.......T",
    "T....#....l....##....l....#...TT",
    "T...########################...T",
    "T.......b..##########.b........T",
    "TT.....r...##########..Tr....T.T",
    "T........T.##########.T........T",
    "T.T........##########.........TT",
    "T.......T..##########..........T",
    "T.........b##########b.........T",
    "T.b........##########..........T",
    "T.........l##########l.......b.T",
    "TT...######################....T",
    "T..........##########..........T",
    "T.frffff...##########..........T",
    "T.~~~~~~.T.##########......r..TT",
    "T.~~~~~~.......##..............T",
    "T.~~~~~~.....b.##.b..T......T..T",
    "T..~~~....T.T..##..T...T.......T",
    "TT.............##..............T",
    "TTTTTTTTTTTTTTT##TTTTTTTTTTTTTTT"],
    gebaeude:[
      {typ:"jan",x:3,y:3,w:5,h:4,tuer:{dx:2,ziel:"haus",zx:4,zy:6}},
      {typ:"elli",x:24,y:3,w:5,h:4,tuer:{dx:2,aktion:async g=>{await g.sag("","Freddys Haus. Drinnen riecht es nach Lebkuchen. Freddy ist bestimmt auf dem Markt.");}}},
      {typ:"rathaus",x:13,y:2,w:6,h:4,tuer:{dx:2,aktion:async g=>{await g.sag("","Das Rathaus. Ein Zettel an der Tür: „Bin auf dem Dorfplatz. – Lennard“");}}},
      {typ:"baeckerei",x:3,y:13,w:5,h:4,tuer:{dx:2,ziel:"baeckerei",zx:4,zy:6}},
      {typ:"post",x:24,y:13,w:5,h:4,tuer:{dx:2,ziel:"post",zx:4,zy:6}}
    ],
    objekte:[
      {x:15,y:10,w:2,h:3,ox:-8,bild:g=>g.f("baum_hell")?WH.baumBild.hell:WH.baumBild.dunkel},
      {x:11,y:18,w:2,h:2,bild:()=>WH.standBild.rot},
      {x:14,y:18,w:2,h:2,bild:()=>WH.standBild.gold},
      {x:18,y:18,w:2,h:2,bild:()=>WH.standBild.gruen},
      {x:15,y:24,w:2,h:1,bild:()=>WH.verwehungBild,wann:g=>!g.f("weg_frei")},
      {x:18,y:13,w:1,h:1,bild:()=>WH.schneemannBild,wann:g=>g.f("schneemann_gebaut")}
    ]
  },
  haus:{titel:"Zuhause",boden:[
    "wwwwwwwwww",
    "wWwSSwwFwW",
    "B___cc__y_",
    "Q___cc____",
    "__t_______",
    "p________p",
    "__________",
    "____xx____"],
    objekte:[{x:6,y:5,w:2,h:1,oy:2,bild:g=>(g.aktiv(4)&&!g.f("d4_mimi_heim"))?WH.terrariumBild.eins:WH.terrariumBild.beide}],
    warps:[{x:4,y:7,ziel:"dorf",zx:5,zy:7,dir:0,wann:g=>!(g.aktiv(1)&&!g.f("d1_schal")&&!g.f("d1_elli"))},{x:5,y:7,ziel:"dorf",zx:5,zy:7,dir:0,wann:g=>!(g.aktiv(1)&&!g.f("d1_schal")&&!g.f("d1_elli"))}]
  },
  baeckerei:{titel:"Bäckerei Tim",boden:[
    "wwwwwwwwww",
    "wSoowwSwWw",
    "__________",
    "_DDDDDD___",
    "__________",
    "t__t___p__",
    "__________",
    "____xx____"],
    warps:[{x:4,y:7,ziel:"dorf",zx:5,zy:17,dir:0},{x:5,y:7,ziel:"dorf",zx:5,zy:17,dir:0}]
  },
  post:{titel:"Post",boden:[
    "wwwwwwwwww",
    "wPPwwWwPPw",
    "__________",
    "_kkkkkk___",
    "__________",
    "y_______p_",
    "__________",
    "____xx____"],
    warps:[{x:4,y:7,ziel:"dorf",zx:26,zy:17,dir:0},{x:5,y:7,ziel:"dorf",zx:26,zy:17,dir:0}]
  }
};

/* ------------------------------ Hilfen ------------------------------ */
const ZYKLUS={};
async function plaudern(g,wer,saetze){ZYKLUS[wer]=((ZYKLUS[wer]||0)+1)%saetze.length;await g.sag(wer,saetze[ZYKLUS[wer]]);}
async function quizfrage(g,frage,antworten){const i=await g.wahl("elli",frage,antworten.map(a=>a[0]));await g.sag("elli",antworten[i][1]);}
function zielAusstecher(g){const n=g.zahl("d2_anzahl");g.ziel(n<3?`Finde 3 Sternausstecher im Dorf (${n}/3).`:"Bring die Ausstecher zu Tim in die Bäckerei.");}
function zielBriefe(g){const n=g.zahl("d5_anzahl");g.ziel(n<3?`Trag die Briefe aus: Tim, Freddy und Lennard (${n}/3).`:"Geh zurück zu Gerrit in die Post.");}
async function briefAbgeben(g,wer,dank){g.setze("d5_"+wer);g.nimm("brief");g.plus("d5_anzahl");await g.sag("jan","Post für dich!");await g.sag(wer,dank);zielBriefe(g);}
const briefOffen=(g,wer)=>g.aktiv(5)&&g.f("d5_briefe")&&!g.f("d5_"+wer);

/* Wo steht Elli gerade? Ist keine der Kapitel-Ellis sichtbar, steht sie vor ihrem Haus. */
const ELLI_ORTE=[
  g=>g.aktiv(1)&&!g.f("d1_elli"),
  g=>g.aktiv(1)&&g.f("d1_elli"),
  g=>g.aktiv(2),
  g=>g.aktiv(3),
  g=>g.aktiv(4)&&g.f("d4_fertig_paula"),
  g=>g.aktiv(6)
];
const elliWoanders=g=>ELLI_ORTE.some(f=>f(g));

/* ------------------------------ Figuren ------------------------------
   typ: npc (Person), ding (glitzernder Gegenstand), schild, deko (Pfotenspuren)
   wann: wann die Figur da ist · aktion: was beim Ansprechen passiert */
const pfoten=(liste,wann)=>liste.map(([x,y],i)=>({id:"pf"+x+"_"+y,karte:"dorf",typ:"deko",x,y,bild:()=>WH.pfoteBild,wann}));

WH.FIGUREN=[
  /* ---- Schilder ---- */
  {id:"s_jan",karte:"dorf",typ:"schild",x:8,y:7,aktion:async g=>{await g.sag("","„Jan & Elli“. Darunter ein kleines gemaltes Herz und zwei Geckos.");}},
  {id:"s_elli",karte:"dorf",typ:"schild",x:23,y:7,aktion:async g=>{await g.sag("","„Freddy wohnt hier. Bei Lebkuchen-Notfällen bitte klingeln.“");}},
  {id:"s_platz",karte:"dorf",typ:"schild",x:10,y:10,aktion:async g=>{await g.sag("","„Dorfplatz Lichtenau. Der große Baum leuchtet jedes Jahr an Heiligabend.“");}},
  {id:"s_baeck",karte:"dorf",typ:"schild",x:8,y:16,aktion:async g=>{await g.sag("","„Bäckerei Tim. Zimtsterne nach Omas Geheimrezept.“");}},
  {id:"s_post",karte:"dorf",typ:"schild",x:23,y:16,aktion:async g=>{await g.sag("","„Post Lichtenau. Wir bringen alles an. Fast immer.“");}},
  {id:"s_sued",karte:"dorf",typ:"schild",x:14,y:22,aktion:async g=>{await g.sag("",g.f("weg_frei")?"„Südweg: Tannenwald“. Der Weg ist frisch freigeschaufelt.":"„Südweg: Tannenwald“. Eine riesige Schneeverwehung versperrt den Weg.");}},

  /* ---- Tag 1: Schal aus dem Regal ---- */
  ...[3,4].map(x=>({id:"regal"+x,karte:"haus",typ:"unsichtbar",x,y:1,aktion:async g=>{
    if(g.aktiv(1)&&!g.f("d1_schal")){g.setze("d1_schal");await g.gib("schal","Du wickelst dir deinen roten Schal um den Hals. Er riecht ein bisschen nach Ellis Parfum.");g.ziel("Geh nach draußen und such Elli.");return;}
    await g.sag("","Ein Regal voller Bücher, Brettspiele und eingerahmter Fotos von euch beiden.");
  }})),

  /* ---- Vor dem 1. Dezember: Elli besucht Jan zum Geburtstag ---- */
  {id:"elli_vor",karte:"haus",typ:"npc",sprite:"elli",x:4,y:4,dir:2,istElli:true,wann:g=>!g.f("vorintro")&&g.kapitel===0&&!g.fertig(1),aktion:async g=>{await WH.VORINTRO(g);}},

  /* ---- Elli ---- */
  {id:"elli_heim",karte:"haus",typ:"npc",sprite:"elli",x:4,y:4,dir:2,wann:g=>!elliWoanders(g),aktion:async g=>{
    if(g.aktiv(5)&&g.f("d5_jan")){
      await g.sag("elli","Du… hast den Brief gelesen, oder?");
      const i=await g.wahl("elli","Du wirst ein bisschen rot.",["Ja. Jedes Wort.","Welchen Brief?"]);
      if(i===0)await g.sag("elli","Gut. Ich meine nämlich auch jedes einzelne davon.");
      else{await g.sag("elli","Haha. Sehr witzig. Du grinst ja schon die ganze Zeit.");await g.sag("jan","Okay, okay. Ja. Ich hab ihn gelesen. Zweimal.");}
      await g.sag("elli","Morgen ist Nikolaus! Stell deine Stiefel raus. Ich stell meine gleich daneben.");
      await g.kapitelEnde();return;
    }
    if(g.aktiv(5))return plaudern(g,"elli",["Gerrit hat dir Briefe gegeben? Dann los, Herr Postbote!","Ich bin gespannt, was in den Briefen steht. Nicht dass ich neugierig wäre."]);
    if(g.aktiv(4))return plaudern(g,"elli",["Lady Gecklinger ist ausgebüxt? Bei der Kälte! Schau nach winzigen Spuren im Schnee!","Die Arme friert bestimmt. Beeil dich!"]);
    if(g.kapitel===0&&g.fertig(1))return plaudern(g,"elli",["Kommst du gleich ins Bett? Morgen wartet der nächste Splitter.","Morgen finden wir den nächsten Splitter. Ich hab's im Gefühl.","Hast du den Baum gesehen? Ohne Stern sieht er so traurig aus.","Ich mag es, wie der Schnee unter deinen Stiefeln knirscht."]);
    if(!g.fertig(1)){
      const tage=Math.ceil((new Date(WH.KONFIG.jahr,11,1)-new Date())/864e5);
      const n=tage>1?`Noch ${tage} Tage bis zum 1. Dezember!`:tage===1?"Morgen ist der 1. Dezember! Ich bin schon ganz aufgeregt.":"Gleich geht's los!";
      return plaudern(g,"elli",[n+" Dann geht das Abenteuer los.","Nicht schummeln! Vorfreude ist die schönste Freude.","Ich hab heute schon wieder den Grundschritt in der Küche geübt. Tanzt du nachher mit mir?","Hast du schon Tim in der Bäckerei besucht? Und Freddy auf dem Markt?","Alles Gute zum Geburtstag nochmal, {du}. Ich hab dich lieb."]);
    }
    return plaudern(g,"elli",["Hey {du}! Ist irgendwie still im Dorf, oder?","Ich hab das Gefühl, dieser Dezember wird besonders."]);
  }},
  {id:"elli_k1a",karte:"dorf",typ:"npc",sprite:"elli",istElli:true,x:6,y:9,dir:1,wann:ELLI_ORTE[0],aktion:async g=>{
    await g.sag("elli","{du}! Da bist du ja! Ich bin sofort rausgerannt, als es geknallt hat. Hast du das gesehen?");
    await g.sag("jan","Den Blitz? Klar. Was war das?");
    await g.sag("elli","Der Weihnachtsstern über dem Dorf ist zersprungen! Einfach so. Puff.");
    await g.sag("elli","Die Splitter sind in alle Richtungen geflogen. Ich hab mitgezählt: genau 24.");
    await g.sag("jan","24? So viele Tage sind es noch bis Heiligabend.");
    const i=await g.wahl("elli","Dann finden wir jeden Tag einen. Zusammen. Abgemacht?",["Abgemacht!","Nur wenn du mitkommst."]);
    await g.sag("elli",i===0?"Wusste ich doch.":"Als ob ich dich allein gehen lasse.");
    await g.sag("elli","Einer muss ganz hier in der Nähe gelandet sein. Aber wo?");
    await g.sag("elli","Lass uns rumfragen. Tim backt um diese Zeit schon, und Freddy baut immer früh ihren Marktstand auf.");
    await g.sag("elli","Ich geh schon mal zum großen Baum und schau mich da um.");
    g.setze("d1_elli");g.ziel("Frag Tim in der Bäckerei und Freddy auf dem Markt, ob sie etwas gesehen haben.");
  }},
  {id:"elli_k1b",karte:"dorf",typ:"npc",sprite:"elli",istElli:true,x:13,y:12,dir:0,wann:ELLI_ORTE[1],aktion:async g=>{
    if(!g.f("d1_splitter")){
      if(!g.f("d1_lennard")){const n=(g.f("d1_tim")?1:0)+(g.f("d1_freddy")?1:0);
        return g.sag("elli",n===0?"Hast du schon rumgefragt? Tim ist in der Bäckerei, Freddy auf dem Markt.":n===1?"Gut! Frag noch die andere Hälfte vom Dorf. Also… die andere Person.":"Tim und Freddy haben was gesehen? Erzähl's Lennard, der läuft hier auf dem Platz rum. Der kennt jeden Winkel.");}
      return g.sag("elli","Lennard meint, er liegt hier irgendwo am Baum! Schau mal unten im Schnee, da glitzert doch was!");
    }
    await g.sag("elli","Du hast ihn! Der Erste!");
    await g.sag("","Der Splitter ist warm und summt ganz leise, als würde er sich freuen, gefunden worden zu sein.");
    if(!g.hat("sternenglas")){await g.sag("elli","Warte, ich hab extra was mitgebracht.");await g.gib("sternenglas","Elli gibt dir ein kleines Einmachglas. Der Splitter darin leuchtet wie ein Glühwürmchen.");}
    await g.sag("elli","Da sammeln wir sie alle rein. Einen pro Tag.");
    await g.sag("elli","Wenn wir alle 24 haben, setzen wir den Stern an Heiligabend wieder zusammen. Dann leuchtet der Baum wie jedes Jahr.");
    await g.sag("jan","Und wenn wir es nicht schaffen?");
    await g.sag("elli","Dann leuchte halt ich. Spaß. Wir schaffen das.");
    const blick=await g.wahl("elli","Schau mal nach oben. Ohne den Stern sieht der Himmel ganz leer aus.",["Noch.","Du leuchtest doch."]);
    await g.sag("elli",blick===0?"Noch. Genau das wollte ich hören.":"Charmeur. Aber… danke.");
    await g.sag("elli","Es ist schon spät. Komm, wir gehen nach Hause. Die Geckos haben sich bestimmt total erschreckt.");
    await g.kapitelEnde();
  }},
  {id:"elli_k2",karte:"dorf",typ:"npc",sprite:"elli",istElli:true,x:7,y:17,dir:2,wann:ELLI_ORTE[2],aktion:async g=>{
    if(g.f("d2_zimt")){
      await g.sag("jan","Für dich. Frisch aus dem Ofen.");
      await g.sag("elli","Ein Zimtstern? Für mich?");
      await g.sag("elli","Mmh. Der schmeckt genau nach Weihnachten. Und ein bisschen nach Zuhause.");
      await g.sag("jan","Zuhause?");
      await g.sag("elli","Na ja. Nach dir halt. Nach uns.");
      g.nimm("zimtstern");await g.kapitelEnde();return;
    }
    if(!g.f("d2_bruno"))return g.sag("elli","Morgen, {du}! Tim ist völlig durch den Wind. Geh mal rein und frag ihn, was los ist.");
    return g.sag("elli","Sternausstecher? Die Kinder spielen immer überall im Dorf. Schau mal hinter Bäumen und in den Ecken!");
  }},
  {id:"elli_k3",karte:"dorf",typ:"npc",sprite:"elli",istElli:true,x:17,y:21,dir:1,wann:ELLI_ORTE[3],aktion:async g=>{
    if(g.f("d3_splitter")){
      await g.sag("elli","Drei Splitter in drei Tagen! Wir sind echt ein gutes Team.");
      await g.sag("jan","Das beste.");
      await g.sag("elli","Komm, wir gehen heim, du Memory-Meister.");
      await g.kapitelEnde();return;
    }
    if(!g.f("d3_kakao")){
      await g.sag("elli","Da bist du! Ich hab uns Kakao geholt. Mit extra Sahne.");
      g.setze("d3_kakao");await g.gib("kakao","Du hast einen heißen Kakao bekommen.");
    }
    await g.sag("elli","Hast du Freddys Kartenstand gesehen? Sie sucht jemanden mit gutem Gedächtnis.");
    g.ziel("Sprich mit Freddy am roten Marktstand.");
  }},
  {id:"elli_k4",karte:"dorf",typ:"npc",sprite:"elli",istElli:true,x:8,y:21,dir:2,wann:ELLI_ORTE[4],aktion:async g=>{
    await g.sag("elli","Da bist du ja. Setz dich kurz zu mir.");
    await g.sag("elli","Du hast Lady Gecklinger gerettet? Du bist offiziell der Held von Lichtenau. Und von Herrn Tokeh.");
    await g.sag("elli","Bevor wir morgen weitersuchen: ein kleines Quiz. Über uns. Es gibt keine falschen Antworten. Fast.");
    await quizfrage(g,"Was ist das Beste an mir?",[["Dein Lachen","Na also, das hör ich gern."],["Deine Haare","Zwei Farben, doppelt so toll. Stimmt."],["Alles","Richtige Antwort, du Schleimer."]]);
    await quizfrage(g,"Wer von uns ist morgens schlechter gelaunt?",[["Ich","Wenigstens bist du ehrlich."],["Du","Frechheit! …Okay, stimmt."]]);
    await quizfrage(g,"Was machen wir an Heiligabend?",[["Kuscheln","Gute Wahl."],["Ganz viel essen","Ich bring die Plätzchen mit."],["Beides","Genau das ist der Plan."]]);
    await g.sag("elli","Bestanden. Mit Sternchen.");
    await g.sag("elli","Lass uns heimgehen und die Geckos knuddeln. Also… vorsichtig knuddeln.");
    await g.kapitelEnde();
  }},
  {id:"elli_k6",karte:"dorf",typ:"npc",sprite:"elli",istElli:true,x:13,y:12,dir:0,wann:ELLI_ORTE[5],aktion:async g=>{
    if(!g.f("d6_sieg"))return g.sag("elli","Ich drück dir die Daumen! Bau einen mit Bart, dann sieht er aus wie du.");
    await g.sag("elli","Gewonnen! Ich wusste es.");
    await g.sag("elli","Sechs Splitter. Und der Weg in den Wald ist frei…");
    await g.sag("elli","Wir gehen da bald hin, oder? Timo sagt, im Wald wohnt ein Fuchs. Ich will ihn unbedingt sehen!");
    await g.sag("jan","Dann halten wir die Augen offen.");
    await g.sag("elli","Und du hältst meine Hand.");
    await g.kapitelEnde();
  }},

  /* ---- Tag 1: der erste Splitter ---- */
  {id:"splitter1",karte:"dorf",typ:"ding",ding:"splitter",x:14,y:13,wann:g=>g.aktiv(1)&&g.f("d1_lennard")&&!g.f("d1_splitter"),aktion:async g=>{
    await g.sag("","Da glitzert etwas im Schnee. Warm und golden, wie ein kleines Stück Sonne.");
    g.setze("d1_splitter");await g.splitter();g.ziel("Sprich mit Elli am großen Baum.");
  }},

  /* ---- Bürgermeister Lennard ---- */
  {id:"otto",karte:"dorf",typ:"npc",sprite:"otto",x:18,y:11,dir:0,wandern:1,aktion:async g=>{
    if(briefOffen(g,"otto"))return briefAbgeben(g,"otto","Ein Brief vom Landrat! Er kommt zum Lichterfest. Dann muss der Baum aber auch wirklich leuchten…");
    if(g.aktiv(6)&&!g.f("d6_sieg")){
      await g.sag("otto","Willkommen zum großen Schneemann-Wettbewerb!");
      const i=await g.wahl("otto","Bau den schönsten Schneemann von Lichtenau. Bereit?",["Los geht's!","Gleich"]);
      if(i!==0)return g.sag("otto","Lass dir Zeit. Der Schnee läuft nicht weg.");
      await g.minispiel("schneemann",0);
      await g.sag("otto","Prächtig! Der Hut, die Nase, der Schal… Der Sieger steht fest!");
      await g.sag("otto","Der Preis: Dieses funkelnde Ding hab ich heute früh vor dem Rathaus gefunden.");
      g.setze("d6_sieg");g.setze("schneemann_gebaut");await g.splitter();
      await g.sag("otto","Und noch was: Wir haben die Schneeverwehung am Südweg weggeschaufelt. Dahinter beginnt der Tannenwald.");
      g.setze("weg_frei");g.ziel("Erzähl Elli auf dem Dorfplatz von deinem Sieg.");return;
    }
    if(g.aktiv(1)){
      if(!g.f("d1_elli")||g.f("d1_splitter"))return g.sag("otto","Der Stern! Ausgerechnet dieses Jahr. Ohne ihn gibt es kein Lichterfest an Heiligabend…");
      if(g.f("d1_lennard"))return g.sag("otto","Unten am Baum, auf der Seite zum Markt! Ich hab's genau gesehen. Na ja, fast genau.");
      if(!(g.f("d1_tim")&&g.f("d1_freddy"))){
        await g.sag("otto","Der Stern ist kaputt? Ich lag im Bett und hab nur den Knall gehört. Fast wäre mir die Schlafmütze vom Kopf geflogen.");
        return g.sag("otto",`Frag mal ${!g.f("d1_tim")&&!g.f("d1_freddy")?"Tim und Freddy":!g.f("d1_tim")?"Tim":"Freddy"}. Die sind immer früh auf.`);
      }
      await g.sag("jan","Tim hat das Leuchten über dem Dorfplatz gesehen. Und Freddy sagt, es ist Richtung großer Baum geflogen.");
      await g.sag("otto","Dorfplatz… großer Baum… Natürlich! Ich hab vorhin was glitzern sehen, unten am Stamm. Ich dachte, das wär Lametta.");
      g.setze("d1_lennard");g.ziel("Such den Splitter unten am großen Baum.");return;
    }
    return plaudern(g,"otto",["Guten Tag, {du}! Schönes Wetter für einen Spaziergang.","Wenn der Baum an Heiligabend leuchtet, gibt es Punsch für alle. Und den ersten Tanz unterm Baum. Tradition in Lichtenau!","Ich hab gehört, du suchst Sternsplitter. Sehr löblich, mein Freund!","Elli und du, ihr seid echt ein schönes Paar. Sag ich ja schon lange."]);
  }},

  /* ---- Bäcker Tim ---- */
  {id:"bruno",karte:"baeckerei",typ:"npc",sprite:"bruno",x:3,y:2,dir:0,aktion:async g=>{
    if(briefOffen(g,"bruno"))return briefAbgeben(g,"bruno","Post für mich? Oh, eine Mehllieferung. Endlich! Danke, {du}.");
    if(g.aktiv(1)&&g.f("d1_elli")&&!g.f("d1_tim")){
      await g.sag("bruno","{du}! Hast du den Knall auch gehört? Mir ist vor Schreck ein ganzes Blech Brötchen runtergefallen.");
      await g.sag("bruno","Ich stand am Fenster. Da kam ein goldenes Leuchten runter, genau über dem Dorfplatz!");
      g.setze("d1_tim");g.ziel(g.f("d1_freddy")?"Erzähl Lennard auf dem Dorfplatz, was Tim und Freddy gesehen haben.":"Frag jetzt noch Freddy auf dem Markt.");return;
    }
    if(g.aktiv(1)&&g.f("d1_tim"))return g.sag("bruno","Über dem Dorfplatz, ganz sicher! Und jetzt muss ich neue Brötchen backen.");
    if(g.aktiv(2)){
      if(!g.f("d2_bruno")){
        await g.sag("bruno","{du}! Eine Katastrophe! Meine drei Sternausstecher sind verschwunden!");
        await g.sag("bruno","Ohne die kann ich keine Zimtsterne backen. Und ohne Zimtsterne ist kein Advent!");
        await g.sag("jan","Wo hast du sie zuletzt gesehen?");
        await g.sag("bruno","Die Kinder haben gestern damit Sterne in den Schnee gestempelt… Sie müssen noch irgendwo im Dorf liegen.");
        g.setze("d2_bruno");zielAusstecher(g);return;
      }
      const n=g.zahl("d2_anzahl");
      if(n<3)return g.sag("bruno",`Schon ${n} von 3? Weiter so! Schau auch in die Ecken des Dorfes.`);
      if(!g.f("d2_zimt")){
        await g.sag("bruno","Alle drei! Du bist mein Held!");
        g.nimm("ausstecher",3);
        await g.sag("bruno","Hier, die ersten Zimtsterne. Und schau mal, was ich heute früh im Teig gefunden habe. Das glitzert so komisch.");
        await g.splitter();
        await g.gib("zimtstern","Du hast frische Zimtsterne bekommen.");
        await g.sag("bruno","Bring Elli auch einen. Die steht schon den ganzen Morgen vor meinem Fenster.");
        g.setze("d2_zimt");g.ziel("Bring Elli einen Zimtstern. Sie wartet vor der Bäckerei.");return;
      }
    }
    return plaudern(g,"bruno",["Frisch aus dem Ofen! Na ja, gleich.","Das Geheimnis guter Zimtsterne? Geduld. Und sehr viel Zimt.","Elli kauft hier jeden Morgen zwei Croissants. Eins ist bestimmt für dich.","Schnee ist wie Puderzucker für das ganze Dorf."]);
  }},
  ...[[9,22],[20,4],[29,9]].map(([x,y],i)=>({id:"ausst"+i,karte:"dorf",typ:"ding",ding:"ausstecher",x,y,wann:g=>g.aktiv(2)&&g.f("d2_bruno")&&!g.f("d2_a"+i),aktion:async g=>{
    g.setze("d2_a"+i);const n=g.plus("d2_anzahl");await g.gib("ausstecher",`Ein Sternausstecher! (${n}/3)`);zielAusstecher(g);
  }})),

  /* ---- Marktfrau Freddy ---- */
  {id:"hilde",karte:"dorf",typ:"npc",sprite:"hilde",x:13,y:20,dir:0,aktion:async g=>{
    if(briefOffen(g,"hilde"))return briefAbgeben(g,"hilde","Ein Brief von meiner Oma! Sie kommt an Weihnachten. Ach, ich freu mich so.");
    if(g.aktiv(1)&&g.f("d1_elli")&&!g.f("d1_freddy")){
      await g.sag("hilde","Oh, {du}! Ich hab gerade meinen Stand aufgebaut, da ist was Goldenes über mich drübergeflogen. Zisch!");
      await g.sag("hilde","Es ist Richtung großer Baum geflogen. Mein Lebkuchen-Schild wackelt immer noch.");
      g.setze("d1_freddy");g.ziel(g.f("d1_tim")?"Erzähl Lennard auf dem Dorfplatz, was Tim und Freddy gesehen haben.":"Frag jetzt noch Tim in der Bäckerei.");return;
    }
    if(g.aktiv(1)&&g.f("d1_freddy"))return g.sag("hilde","Richtung großer Baum! Zisch, sag ich dir.");
    if(g.aktiv(3)&&!g.f("d3_splitter")){
      await g.sag("hilde","Ach herrje, mein Glückskartenspiel ist ganz durcheinandergeraten!");
      await g.sag("hilde","Wer alle Paare findet, bekommt meinen Hauptgewinn. Der funkelt seit gestern Nacht so schön.");
      const i=await g.wahl("hilde","Magst du es versuchen?",["Ich versuch's!","Später"]);
      if(i!==0)return g.sag("hilde","Komm ruhig wieder, mein Lieber.");
      await g.minispiel("memory",0);
      await g.sag("hilde","Donnerwetter, alle Paare! Hier, der Hauptgewinn gehört dir.");
      g.setze("d3_splitter");await g.splitter();g.ziel("Erzähl Elli davon. Sie steht am Markt.");return;
    }
    return plaudern(g,"hilde",["Glühwein, Kinderpunsch, Lebkuchenherzen! Alles hausgemacht.","Auf meine Lebkuchenherzen schreib ich, was du willst. Vielleicht was für Elli?","Früher war mehr Lametta, sagt meine Oma immer.","Der Markt ist das Herz von Lichtenau, sag ich immer."]);
  }},

  /* ---- Postbote Gerrit & Katze Lady Gecklinger ---- */
  {id:"paula_drin",karte:"post",typ:"npc",sprite:"paula",x:4,y:2,dir:0,wann:g=>!(g.aktiv(4)&&!g.f("d4_fertig_paula")),aktion:async g=>{
    if(g.aktiv(1)&&!g.f("d1_splitter"))return g.sag("paula","Hast du den Knall gehört? Ich dachte erst, mein ganzes Paketregal ist umgefallen. Frag mal Tim oder Freddy, die waren schon draußen.");
    if(g.aktiv(5)){
      if(!g.f("d5_briefe")){
        await g.sag("paula","{du}! Gut, dass du kommst. Lady Gecklinger ist gestern quer über meinen Tresen geflitzt und hat die ganze Post durcheinandergebracht.");
        await g.sag("paula","Kannst du drei Briefe für mich austragen? An Tim, an Freddy und an Lennard.");
        await g.gib("brief","Du hast 3 Briefe bekommen.",3);g.setze("d5_briefe");zielBriefe(g);return;
      }
      if(g.zahl("d5_anzahl")<3)return g.sag("paula","Tim ist in der Bäckerei, Freddy auf dem Markt und Lennard läuft meistens auf dem Dorfplatz herum.");
      if(!g.f("d5_jan")){
        await g.sag("paula","Alle verteilt! Danke dir, {du}.");
        await g.sag("paula","Oh, warte. Hier ist noch einer. An dich. Kein Absender, aber ein kleines Herz auf dem Umschlag.");
        await g.sag("","Du öffnest den Umschlag. Darin ein Brief in einer Handschrift, die du sofort erkennst:");
        await g.sag("","„Lieber {du}, eigentlich suchen wir ja Sternsplitter. Aber ehrlich gesagt ist das Schönste an jedem Tag, dass ich ihn mit dir verbringe.“");
        await g.sag("","„Damit du nicht leer ausgehst, hab ich dir etwas beigelegt. Deine {ich}“");
        await g.sag("","Ganz unten im Umschlag funkelt etwas.");
        g.setze("d5_jan");await g.splitter();g.ziel("Geh nach Hause zu Elli.");return;
      }
    }
    return plaudern(g,"paula",["Willkommen bei der Post! Briefmarken? Pakete? Ein Pläuschchen?","Im Dezember schreiben alle Wunschzettel. Ich trag sie direkt zum Nordpol. Fast.","Wie geht's Lady Gecklinger und Herrn Tokeh? Grüß die beiden von mir.","Wenn du mal einen Liebesbrief verschicken willst: Ich bin diskret. Ehrenwort."]);
  }},
  {id:"paula_draussen",karte:"dorf",typ:"npc",sprite:"paula",x:27,y:18,dir:0,wann:g=>g.aktiv(4)&&!g.f("d4_fertig_paula"),aktion:async g=>{
    if(g.f("d4_mimi_heim")){
      await g.sag("paula","Du hast Lady Gecklinger gefunden! Puh. Danke, {du}!");
      await g.sag("paula","Und das hier hat sie vor meiner Tür verloren. Ich glaube, das gehört zu deinem Stern.");
      await g.sag("paula","Bring sie schnell heim ins Warme. Geckos und Schnee, das passt einfach nicht zusammen.");
      await g.sag("","Du bringst Lady Gecklinger nach Hause. Herr Tokeh begrüßt sie mit einem sehr erleichterten Augenlecken.");
      g.setze("d4_fertig_paula");await g.splitter();g.ziel("Elli sitzt am zugefrorenen Teich. Geh zu ihr.");return;
    }
    if(!g.f("d4_paula")){
      await g.sag("paula","{du}! Ich hab gerade einen kleinen gestreiften Gecko durch den Schnee flitzen sehen! Ist das nicht eure Lady Gecklinger?");
      await g.sag("paula","Sie hatte etwas Glitzerndes im Maul. Da hinten, siehst du die winzigen Spuren im Schnee?");
      g.setze("d4_paula");g.ziel("Folge den winzigen Spuren und finde Lady Gecklinger, bevor sie friert!");return;
    }
    return g.sag("paula","Schnell, bei der Kälte! Die Spuren führen nach Süden.");
  }},
  ...pfoten([[27,19],[28,20],[29,21],[29,22],[29,23]],g=>g.aktiv(4)&&g.f("d4_paula")&&!g.f("d4_flucht")),
  ...pfoten([[27,24],[24,24],[21,24],[18,23],[13,24],[10,24],[7,24],[4,24]],g=>g.aktiv(4)&&g.f("d4_flucht")&&!g.f("d4_mimi_heim")),
  {id:"mimi_a",karte:"dorf",typ:"npc",sprite:"mimi",x:29,y:24,dir:0,festeRichtung:true,wann:g=>g.aktiv(4)&&g.f("d4_paula")&&!g.f("d4_flucht"),aktion:async g=>{
    await g.sag("mimi","*zirp?*");
    await g.sag("","Lady Gecklinger erschrickt, hält ihren glitzernden Schatz fest im Maul und flitzt davon. Ganz schön schnell für so eine Kälte!");
    g.setze("d4_flucht");g.ziel("Lady Gecklinger ist weggeflitzt! Folge den neuen Spuren nach Westen.");
  }},
  {id:"mimi_b",karte:"dorf",typ:"npc",sprite:"mimi",x:2,y:24,dir:0,festeRichtung:true,wann:g=>g.aktiv(4)&&g.f("d4_flucht")&&!g.f("d4_mimi_heim"),aktion:async g=>{
    const i=await g.wahl("","Lady Gecklinger sitzt ganz still im Schnee und zittert ein bisschen.",["Ganz sanft hochnehmen","Schnell schnappen"]);
    if(i===1)return g.sag("","Lady Gecklinger huscht zur Seite und schaut dich empört an. Vielleicht lieber ganz sanft?");
    await g.sag("mimi","*zirp*");
    await g.sag("","Du nimmst sie ganz vorsichtig in die Hand und steckst sie unter deinen Schal, wo es warm ist. Sie kuschelt sich sofort an.");
    g.setze("d4_mimi_heim");g.ziel("Geh zurück zu Gerrit vor der Post.");
  }},
  {id:"mimi_heim",karte:"dorf",typ:"npc",sprite:"mimi",x:28,y:18,dir:0,festeRichtung:true,wann:()=>false,aktion:async()=>{}},
  ...[6,7].map(x=>({id:"terrarium"+x,karte:"haus",typ:"unsichtbar",x,y:5,aktion:async g=>{
    if(g.aktiv(1)&&!g.f("d1_splitter"))return g.sag("","Herr Tokeh und Lady Gecklinger haben sich vor Schreck unter ihren Stein verkrochen. Nur zwei Schwanzspitzen gucken raus.");
    if(g.aktiv(4)&&!g.f("d4_mimi_heim"))return g.sag("","Herr Tokeh sitzt allein unter der Wärmelampe und starrt vorwurfsvoll auf die offene Klappe. Lady Gecklinger ist weg!");
    await plaudern(g,"",["Herr Tokeh und Lady Gecklinger liegen gemütlich unter der Wärmelampe.","Lady Gecklinger trägt heute ihre rote Schleife. Herr Tokeh tut so, als würde er es nicht bemerken.","Herr Tokeh leckt sich übers Auge. Sehr würdevoll.","Die beiden blinzeln dich an. Das ist Gecko für „Wo bleibt die Grille?“"]);
  }}))
];

/* ------------------------------ Vor-Intro (bis zum 1. Dezember) ------------------------------ */
WH.VORINTRO=async g=>{
  if(g.ort()==="haus")g.dreh("jan",3);
  await g.sag("elli","{du}! Alles Gute zum Geburtstag!");
  await g.sag("jan","Danke! Warum grinst du denn so?");
  await g.sag("elli","Weil ich ein Geschenk für dich hab. Na ja… den Anfang davon.");
  await g.sag("elli","Das hier ist Lichtenau. Unser kleines Winterdorf.");
  await g.sag("elli","Ab dem 1. Dezember wartet hier jeden Tag ein neues Abenteuer auf dich. 24 Tage lang, bis Heiligabend.");
  await g.sag("jan","Und warum nicht jetzt gleich?");
  await g.sag("elli","Weil Vorfreude die schönste Freude ist. Und weil ich es so beschlossen hab.");
  const i=await g.wahl("elli","Also: Hältst du noch ein bisschen durch?",["Na gut…","Ein ganz kleiner Hinweis?"]);
  if(i===0)await g.sag("elli","Braver Geburtstagsjunge.");
  else{await g.sag("elli","Nur so viel: Es hat mit Sternen zu tun.");await g.sag("elli","Und mit uns.");}
  await g.sag("elli","Bis dahin kannst du dich schon mal umsehen. Tim, Freddy und die anderen freuen sich auf dich.");
  await g.sag("elli","Ich bin hier zu Hause, falls du mich suchst. Und am 1. Dezember… schaust du einfach wieder rein.");
  await g.sag("elli","Hab einen wunderschönen Geburtstag, {du}.");
  g.setze("vorintro");
  g.ziel("Das Abenteuer beginnt am 1. Dezember. Bis dahin: Lichtenau erkunden!");
};

/* ------------------------------ Auslöser (beim Betreten) ------------------------------ */
WH.AUSLOESER=[
  {karte:"haus",x:4,y:7,w:2,h:1,wann:g=>g.aktiv(1)&&!g.f("d1_schal")&&!g.f("d1_elli"),aktion:async g=>{
    await g.sag("jan","Brrr! Ohne Schal geh ich bei dem Wetter nirgendwo hin.");
    await g.bewege("jan","U");
  }},
  {karte:"dorf",x:15,y:24,w:2,h:1,wann:g=>g.f("weg_frei"),aktion:async g=>{
    await g.sag("","Hinter den Bäumen liegt der Tannenwald, still und tief verschneit.");
    await g.sag("jan","Den erkunden wir zusammen. Bald.");
    await g.bewege("jan","U");
  }}
];

/* ------------------------------ Kapitel (ein Kapitel pro Tag) ------------------------------
   titel: Überschrift · ziel: erstes Ziel · start: läuft einmal, wenn das Kapitel beginnt */
WH.KAPITEL=[
  {titel:"Der zerbrochene Stern",start:async g=>{
    if(g.ort()!=="haus")await g.reise("haus",3,4,0);
    await g.blitz();
    await g.sag("","KRRRACH! Ein greller Blitz erhellt das ganze Haus.");
    await g.sag("jan","Was war das denn?! Elli?");
    await g.sag("","Ellis Seite vom Bett ist leer, und die Haustür steht einen Spalt offen.");
    await g.sag("jan","Ihr Mantel ist auch weg. Sie ist bestimmt draußen.");
    await g.sag("jan","Bei der Kälte aber nicht ohne meinen Schal.");
    g.ziel("Hol deinen Schal aus dem Regal an der Wand und such dann Elli draußen.");
  }},
  {titel:"Zimtsterne in Gefahr",ziel:"Elli wartet vor der Bäckerei."},
  {titel:"Der Weihnachtsmarkt",ziel:"Auf dem Weihnachtsmarkt ist was los. Elli wartet dort auf dich."},
  {titel:"Wo ist Lady Gecklinger?",ziel:"Vor der Post steht Gerrit. Er sieht besorgt aus."},
  {titel:"Post für Lichtenau",ziel:"Gerrit braucht in der Post deine Hilfe."},
  {titel:"Nikolaus",start:async g=>{
    await g.sag("","Nikolaustag! In deinem Stiefel vor der Tür steckt ein Zettel.");
    await g.sag("","„Großer Schneemann-Wettbewerb auf dem Dorfplatz! Der schönste Schneemann gewinnt. Bürgermeister Lennard“");
    g.ziel("Geh zum Schneemann-Wettbewerb auf dem Dorfplatz.");
  }}
];
})();
