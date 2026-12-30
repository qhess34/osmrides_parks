# Romus et Rapidus — notes

Rivière à bouées, relation OSM 23181140 (`attraction=river_rafting`), 460 m, moteur avec gare à plateau tournant (`docs/ref/aquatique.md` du moteur). Créée le 30/12.

## Lu dans OSM

Parcours, gare (arc de 35 m), lift, plateau tournant (way 1165135987, rayon 9,1 m), bâtiment au centre (148159815), file et sortie, escaliers d'accès `layer=1` (1598676255 et 1598676258, corrigés par le propriétaire le 30/12) : ils passent au-dessus du plateau.

## Dit par le propriétaire (30/12)

25 bouées de 9 places ; plateau rotatif qui entraîne les bouées, chargement en mouvement lent ; lift en planches de bois ; aspect des bouées d'après sa photo.

## Estimé, à valider

- Bouées de 3 m, teintes des bords ; largeur d'eau 4 m ; courant 1,6 m/s, lift 1,4 m/s, plateau 0,4 m/s au bord.
- Hauteurs : aucun `ele` dans OSM ; 5 m entre le pied et le haut du lift, l'eau descend régulièrement.
- Moyeu fixe au centre du plateau (rayon 5 m), aspect du plancher, poutre de bois dans les virages.

## Corrections OSM proposées

- Ajouter le way 1598676256 (tunnel de la sortie sous le rocher) à la relation 23181140 ; en attendant, il est ajouté à la main dans la fiche (`paths.exit`).
- `conveying=forward` sur le plateau 1165135987 (son contour est tracé dans le sens de l'eau) ; centre fixe : ajouter un contour rond `man_made=pier` + `area=yes`, sans `conveying`, membre de la relation (puis `polys.moyeu` dans la fiche et réimport).
- `incline=up` ou `down` sur les escaliers 1598676255 et 1598676258.
- Vérifier `layer=-1` sur 1598679555 et 1598679556 (au centre, dans la suite d'escaliers `layer=1`).
- Relier l'entrée de la file (nœud 14533994942) au nœud 14533994944, à 1,7 m, si le passage existe.
- `ele` sur le pied et le haut du lift.
