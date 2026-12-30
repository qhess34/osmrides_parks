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
    }
  }
};
