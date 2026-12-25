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
 "paths": [OSM.paths.exit],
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
   "look": "menhir",
   "len": 4,
   "seats": 5,
   "rows": [3, 2]
  },
  "boats": 30
 }
};
