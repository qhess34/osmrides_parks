# Romus et Rapidus — notes

Rivière à bouées, relation OSM 23181140 (`attraction=river_rafting`), 460 m, moteur avec gare à plateau tournant (`docs/ref/aquatique.md` du moteur). Créée le 30/12.

## Lu dans OSM

Parcours, gare (arc de 35 m), lift, plateau tournant (way 1165135987, rayon 9,1 m), son sens (`conveying=forward`) et son centre fixe (way 1598707777, rayon 4,4 m), ajoutés par le propriétaire le 30/12, bâtiment au centre (148159815), file (248 m, continue) et sortie (relation et raccord corrigés par le propriétaire le 30/12 : fiche entièrement déduite d'OSM), escaliers d'accès `layer=1` avec leur sens (`incline`), chemins du centre 1598679555 et 1598679556 en `layer=0` (escaliers 1598676255 et 1598676258 corrigés par le propriétaire le 30/12) : ils passent au-dessus du plateau.

Bassins où dérivent les bouées : 1598709272, 1598707781 et 1598713361 (tunnel), mis dans la relation par le propriétaire le 30/12.

## Dit par le propriétaire (30/12)

25 bouées de 9 places ; plateau rotatif qui entraîne les bouées, chargement en mouvement lent ; lift en planches de bois ; aspect des bouées d'après sa photo ; les bouées peuvent aller dans tout le bassin qui entoure le parcours.

## Estimé, à valider

- Bouées de 3 m, teintes des bords ; largeur d'eau 4 m hors des bassins (gare, lift) ; dérive et rebonds des bouées ; courant 1,6 m/s, lift 1,4 m/s, plateau 0,4 m/s au bord.
- Hauteurs : aucun `ele` dans OSM ; 5 m entre le pied et le haut du lift, l'eau descend régulièrement.
- Aspect du plancher du plateau, poutre de bois dans les virages.

## Corrections OSM proposées

- `ele` sur un nœud au pied et un nœud en haut du lift (absents au réimport du 30/12) : sans eux, le dénivelé de 5 m reste estimé.
