'use strict';
/* Romus et Rapidus : configuration générée par l'éditeur OSMrides (création depuis OSM, 2026-12-30), puis complétée.
   Lu dans OSM (relu à chaque chargement depuis romus-et-rapidus.data.js) : parcours, gare, lift, plateau tournant (w1165135987, disque de 9,1 m de rayon), bâtiment au centre, file d'attente, sortie.
   Propriétaire (30/12) : 25 bouées de 9 places ; plateau tournant qui entraîne les bouées, chargement en mouvement lent ; lift en planches de bois ; aspect des bouées d'après sa photo.
   ESTIMÉS : diamètre des bouées (3 m), largeur d'eau, poutre de guidage en bois (vue sur la photo, place inconnue), vitesses, hauteurs (aucun « ele » : 5 m entre le pied et le haut du lift), limites, cadrage, caméras.
   Tout se règle ensuite dans l'éditeur (Modifier) ; ce qui a un équivalent OSM se corrige dans OSM. */
const SITE={
 "id": "romus-et-rapidus",
 "title": "Romus et Rapidus",
 "kind": "bouee",
 "trackName": "Voie",
 "stationPoly": OSM.polys.station,
 "stationAt": [
  10.5,
  4.4,
  8
 ],
 "fade": [
  [
   10.5,
   4.4,
   8
  ]
 ],
 "queue": {
  "entry0": OSM.paths.queue[0],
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
   3.9,
   14.4
  ],
  "chainRev": [
   3.9,
   14.4
  ],
  "trackRev": [
   86.2,
   -62.3
  ],
  "brakeFix": [
   3.9,
   14.4
  ],
  "brakeRev": [
   3.9,
   14.4
  ],
  "trainRev": [
   10.5,
   4.4
  ],
  "rearm": [
   10.5,
   4.4
  ]
 },
 "view": {
  "x": 51.4,
  "z": -54.8,
  "w": 144.4,
  "h": 181.4,
  "bounds": [
   -60.8,
   163.6,
   -185.5,
   75.9
  ]
 },
 "cams": {
  "gare": {
   "label": "Gare",
   "x": 10.5,
   "z": 4.4,
   "s": 14
  },
  "file": {
   "label": "File",
   "x": 49.1,
   "z": -23.9,
   "s": 12
  }
 },
 "extensions": [
  "aquatique"
 ],
 "water": {
  "boat": {
   "shape": "bouee",
   "len": 3,
   "width": 3,
   "seats": 9
  },
  "boats": 25,
  "belts": { "0": "planches" },
  "channel": 4,
  "guide": "bois"
 }
};
