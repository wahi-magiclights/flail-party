// Shared helpers: maths, saving, sound, voice, body data
export const W=1600,H=900,INK='#43278f',PINK='#ff4f79',YEL='#ffd21f',TEAL='#19c8c0',BLUE='#3b6cff',GRN='#3ddc6b',ORG='#ff8a1f',RED='#ff2040',PUR='#8a4dff',TAU=Math.PI*2;
let seed=1;export const setSeed=s=>{seed=s>>>0||1};
const rnd=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const R=(a=1,b)=>b===undefined?rnd()*a:a+rnd()*(b-a),pick=a=>a[rnd()*a.length|0],shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
export const V=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),vpick=a=>a[Math.random()*a.length|0]; // visuals only, not seeded
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot,lerp=(a,b,t)=>a+(b-a)*t,ease=t=>1-(1-clamp(t,0,1))**3,smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
export const segD=(px,py,ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,t=clamp(((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy||1),0,1);return hyp(px-ax-dx*t,py-ay-dy*t)};
/* ---------- save ---------- */
const DEF={coins:0,stars:{},best:{},owned:['party','white','out0'],hat:'party',glove:'white',out:'out0',names:['',''],world:true,ep:0,pool:[],blitz:0,season:0,story:{ch:0,i:0,done:0}};
export const SV={...DEF};try{Object.assign(SV,JSON.parse(localStorage.getItem('flail2')||'{}'))}catch{}
export const save=()=>{try{localStorage.setItem('flail2',JSON.stringify(SV))}catch{}};
/* ---------- sound ---------- */
export const AU={A:null,sfx:null,mus:null};let rev;
export function initAudio(){if(AU.A)return AU.A.resume();const A=AU.A=new AudioContext,c=A.createDynamicsCompressor();c.threshold.value=-14;c.ratio.value=5;c.connect(A.destination);AU.sfx=A.createGain();AU.sfx.gain.value=.55;AU.sfx.connect(c);AU.mus=A.createGain();AU.mus.gain.value=.34;AU.mus.connect(c);
 rev=A.createConvolver();const b=A.createBuffer(2,A.sampleRate*1.4,A.sampleRate);for(let k=0;k<2;k++){const d=b.getChannelData(k);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**3}rev.buffer=b;const g=A.createGain();g.gain.value=.22;rev.connect(g).connect(c);AU.sfx.connect(rev)}
export function tone(f,d=.15,{type='square',v=.18,to,at=0,bus,a=0}={}){const A=AU.A;if(!A||A.state!='running')return;const t=A.currentTime+Math.max(0,at),o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);if(a){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a)}else g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(bus||AU.sfx);o.start(t);o.stop(t+d+.02)}
let nb;export function noise(d=.15,v=.25,fc=2000,at=0,type='bandpass',bus){const A=AU.A;if(!A||A.state!='running')return;if(!nb){nb=A.createBuffer(1,A.sampleRate,A.sampleRate);const x=nb.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1}const t=A.currentTime+Math.max(0,at),s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=nb;s.loop=true;f.type=type;f.frequency.value=fc;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(g).connect(bus||AU.sfx);s.start(t,Math.random()*.5);s.stop(t+d)}
export const S={tick:()=>tone(520,.09,{type:'triangle',v:.3}),go:()=>{tone(780,.3,{type:'triangle',v:.3});tone(1170,.35,{v:.08})},good:()=>{tone(660,.09,{type:'triangle',v:.28});tone(990,.18,{at:.07,type:'triangle',v:.28})},coin:()=>{tone(988,.07,{v:.12});tone(1319,.22,{at:.07,v:.12})},bad:()=>{tone(220,.35,{to:70,type:'sawtooth',v:.25});noise(.2,.3,500)},whoosh:(p=1)=>noise(.28,.22,1100*p),slice:()=>{noise(.12,.35,3800);tone(900,.1,{to:300,v:.08})},thud:()=>{tone(130,.18,{to:50,type:'sine',v:.5});noise(.07,.3,700)},bop:()=>{tone(300,.12,{to:620,type:'sine',v:.35})},pop:()=>{tone(700,.07,{to:1500,type:'sine',v:.3});noise(.04,.2,3000)},boom:()=>{noise(.7,.6,300,0,'lowpass');tone(120,.6,{to:32,type:'sine',v:.6})},zap:()=>{tone(1400,.25,{to:120,type:'sawtooth',v:.16});noise(.15,.2,5000)},meow:()=>{tone(520,.14,{to:880,type:'sawtooth',v:.07});tone(880,.22,{to:430,at:.13,type:'sawtooth',v:.07})},ghost:()=>tone(420,.7,{to:760,type:'sine',v:.14,a:.2}),splash:()=>{noise(.6,.45,900,0,'lowpass');noise(.3,.2,4000,.05)},clap:()=>{noise(.05,.5,1700);noise(.09,.4,1300,.02)},crowd:()=>{noise(1.4,.22,1100);noise(1.1,.14,2100,.15)},aww:()=>{tone(300,.7,{to:190,type:'sawtooth',v:.05,a:.1});tone(380,.7,{to:240,type:'sawtooth',v:.05,a:.1})},cluck:()=>{tone(700,.06,{to:1100,type:'sawtooth',v:.1});tone(900,.09,{to:500,at:.07,type:'sawtooth',v:.1})},click:()=>noise(.03,.35,2600),shutter:()=>{noise(.04,.5,3500);noise(.06,.4,2200,.07)},fan:()=>[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,.22,{at:i*.1,type:'triangle',v:.3})),win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.22,{at:i*.09,type:'triangle',v:.3})),lose:()=>[392,349,311,233].forEach((f,i)=>tone(f,.25,{at:i*.14,type:'sawtooth',v:.14})),pick:()=>{tone(440,.08,{type:'triangle',v:.3});tone(880,.16,{at:.06,type:'triangle',v:.3})},drum:(n=1)=>{for(let i=0;i<14*n;i++)noise(.05,.12+i*.012,900,i*.06)}};
// what a thing sounds like when it lands: one sound, at the moment of contact
export const LAND={soft:p=>{noise(.1,.45*p,420,0,'lowpass');tone(190,.13,{to:90,type:'sine',v:.4*p})},heavy:p=>{noise(.13,.6*p,260,0,'lowpass');tone(105,.24,{to:42,type:'sine',v:.7*p});noise(.03,.25*p,1800)},clink:p=>{tone(1730,.22,{type:'sine',v:.2*p});tone(2610,.14,{type:'sine',v:.12*p});noise(.025,.35*p,3200);tone(240,.08,{to:120,type:'sine',v:.3*p})},squeak:p=>{tone(820,.07,{to:1500,type:'triangle',v:.25*p});tone(1450,.11,{to:760,at:.07,type:'triangle',v:.22*p})},tray:p=>{[1180,1790,2740].forEach((f,i)=>tone(f,.5-i*.12,{type:'sine',v:(.14-i*.035)*p}))},creak:()=>{for(let i=0;i<4;i++)tone(170+i*22,.05,{to:130+i*18,at:i*.055,type:'sawtooth',v:.07})},floor:p=>{noise(.16,.4*p,600,0,'lowpass');tone(150,.16,{to:60,type:'sine',v:.35*p})}};
const mid=n=>440*2**((n-69)/12),MAJ=[0,2,4,5,7,9,11],MIN=[0,2,3,5,7,8,10];
// b bpm, r root, n minor, p chord degrees per bar, k/s/h drum bars, l lead (scale degrees), bs bass bar
const TR={
lobby:{b:112,r:48,p:[0,5,3,4],k:'x---x---x---x---',s:'----x-------x--x',h:'--x---x---x---x-',bs:'0--0--2-0--4-4--',l:'4-4-5-4-2---0---|2-2-4-2-1---4---|5-5-7-5-4---2---|1-2-4-6-7-------',w:'triangle'},
toy:{b:132,r:50,p:[0,3,0,4],k:'x-----x-x-------',s:'----x-------x---',h:'x-x-x-x-x-x-x-x-',bs:'0---4---0---4---',l:'0-2-4---4-2-4---|3-5-7---7-5-3---|4-4-2-2-0-2-4---|6-5-4-3-1---4---',w:'square'},
spy:{b:118,r:45,n:1,p:[0,0,3,4],k:'x-----x---x-----',s:'----x-------x---',h:'--x-x-x---x-x-xx',bs:'0-0-3-0-4-0-3-2-',l:'----7-6-7-----4-|----7-6-9---7---|--5-5-3-----5---|6---4---2-1-----',w:'sawtooth'},
race:{b:156,r:43,n:1,p:[0,5,6,4],k:'x---x---x---x-x-',s:'----x-------x---',h:'xxxxxxxxxxxxxxxx',bs:'0000000022224444',l:'7---6---4-----2-|4---5---7---9---|8---6---4---6---|4-4-4---6-6-8---',w:'sawtooth'},
sky:{b:126,r:53,p:[0,4,5,3],k:'x-------x-------',s:'----x-------x---',h:'--x---x---x---x-',bs:'0-----4-0-----2-',l:'4---7---9---7-4-|6---4---1---4---|5---7---9-b-9---|7---5---4---2---',w:'triangle'},
spook:{b:104,r:45,n:1,p:[0,5,0,4],k:'x-------x--x----',s:'------------x---',h:'----x-------x---',bs:'0-------4---3---',l:'7-------9-7-6---|5-------7-5-4---|2---3---4---7---|6-------4-------',w:'sine'},
disco:{b:124,r:45,n:1,p:[0,3,6,2],k:'x---x---x---x---',s:'----x-------x---',h:'--x---x---x---x-',bs:'0-7-0-7-0-7-0-7-',l:'4-4---2-4---5-4-|3---5---7---5---|6-6---4-6---8-6-|4---2---1---2---',w:'sawtooth'},
boss:{b:148,r:40,n:1,p:[0,0,5,4],k:'x-x---x-x-x---x-',s:'----x-------x-xx',h:'x-x-x-x-x-x-x-x-',bs:'0-0-0-3-0-0-4-3-',l:'7-7---6-7---9---|7-7---6-4---2---|5-5---4-5---7---|6---8---b---8---',w:'sawtooth'},
surf:{b:142,r:52,p:[0,0,3,4],k:'x---x-x-x---x-x-',s:'----x--x----x---',h:'x-x-x-x-x-x-x-x-',bs:'0-2-4-2-0-2-4-5-',l:'0-0-2-4---4-2-0-|2---4---7---4---|3-3-5-7---7-5-3-|4---6---8---6---',w:'square'}};
const PL={};for(const k in TR)PL[k]=TR[k].l.split('|').map(b=>[...b.padEnd(16,'-')].slice(0,16).map(q=>q=='-'?null:parseInt(q,16)));
export const music={tr:null,next:0,i:0,bpm:120,t0:0,fake:0,play(n,k=1){if(this.name==n&&this.tr)return;this.name=n;this.tr=TR[n];this.pl=PL[n];this.bpm=this.tr.b*k;this.i=0;const A=AU.A;this.t0=this.next=A?A.currentTime+.06:0;this.f0=this.fake},stop(){this.tr=null;this.name=null},
 beat(){const A=AU.A;return A&&A.state=='running'&&!this.manual?(A.currentTime-this.t0)*this.bpm/60:(this.fake-this.f0)*this.bpm/60},
 duck(x){const A=AU.A;if(A)AU.mus.gain.setTargetAtTime(x?.15:.34,A.currentTime,.15)},
 tick(){const A=AU.A,T=this.tr;if(!T||!A||A.state!='running')return;const st=60/this.bpm/4;if(this.next<A.currentTime-.5){const sk=Math.ceil((A.currentTime-this.next)/st);this.i+=sk;this.next+=sk*st}
  while(this.next<A.currentTime+.14){const i=this.i++,s=i%16,bar=(i>>4)%4,at=this.next-A.currentTime,sc=T.n?MIN:MAJ,bus=AU.mus,deg=d=>T.r+sc[((d%7)+7)%7]+12*Math.floor(d/7),ch=T.p[bar],full=i>=64||this.name=='boss';
   if(T.k[s]=='x')tone(150,.18,{to:44,type:'sine',v:.75,at,bus});if(T.s[s]=='x'){noise(.14,.34,1900,at,'bandpass',bus);tone(210,.08,{to:120,type:'triangle',v:.22,at,bus})}if(T.h[s]=='x')noise(.04,.13,8500,at,'highpass',bus);
   const b=T.bs[s];if(b!='-')tone(mid(deg(ch+ +b)-12),.17,{type:'sawtooth',v:.2,at,bus});
   if(s%8==(this.name=='disco'||this.name=='lobby'?2:0))for(const q of[0,2,4])tone(mid(deg(ch+q)+12),s%8?.1:.4,{type:'triangle',v:.06,at,bus});
   if(full||s%4==0){const q=this.pl[bar][s];if(q!=null&&(i>>6)%4!=3){tone(mid(deg(q)+24),.2,{type:T.w,v:T.w=='sine'||T.w=='triangle'?.15:.065,at,bus});}}
   if((i>>6)%4==3&&s%2==0)tone(mid(deg(ch+[0,2,4,7,4,2,4,2][s/2])+24),.12,{type:'triangle',v:.09,at,bus});
   this.next+=st}}};
