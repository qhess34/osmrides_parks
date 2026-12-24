'use strict';
/* La Revanche des Pirates : configuration générée par l'éditeur OSMrides (création depuis OSM, 2026-12-24).
   Lu dans OSM (relu à chaque chargement depuis revanche-des-pirates.data.js) : parcours, montées et descentes, bâtiment de la gare, file d'attente, sortie.
   Défauts : bateaux (9 et 20 places : propriétaire, revanche-des-pirates.game.js), taille, vitesses et hauteurs ESTIMÉS ; limites, cadrage et caméras ESTIMÉS.
   Tout se règle ensuite dans l'éditeur (Modifier) ; ce qui a un équivalent OSM se corrige dans OSM. */
const SITE={
 "id": "revanche-des-pirates",
 "title": "La Revanche des Pirates",
 "kind": "buche",
 "trackName": "Voie",
 "stationPoly": OSM.polys.station,
 "stationAt": [
  4.6,
  -0.4,
  8
 ],
 "fade": [
  [
   4.6,
   -0.4,
   8
  ]
 ],
 "queue": {
  "entry0": OSM.paths.queue2[0],
  "ways": [OSM.paths.queue,OSM.paths.queue2,OSM.paths.queue3],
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
    OSM.paths.queue2[0]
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
   3,
   0.5
  ],
  "chainRev": [
   3,
   0.5
  ],
  "trackRev": [
   39.8,
   -81.7
  ],
  "brakeFix": [
   3,
   0.5
  ],
  "brakeRev": [
   3,
   0.5
  ],
  "trainRev": [
   4.6,
   -0.4
  ],
  "rearm": [
   4.6,
   -0.4
  ]
 },
 "view": {
  "x": 34.5,
  "z": -28.2,
  "w": 159.4,
  "h": 148.3,
  "bounds": [
   -85.2,
   154.2,
   -142.3,
   85.9
  ]
 },
 "cams": {
  "gare": {
   "label": "Gare",
   "x": 4.6,
   "z": -0.4,
   "s": 14
  },
  "file": {
   "label": "File",
   "x": 24.8,
   "z": -2.4,
   "s": 12
  }
 },
 "extensions": [
  "aquatique"
 ],
 "water": {
  "boat": {
   "shape": "buche"
  },
  "boats": 13
 }
};
