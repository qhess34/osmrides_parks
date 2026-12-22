// Données du jeu écrites par l'éditeur T2Z (editor/, docs/ARCHITECTURE.md D1-D3) : priorité sur SITE (lieux/<type>/<lieu>/<el>.js).
// Le corps est du JSON strict : à modifier de préférence avec l'éditeur (docker compose up -d, http://127.0.0.1:8787/).
const GAME = {
  "barriers": {
    "entry": {
      "x": 19.5,
      "z": 34.68,
      "a": {
        "ang": 49.5,
        "len": 1.96
      },
      "b": {
        "ang": 132.4,
        "len": 1.77
      }
    },
    "fork:boucle nord:fork1": {
      "x": -2.16,
      "z": 57.76,
      "a": {
        "ang": -29.7,
        "len": 2.24
      },
      "b": {
        "ang": -156.2,
        "len": 2.2
      }
    }
  },
  "controlRooms": [
    {
      "id": "poste",
      "x": 3.62,
      "z": 15.6,
      "angle": 88.2,
      "w": 2.88,
      "d": 1.21,
      "main": true
    }
  ],
  "boardAreas": [
    {
      "id": "quai",
      "pts": [
        [
          -0.93,
          16.84
        ],
        [
          -1.61,
          -0.99
        ],
        [
          -3.56,
          -0.92
        ],
        [
          -3.06,
          6.36
        ],
        [
          -2.89,
          16.88
        ]
      ]
    }
  ],
  "board": {
    "depth": 0.86
  },
  "labels": {
    "c1": {
      "t": "Grande descente",
      "x": 38.74,
      "z": 106.76
    },
    "c2": {
      "t": "Virage à 180°",
      "x": 14.74,
      "z": 134.76
    },
    "c3": {
      "t": "Butterfly",
      "x": 27.74,
      "z": 76.76
    },
    "c4": {
      "t": "Loop",
      "x": 66.74,
      "z": 68.76
    },
    "c5": {
      "t": "Batwing",
      "x": 60.74,
      "z": 28.76
    },
    "c6": {
      "t": "Double Corkscrew",
      "x": 3.74,
      "z": 98.76
    },
    "c8": {
      "t": "Entrée",
      "x": 27.74,
      "z": 28.76
    },
    "c9": {
      "t": "File d'attente",
      "x": -13.26,
      "z": 42.76
    },
    "c10": {
      "t": "Sortie",
      "x": 9.74,
      "z": 21.76
    }
  },
  "site": {
    "view": {
      "x": 25.74,
      "z": 58.76,
      "w": 200,
      "h": 190,
      "bounds": [
        -89.26,
        120.74,
        -53.24,
        176.76
      ]
    }
  }
};
