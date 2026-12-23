'use strict';
/* Menhir Express : configuration générée par l'éditeur OSMrides (création depuis OSM, 2026-12-23).
   Lu dans OSM (relu à chaque chargement depuis menhir-express.data.js) : parcours, montées et descentes, bâtiment de la gare, file d'attente, sortie.
   Bateaux : 30, 5 places au plus (propriétaire, 23/12) ; longueur (4 m) et coque d'après sa photo, ESTIMÉES ; vitesses et hauteurs ESTIMÉES ; limites, cadrage et caméras ESTIMÉS.
   Tout se règle ensuite dans l'éditeur (Modifier) ; ce qui a un équivalent OSM se corrige dans OSM. */
const SITE={
 "id": "menhir-express",
 "title": "Menhir Express",
 "kind": "buche",
 "trackName": "Voie",
 "goal": 100,
 "stationPoly": OSM.polys.station,
 "stationAt": [
  -15.2,
  0.5,
  8
 ],
 "fade": [
  [
   -15.2,
   0.5,
   8
  ]
 ],
 "queue": {
  "entry0": OSM.paths.queue[0],
  "ways": [OSM.paths.queue,OSM.paths.queue2],
  "parts": [
   {
    "pts": OSM.paths.queue
   }
  ]
 },
 "board": {
  "via": [
   OSM.paths.queue[OSM.paths.queue.length-1]
  ],
  "walk": 3.5
 },
 "approach": [
  {
   "w": 1,
   "pts": [
    OSM.paths.queue[0]
   ]
  }
 ],
 "exit": {
  "door": OSM.paths.exit[0],
  "path": OSM.paths.exit
 },
 "paths": [],
 "jobsites": {
  "liftFix": [
   -12.8,
   1.2
  ],
  "chainRev": [
   -12.8,
   1.2
  ],
  "trackRev": [
   -78.1,
   63.9
  ],
  "brakeFix": [
   -12.8,
   1.2
  ],
  "brakeRev": [
   -12.8,
   1.2
  ],
  "trainRev": [
   -15.2,
   0.5
  ],
  "rearm": [
   -15.2,
   0.5
  ]
 },
 "view": {
  "x": -32.2,
  "z": 30.3,
  "w": 209.9,
  "h": 152.7,
  "bounds": [
   -177.2,
   112.7,
   -86,
   146.6
  ]
 },
 "cams": {
  "gare": {
   "label": "Gare",
   "x": -15.2,
   "z": 0.5,
   "s": 14
  },
  "file": {
   "label": "File",
   "x": 19.7,
   "z": 14.2,
   "s": 12
  }
 },
 "extensions": [
  "aquatique"
 ],
 "water": {
  "boat": {
   "shape": "buche",
   "len": 4,
   "seats": 5,
   "rows": [3, 2]
  },
  "boats": 30
 },
 "draw": { "bateau": bateauMenhir }
};
// Bateau vu du ciel, d'après la photo du propriétaire (23/12) : menhir couché en pierre claire sur un radeau de rondins, cordages, dossiers gris. Repère du bateau : x vers l'avant, mètres.
function bateauMenhir(ctx,b){
  const l=b.len/2,w=b.width/2,rond=(x0,x1,y)=>{ctx.beginPath();ctx.ellipse((x0+x1)/2,0,(x1-x0)/2,y,0,0,7);};
  ctx.fillStyle='#5f412c';ctx.fillRect(-l,-w*.82,l*1.78,w*1.64); // radeau
  ctx.strokeStyle='#3d291b';ctx.lineWidth=.05;ctx.beginPath();for(const y of [-.5,0,.5]){ctx.moveTo(-l,y*w);ctx.lineTo(l*.78,y*w);}ctx.stroke();
  ctx.fillStyle='#74513a';for(const x of [-l,l*.68])ctx.fillRect(x,-w*.95,.17,w*1.9); // rondins en travers
  ctx.beginPath();ctx.moveTo(l,0);ctx.bezierCurveTo(l*.86,-w*.5,l*.5,-w,-l*.1,-w);ctx.bezierCurveTo(-l*.6,-w,-l*.92,-w*.85,-l*.92,0); // coque
  ctx.bezierCurveTo(-l*.92,w*.85,-l*.6,w,-l*.1,w);ctx.bezierCurveTo(l*.5,w,l*.86,w*.5,l,0);ctx.closePath();
  ctx.fillStyle='#aea697';ctx.fill();ctx.strokeStyle='#6f685b';ctx.lineWidth=.07;ctx.stroke();
  ctx.fillStyle='rgba(120,110,94,.45)';for(let i=0;i<14;i++){const a=i*2.4,r=.86;ctx.beginPath();ctx.arc(Math.cos(a)*l*.8*r-.05*l,Math.sin(a)*w*r,.04+.03*(i%3),0,7);ctx.fill();} // pierre usée
  ctx.strokeStyle='#7f6f52';ctx.lineWidth=.09;for(const x of [.66,.74,-.84]){const y=w*(x>0?.62:.55);ctx.beginPath();ctx.moveTo(l*x-.05,-y);ctx.quadraticCurveTo(l*x+.1,0,l*x-.05,y);ctx.stroke();} // cordages
  rond(-l*.8,l*.6,w*.68);ctx.fillStyle='#38332c';ctx.fill();ctx.strokeStyle='#857e70';ctx.lineWidth=.06;ctx.stroke(); // intérieur
  ctx.fillStyle='#7f868c';for(const x of b.separations)ctx.fillRect(x-.07,-w*.62,.14,w*1.24); // séparation grise : 3 devant, 2 derrière (propriétaire, 23/12)
  ctx.strokeStyle='#5d6873';ctx.lineWidth=.14;ctx.lineCap='round';ctx.beginPath();ctx.ellipse(-l*.1,0,l*.68,w*.66,0,-.75,.75);ctx.stroke(); // boudin avant
  ctx.beginPath();ctx.ellipse(-l*.1,0,l*.68,w*.66,0,Math.PI-.6,Math.PI+.6);ctx.stroke(); // dossier arrière
}
