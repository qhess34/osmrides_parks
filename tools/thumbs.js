#!/usr/bin/env node
/* Vignettes de l'écran de choix (img/accueil/<site>.jpg, 630x360) : NODE_PATH=$(npm root -g) node tools/thumbs.js [ids] ; `lieu` = plan du parc (img/accueil/lieu-asterix.jpg) — ajouter l'id de la nouvelle attraction à la liste. */
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();
for(const s of process.argv.length>2?process.argv.slice(2):['zeus','hourra','oziris','goudurix','menhir-express','vol-d-icare','revanche-des-pirates','romus-et-rapidus','pegase-express','lieu']){
 if(s==='lieu'){const p=await b.newPage({viewport:{width:1000,height:640},deviceScaleFactor:1});await p.goto('file://'+require('path').resolve(__dirname,'..')+'/plan.html?type=parc&lieu=asterix');await p.waitForTimeout(500);
  await p.evaluate(()=>{ctx.fillText=ctx.strokeText=()=>{};ctx.roundRect=()=>{};const v=document.getElementById('view');v.style.cssText+=';position:fixed;left:0;top:0;width:630px;height:360px;z-index:99';for(const e of v.children)if(e!==cv)e.style.display='none';resize();cam={x:EMP.x,z:EMP.z,s:Math.min(W/EMP.w,H/EMP.h)};draw();});await p.waitForTimeout(400);
  await p.screenshot({path:require('path').resolve(__dirname,'..')+'/img/accueil/lieu-asterix.jpg',type:'jpeg',quality:72,clip:{x:0,y:0,width:630,height:360}});await p.close();continue;}
 const p=await b.newPage({viewport:{width:1000,height:640},deviceScaleFactor:1});
 await p.addInitScript(()=>{try{localStorage.setItem('t2z.syn','0')}catch(e){}});
 await p.goto('file://'+require('path').resolve(__dirname,'..')+'/jeu.html?type=parc&lieu=asterix&el='+s+'&mode=sandbox'+(process.env.MOTEUR?'&moteur='+process.env.MOTEUR:''));await p.waitForFunction(() => typeof act === 'function' && (act('help'), true));await p.click('[data-act=closeHelp]');
 await p.addStyleTag({content:'#cams,#hint,#fsBar{display:none!important}'});
 await p.evaluate(()=>{act('speed',0);G.roofOff=true;boothLabelAt=()=>null; /* toits ouverts, sans étiquette : on voit la gare et les véhicules */ setCam(CAMS.gare?'gare':'vue');for(let i=0;i<40;i++)render(.05);});
 const v=await p.locator('#view').boundingBox();
 await p.screenshot({path:require('path').resolve(__dirname,'..')+`/img/accueil/${s}.jpg`,type:'jpeg',quality:72,clip:{x:v.x,y:v.y,width:Math.min(v.width,640),height:360}});
 await p.close();}
await b.close()})();
