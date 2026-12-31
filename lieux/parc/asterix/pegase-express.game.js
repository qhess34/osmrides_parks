// Données du jeu écrites par l'éditeur T2Z (editor/, docs/ARCHITECTURE.md D1-D3) : priorité sur SITE (lieux/<type>/<lieu>/<el>.js).
// Le corps est du JSON strict : à modifier de préférence avec l'éditeur (docker compose up -d, http://127.0.0.1:8787/).
const GAME = {
  "version": 1,
  "site": {
    "car": {
      "len": 1.1
    },
    "track": {
      "gauge": 0.8
    },
    "station": {
      "drive": {
        "type": "tyre",
        "v": 8
      }
    },
    "scripts": {
      "liste": [
        {
          "id": "s1",
          "name": "Impasse 1 : repartir en marche arrière",
          "quand": {
            "q": "arret",
            "z": "B1"
          },
          "blocs": [
            {
              "b": "rail",
              "r": "ag5727663554",
              "p": "Départ"
            },
            {
              "b": "repart",
              "z": "B1"
            },
            {
              "b": "jusqua",
              "si": {
                "t": "degage",
                "r": "ag5727663554"
              }
            },
            {
              "b": "rail",
              "r": "ag5727663554",
              "p": "Arrivée"
            }
          ]
        },
        {
          "id": "s2",
          "name": "Impasse 2 : repartir en marche avant",
          "quand": {
            "q": "arret",
            "z": "B3"
          },
          "blocs": [
            {
              "b": "rail",
              "r": "ag8682206543",
              "p": "Départ"
            },
            {
              "b": "repart",
              "z": "B3"
            },
            {
              "b": "jusqua",
              "si": {
                "t": "degage",
                "r": "ag8682206543"
              }
            },
            {
              "b": "rail",
              "r": "ag8682206543",
              "p": "Arrivée"
            }
          ]
        }
      ]
    },
    "yard": {
      "equip": {
        "circuit": true
      }
    },
    "zones": {
      "B1": {
        "drive": true
      },
      "B2": {
        "drive": true
      },
      "B3": {
        "drive": true
      },
      "B4": {
        "drive": true
      }
    }
  },
  "look": {
    "ways": {
      "w1069281384": {
        "w": 3.5,
        "est": true
      },
      "w1220633169": {
        "w": 2.8,
        "est": true
      },
      "w1313878955": {
        "w": 3.5,
        "est": true
      },
      "w1313878959": {
        "w": 3.5,
        "est": true
      },
      "w1366553373": {
        "w": 3.5,
        "est": true
      },
      "w1590758113": {
        "w": 2.8,
        "est": true
      },
      "w1590758114": {
        "w": 2.8,
        "est": true
      },
      "w1598672282": {
        "w": 2.2,
        "est": true
      },
      "w1598672283": {
        "w": 1,
        "est": true
      },
      "w1598672284": {
        "w": 1,
        "est": true
      },
      "w1598672285": {
        "w": 0.8,
        "est": true
      },
      "w1598672286": {
        "w": 1,
        "est": true
      },
      "w1598672287": {
        "w": 2.2,
        "est": true
      },
      "w1598672288": {
        "w": 1,
        "est": true
      },
      "w1598672289": {
        "w": 0.8,
        "est": true
      },
      "w1598672290": {
        "w": 2.2,
        "est": true
      },
      "w1598672291": {
        "w": 2.2,
        "est": true
      },
      "w1598672292": {
        "w": 2.2,
        "est": true
      },
      "w1598672293": {
        "w": 2.2,
        "est": true
      },
      "w1598672294": {
        "w": 2.2,
        "est": true
      },
      "w1598672295": {
        "w": 2.2,
        "est": true
      },
      "w1598672296": {
        "tex": "deck",
        "w": 2.2,
        "est": true
      },
      "w1598672297": {
        "w": 0.8,
        "est": true
      },
      "w1598672298": {
        "w": 1,
        "est": true
      },
      "w1598672299": {
        "w": 1,
        "est": true
      },
      "w1598672300": {
        "w": 0.8,
        "est": true
      },
      "w1598672301": {
        "w": 0.8,
        "est": true
      },
      "w1598672302": {
        "w": 1,
        "est": true
      },
      "w1598672303": {
        "w": 1,
        "est": true
      },
      "w1598672304": {
        "w": 1,
        "est": true
      },
      "w1598672305": {
        "w": 1
      },
      "w1598672306": {
        "w": 2,
        "est": true
      },
      "w1598672307": {
        "w": 1,
        "est": true
      },
      "w1598672308": {
        "w": 1
      },
      "w1598672309": {
        "w": 1
      },
      "w1598672310": {
        "w": 2,
        "est": true
      },
      "w1598672311": {
        "w": 2,
        "est": true
      },
      "w1598672312": {
        "w": 2,
        "est": true
      },
      "w1598672313": {
        "w": 1.26,
        "est": true
      },
      "w1598672314": {
        "w": 1.26,
        "est": true
      },
      "w1598676254": {
        "w": 2.8,
        "est": true
      },
      "w1598676255": {
        "w": 2,
        "est": true
      },
      "w1598676256": {
        "w": 2.8,
        "est": true
      },
      "w1598676258": {
        "w": 2,
        "est": true
      },
      "w1598676260": {
        "w": 2.1,
        "est": true
      },
      "w1598676261": {
        "w": 2.8,
        "est": true
      },
      "w1598679555": {
        "w": 2.8,
        "est": true
      },
      "w1598679556": {
        "w": 2.8,
        "est": true
      },
      "w161019633": {
        "w": 3.5,
        "est": true
      },
      "w161019635": {
        "w": 3.5,
        "est": true
      },
      "w161019636": {
        "w": 3.5,
        "est": true
      },
      "w161019637": {
        "w": 3.5,
        "est": true
      },
      "w161019640": {
        "w": 3.5,
        "est": true
      },
      "w161019641": {
        "w": 3.5,
        "est": true
      },
      "w161019642": {
        "w": 3.5,
        "est": true
      },
      "w161019645": {
        "w": 3.5,
        "est": true
      },
      "w161019646": {
        "w": 3.5,
        "est": true
      },
      "w161019647": {
        "w": 3.5,
        "est": true
      },
      "w161019650": {
        "w": 3.5,
        "est": true
      },
      "w161019654": {
        "w": 3.5,
        "est": true
      },
      "w161019655": {
        "w": 3.5,
        "est": true
      },
      "w161019656": {
        "w": 3.5,
        "est": true
      },
      "w161019657": {
        "w": 3.5,
        "est": true
      },
      "w161019659": {
        "w": 3.5,
        "est": true
      },
      "w162782950": {
        "w": 2.8,
        "est": true
      },
      "w162782953": {
        "w": 2.8,
        "est": true
      },
      "w421697488": {
        "w": 2.8,
        "est": true
      },
      "w421697489": {
        "w": 1.2,
        "est": true
      },
      "w421697754": {
        "w": 2.1,
        "est": true
      },
      "w421697755": {
        "w": 2.8,
        "est": true
      },
      "w421697757": {
        "w": 2.1,
        "est": true
      },
      "w421697758": {
        "w": 2.8,
        "est": true
      },
      "w541602083": {
        "w": 3.5,
        "est": true
      },
      "w57740921": {
        "w": 2.8,
        "est": true
      },
      "w57740929": {
        "w": 2.8,
        "est": true
      },
      "w603283898": {
        "w": 2.2,
        "est": true
      },
      "w603293690": {
        "w": 2.8,
        "est": true
      },
      "w604291241": {
        "w": 2.8,
        "est": true
      },
      "w604291242": {
        "w": 2.8,
        "est": true
      },
      "w604291243": {
        "w": 2.8,
        "est": true
      },
      "w844754051": {
        "w": 3.5,
        "est": true
      },
      "w844754052": {
        "w": 3.5,
        "est": true
      },
      "w844754054": {
        "w": 3.5,
        "est": true
      },
      "w93696868": {
        "w": 2.8,
        "est": true
      },
      "w93696875": {
        "w": 3.5,
        "est": true
      },
      "w93696880": {
        "w": 3.5,
        "est": true
      },
      "w937292529": {
        "w": 3.5,
        "est": true
      }
    },
    "rail": "wood"
  },
  "decors": [
    {
      "id": "d1",
      "src": "img/decors/pegase-bassin.svg",
      "x": -18.61,
      "z": 6.94,
      "w": 5.1,
      "h": 5.1,
      "angle": -90,
      "haut": 0.5
    },
    {
      "id": "d2",
      "src": "img/decors/pegase-statue.svg",
      "x": -18.61,
      "z": 6.94,
      "w": 2.9,
      "h": 3.02,
      "angle": -90,
      "haut": 5
    }
  ],
  "boardAreas": [
    {
      "id": "quai",
      "pts": [
        [
          -3.39,
          16.58
        ],
        [
          -2.49,
          5.62
        ],
        [
          -5.65,
          5.3
        ],
        [
          -6.3,
          11.9
        ],
        [
          -6.76,
          16.33
        ]
      ]
    }
  ]
};
