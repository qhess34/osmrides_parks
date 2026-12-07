# Pilotage — osmrides_parks

**Depuis le 27/11/2026 (décision du propriétaire), ce dépôt est piloté par le Chef moteur** (session de `qhess34/osmrides`), qui adopte lui-même chaque version du moteur ici. Il n'y a plus de session Chef parcs ni d'issue de passage entre moteur et parcs. Le Chef stations (`osmrides_skiresort`) reste séparé : second utilisateur du moteur, il garantit sa généricité.

## Règles de la fusion

- Deux dépôts séparés. Le propriétaire pose les étiquettes de version ; `jeu.html` (`const MOTEUR`) ne pointe que sur une étiquette posée.
- Généricité : aucun nom d'attraction ni de parc dans le noyau du moteur. Ce qui est propre aux montagnes russes reste dans `engine/montagnes-russes/`, appelé à venir ici (qhess34/osmrides#51). Chaque note de version dit ce qui est générique et ce qui est propre aux parcs.
- Adoption d'une version : dans la même série de travail que la version, mêmes règles de test (`AGENTS.md`, section Tests, issue #12) ; plus de copie adaptée de `check.js` côté moteur, on modifie directement celui de ce dépôt.
- `SITE` garde la valeur d'origine lue par l'éditeur (« Origine ») ; `GAME` (`*.game.js`) n'est écrit que par l'éditeur ou par le propriétaire.
- Réimport OSM : `*.data.js` toujours régénéré en entier par `tools/make_site.py` (extrait du parc : bbox `2.560,49.127,2.582,49.142`), jamais édité à la main ; données qui cassent un test → branche à part, pas `main`.

## État courant

_07/12/2026, adoption du moteur 0.18.2 sur la branche `adopt-0.18.2` (pas encore sur `main` ; `adopt-0.18.1` est contenue dans `main`)._

**Sur `adopt-0.18.2`** : `const MOTEUR='0.18.2'` (étiquette sur 92d11fa d'osmrides) ; `compose.yaml` = modèle d'osmrides (`tools/specs` et `img/decors` en écriture : la branche `compose-editeur` devient inutile) ; `tools/make_site.py` importe à 0,01 m les ways d'emprise < 8 m (`PETIT`, ESTIMÉ ; `feats` identiques à l'outil JS sur l'extrait du parc) ; Zeus réimporté (Bâtiments seuls : 107 bâtiments et `building:part` à 0,01 m, écart ≤ 0,07 m, rien d'ajouté ni de retiré) ; `yard.at` = `'B4'` (Hourra), `'B1'` (OzIris) ; catalogue `lieux/index.js` en **données seules** (`rel`, `resume`, `img` ; noms du menu gardés, les `name` OSM diffèrent pour OzIris « Oziris » et le Hourra « Trace du Hourra ») ; `lieu.js` porte `rel` 8023496 (parc) ; écran de choix par `choix.js` (modèle d'osmrides, à la racine, publié par le workflow) ; `lieuDir` dans `plan.html`, migration des anciennes clés de sauvegarde dans `index.html`, clé formée par le moteur. Tests d'adoption (07/12, moteur publié 0.18.2) : `check`, `save`, `mobile` PASS sur les 4 attractions ; écran de choix (4 vignettes identiques), `plan.html` sans erreur de page ; `save.js` trouve la vignette par son lien.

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
