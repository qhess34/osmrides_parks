// Données du jeu écrites par l'éditeur T2Z (editor/, docs/ARCHITECTURE.md D1-D3) : priorité sur SITE (lieux/<type>/<lieu>/<el>.js).
// Le corps est du JSON strict : à modifier de préférence avec l'éditeur (docker compose up -d, http://127.0.0.1:8787/).
const GAME = {
  "version": 1,
  "look": {
    "rail": "wood"
  },
  "site": {
    "water": {
      "station": "arret",
      "stationBelt": "roues",
      "brake": "roues",
      "boats": 9,
      "boat": {
        "shape": "buche",
        "look": "large",
        "len": 5.7,
        "width": 2.5,
        "seats": 20,
        "cols": 4,
        "col": "#b5532e"
      },
      "channel": 3.4,
      "current": 2,
      "belt": 1.2,
      "belts": {
        "0": "planches"
      }
    }
  }
};
