import {chromium} from 'playwright';import fs from 'fs';
export const CH=fs.readdirSync('/opt/pw-browsers/chromium-1243').map(d=>`/opt/pw-browsers/chromium-1243/${d}/chrome`).find(f=>fs.existsSync(f));
export async function open(){const b=await chromium.launch({executablePath:CH,args:['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1600,height:900}});
 p.on('pageerror',e=>console.log('PAGEERR',e.message,(e.stack||'').split('\n').slice(1,4).join('|').slice(0,400)));p.on('console',m=>m.type()=='error'&&console.log('ERR',m.text().slice(0,300)));
 await p.addInitScript(()=>{window.FP_TEST=1});await p.goto('file:///home/claude/fp/dist/index.html');await p.waitForFunction(()=>window.FP);await p.evaluate(fs.readFileSync('simpage.js','utf8'));return{b,p}}
