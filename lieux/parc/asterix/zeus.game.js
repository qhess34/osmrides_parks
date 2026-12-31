// Données du jeu écrites par l'éditeur T2Z (editor/, docs/ARCHITECTURE.md D1-D3) : priorité sur SITE (lieux/<type>/<lieu>/<el>.js).
// Le corps est du JSON strict : à modifier de préférence avec l'éditeur (docker compose up -d, http://127.0.0.1:8787/).
const GAME = {
  "barriers": {
    "b1": {
      "x": -3.2,
      "z": 16.91,
      "ang": 0.5,
      "len": 1.1,
      "sw": -1
    },
    "b2": {
      "x": -24.81,
      "z": -3.9,
      "ang": 54.3,
      "len": 0.99,
      "open": true
    },
    "b3": {
      "x": -10.97,
      "z": 27.24,
      "ang": -175.9,
      "len": 2.2,
      "sw": -1
    },
    "b4": {
      "x": -5.06,
      "z": 16.89,
      "ang": -89.2,
      "len": 1
    },
    "b5": {
      "x": -27.3,
      "z": 26.03,
      "ang": -34.7,
      "len": 1,
      "sw": -1
    },
    "b6": {
      "x": -26.64,
      "z": 27.2,
      "ang": -38.8,
      "len": 1.02
    }
  },
  "controlRooms": [
    {
      "id": "poste",
      "x": 7.15,
      "z": -3.88,
      "angle": 0,
      "w": 3.75,
      "d": 1.92,
      "main": true
    }
  ],
  "boardAreas": [
    {
      "id": "quai",
      "pts": [
        [
          8.8,
          2.02
        ],
        [
          -8.96,
          1.94
        ],
        [
          -8.96,
          4.63
        ],
        [
          -8.96,
          7.32
        ],
        [
          -5.18,
          7.39
        ],
        [
          -4.4,
          7.89
        ],
        [
          -3.4,
          7.91
        ],
        [
          -2.75,
          7.35
        ],
        [
          8.94,
          7.64
        ]
      ]
    }
  ],
  "board": {
    "depth": 2.29
  },
  "queueEntry": {
    "len": 3.53,
    "ang": -33.8
  },
  "look": {
    "queue": {
      "tex": "asphalt"
    },
    "plat": {
      "tex": "asphalt"
    },
    "rail": "wood",
    "gate": "#2570e9"
  },
  "decors": [
    {
      "id": "zeus",
      "src": "img/decors/zeus-statue.svg",
      "x": -29,
      "z": -0.7,
      "w": 10.45,
      "h": 3.43,
      "angle": 57.3,
      "haut": 10
    }
  ],
  "labels": {
    "c1": {
      "t": "Tunnel",
      "x": 0.35,
      "z": 107.25
    },
    "c2": {
      "t": "Tunnel à effets",
      "x": 72,
      "z": 52
    },
    "c3": {
      "t": "File d'attente",
      "x": -34,
      "z": 20
    },
    "c4": {
      "t": "Entrée",
      "x": -23.6,
      "z": -3.6
    },
    "c5": {
      "t": "Aiguillage",
      "x": 17,
      "z": -9.5
    }
  },
  "site": {
    "view": {
      "x": 38,
      "z": 52,
      "w": 222,
      "h": 162,
      "bounds": [
        -170,
        210,
        -130,
        230
      ]
    },
    "zones": {
      "B1": {
        "drive": true
      }
    },
    "station": {
      "drive": true
    }
  }
};
