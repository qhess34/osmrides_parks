// Données du jeu écrites par l'éditeur T2Z (editor/, docs/ARCHITECTURE.md D1-D3) : priorité sur SITE (lieux/<type>/<lieu>/<el>.js).
// Le corps est du JSON strict : à modifier de préférence avec l'éditeur (docker compose up -d, http://127.0.0.1:8787/).
const GAME = {
  "barriers": {
    "entry": {
      "x": 63.81,
      "z": 18.45,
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
      "x": 7.46,
      "z": -7.76,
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
      "x": 10.12,
      "z": -8.29,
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
      "x": 8.93,
      "z": 10.59,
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
          11.16,
          7.67
        ],
        [
          2.97,
          0.56
        ],
        [
          6.02,
          -2.9
        ],
        [
          8.7,
          -0.01
        ],
        [
          9.38,
          0.07
        ],
        [
          10.02,
          0.83
        ],
        [
          10.16,
          1.31
        ],
        [
          13.67,
          4.66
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
      "x": 46.8,
      "z": -24.25,
      "w": 190,
      "h": 150,
      "bounds": [
        -123.2,
        206.8,
        -146.25,
        113.75
      ]
    }
  },
  "labels": {
    "c1": {
      "t": "File d'attente",
      "x": 46.8,
      "z": 11.75
    },
    "c2": {
      "t": "Rocher",
      "x": 51.8,
      "z": 38.75
    },
    "c3": {
      "t": "Entrée",
      "x": 73.8,
      "z": 26.75
    }
  }
};
