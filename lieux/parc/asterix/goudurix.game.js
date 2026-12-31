// Données du jeu écrites par l'éditeur T2Z (editor/, docs/ARCHITECTURE.md D1-D3) : priorité sur SITE (lieux/<type>/<lieu>/<el>.js).
// Le corps est du JSON strict : à modifier de préférence avec l'éditeur (docker compose up -d, http://127.0.0.1:8787/).
const GAME = {
  "barriers": {
    "entry": {
      "x": 18.76,
      "z": 27.92,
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
      "x": -2.9,
      "z": 51,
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
      "x": 2.88,
      "z": 8.84,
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
          -1.67,
          10.08
        ],
        [
          -2.35,
          -7.75
        ],
        [
          -4.3,
          -7.68
        ],
        [
          -3.8,
          -0.4
        ],
        [
          -3.63,
          10.12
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
      "x": 38,
      "z": 100
    },
    "c2": {
      "t": "Virage à 180°",
      "x": 14,
      "z": 128
    },
    "c3": {
      "t": "Butterfly",
      "x": 27,
      "z": 70
    },
    "c4": {
      "t": "Loop",
      "x": 66,
      "z": 62
    },
    "c5": {
      "t": "Batwing",
      "x": 60,
      "z": 22
    },
    "c6": {
      "t": "Double Corkscrew",
      "x": 3,
      "z": 92
    },
    "c8": {
      "t": "Entrée",
      "x": 27,
      "z": 22
    },
    "c9": {
      "t": "File d'attente",
      "x": -14,
      "z": 36
    },
    "c10": {
      "t": "Sortie",
      "x": 9,
      "z": 15
    }
  },
  "site": {
    "view": {
      "x": 25,
      "z": 52,
      "w": 200,
      "h": 190,
      "bounds": [
        -90,
        120,
        -60,
        170
      ]
    },
    "zones": {
      "B1": {
        "trim": {
          "v": 8
        },
        "drive": true
      },
      "B2": {
        "drive": true
      }
    },
    "station": {
      "drive": true
    },
    "catwalks": {
      "side": {
        "Lift": 1,
        "B1": "left",
        "B2": "right"
      },
      "stairs": {
        "B1": [
          {
            "s": 743.04,
            "type": "straight",
            "side": "left"
          }
        ]
      }
    }
  }
};