/* ---------- presenter text ---------- */
// text appears letter by letter; end = typing done, until = bubble goes away
export const CPS=46,talk={text:'',t:0,t0:0,end:0,until:0,q:0,who:null,get n(){return Math.max(0,Math.floor((this.t-this.t0)*CPS))}};
export function say(text,force,who){if(!force&&talk.t<talk.until-.3)return false;talk.text=text;talk.who=who||null;talk.q++;talk.t0=talk.t;talk.end=talk.t+text.length/CPS;talk.until=talk.end+.9+text.length/70;return true}
export const hush=()=>{talk.until=talk.end=0};
/* ---------- body ---------- */
export const MW=160,MH=90;
export const B={p:[],ok:false,seen:-9,U:170,torso:270,ua:160,fa:170,tw:80,x:800,sy:330,ny:210,hy:600,noise:.2,motion:0,hands:[],lastT:0,nose:{x:800,y:210},sh:{x:800,y:330},hip:{x:800,y:600},lean:0,duck:0,jump:0,grid:new Uint8Array(MW*MH),hasMask:false,roll:0};
export const CK={t:0};const KEY=[0,11,12,13,14,15,16,23,24];
export function feed(p,t){if(!p){B.ok=B.ok&&CK.t-B.seen<.4;return}
 const dt=clamp(t-B.lastT,.008,.25),old=B.p;B.lastT=t;B.dt=dt;const m=(a,b)=>({x:(p[a].x+p[b].x)/2,y:(p[a].y+p[b].y)/2});
 B.sh=m(11,12);B.hip=m(23,24);B.nose=p[0];B.ear=m(7,8);B.mouth=m(9,10);const a=Math.atan2(p[7].y-p[8].y,p[7].x-p[8].x);B.roll=Math.abs(a)>1.57?a-Math.PI*Math.sign(a):a;
 B.ok=p[11].v>.4&&p[12].v>.4&&p[0].v>.3;if(B.ok)B.seen=CK.t;
 if(old.length){let s=0,n=0;for(const i of KEY)if(p[i].v>.5&&old[i].v>.5){s+=Math.min(12,hyp(p[i].x-old[i].x,p[i].y-old[i].y)/B.U/dt);n++}if(n)B.motion+=(s/n-B.motion)*.35}
 B.hands=[[15,19],[16,20]].map(([w,f],i)=>{const a=p[w],b=p[f],h={x:a.x+(b.x-a.x)*.7,y:a.y+(b.y-a.y)*.7,ok:a.v>.35},q=B.hands[i],had=q&&q.ok;h.px=had?q.x:h.x;h.py=had?q.y:h.y;h.vx=(h.x-h.px)/dt;h.vy=(h.y-h.py)/dt;h.sp=hyp(h.vx,h.vy)/B.U;{const l=Math.min(.1,.6*B.U/Math.max(1,hyp(h.vx,h.vy)));h.qx=h.x+h.vx*l;h.qy=h.y+h.vy*l}if(h.ok)h.seen=CK.t;else h.seen=q?.seen??-9;h.el=p[13+i];h.s=p[11+i];h.i=i;return h});
 B.p=p;B.lean=(B.sh.x-B.x)/B.U;const dy=(B.sh.y-B.sy)/B.U;B.duck=Math.max(0,dy,(p[0].y-B.ny)/B.U*.9);B.jump=Math.max(0,-dy);B.fresh=true}
