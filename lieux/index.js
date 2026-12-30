// Catalogue du jeu (docs/hierarchie.md), DONNÉES seules, écrit par l'éditeur OSMrides (écran « Jeu ») : types de lieux, lieux, et pour chaque lieu le registre de ses attractions
// dans l'ordre du menu (nom = `name` de la relation OSM type=site `rel`). Lu par l'écran de choix, plan.html, jeu.html et l'éditeur. Aucun code ici.
const TYPES = [
  {
    "id": "parc",
    "nom": "Parcs d'attractions"
  }
];
const LIEUX = [
  {
    "type": "parc",
    "id": "asterix",
    "nom": "Parc Astérix",
    "img": "img/accueil/lieu-asterix.jpg",
    "elements": [
      {
        "id": "zeus",
        "nom": "Tonnerre 2 Zeus",
        "rel": 6267961,
        "resume": "Montagnes russes en bois, 1 100 m",
        "img": "img/accueil/zeus.jpg"
      },
      {
        "id": "hourra",
        "nom": "Trace du Hourra",
        "rel": 22231220,
        "resume": "Bobsleigh, 780 m",
        "img": "img/accueil/hourra.jpg"
      },
      {
        "id": "oziris",
        "nom": "Oziris",
        "rel": 22231216,
        "resume": "Coaster inversé, 1 000 m",
        "img": "img/accueil/oziris.jpg"
      },
      {
        "id": "goudurix",
        "nom": "Goudurix",
        "rel": 22231193,
        "resume": "Acier à rails tubulaires, 950 m",
        "img": "img/accueil/goudurix.jpg"
      },
      {
        "id": "menhir-express",
        "nom": "Menhir Express",
        "rel": 23148736,
        "resume": "Parcours de bûches, 580 m",
        "img": "img/accueil/menhir-express.jpg"
      },
      {
        "id": "vol-d-icare",
        "nom": "Vol d'Icare",
        "rel": 22754616,
        "resume": "Montagnes russes en acier, 390 m",
        "img": "img/accueil/vol-d-icare.jpg"
      },
      {
        "id": "revanche-des-pirates",
        "nom": "La Revanche des Pirates",
        "rel": 23153922,
        "resume": "Grande chute d'eau en barque, 520 m",
        "img": "img/accueil/revanche-des-pirates.jpg"
      },
      {
        "id": "romus-et-rapidus",
        "nom": "Romus et Rapidus",
        "rel": 23181140,
        "resume": "Rivière à bouées, 460 m",
        "img": "img/accueil/romus-et-rapidus.jpg"
      },
      {
        "id": "pegase-express",
        "nom": "Pégase Express",
        "rel": 23181077,
        "resume": "Acier, marche arrière, 930 m",
        "img": "img/accueil/pegase-express.jpg"
      }
    ]
  }
];
