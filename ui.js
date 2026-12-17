// 2D overlay: text, buttons, effects. Plus the round object every game uses
import {W,H,INK,PINK,YEL,TEAL,BLUE,GRN,ORG,RED,PUR,TAU,V,vpick,clamp,hyp,S,B} from './core.js';
import {at,play,host,proj} from './gfx.js';import {make} from './kit.js';
export let c;export const setC=x=>{const o=c;c=x;return o};export const withC=(x,f)=>{const o=setC(x);try{f()}finally{setC(o)}};
export const FXV={flip:false,lift:0};
const F='Lilita,"Arial Black",sans-serif';
export function txt(s,x,y,z,f='#fff',{al='center',rot=0,st=INK,w=.2,max=0}={}){if(FXV.lift&&y>H-180)y-=FXV.lift;c.save();c.translate(x,y);if(FXV.flip){c.scale(-1,1);if(al!='center')al=al=='left'?'right':'left'}c.rotate(rot);c.font=`${z}px ${F}`;if(max){const m=c.measureText(s).width;if(m>max){z*=max/m;c.font=`${z}px ${F}`}}c.textAlign=al;c.textBaseline='middle';c.lineJoin='round';if(st){c.strokeStyle=st;c.lineWidth=z*w;c.strokeText(s,0,0)}c.fillStyle=f;c.fillText(s,0,0);c.restore();return z}
export function wrap(s,x,y,z,max,f='#fff',o={}){c.font=`${z}px ${F}`;const L=[];let l='';for(const w of s.split(' ')){const t=l?l+' '+w:w;if(c.measureText(t).width>max&&l){L.push(l);l=w}else l=t}L.push(l);const lh=z*1.12;L.forEach((q,i)=>txt(q,x,y+(i-(L.length-1)/2)*lh,z,f,o));return L.length*lh}
export const shape=(f,lw=7,st=INK)=>{if(f){c.fillStyle=f;c.fill()}if(lw){c.strokeStyle=st;c.lineWidth=lw;c.lineJoin=c.lineCap='round';c.stroke()}};
export const circ=(x,y,r,f,lw,st)=>{c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);shape(f,lw,st)};
export const rr=(x,y,w,h,r,f,lw,st)=>{c.beginPath();c.roundRect(x,y,Math.max(0,w),h,r);shape(f,lw,st)};
export const bar=(x,y,w,h,q,col)=>{if(FXV.lift&&y>H-180)y-=FXV.lift;rr(x,y,w,h,h/2,'#fff',6);if(q>.02)rr(x,y,Math.max(h,w*clamp(q,0,1)),h,h/2,col,0);rr(x,y,w,h,h/2,0,6)};
export const A2=(x,y,s,rot,fn)=>{c.save();c.translate(x,y);c.rotate(rot||0);c.scale(s,s);fn();c.restore()};
export const starS=(x,y,r,f,lw=6)=>{c.beginPath();for(let i=0;i<10;i++){const q=i/10*TAU-Math.PI/2,k=i%2?r*.46:r;c.lineTo(x+Math.cos(q)*k,y+Math.sin(q)*k)}c.closePath();shape(f,lw)};
export const heart=(x,y,s,on)=>A2(x,y,s,0,()=>{c.beginPath();c.moveTo(0,30);c.bezierCurveTo(-50,-5,-28,-42,0,-16);c.bezierCurveTo(28,-42,50,-5,0,30);shape(on?PINK:'#6b5a92',7)});
export const band=(y,h,col)=>{c.beginPath();c.moveTo(-20,y+34);c.lineTo(W+20,y-34);c.lineTo(W+20,y+h-34);c.lineTo(-20,y+h+34);c.closePath();shape(col,12)};
/* effects */
let parts=[],pops=[],rings=[];export const E={shake:0,flash:0,fc:'#fff',splat:0};
export const burst=(x,y,n,cols,v=600)=>{for(let i=0;i<n;i++){const a=V(TAU),s=V(v*.2,v);parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-v*.3,r:V(7,20),a:V(TAU),va:V(-9,9),c:vpick(cols),l:V(.6,1.2),k:V()<.2?2:V()<.5?1:0})}if(parts.length>420)parts.splice(0,parts.length-420)};
export const confetti=()=>{for(let i=0;i<7;i++)burst(V(150,W-150),V(40,380),24,[PINK,YEL,TEAL,BLUE,GRN,'#fff'],760)};
export const pop=(s,x,y,f=YEL,z=70)=>pops.push({s,x:clamp(x,220,W-220),y:clamp(y,190,H-90),f,z,t:0,r:V(-.08,.08)});
export const ring=(x,y,col='#fff',r=160)=>rings.push({x,y,col,r,t:0});
export const hurt=()=>{E.shake=.45;E.flash=.3;E.fc=RED;S.bad()};
export function fx(dt){for(const p of parts){p.vy+=1500*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.va*dt;p.l-=dt}parts=parts.filter(p=>p.l>0);for(const p of pops)p.t+=dt;pops=pops.filter(p=>p.t<.95);for(const r of rings)r.t+=dt*2.6;rings=rings.filter(r=>r.t<1);E.shake=Math.max(0,E.shake-dt);E.flash=Math.max(0,E.flash-dt);E.splat=Math.max(0,E.splat-dt)}
export function drawFx(){for(const r of rings){c.globalAlpha=1-r.t;circ(r.x,r.y,r.r*(1-(1-r.t)**3),0,22*(1-r.t),r.col)}for(const p of parts){c.globalAlpha=Math.min(1,p.l*3);if(p.k==2)starS(p.x,p.y,p.r*.9,p.c,0);else if(p.k)A2(p.x,p.y,1,p.a,()=>{c.fillStyle=p.c;c.fillRect(-p.r/2,-p.r/3,p.r,p.r*.66)});else circ(p.x,p.y,p.r/2,p.c,0)}c.globalAlpha=1;for(const p of pops){const s=p.t<.12?p.t/.12*1.25:1+Math.max(0,.2-p.t)*1.2;c.globalAlpha=clamp((.95-p.t)*4,0,1);txt(p.s,p.x,p.y-p.t*50,p.z*s,p.f,{rot:p.r})}c.globalAlpha=1}
export const clearFx=()=>{parts=[];pops=[];rings=[]};
/* ---------- one round ---------- */
export class Round{constructor(def,lv,o={}){Object.assign(this,{def,lv,sp0:o.sp||1,sp:o.sp||1,t:0,dur:(def.dur||45)*(o.len||1),score:0,maxH:def.hearts||0,hearts:def.hearts||0,over:false,combo:0,best:0,hits:0,len:o.len||1})}
 get k(){return this.def.boss?0:clamp(this.t/(this.def.dur||45),0,1)}get left(){return this.dur-this.t}
 add(n,x=0,y=0,z=0,s=1){const o=typeof n=='string'?make(n):n;at(o,x,y,z);o.scale.setScalar(s);play.add(o);return o}
 rm(o){o&&play.remove(o)}
 pt(n,msg,x,y,o={}){this.score+=n;this.combo++;this.best=Math.max(this.best,this.combo);if(msg)pop(msg,x,y,o.col||(n>2?YEL:'#fff'),o.z||(n>2?84:62));if(!o.q)(n>2?S.coin:S.good)();if(this.combo%8==0||n>2)host.react('happy',1)}
 bad(msg,x,y,n=1){this.combo=0;this.hits++;if(this.maxH){this.hearts-=n;if(this.hearts<=0)this.over=true}hurt();pop(msg,x,y,'#ff6b80',100);host.react(V()<.5?'shock':'sad',1.3)}}
export const P2=(o)=>proj(o.position.x,-o.position.y,o.position.z);
