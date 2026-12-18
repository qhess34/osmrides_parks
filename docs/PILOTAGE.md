# Pilotage — osmrides_parks

**Depuis le 27/11/2026 (décision du propriétaire), ce dépôt est piloté par le Chef moteur** (session de `qhess34/osmrides`), qui adopte lui-même chaque version du moteur ici. Il n'y a plus de session Chef parcs ni d'issue de passage entre moteur et parcs. Le Chef stations (`osmrides_skiresort`) reste séparé : second utilisateur du moteur, il garantit sa généricité.

## Règles de la fusion

- Deux dépôts séparés. Le propriétaire pose les étiquettes de version ; `jeu.html` (`const MOTEUR`) ne pointe que sur une étiquette posée.
- Généricité : aucun nom d'attraction ni de parc dans le noyau du moteur. Ce qui est propre aux montagnes russes reste dans `engine/montagnes-russes/`, appelé à venir ici (qhess34/osmrides#51). Chaque note de version dit ce qui est générique et ce qui est propre aux parcs.
- Adoption d'une version : dans la même série de travail que la version, mêmes règles de test (`AGENTS.md`, section Tests, issue #12) ; plus de copie adaptée de `check.js` côté moteur, on modifie directement celui de ce dépôt.
- `SITE` garde la valeur d'origine lue par l'éditeur (« Origine ») ; `GAME` (`*.game.js`) n'est écrit que par l'éditeur ou par le propriétaire.
- Réimport OSM : `*.data.js` toujours régénéré par l'import OSM (`editor/import-osm.js` d'osmrides : éditeur « Mettre à jour depuis OSM », ou `tools/import-osm.js`) (extrait du parc : bbox `2.560,49.127,2.582,49.142`), jamais édité à la main ; données qui cassent un test → branche à part, pas `main`.

## État courant

_18/12/2026, adoption du moteur 0.21.3 sur `main`._

`const MOTEUR='0.21.3'` (`jeu.html`, `README.md`), `compose.yaml` inchangé. Rien d'obligatoire à l'adoption ; inclut la branche `convergence-1-fiches` (fiches d'import déplacées vers `lieux/<type>/<lieu>/<el>.fiche.json`, `tools/make_site.py` retiré). Tests avec le moteur local 0.21.3 (osmrides dc42af3, `MOTEUR=../…/engine/`) : `check` PASS sur Zeus, Hourra, OzIris et Goudurix, `save` PASS sur Zeus (échec par délai au premier passage, PASS à la relance sans changement), OzIris et Goudurix, `mobile` PASS sur les quatre. 0 erreur de page. Éditeur (`editor-test --seulement=import` et `jeu` contre ces parcs) PASS ; « Mettre à jour depuis OSM » trouve la fiche au nouvel endroit pour les quatre attractions. `moteur.js` publié sur jsDelivr `@0.21.3` identique (md5) au moteur local. Différences visibles attendues : chemins en asphalte/béton (Goudurix, Hourra, OzIris), passerelle de sortie d'OzIris visible. Non testé : vrai Docker, téléphone.

**Reste à faire**
- Fusionner `adopt-0.12.0` dans `main` (quand le propriétaire confirme l'étiquette 0.12.0).
- **#17 (ouverte)** — réimport OSM du 27/11 : Zeus, OzIris, Hourra faits ; **Goudurix** sur la branche `goudurix-osm-2711` (gare décalée de 3,2 m ; zone d'attente à ajuster dans l'éditeur ; lecture de la gare et des quais dans OSM : qhess34/osmrides#68).
- **#14** — rails mobiles en groupes : positions enregistrées par le propriétaire le 01/12 ; `retract.d` (Hourra), `post` (Hourra, OzIris) et `laneGap` (OzIris) retirés de `SITE` (branche `site-rails-nettoyage`). Gardés : les `d` des voies et le `laneGap` du Hourra (lu dans OSM).
- **#6 (ouverte)** — feuille de route « attraction créée depuis OSM et l'éditeur seulement ».
- **Salles de contrôle** : éditeur seulement (`booth`, `boothLabel`, `beacon` encore dans `SITE` d'OzIris, à retirer quand elle aura la sienne).
- **`dropAfter`** retiré de `SITE` des 4 attractions sur la branche `drop-after-deduit` (déduit du profil, première descente) : à fusionner quand le moteur qui porte ce calcul (osmrides 769cd8e) est étiqueté et adopté ; avant, `main` (moteur 0.12.0) retomberait sur l'ancienne déduction.
- Toits de la dalle des voies de garage, heurtoirs, carter du rotatif : encore dessinés par le moteur (qhess34/osmrides#68).

**Décisions du propriétaire à garder en tête**
- Le maximum de réglages en WYSIWYG.
- Pas de frein final ni de frein avant gare à part.
- Maintenance automatique au garage, avec une durée réglable : c'est le seul moyen de remettre l'usure à zéro.
- Horaires par parc (`lieu.js`, ESTIMÉS 10:00–19:00).
- Décors en fichiers image (PNG / SVG, posés dans l'éditeur) ; la statue de Zeus sera à convertir en SVG.
- Doc globale à la place des tutos par attraction. Captures périmées à refaire avec elle : `img/tutos/05b-zones-pupitre.jpg`, `06-lift.jpg`, probablement `01-pupitre.jpg` et `12-mobile-pupitre.jpg`.
- Quais : par défaut, l'emprise du bâtiment de la gare ; une zone `railway=platform` dans OSM prend le dessus.

**Points de vigilance**
- GitHub Pages : workflow en deux jobs (build / deploy, depuis le 26/11).
- `check.js zeus` : la voie de garage de Zeus est pleine au départ, donc le refus « voie pleine » est attendu (#13).
- Session de pilotage du Chef stations : `session_01UxooiUusvP87dcc2KzmDKS`. Webmestre : `session_01UxooiRtfABKro1gsAbyXj2`.
