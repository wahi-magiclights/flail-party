import {build} from 'esbuild';import fs from 'fs';
const w=await build({entryPoints:['worker.js'],bundle:true,minify:true,format:'iife',write:false});
const m=await build({entryPoints:['main.js'],bundle:true,minify:true,format:'iife',write:false,define:{WORKER_SRC:JSON.stringify(w.outputFiles[0].text)},logLevel:'warning',charset:'utf8'});
const ft=f=>fs.readFileSync('node_modules/@fontsource/'+f).toString('base64');
const js=m.outputFiles[0].text.replace(/<\/script/gi,'<\\/script');
const qr=(await build({stdin:{contents:fs.readFileSync('node_modules/qrcode-generator/qrcode.js','utf8')},minifyWhitespace:true,minifySyntax:true,write:false})).outputFiles[0].text;
fs.mkdirSync('dist',{recursive:true});fs.writeFileSync('dist/index.html',fs.readFileSync('shell.html','utf8').replace('__FONT__',()=>ft('titan-one/files/titan-one-latin-400-normal.woff2')).replace('__FONT2__',()=>ft('fredoka/files/fredoka-latin-700-normal.woff2')).replace('__QR__',()=>qr).replace('__JS__',()=>js));console.log((js.length/1e6).toFixed(2)+' MB');
