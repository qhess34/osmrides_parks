'use strict';
/* Vol d'Icare : configuration générée par l'éditeur OSMrides (création depuis OSM, 2026-12-23).
   Lu dans OSM (relu à chaque chargement depuis vol-d-icare.data.js) : circuit et gare (6 m de gare), bâtiment de la gare, file d'attente, sortie, 2 voies de garage (pont transbordeur sur le rail moving, entre la gare et le lift), rail mobile du circuit (roller_coaster:track=moving : positions à régler dans l'éditeur).
   Défauts : type : choisi dans l'éditeur ; wagons : 3 de 1.5 m, 2 places (ESTIMÉ) ; un seul train (ESTIMÉ) ; physique, quai, objectif, caméra : défauts (ESTIMÉS) ; limites de la carte, cadrage et caméras (gare, file, lift, sommet, pied de la première descente) : positions lues sur le circuit, marges et zooms ESTIMÉS (à régler dans l'éditeur, Vue, limites et caméras) ; pont transbordeur : durée de déplacement et vitesses de manœuvre estimées, un train par voie.
   Tout se règle ensuite dans l'éditeur (Modifier) ; ce qui a un équivalent OSM se corrige dans OSM. */
const SITE={
 "id": "vol-d-icare",
 "title": "Vol d'Icare",
 "kind": "steel",
 "trackName": "Voie",
 "goal": 100,
 "car": {
  "len": 1.5,
  "n": 3,
  "seats": 2
 },
 "trains": [
  {
   "name": "Train 1",
   "col": "#3a5a8a",
   "col2": "#d0d4da",
   "wear": 20
  }
 ],
 "stopBack": 0.5,
 "phys": {
  "roll": 0.08,
  "drag": 0.001,
  "vmin": 3
 },
 "plat": {
  "load": 5,
  "exit": 3,
  "back": 0.5,
  "front": 1.5
 },
 "catwalks": false,
 "stationPoly": OSM.polys.station,
 "stationAt": [
  2.5,
  -0.7,
  8
 ],
 "fade": [
  [
   2.5,
   -0.7,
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
   18.3,
   26
  ],
  "chainRev": [
   18.3,
   26
  ],
  "trackRev": [
   4.5,
   17.1
  ],
  "brakeFix": [
   -7,
   0.2
  ],
  "brakeRev": [
   -7,
   0.2
  ],
  "trainRev": [
   2.5,
   -0.7
  ],
  "rearm": [
   2.5,
   -0.7
  ]
 },
 "view": {
  "x": -7.2,
  "z": 10.9,
  "w": 94.1,
  "h": 85.8,
  "bounds": [
   -94.2,
   79.9,
   -72,
   93.8
  ]
 },
 "cams": {
  "gare": {
   "label": "Gare",
   "x": 2.5,
   "z": -0.7,
   "s": 14
  },
  "file": {
   "label": "File",
   "x": -3.1,
   "z": -10.8,
   "s": 12
  },
  "lift": {
   "label": "Lift",
   "x": 19.3,
   "z": 14.1,
   "s": 8
  },
  "descente": {
   "label": "Descente",
   "x": -4,
   "z": 0,
   "s": 7
  }
 },
 "yard": {
  "at": "pont",
  "device": "traverser",
  "single": true,
  "side": -1,
  "laneGap": 0.04,
  "devName": "Pont transbordeur",
  "devLabel": "le pont transbordeur",
  "lanes": [
   {
    "name": "Voie 1",
    "d": 2.81,
    "len": 5.3,
    "cap": 1
   },
   {
    "name": "Voie 2",
    "d": 4.81,
    "len": 5.2,
    "cap": 1
   }
  ]
 }
};
