'use strict';
/* Goudurix — configuration de l'attraction pour le moteur (engine/*.js).
   Montagnes russes en acier Vekoma MK-1200 à rails tubulaires, Parc Astérix (1989), sept inversions annoncées. Tracé, gare, chemins, voie de maintenance :
   lieux/parc/asterix/goudurix.data.js (OpenStreetMap). Ce qui est estimé est signalé « ESTIMÉ » ; caractéristiques et sources : docs/goudurix-notes.md. */
const SITE=(()=>{
  const PROM=OSM.paths.prom,PROM2=OSM.paths.prom2,QL=OSM.paths.qlink;
  // Embarquement à l'OUEST de la gare, portillons à l'ouest (propriétaire, 2026-11-15). OSM ne cartographie pas la file : on prend la promenade « Gouduriiiix Promenade »
  // (132709980) de l'entrée sud (23,8 ; 87,7) jusqu'à (-28 ; -2), puis un raccord ESTIMÉ vers le quai ouest. Le chemin 1102233771 (côté est, nord-sud) sert d'arrivée et de sortie.
  // File (OSM, mise à jour du propriétaire 2026-11-16) : départ de la promenade 1102233771 en (22,3 ; 25,0), chemin 1580112206 vers le sud-ouest, fourche en (5,3 ; 50,5) :
  // raccourci ou boucle 1580112207, puis le long de la voie de retour jusqu'à l'escalier 1580112204 qui monte à l'entrée du quai ouest (entrance=main (-3,0 ; -0,4)).
  // Mise à jour OSM du 2026-11-17 : la file 1580112206 commence à la barrière d'entrée OSM (19,4 ; 28,5), reliée à la promenade par 1580408092 ; barrières OSM B1 aux deux
  // pointes de la boucle. Indices de fourche retrouvés par les coordonnées.
  const Q=OSM.paths.q,QLOOP=OSM.paths.qloop,QIN=OSM.paths.qin,XO=OSM.paths.xout,ENTRY0=[21.4,26.1];
  const at=(x,z)=>{let b=0,bd=1e9;Q.forEach((p,i)=>{const d=Math.hypot(p[0]-x,p[1]-z);if(d<bd){bd=d;b=i;}});return b;},F0=at(5.3,50.5),F1=at(-2.9,48.2);
  const EAST=OSM.paths.queue; // 1102233771 : de (16,5 ; 11,6) vers l'entrée sud (23,8 ; 87,7), passe par le départ de la file (22,3 ; 25,0) = EAST[2]
  // Sens de marche (propriétaire, 2026-11-15 : « le lift est la montée après la gare ») : gare vers le sud, lift droit sur l'axe nord-sud (s 44 → 136, OSM
  // « brake_run » + début de 541092982), puis les figures dans le lac, retour par la diagonale ouest (OSM « lift_hill », ici zone de freinage) et la courbe nord (OSM « launch_straight »).
  // Garage (OSM) : voie de maintenance 1221386549 (45 m, butoir au sud) qui se raccorde à ce retour, au nœud railway=switch (-15,2 ; -4,5), à 30 m avant la gare.
  // Propriétaire : « les trains vont au garage en marche arrière de la gare si l'aiguillage est orienté vers la voie ; l'aiguillage est un rail qui tourne sur lui-même, avec pour axe
  // le tube de rail » : yard.back (entrée en marche arrière depuis la gare, appareil en amont) et yard.rotary (rail rotatif). « L'aiguillage est un S » (propriétaire, 2026-11-15) :
  // yard.s, le tronçon mobile a deux faces (HYPOTHÈSE : une face droite = circuit, une face en S = voie de garage), le S est une courbe qui part du circuit au nœud OSM railway=switch
  // (bord de l'appareil côté gare, à 44,4 m en amont de l'arrêt de la tête du train) et rejoint la voie de maintenance OSM (3,4 m plus loin latéralement, ≈ 6 m en amont). Longueur
  // du S et durée de rotation (4 s) : ESTIMÉES.
  // Voie de garage : S OSM 1580112201 (du nœud railway=switch vers le sud) puis voie de maintenance 1221386549 ; le tronçon mobile en S va du nœud switch au 3e point du S (≈ 6 m).
  const lanePts=OSM.paths.gS.slice().reverse().slice(2).concat(OSM.paths.garage.slice().reverse().slice(1)),BRIDGE=OSM.paths.bridge.slice(0,3).reverse(); // pont de bois OSM 161214279 (layer 1) ; son 4e point = début du chemin de liaison QL
  return {
    id:'goudurix',title:'Goudurix',kind:'steel',trackName:'Voie tubulaire',goal:500,
    // 2 trains de 7 wagons, 28 places = 4 par wagon en 2 rangées de 2 (RCDB, Wikipédia). Longueur (2,55 m) et largeur (1,5 m) d'un wagon ESTIMÉES.
    car:{len:2.55,n:7,seats:4,abreast:2,w:1.5},
    // Trains rouges (propriétaire, 2026-11-15) ; teinte exacte et liseré gris sombre SUPPOSÉS ; voie tubulaire jaune et supports rouges d'après la photo du propriétaire (teintes assourdies).
    trains:[{name:'Train 1',col:'#9a2d28',col2:'#3a3a3e',wear:30},{name:'Train 2',col:'#9a2d28',col2:'#3a3a3e',wear:44}],
    track:{spine:'#c4a32e',rail:'#b9532f',support:'#8e3b2c'}, // poutre et traverses jaunes, rails tubulaires orange-rouge, supports rouille (photo du propriétaire, 2026-11-15),
    // (propriétaire) un seul train sur le lift ; le lift retient le train en haut si la zone de freinage suivante est occupée : comportement par défaut du moteur
    // Deux zones de freinage (propriétaire) : frein de bloc B1 (repère blk1) juste avant la portion droite sous le lift, Frein 2 (brk) sur la voie parallèle à la gare. Position d'après le propriétaire, emplacement exact ESTIMÉ.
    // Repères lus dans OSM (2026-11-16) : lift 541092982, B1 = zone « waiting » 1580112200, Frein 2 = zone « waiting » 1580112203 (voie parallèle à la gare, propriétaire).
    // Le train s'arrête à la fin de la zone OSM du Frein 2 (31 m avant la gare), 0,6 m avant le tronçon mobile de l'aiguillage (moteur 0.11.0).
    stopBack:.5,   // le train roule vers le sud ; côté d'embarquement déduit par le moteur (0.3.0+) : embarquement à l'OUEST (portillons à l'ouest, propriétaire ; entrée OSM à l'ouest)
    phys:{roll:.02,drag:.0004,vmin:3},
    // Garage : une seule voie (la voie de maintenance OSM), 2 trains au plus. Durée de rotation (4 s) et vitesse de manœuvre ESTIMÉES.
    yard:{at:'station',device:'switch',back:true,rotary:true,s:true,a:45.4,b:51.6,slide:1,side:-1,len:5.6,devName:'Aiguillage',devLabel:'l\'aiguillage',lanes:[{name:'Garage',pts:lanePts,cap:2}],move:{v:2.4,t:4}},
    stationPoly:OSM.polys.station,stationAt:[.4,0,12],stationRoofCol:'#9b8f7d',
    fade:[[.4,0,12]],   // toits qui s'effacent : gare
    // Quais ESTIMÉS (le bâtiment OSM, 6,8 m de large, ne couvre que la voie et ses abords) : embarquement à l'ouest (portillons), débarquement à l'est. Quai ouest ramené à 6,2 m
    // (propriétaire, 2026-11-16, lot 4 : l'escalier de la file 1580112204 est EN APPLIQUE à l'ouest de la gare, collé au mur, hors du quai ; le moteur le décale contre le mur et
    // dessine un palier rectangulaire à son sommet) : juste assez pour les 4 places d'attente par portillon.
    // Deux portillons par wagon, un par rangée de 2 places (propriétaire, 2026-11-16, lot 6) : 14 portillons, deux visiteurs par portillon, les opérateurs vérifient chaque rangée.
    plat:{load:3.9,exit:3,back:.6,front:1.6,gatesPer:'row'},   // quais limités au toit OSM 148159470 (wall=no), propriétaire 23/11 : 3,9 m (embarquement) et 3,0 m (débarquement) mesurés depuis l'axe de la voie, comme le moteur
    // Entrée (propriétaire, issue #9 : « ça dépasse trop ») : la barrière OSM est déjà dans la zone piétonne, aucun prolongement (mouthMax 0 : raccord retiré).
    queue:{entry0:ENTRY0,link:[],mouthMax:0,ways:[Q,QLOOP,QIN],   // barrière d'entrée au début du chemin de file OSM 1580112206 ; tronçons et fourche déduits des chemins de file OSM (lot 5, engine/queue.js deduceParts) ; parts = repli
      parts:[{pts:[ENTRY0].concat(Q.slice(Math.hypot(Q[0][0]-ENTRY0[0],Q[0][1]-ENTRY0[1])<1.5?1:0,F0+1))},
        // boucle 1580112207 : une barrière pivotante par pointe, déduite de la fourche (engine/queue.js forkGates, issue #34 ; nœuds OSM barrier=* plus lus)
        {name:'boucle nord',short:Q.slice(F0,F1+1),loop:QLOOP},
        {pts:Q.slice(F1).concat(QIN.slice(1,2))}]},
    // Arrivée : depuis le pont de bois et l'allée est (OSM 161214279, 161214274), ou depuis l'entrée sud, par le chemin 1102233771.
    approach:[{w:.5,pts:BRIDGE.slice().reverse().concat(QL,EAST.slice(0,3))},{w:.5,pts:EAST.slice(2).reverse()}],
    paths:[PROM,PROM2,QL,EAST,XO],
    // Entrée du quai ouest (OSM entrance=main, mur ouest de la gare) ; couloir d'attente à 2,8 m de la voie, entre les deux places de chaque portillon (ESTIMÉ ; lot 6 : portillons rapprochés du bord du quai)
    board:{via:[[-3.8,-0.4]],walk:2.8},
    // Sortie (OSM 2026-11-16) : porte entrance=exit (3,5 ; 5,5) du mur est, chemin 1580112210, escalier 1580112211, chemin 1580112209 ; raccord ESTIMÉ vers l'allée est et le pont de bois.
    exit:{door:XO[0],path:XO,
      tails:[[XO[XO.length-1],EAST[0]].concat(QL.slice().reverse(),BRIDGE),[XO[XO.length-1],EAST[0]].concat(EAST.slice(1))]},
    catwalks:{side:{Lift:1}},  // passerelle-escalier du lift À DROITE du sens de marche : information du propriétaire (2026-11-16), pas une estimation ; freins : côté choisi par le moteur
    jobsites:{liftFix:[8,70],chainRev:[8,70],trackRev:[42,60],brakeFix:[-10,30],brakeRev:[-10,30],trainRev:[-10,12],rearm:[5,-3]},
    view:{x:25,z:52,w:200,h:190,bounds:[-90,120,-60,170]},
    // Figures (affiche du plan des figures, docs/sources/goudurix-plan-figures-affiche.png, recalée sur le tracé OSM par la forme ; positions ESTIMÉES) : après la grande descente,
    // Butterfly (2 inversions, S de (29..48 ; 62..78), s ≈ 206–272), Batwing (2, ∞ au bord du lac, s ≈ 312–382), Loop (1, ligne droite à l'est après le Batwing, entre les repères 9 et 10 du plan, s ≈ 400–450 : placement du propriétaire), Double Corkscrew (2, S de l'extrémité sud-ouest, s ≈ 540–590).
    // Inversions dessinées (propriétaire, 2026-11-15 ; tools/specs/goudurix.json « inversions », générique) : Loop agrandi ×4 le long de la voie (boucle ESTIMÉE insérée entre s 388 et 455 au sol :
    // 200 m de voie au lieu de 52 m, hauteur 21 m, vue de dessus une ellipse de ≈ 67 x 7,5 m, x 48–56, z 28–95 ; le linéaire ajouté n'est pas dans OSM) ; Double Corkscrew = deux vrilles de 360°
    // (dévers 0 → 720°, déport hélicoïdal 3 m ESTIMÉ, s 538–592 au sol). Train tête en bas dessiné par le moteur (dessous de caisse, voie par-dessus).
    cams:{gare:{label:'Gare',x:3,z:0,s:17},file:{label:'File',x:0,z:40,s:7},lift:{label:'Lift',x:6,z:78,s:6.5},descente:{label:'Grande descente',x:29,z:96,s:8},
      butterfly:{label:'Butterfly',x:38,z:70,s:11},loop:{label:'Loop',x:54,z:62,s:6.5},batwing:{label:'Batwing',x:55,z:28,s:11},corkscrew:{label:'Double Corkscrew',x:19,z:92,s:9},
      frein:{label:'Frein 2',x:-6,z:30,s:8},garage:{label:'Garage',x:-14,z:10,s:11}},
    labels:()=>[['Gare',6,-4],['Lift — 36 m',12,78],['Grande descente',38,100],['Virage à 180°',14,128],['Butterfly',27,70],['Loop',66,62],['Batwing',60,22],['Double Corkscrew',3,92],
      ['Frein 2',-32,35],['Garage',-32,12],['Entrée',27,22],["File d'attente",-14,36],['Sortie',9,15]],
    // Le premier frein du parcours (B1) RALENTIT nettement le train (propriétaire) : vitesse ramenée à 8 m/s (≈ 29 km/h, ESTIMÉ) en passage normal ; arrêt seulement si le canton suivant est occupé.
    zones:{B1:{trim:{v:8}}},
    helpGarage:'<b>Garage</b> : une voie de maintenance, en amont de la gare (≈ 45 m avant l\'arrêt du train). L\'aiguillage est un rail rotatif : il tourne sur lui-même autour du tube de rail, pour présenter le circuit (P) ou la voie (1). '
      +'Pour garer un train : train vide à quai, portillons fermés, aiguillage sur 1 (attendre la fin de la rotation), puis Dispatch de la voie : le train recule de la gare jusqu\'au fond de la voie (il s\'arrête avant le butoir). Remettez l\'aiguillage sur P. '
      +'Pour le sortir : gare libre (au besoin, Frein 2 en MANU et serré pour retenir l\'autre train), aiguillage sur 1, puis Dispatch : il avance jusqu\'en gare ; aiguillage sur P. '
      +'L\'aiguillage ne tourne pas si un train est dessus ou tout près, et un train avec passagers ne quitte jamais le circuit. Dispatch choisit seul le sens : entrée si un train vide attend à quai et que la voie a de la place, sinon sortie du train de tête.'
  };
})();
