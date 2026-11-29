/* Winterherz – Musik & Geräusche
   Alles wird live erzeugt (Web Audio), keine Audiodateien nötig.
   Eine leise Spieldosen-Melodie im Hintergrund, kleine Töne für Splitter, Türen und Dialoge. */
(function(){
const WH=window.WH=window.WH||{};
let ctx=null,master=null,musikGain=null,sfxGain=null,timer=null,naechste=0,schritt=0,musikSoll=false;
let stumm=false;try{stumm=localStorage.getItem('winterherz-stumm')==='1';}catch(e){}

function init(){
  if(ctx){if(ctx.state==='suspended')ctx.resume();return;}
  try{
    ctx=new (window.AudioContext||window.webkitAudioContext)();
    master=ctx.createGain();master.gain.value=stumm?0:1;master.connect(ctx.destination);
    musikGain=ctx.createGain();musikGain.gain.value=0.55;musikGain.connect(master);
    sfxGain=ctx.createGain();sfxGain.gain.value=0.9;sfxGain.connect(master);
    if(musikSoll)starteMusik();
  }catch(e){ctx=null;}
}
// Audio darf erst nach einer Berührung starten
['pointerdown','keydown','touchstart'].forEach(ev=>addEventListener(ev,init,{capture:true,passive:true}));

function note(f,t,dauer,vol,typ,ziel){
  const o=ctx.createOscillator(),g=ctx.createGain();
  o.type=typ||'sine';o.frequency.value=f;
  g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(vol,t+0.012);g.gain.exponentialRampToValueAtTime(0.0001,t+dauer);
  o.connect(g);g.connect(ziel);o.start(t);o.stop(t+dauer+0.05);
}

/* ---------- Hintergrundmusik: C – a – F – G, Spieldose mit Melodie ---------- */
const ACHTEL=60/88/2;
const AKKORDE=[[261.63,329.63,392,523.25],[220,261.63,329.63,440],[174.61,220,261.63,349.23],[196,246.94,293.66,392]];
const ARP=[0,1,2,3,2,1,2,1];
// [Achtel-Position in 64, Frequenz, Länge in Achteln]
const MEL=[[0,659.25,4],[4,783.99,2],[6,659.25,2],[8,523.25,4],[12,659.25,4],[16,440,4],[20,523.25,2],[22,698.46,2],[24,587.33,6],
  [32,659.25,2],[34,587.33,2],[36,523.25,2],[38,659.25,2],[40,440,4],[44,523.25,4],[48,698.46,2],[50,659.25,2],[52,587.33,2],[54,523.25,2],[56,587.33,4],[60,493.88,4]];
function tick(){
  if(!ctx)return;
  while(naechste<ctx.currentTime+0.35){
    const takt=Math.floor(schritt/8),e=schritt%8,ak=AKKORDE[takt%4];
    note(ak[ARP[e]]*2,naechste,0.7,0.022,'sine',musikGain);
    if(e===0)note(ak[0]/2,naechste,ACHTEL*7,0.05,'triangle',musikGain);
    if(e===4)note(ak[2]/2,naechste,ACHTEL*3,0.03,'triangle',musikGain);
    MEL.forEach(([p,f,l])=>{if(p===schritt)note(f,naechste,ACHTEL*l*0.95,0.045,'sine',musikGain);});
    naechste+=ACHTEL;schritt=(schritt+1)%64;
  }
}
function starteMusik(){if(!ctx||timer)return;naechste=ctx.currentTime+0.15;musikGain.gain.cancelScheduledValues(ctx.currentTime);musikGain.gain.setValueAtTime(0.55,ctx.currentTime);timer=setInterval(tick,90);}
function stoppeMusik(){if(timer){clearInterval(timer);timer=null;}}

/* ---------- Geräusche ---------- */
const SFX={
  splitter:t=>[1046.5,1318.5,1568,2093].forEach((f,i)=>note(f,t+i*0.08,0.5,0.07,'sine',sfxGain)),
  ding:t=>[783.99,1046.5].forEach((f,i)=>note(f,t+i*0.09,0.3,0.06,'sine',sfxGain)),
  fanfare:t=>[[523.25,0],[659.25,0.14],[783.99,0.28],[1046.5,0.42],[783.99,0.62],[1046.5,0.76]].forEach(([f,d])=>note(f,t+d,0.5,0.06,'triangle',sfxGain)),
  tuer:t=>{note(392,t,0.12,0.04,'triangle',sfxGain);note(293.66,t+0.08,0.18,0.04,'triangle',sfxGain);},
  blip:t=>note(1180,t,0.035,0.012,'square',sfxGain),
  wahl:t=>note(880,t,0.08,0.03,'sine',sfxGain),
  blitz:t=>{const n=ctx.sampleRate*0.6,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2);
    const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();f.type='lowpass';f.frequency.value=900;g.gain.value=0.25;s.buffer=b;s.connect(f);f.connect(g);g.connect(sfxGain);s.start(t);},
  schritt:t=>note(160,t,0.05,0.015,'triangle',sfxGain)
};

WH.audio={
  init,
  musik:an=>{musikSoll=an;if(!ctx)return;if(an)starteMusik();else stoppeMusik();},
  sfx:name=>{if(!ctx||!SFX[name])return;try{SFX[name](ctx.currentTime+0.01);}catch(e){}},
  ton:(f,dauer,vol)=>{if(!ctx)return;try{note(f,ctx.currentTime+0.005,dauer||0.3,vol||0.06,'triangle',sfxGain);}catch(e){}},
  get stumm(){return stumm;},
  setzeStumm:s=>{stumm=s;try{localStorage.setItem('winterherz-stumm',s?'1':'0');}catch(e){}if(master)master.gain.value=s?0:1;}
};
})();
