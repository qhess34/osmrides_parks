// Données du jeu écrites par l'éditeur T2Z (editor/, docs/ARCHITECTURE.md D1-D3) : priorité sur SITE (lieux/<type>/<lieu>/<el>.js).
// Le corps est du JSON strict : à modifier de préférence avec l'éditeur (docker compose up -d, http://127.0.0.1:8787/).
const GAME = {
  "barriers": {
    "b1": {
      "x": 5.8,
      "z": 16.8,
      "ang": 0.5,
      "len": 1.1,
      "sw": -1
    },
    "b2": {
      "x": -15.81,
      "z": -4.01,
      "ang": 54.3,
      "len": 0.99,
      "open": true
    },
    "b3": {
      "x": -1.97,
      "z": 27.13,
      "ang": -175.9,
      "len": 2.2,
      "sw": -1
    },
    "b4": {
      "x": 3.94,
      "z": 16.78,
      "ang": -89.2,
      "len": 1
    },
    "b5": {
      "x": -18.3,
      "z": 25.92,
      "ang": -34.7,
      "len": 1,
      "sw": -1
    },
    "b6": {
      "x": -17.64,
      "z": 27.09,
      "ang": -38.8,
      "len": 1.02
    }
  },
  "controlRooms": [
    {
      "id": "poste",
      "x": 16.15,
      "z": -3.99,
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
          17.8,
          1.91
        ],
        [
          0.04,
          1.83
        ],
        [
          0.04,
          4.52
        ],
        [
          0.04,
          7.21
        ],
        [
          3.82,
          7.28
        ],
        [
          4.6,
          7.78
        ],
        [
          5.6,
          7.8
        ],
        [
          6.25,
          7.24
        ],
        [
          17.94,
          7.53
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
      "x": -20,
      "z": -0.81,
      "w": 10.45,
      "h": 3.43,
      "angle": 57.3,
      "haut": 10
    }
  ],
  "labels": {
    "c1": {
      "t": "Tunnel",
      "x": 9.35,
      "z": 107.14
    },
    "c2": {
      "t": "Tunnel à effets",
      "x": 81,
      "z": 51.89
    },
    "c3": {
      "t": "File d'attente",
      "x": -25,
      "z": 19.89
    },
    "c4": {
      "t": "Entrée",
      "x": -14.6,
      "z": -3.71
    },
    "c5": {
      "t": "Aiguillage",
      "x": 26,
      "z": -9.61
    }
  },
  "site": {
    "view": {
      "x": 47,
      "z": 51.89,
      "w": 222,
      "h": 162,
      "bounds": [
        -161,
        219,
        -130.11,
        229.89
      ]
    }
  }
};
