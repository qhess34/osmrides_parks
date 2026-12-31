// Données du jeu écrites par l'éditeur T2Z (editor/, docs/ARCHITECTURE.md D1-D3) : priorité sur SITE (lieux/<type>/<lieu>/<el>.js).
// Le corps est du JSON strict : à modifier de préférence avec l'éditeur (docker compose up -d, http://127.0.0.1:8787/).
const GAME = {
  "version": 1,
  "look": {
    "rail": "wood"
  },
  "site": {
    "water": {
      "atelier": {
        "x": -21.31,
        "z": 7.03,
        "angle": 178.34,
        "w": 10.54,
        "d": 5.17,
        "places": 6
      },
      "boat": {
        "shape": "buche",
        "look": "menhir",
        "len": 4,
        "width": 1.3,
        "seats": 5,
        "rows": [
          3,
          2
        ]
      }
    }
  },
  "barriers": {
    "b1": {
      "x": -4.63,
      "z": -4.6,
      "ang": -17.2,
      "len": 1.19,
      "oa": -98.6
    },
    "b2": {
      "x": -9.63,
      "z": -5.26,
      "ang": 176.8,
      "len": 1.22,
      "oa": 86.6
    }
  },
  "decors": [
    {
      "id": "d1",
      "src": "img/decors/menhir-portique.svg",
      "x": 22.14,
      "z": 13.3,
      "w": 6.4,
      "h": 6.4,
      "angle": 90,
      "haut": 8
    }
  ]
};
