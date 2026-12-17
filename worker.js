import {makeTracker} from './tracker.js';let T,cfg,sw=0;
onmessage=async e=>{const d=e.data;try{if(d.init){cfg=d.init;const n=await makeTracker(cfg,p=>postMessage({progress:p}));T?.close();T=n;postMessage({ready:n.mode})}
 else if(T){const t0=performance.now(),o=T.run(d.img,d.w,d.h,d.t);postMessage({res:o,img:d.img,w:d.w,h:d.h,ms:performance.now()-t0},[d.img,...(o.mask?[o.mask.buffer]:[])]);if(T.needCPU()&&!sw){sw=1;const n=await makeTracker({...cfg,cpu:1});T.close();T=n;postMessage({mode:n.mode})}}}
 catch(x){postMessage({error:String(x&&x.message||x),init:!!d.init})}};
