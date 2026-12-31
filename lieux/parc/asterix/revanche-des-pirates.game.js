// Données du jeu écrites par l'éditeur T2Z (editor/, docs/ARCHITECTURE.md D1-D3) : priorité sur SITE (lieux/<type>/<lieu>/<el>.js).
// Le corps est du JSON strict : à modifier de préférence avec l'éditeur (docker compose up -d, http://127.0.0.1:8787/).
const GAME = {
  "version": 1,
  "look": {
    "ways": {
      "w1597258640": {
        "tex": "deck"
      }
    },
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
        "col": "#e2ac18"
      },
      "channel": 3.4,
      "current": 3,
      "belt": 1.2,
      "belts": {
        "0": "planches"
      }
    },
    "scripts": {
      "capteurs": [
        {
          "id": "c1",
          "name": "Capteur 1",
          "x": 58.2,
          "z": -67.97,
          "y": 7.38
        },
        {
          "id": "c2",
          "name": "Capteur 2",
          "x": 32.98,
          "z": -67.59,
          "y": 7.38
        }
      ],
      "liste": [
        {
          "id": "s1",
          "name": "Script 1",
          "quand": {
            "q": "arrive",
            "c": "c1"
          },
          "blocs": [
            {
              "b": "frein",
              "z": "F1",
              "e": "serre"
            }
          ]
        },
        {
          "id": "s2",
          "name": "Script 2",
          "quand": {
            "q": "arrive",
            "c": "c2"
          },
          "blocs": [
            {
              "b": "frein",
              "z": "F1",
              "e": "lache"
            }
          ]
        }
      ]
    }
  },
  "controlRooms": [
    {
      "id": "poste",
      "x": 2.56,
      "z": 2.9,
      "angle": -171.1,
      "w": 3.1,
      "d": 1.41,
      "main": true
    }
  ],
  "barriers": {
    "b1": {
      "x": 41.77,
      "z": 10.7,
      "ang": -80.9,
      "len": 1,
      "oa": -175.6
    },
    "b2": {
      "x": 41.45,
      "z": 12.17,
      "ang": 106.7,
      "len": 1,
      "oa": -161.6
    }
  },
  "boardAreas": [
    {
      "id": "quai",
      "pts": [
        [
          0.14,
          -2.83
        ],
        [
          5.31,
          -2.05
        ],
        [
          5.77,
          -4.69
        ],
        [
          6.94,
          -4.68
        ],
        [
          7.16,
          -5.41
        ],
        [
          7.12,
          -6.32
        ],
        [
          6.24,
          -6.44
        ],
        [
          0.87,
          -7.42
        ]
      ]
    }
  ]
};
