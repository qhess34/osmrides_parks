// Données du jeu écrites par l'éditeur T2Z (editor/, docs/ARCHITECTURE.md D1-D3) : priorité sur SITE (lieux/<type>/<lieu>/<el>.js).
// Le corps est du JSON strict : à modifier de préférence avec l'éditeur (docker compose up -d, http://127.0.0.1:8787/).
const GAME = {
  "barriers": {
    "entry": {
      "x": 57.01,
      "z": 14.7,
      "a": {
        "ang": 113.3,
        "len": 1.06
      },
      "b": {
        "ang": -160.3,
        "len": 1.08
      }
    },
    "fork:boucle nord:fork0": {
      "x": 0.66,
      "z": -11.51,
      "a": {
        "ang": 57.3,
        "len": 0.89
      },
      "b": {
        "ang": 147.7,
        "len": 0.98
      }
    },
    "fork:boucle nord:fork1": {
      "x": 3.32,
      "z": -12.04,
      "a": {
        "ang": 140.6,
        "len": 1.07
      },
      "b": {
        "ang": 43,
        "len": 1
      }
    }
  },
  "controlRooms": [
    {
      "id": "poste",
      "x": 2.13,
      "z": 6.84,
      "angle": -138.1,
      "w": 3.75,
      "d": 1.7,
      "main": true
    }
  ],
  "board": {
    "depth": 1.86
  },
  "boardAreas": [
    {
      "id": "quai",
      "pts": [
        [
          4.36,
          3.92
        ],
        [
          -3.83,
          -3.19
        ],
        [
          -0.78,
          -6.65
        ],
        [
          1.9,
          -3.76
        ],
        [
          2.58,
          -3.68
        ],
        [
          3.22,
          -2.92
        ],
        [
          3.36,
          -2.44
        ],
        [
          6.87,
          0.91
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
              "garage"
            ],
            "pos": [
              {
                "name": "G",
                "d": {
                  "garage": 0
                }
              },
              {
                "name": "1",
                "d": {
                  "garage": 7.1
                }
              },
              {
                "name": "2",
                "d": {
                  "garage": 9.4
                }
              },
              {
                "name": "3",
                "d": {
                  "garage": 11.8
                }
              },
              {
                "name": "4",
                "d": {
                  "garage": 14.3
                }
              },
              {
                "name": "5",
                "d": {
                  "garage": 16.6
                }
              },
              {
                "name": "6",
                "d": {
                  "garage": 20.4
                }
              }
            ]
          },
          {
            "rails": [
              "circuit"
            ],
            "pos": [
              {
                "name": "sur le circuit",
                "d": {
                  "circuit": 0
                }
              },
              {
                "name": "retiré",
                "d": {
                  "circuit": -3.2
                }
              }
            ]
          }
        ]
      },
      "catwalks": {
        "circuit": "right",
        "garage": "right"
      }
    },
    "view": {
      "x": 40,
      "z": -28,
      "w": 190,
      "h": 150,
      "bounds": [
        -130,
        200,
        -150,
        110
      ]
    }
  },
  "labels": {
    "c1": {
      "t": "File d'attente",
      "x": 40,
      "z": 8
    },
    "c2": {
      "t": "Rocher",
      "x": 45,
      "z": 35
    },
    "c3": {
      "t": "Entrée",
      "x": 67,
      "z": 23
    }
  }
};
