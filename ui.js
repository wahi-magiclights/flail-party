// 2D overlay: text, buttons, effects. Plus the round object every game uses
import {CK,W,H,INK,PINK,YEL,TEAL,BLUE,GRN,ORG,RED,PUR,TAU,V,vpick,clamp,hyp,S,B} from './core.js';
import {at,play,host,proj} from './gfx.js';import {make} from './kit.js';
export let c;export const setC=x=>{const o=c;c=x;return o};export const withC=(x,f)=>{const o=setC(x);try{f()}finally{setC(o)}};
export const FXV={flip:false,lift:0};
export const FN=z=>z>=40?`${z}px Titan,"Arial Black",sans-serif`:`700 ${z}px Fred,"Arial Black",sans-serif`;
export function txt(s,x,y,z,f='#fff',{al='center',rot=0,st=INK,w=.2,max=0}={}){if(FXV.lift&&y>H-180)y-=FXV.lift;c.save();c.translate(x,y);if(FXV.flip){c.scale(-1,1);if(al!='center')al=al=='left'?'right':'left'}c.rotate(rot);const big=z>=40,fo=z=>big?FN(Math.max(z,40)).replace(/[\d.]+px/,z+'px'):FN(z);c.font=fo(z);if(max){const m=c.measureText(s).width;if(m>max){z*=max/m;c.font=fo(z)}}c.textAlign=al;c.textBaseline='middle';c.lineJoin='round';if(st){c.strokeStyle=st;c.lineWidth=z*w;if(big){c.strokeText(s,0,z*.09);c.fillStyle=st;c.fillText(s,0,z*.09)}c.strokeText(s,0,0)}c.fillStyle=f;c.fillText(s,0,0);c.restore();return z}
export function wrap(s,x,y,z,max,f='#fff',o={}){c.font=FN(z);const L=[];let l='';for(const w of s.split(' ')){const t=l?l+' '+w:w;if(c.measureText(t).width>max&&l){L.push(l);l=w}else l=t}L.push(l);const lh=z*1.12;let n=o.n??1e9;L.forEach((q,i)=>{const Y=y+(i-(L.length-1)/2)*lh;if(n>=q.length)txt(q,x,Y,z,f,o);else if(n>0){c.font=FN(z);txt(q.slice(0,n),x-c.measureText(q).width/2,Y,z,f,{...o,al:'left'})}n-=q.length+1});return L.length*lh}
export const shape=(f,lw=7,st='#fff')=>{if(f){c.fillStyle=f;c.fill()}if(lw){c.strokeStyle=st;c.lineWidth=lw;c.lineJoin=c.lineCap='round';c.stroke()}};
export const circ=(x,y,r,f,lw,st)=>{c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);shape(f,lw,st)};
export const rr=(x,y,w,h,r,f,lw,st)=>{w=Math.max(0,w);const R=lw===0?r:Math.max(r,Math.min(w,h)*.22);if(lw!==0&&w>90&&f){c.beginPath();c.roundRect(x-4,y+9,w+8,h,R);c.fillStyle='rgba(40,14,90,.28)';c.fill()}c.beginPath();c.roundRect(x,y,w,h,R);shape(f,lw,st)};
export const bar=(x,y,w,h,q,col)=>{if(FXV.lift&&y>H-180)y-=FXV.lift;rr(x-6,y-6,w+12,h+12,h/2+6,'#fff',0);rr(x,y,w,h,h/2,'#d9cdf5',0);if(q>.02)rr(x,y,Math.max(h,w*clamp(q,0,1)),h,h/2,col,0)};
export const A2=(x,y,s,rot,fn)=>{c.save();c.translate(x,y);c.rotate(rot||0);c.scale(s,s);fn();c.restore()};
export const starS=(x,y,r,f,lw=6,st)=>{const p=[];for(let i=0;i<10;i++){const q=i/10*TAU-Math.PI/2,k=i%2?r*.56:r*1.06;p.push([x+Math.cos(q)*k,y+Math.sin(q)*k])}c.beginPath();for(let i=0;i<10;i+=2){const q=p[i],l=p[(i+9)%10],n=p[i+1],k=.42;const a=[q[0]+(l[0]-q[0])*k,q[1]+(l[1]-q[1])*k],b=[q[0]+(n[0]-q[0])*k,q[1]+(n[1]-q[1])*k];i?c.lineTo(...a):c.moveTo(...a);c.quadraticCurveTo(...q,...b);c.lineTo(...n)}c.closePath();shape(f,lw,st)};
export const heart=(x,y,s,on)=>A2(x,y,s,0,()=>{const p=()=>{c.beginPath();c.moveTo(-5,26);c.bezierCurveTo(-58,-8,-30,-46,0,-18);c.bezierCurveTo(30,-46,58,-8,5,26);c.quadraticCurveTo(0,30,-5,26)};p();shape('#fff',14,'#fff');p();shape(on?PINK:'#b9addb',0);if(on){c.beginPath();c.ellipse(-15,-13,7,4.5,-.7,0,TAU);c.fillStyle='rgba(255,255,255,.75)';c.fill()}});
export const band=(y,h,col)=>{const wv=(x,k)=>Math.sin(x*.008+CK.t*1.6+k)*10;for(const[g,f]of[[16,'#fff'],[0,col]]){c.beginPath();for(let x=-40;x<=W+40;x+=20)c.lineTo(x,y+34-x*.0425-g+wv(x,0));for(let x=W+40;x>=-40;x-=20)c.lineTo(x,y+h+34-x*.0425+g+wv(x,2));c.closePath();c.fillStyle=f;c.fill()}};
/* soft toy panel: coloured shadow, thick white rim, scrolling dots */
const dk={};export const darker=(h,k=.62)=>{const key=h+k;if(dk[key])return dk[key];const n=parseInt(h.slice(1),16);return dk[key]=`rgb(${[n>>16,n>>8&255,n&255].map((v,i)=>v*k*(i==2?1.12:1)|0)})`};
export const panel=(x,y,w,h,r,col,{rim=10,drop=14,dots=1,fill=0}={})=>{c.beginPath();c.roundRect(x-rim,y-rim+drop,w+rim*2,h+rim*2,r+rim);c.fillStyle='rgba(40,14,90,.35)';c.fill();c.beginPath();c.roundRect(x-rim,y-rim,w+rim*2,h+rim*2,r+rim);c.fillStyle='#fff';c.fill();c.save();c.beginPath();c.roundRect(x,y,w,h,r);c.clip();c.fillStyle=col;c.fillRect(x,y,w,h);if(dots){c.fillStyle='rgba(255,255,255,.13)';const s=58,o=(CK.t*14)%s;for(let j=-1;j*s*.5<h+s;j++)for(let i=-1;i*s<w+s;i++){c.beginPath();c.arc(x+i*s+(j%2?s/2:0)+o,y+j*s*.5+o*.5,11,0,TAU);c.fill()}}if(fill>0){c.fillStyle='rgba(255,255,255,.55)';c.beginPath();const t=y+h-(h+20)*fill;c.moveTo(x,y+h);for(let i=0;i<=20;i++)c.lineTo(x+w*i/20,t+Math.sin(i*.7+CK.t*9)*9);c.lineTo(x+w,y+h);c.fill()}c.beginPath();c.roundRect(x-20,y+h-12,w+40,60,0);c.fillStyle='rgba(40,14,90,.16)';c.fill();c.restore()};
/* effects */
let parts=[],pops=[],rings=[];export const E={shake:0,flash:0,fc:'#fff',splat:0};
export const burst=(x,y,n,cols,v=600)=>{for(let i=0;i<n;i++){const a=V(TAU),s=V(v*.2,v);parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-v*.3,r:V(7,20),a:V(TAU),va:V(-9,9),c:vpick(cols),l:V(.6,1.2),k:V()<.2?2:V()<.5?1:0})}if(parts.length>420)parts.splice(0,parts.length-420)};
export const confetti=()=>{for(let i=0;i<7;i++)burst(V(150,W-150),V(40,380),24,[PINK,YEL,TEAL,BLUE,GRN,'#fff'],760)};
export const pop=(s,x,y,f=YEL,z=70)=>pops.push({s,x:clamp(x,220,W-220),y:clamp(y,190,H-90),f,z,t:0,r:V(-.08,.08)});
export const ring=(x,y,col='#fff',r=160)=>rings.push({x,y,col,r,t:0});
export const hurt=()=>{E.shake=.45;E.flash=.3;E.fc=RED;S.bad()};
export function fx(dt){for(const p of parts){p.vy+=1500*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.va*dt;p.l-=dt}parts=parts.filter(p=>p.l>0);for(const p of pops)p.t+=dt;pops=pops.filter(p=>p.t<.95);for(const r of rings)r.t+=dt*2.6;rings=rings.filter(r=>r.t<1);E.shake=Math.max(0,E.shake-dt);E.flash=Math.max(0,E.flash-dt);E.splat=Math.max(0,E.splat-dt)}
export function drawFx(){for(const r of rings){c.globalAlpha=1-r.t;circ(r.x,r.y,r.r*(1-(1-r.t)**3),0,22*(1-r.t),r.col)}for(const p of parts){c.globalAlpha=Math.min(1,p.l*3);if(p.k==2)starS(p.x,p.y,p.r*.9,p.c,0);else if(p.k)A2(p.x,p.y,1,p.a,()=>{c.fillStyle=p.c;c.beginPath();c.roundRect(-p.r/2,-p.r/3,p.r,p.r*.6,p.r*.25);c.fill()});else circ(p.x,p.y,p.r/2,p.c,0)}c.globalAlpha=1;for(const p of pops){const s=p.t<.12?p.t/.12*1.25:1+Math.max(0,.2-p.t)*1.2;c.globalAlpha=clamp((.95-p.t)*4,0,1);txt(p.s,p.x,p.y-p.t*50,p.z*s,p.f,{rot:p.r})}c.globalAlpha=1}
export const clearFx=()=>{parts=[];pops=[];rings=[]};
/* ---------- one round ---------- */
export class Round{constructor(def,lv,o={}){Object.assign(this,{def,lv,sp0:o.sp||1,sp:o.sp||1,t:0,dur:(def.dur||45)*(o.len||1),score:0,maxH:def.hearts||0,hearts:def.hearts||0,over:false,combo:0,best:0,hits:0,len:o.len||1})}
 get k(){return this.def.boss?0:clamp(this.t/(this.def.dur||45),0,1)}get left(){return this.dur-this.t}
 add(n,x=0,y=0,z=0,s=1){const o=typeof n=='string'?make(n):n;at(o,x,y,z);o.scale.setScalar(s);play.add(o);return o}
 rm(o){o&&play.remove(o)}
 pt(n,msg,x,y,o={}){this.score+=n;this.combo++;this.best=Math.max(this.best,this.combo);if(msg)pop(msg,x,y,o.col||(n>2?YEL:'#fff'),o.z||(n>2?84:62));if(!o.q)(n>2?S.coin:S.good)();if(this.combo%8==0||n>2)host.react('happy',1)}
 bad(msg,x,y,n=1){this.combo=0;this.hits++;if(this.maxH){this.hearts-=n;if(this.hearts<=0)this.over=true}hurt();pop(msg,x,y,'#ff6b80',100);host.react(V()<.5?'shock':'sad',1.3)}}
export const P2=(o)=>proj(o.position.x,-o.position.y,o.position.z);
