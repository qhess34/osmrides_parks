// Données du jeu écrites par l'éditeur T2Z (editor/, docs/ARCHITECTURE.md D1-D3) : priorité sur SITE (lieux/<type>/<lieu>/<el>.js).
// Le corps est du JSON strict : à modifier de préférence avec l'éditeur (docker compose up -d, http://127.0.0.1:8787/).
const GAME = {
  "barriers": {
    "entry": {
      "x": 44.31,
      "z": 42.96,
      "a": {
        "ang": 34.1,
        "len": 1.02
      },
      "b": {
        "ang": 119.1,
        "len": 1.06
      }
    },
    "fork:boucle ouest:fork0": {
      "x": -7.75,
      "z": 72.44,
      "a": {
        "ang": -1.1,
        "len": 1.9
      },
      "b": {
        "ang": 85.7,
        "len": 1.59
      }
    },
    "fork:boucle ouest:fork1": {
      "x": -7.95,
      "z": 72.05,
      "a": {
        "ang": 0,
        "len": 2.2
      },
      "b": {
        "ang": -85.7,
        "len": 1.59
      }
    }
  },
  "boardAreas": [
    {
      "id": "quai",
      "pts": [
        [
          -7.18,
          10.09
        ],
        [
          -1.93,
          -1.14
        ],
        [
          -4.06,
          -2.13
        ],
        [
          -7.04,
          4.53
        ],
        [
          -9,
          3.83
        ],
        [
          -9.9,
          3.41
        ],
        [
          -12.18,
          7.71
        ],
        [
          -9.3,
          9.09
        ]
      ]
    }
  ],
  "site": {
    "yard": {
      "rails": {
        "groups": [
          {
            "rails": [
              "circuit"
            ],
            "pos": [
              {
                "name": "Voie 1",
                "d": {
                  "circuit": 3
                }
              },
              {
                "name": "Voie 2",
                "d": {
                  "circuit": 7
                }
              },
              {
                "name": "Voie 3",
                "d": {
                  "circuit": 11
                }
              },
              {
                "name": "Circuit",
                "d": {
                  "circuit": 0
                }
              }
            ]
          }
        ]
      }
    },
    "view": {
      "x": -4.75,
      "z": 20.62,
      "w": 230,
      "h": 200,
      "bounds": [
        -112.75,
        127.25,
        -94.38,
        125.62
      ]
    }
  },
  "labels": {
    "c1": {
      "t": "File d'attente",
      "x": -22.75,
      "z": 72.62
    },
    "c2": {
      "t": "Entrée",
      "x": 45.25,
      "z": 51.62
    },
    "c3": {
      "t": "Tunnel sous l'eau",
      "x": 35.25,
      "z": 18.62
    },
    "c4": {
      "t": "Galerie couverte",
      "x": 43.25,
      "z": 64.62
    },
    "c5": {
      "t": "Boutique",
      "x": 13.25,
      "z": 3.62
    },
    "c6": {
      "t": "Dive loop",
      "x": -0.75,
      "z": 107.62
    },
    "c7": {
      "t": "Looping vertical",
      "x": 43.25,
      "z": 37.62
    },
    "c8": {
      "t": "Immelmann",
      "x": 73.25,
      "z": 72.62
    },
    "c9": {
      "t": "Roulis zéro-G",
      "x": 9.25,
      "z": -54.38
    },
    "c10": {
      "t": "Roulis zéro-G",
      "x": 15.25,
      "z": 78.62
    }
  }
};
