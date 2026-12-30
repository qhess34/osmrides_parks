'use strict';
/* Pégase Express : configuration de l'attraction (base générée par l'éditeur OSMrides depuis OSM, 2026-12-30). Caractéristiques, sources, estimations : docs/pegase-express-notes.md.
   Lu dans OSM : circuit à rebroussement (deux impasses, deux aiguillages, deux lifts), gare, file, sortie, rail mobile. Propriétaire (30/12) : 4 trains de 10 wagons de 2 places,
   aiguillages rotatifs. ESTIMÉS : longueur et largeur d'un wagon, teintes (d'après photo), physique, quais, poste. Écartement des rails : 0,80 m (propriétaire 30/12) ; wagon réduit avec lui
   à 1,10 × 1,00 m (ESTIMÉ : deux places côte à côte), train de 11 m : l'escalier de sortie d'OSM passe derrière le train, hors de la zone d'attente.
   Garage : pont transbordeur à rail unique entre la gare et le lift (rail moving w1597045151), 4 voies maintenance d'OSM. */
const SITE={
  stairsOut: false, // escaliers de la file laissés où OSM les place, dans la gare (jamais reportés contre son mur)
 "id": "pegase-express",
 "title": "Pégase Express",
 "kind": "steel",
 "trackName": "Voie tubulaire",
 "track": { "spine": "#3f8f93", "rail": "#5aa9ab", "support": "#2f5f9a", "gauge": 0.8 },
 "car": { "len": 1.1, "n": 10, "seats": 2, "cols": 2, "restraint": "lapbar", "restraintPer": "row", "look": "nez-ailes" },
 "trains": [
  { "name": "Train 1", "col": "#2b5c9e", "col2": "#c9d3dc", "wear": 15 },
  { "name": "Train 2", "col": "#2b5c9e", "col2": "#c9d3dc", "wear": 22 },
  { "name": "Train 3", "col": "#2b5c9e", "col2": "#c9d3dc", "wear": 30 },
  { "name": "Train 4", "col": "#2b5c9e", "col2": "#c9d3dc", "wear": 38 }
 ],
 "phys": {
  "roll": 0.16,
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
  -6,
  7.2,
  8
 ],
 "fade": [
  [
   -6,
   7.2,
   8
  ]
 ],
 "queue": {
  "entry0": OSM.paths.queue[0],
  "ways": [OSM.paths.queue],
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
 "paths": [
  OSM.paths.exit
 ],
 "jobsites": {
  "liftFix": [
   17.1,
   -45.6
  ],
  "chainRev": [
   17.1,
   -45.6
  ],
  "trackRev": [
   -39,
   -243.1
  ],
  "brakeFix": [
   2,
   -13.4
  ],
  "brakeRev": [
   2,
   -13.4
  ],
  "trainRev": [
   -6,
   7.2
  ],
  "rearm": [
   -6,
   7.2
  ]
 },
 "view": {
  "x": -23.3,
  "z": -105.2,
  "w": 127.2,
  "h": 341.2,
  "bounds": [
   -126.9,
   80.3,
   -315.8,
   105.4
  ]
 },
 "cams": {
  "gare": {
   "label": "Gare",
   "x": -6,
   "z": 7.2,
   "s": 14
  },
  "file": {
   "label": "File",
   "x": -7.8,
   "z": -46.7,
   "s": 12
  },
  "lift": {
   "label": "Lift",
   "x": 18.4,
   "z": -15.7,
   "s": 8
  },
  "descente": {
   "label": "Descente",
   "x": -34.2,
   "z": -219.7,
   "s": 7
  }
 },
 "yard": {
  "at": "pont",
  "device": "traverser",
  "single": true,
  "side": 1,
  "laneGap": 0.41,
  "devName": "Pont transbordeur",
  "devLabel": "le pont transbordeur",
  "lanes": [
   {
    "name": "Voie 1",
    "d": 4.52,
    "len": 16.71,
    "cap": 1
   },
   {
    "name": "Voie 2",
    "d": 6.88,
    "len": 16.72,
    "cap": 1
   },
   {
    "name": "Voie 3",
    "d": 9.38,
    "len": 16.81,
    "cap": 1
   },
   {
    "name": "Voie 4",
    "d": 11.88,
    "len": 16.91,
    "cap": 1
   }
  ]
 }
};