let samp=[];export const clearSamp=()=>{samp=[]};
export function sample(){const p=B.p,d=(a,b)=>hyp(p[a].x-p[b].x,p[a].y-p[b].y);samp.push({sw:Math.abs(p[11].x-p[12].x),to:B.hip.y-B.sh.y,ua:(d(11,13)+d(12,14))/2,fa:(d(13,15)+d(14,16))/2,x:B.sh.x,sy:B.sh.y,ny:p[0].y,hy:B.hip.y,m:B.motion,tw:torsoW()});if(samp.length>30)samp.shift()}
function torsoW(){if(!B.hasMask)return 0;const y=clamp((B.sh.y*.45+B.hip.y*.55)/H*MH|0,0,MH-1),x=clamp((B.sh.x+B.hip.x)/2/W*MW|0,0,MW-1);let l=x,r=x;while(l>0&&B.grid[y*MW+l]>127)l--;while(r<MW-1&&B.grid[y*MW+r]>127)r++;return(r-l)/MW*W/2}
export function setBase(first){if(samp.length<5)return;const m=k=>samp.map(s=>s[k]).sort((a,b)=>a-b)[samp.length>>1],U=Math.max(m('sw'),m('to')*.6);if(!first&&(U<B.U*.7||U>B.U*1.45||m('sy')>B.sy+B.U*.7))return;B.U=clamp(U,60,330);B.torso=Math.max(m('to'),B.U);B.ua=clamp(m('ua'),B.U*.65,B.U*1.15);B.fa=clamp(m('fa'),B.U*.6,B.U*1.1);B.x=clamp(m('x'),B.U*1.7,W-B.U*1.7);B.sy=m('sy');B.ny=m('ny');B.hy=m('hy');const t=m('tw');if(first)B.tw=0;if(t>B.U*.35&&t<B.U*1.1)B.tw=B.tw?Math.min(B.tw,t):t;if(!B.tw)B.tw=B.U*.62;if(first)B.noise=m('m')}
export const limbs=()=>{const p=B.p;return[[p[11],p[13]],[p[13],p[15]],[p[12],p[14]],[p[14],p[16]]]};
export const hitsBody=(x,y,r,arms)=>{if(!B.ok)return false;if(hyp(x-B.nose.x,y-B.nose.y+B.U*.08)<r+B.U*.36||segD(x,y,B.sh.x,B.sh.y,B.hip.x,B.hip.y)<r+B.U*.36)return true;return!!arms&&limbs().some(([a,b])=>b.v>.3&&segD(x,y,a.x,a.y,b.x,b.y)<r+B.U*.13)};
export const lineHits=(ax,ay,bx,by,r,arms=true)=>{if(!B.ok)return false;const t=(x,y,q)=>segD(x,y,ax,ay,bx,by)<r+q,U=B.U;if(t(B.nose.x,B.nose.y-U*.08,U*.34))return true;for(let i=0;i<=4;i++)if(t(lerp(B.sh.x,B.hip.x,i/4),lerp(B.sh.y,B.hip.y,i/4),U*.4))return true;return arms&&limbs().some(([a,b])=>b.v>.3&&[.33,.66,1].some(k=>t(lerp(a.x,b.x,k),lerp(a.y,b.y,k),U*.1)))};
export const reach=()=>B.ua+B.fa;
// arm angles in degrees: 0 down, 90 out, 180 up
export const armAng=()=>[0,1].map(i=>{const s=i?1:-1,p=B.p,f=(a,b)=>{let d=Math.atan2((b.x-a.x)*s,b.y-a.y)*180/Math.PI;return d<-100?d+360:d};return[f(p[11+i],p[13+i]),f(p[13+i],p[15+i])]});
