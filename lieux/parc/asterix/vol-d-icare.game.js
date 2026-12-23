// Données du jeu écrites par l'éditeur T2Z (editor/, docs/ARCHITECTURE.md D1-D3) : priorité sur SITE (lieux/<type>/<lieu>/<el>.js).
// Le corps est du JSON strict : à modifier de préférence avec l'éditeur (docker compose up -d, http://127.0.0.1:8787/).
const GAME = {
  "version": 1,
  "site": {
    "car": {
      "len": 2.5,
      "n": 2,
      "seats": 4,
      "restraint": "lapbar",
      "cols": 1,
      "restraintPer": "group",
      "group": 2,
      "look": "ailes"
    },
    "trains": [
      {
        "name": "Train 1",
        "col": "#3a5a8a",
        "col2": "#d0d4da",
        "wear": 15
      },
      {
        "name": "Train 2",
        "col": "#3a5a8a",
        "col2": "#d0d4da",
        "wear": 20
      },
      {
        "name": "Train 3",
        "col": "#3a5a8a",
        "col2": "#d0d4da",
        "wear": 25
      },
      {
        "name": "Train 4",
        "col": "#3a5a8a",
        "col2": "#d0d4da",
        "wear": 30
      },
      {
        "name": "Train 5",
        "col": "#3a5a8a",
        "col2": "#d0d4da",
        "wear": 35
      }
    ],
    "track": {
      "spine": "#9a2d28",
      "rail": "#9a2d28",
      "support": "#cfc6ac"
    }
  }
};
