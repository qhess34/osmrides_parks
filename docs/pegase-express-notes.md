# Pégase Express — notes

Configuration : `lieux/parc/asterix/pegase-express.js` ; données OSM : `pegase-express.data.js` (généré) ; réglages et scripts : `pegase-express.game.js`. Relation OSM 23181077.

## Caractéristiques (extraits de recherche, pages non ouvertes)

| Donnée | Valeur | Dans le jeu |
|---|---|---|
| Hauteur | 21 m ; second lift 13 m (forum) | 21 m et 13 m |
| Longueur | 928 m | 916 m, impasses comptées deux fois |
| Vitesse | 52 km/h | 53,6 km/h au plus |
| Trains | 4 trains de 10 wagons de 2 places (propriétaire et sources) | idem |

Sources : https://en.wikipedia.org/wiki/P%C3%A9gase_Express · https://coaster.cloud/en/attractions/37ae9674-pegase-express · https://captaincoaster.com/en/coasters/2197/pegase-express-parc-asterix · https://towersstreet.com/talk/goto/post?id=169937

## Rebroussements (propriétaire, 30/12)

1. Le train s'arrête sur way 603940635 ; l'aiguillage rotatif bascule vers 603283897 ; le train repart en marche arrière ; une fois passé, l'aiguillage revient.
2. Le train arrive sur way 1221389076 ; l'aiguillage bascule vers 937019290 ; une fois passé, il revient.

Ce sont deux scripts, visibles et modifiables dans la fenêtre « Scripts » de l'éditeur.

## Estimé

Hauteurs entre les sommets publiés, wagon de 1,10 × 1,00 m, train de 11 m (écartement des rails de 0,80 m donné par le propriétaire le 30/12, wagon réduit avec lui ; aucune source ne donne ces dimensions), teintes et ailes (photo), physique, quais, longueur des aiguillages, arrêt à 0,6 m du butoir, largeur des chemins sans `width`.

## Garage (OSM corrigé par le propriétaire et réimporté, 30/12)

Rail mobile 1597045151 entre la gare et le lift : pont transbordeur à rail unique. Il dessert les 4 voies `maintenance` 1598672271, 270, 269 et 268 (16,7 à 16,9 m), dans leur bâtiment. Au début : un train en gare, trois au garage, comme pour les autres attractions à garage.

## Reste dans OSM

Voies sans `ele` : hauteurs estimées. Le reste a été corrigé par le propriétaire le 30/12 (gare, files, `layer`, garage).

## Choix de configuration

- Escaliers de la file laissés où OSM les place, dans la gare (`stairsOut: false`).
