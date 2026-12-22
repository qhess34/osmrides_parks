'use strict';
/* Tonnerre 2 Zeus — configuration de l'attraction pour le moteur (engine/*.js).
   Les coordonnées viennent de lieux/parc/asterix/zeus.data.js (OpenStreetMap) ; ce qui est estimé est signalé. */
// Repère (0, 0) : premier nœud de la gare OSM n1088028160 (tools/migrer-origine.js, 2026-12-18 : x + 9, z - 0,11 m) ; les coordonnées citées dans les commentaires plus bas sont dans l'ancien repère.
const SITE=(()=>{
  // File d'attente dans le sens de marche : entrée sous la statue → escalier de la gare (OSM 93696870, relue le 2026-11-17 : barrière d'entrée, fourche est en (-12,2 ; 28,4)),
  // puis haut de l'escalier couvert OSM 1353118268 (entrée du quai). Réimport complet du 2026-11-20 (issue #33) : voie, gare, garage et file relus dans OSM.
  const ST=OSM.paths.stair,W=OSM.paths.queue.concat([ST[ST.length-1]]),SHORT_E=OSM.paths.short;
  const at=(x,z)=>{let b=0,bd=1e9;W.forEach((p,i)=>{const d=Math.hypot(p[0]-x,p[1]-z);if(d<bd){bd=d;b=i;}});return b;};
  const JB=at(-18.2,25.09),JA=at(-16.9,27.19),J2=at(-3.2,28.29),J1=at(4.9,16.29),ENTRY0=[-19.6,-5.51];
  // Promenades vers l'entrée : un seul chemin OSM 1101581904 (ouest → nord) ; PROM_W jusqu'au raccord (-30,1 ; -9,3), PROM_N de l'extrémité nord au raccord (-20,9 ; -6,7).
  const PROM=OSM.paths.prom,KW=PROM.findIndex(p=>Math.hypot(p[0]+21.1,p[1]+9.41)<1),PROM_W=PROM.slice(0,KW+1),PROM_N=PROM.slice(KW+1).reverse();
  const GM_=OSM.paths.garage,onGarage=x=>[x,GM_[0][1]+(x-GM_[0][0])*(GM_[GM_.length-1][1]-GM_[0][1])/(GM_[GM_.length-1][0]-GM_[0][0])]; // voie de maintenance réelle (OSM 938337765 + 938337766)
  return {
    id:'zeus',title:'Tonnerre 2 Zeus',kind:'wood',trackName:'Voie en bois',goal:400,
    car:{len:1.25,n:14,w:1.4},                  // 14 wagons de 2 places côte à côte ; longueur de wagon : station OSM de 18,1 m : 14 wagons de 1,25 m, soit 17,5 m (01/12, propriétaire), ESTIMÉE
    trains:[{name:'Train 1 « Éclair »',col:'#1c8a94',col2:'#f2c14e',wear:30},{name:'Train 2 « Foudre »',col:'#17727c',col2:'#d9dde2',wear:48}],
    stopBack:.5,
    phys:{roll:.098,drag:.0006,vmin:3},
    // Garage dans le prolongement de la gare (SITE.yard, voir docs/manoeuvres.md) : aiguillage = tronçon en S coulissant, une voie où les trains se rangent en file.
    // Voie de garage = voie de maintenance réelle (OSM) ; position et course du chariot (a, b, slide) déduites de la carte ; vitesse de manœuvre et durée de déplacement estimées.
    yard:{at:'station',device:'switch',a:1.1,b:9.1,slide:3.4,side:-1,lanes:[{name:'Garage',pts:[onGarage(26.6),onGarage(66.7)]}],move:{v:2.4,t:3}},
    // Premier tunnel (bas de la première descente) : polygone OSM man_made=tunnel 1353118256 (couvert le long de la voie par le moteur, issue #42) ; le polygone r18584330 recoupe la galerie à effets et la prolonge.
    // Second tunnel (propriétaire, 2026-11-16, repères 18-19 de docs/plans/zeus-trace-complete.png, RCDB : Tunnel, Tunnel) : galerie sombre à effets sur la diagonale qui revient de la boucle est vers le pied du lift.
    // Les DEUX tunnels sont maintenant dans OSM (propriétaire, 23/11 : tunnel=yes sur les tronçons 1353118257 et 1353118260 ; le second est en galerie 'roof', layer>0) : OSM.tunnels.
    // Réglage du second seulement : demi-largeur 2,3 m ESTIMÉE (le moteur n'en tire pas d'OSM, défaut 2,1). Il couvre s 872–900 dans OSM (l'ancien tracé à la main : 847–897).
    tunnels:[{},{w:2.3}],
    stationPoly:OSM.polys.station,stationAt:[9,2.39,9],
    fade:[[9,2.39,9],[16.3,-3.81,1.5],[58,-3.11,8],[5,11.29,4]],   // toits qui s'effacent : gare, poste de conduite, garage, escalier
    plat:{load:7.2,exit:3,back:.1,front:.4},   // exit : quai de débarquement côté nord jusqu'au mur (ESTIMÉ d'après le bâtiment OSM) ; couloir de descente au milieu
    // Entrée (propriétaire, issue #9) : file prolongée de 4,5 m dans la zone piétonne (45 % de ses 10 m de profondeur) et barrière d'entrée déplacée au bout,
    // devant la statue : AJUSTEMENT du jeu (le début du chemin de file OSM, et l'ancien nœud « Entrée T2Z », sont sous la statue, en (-28 ; -1,2)), voir engine/queue.js gateAtMouth.
    // File déduite des chemins de file OSM (issue #37) : chemin 93696870 + haut de l'escalier, raccourci ouest 937019288 (oneway), raccourci est 937019287 ; parts = repli.
    queue:{entry0:ENTRY0,link:[[-20.4,-9.31]],mouthMax:.45,gateAtMouth:true,ways:[W,OSM.paths.shortW,SHORT_E],
      parts:[
        {pts:[ENTRY0].concat(W.slice(0,JB+1))},
        // Repli écrit à la main (noms des fourches repris par la déduction) ; barrières : posées dans l'éditeur (GAME.barriers, issue #37).
        {name:'raccourci ouest',loop:W.slice(JB,JA+1),short:[W[JB],W[JA]]},
        {pts:W.slice(JA,J2+1)},
        {name:'raccourci est',loop:W.slice(J2,J1+1),short:SHORT_E||[W[J2],[-3.1,26.89],[-3,19.19],[-2.6,17.29],[-0.9,16.09],W[J1]]},
        {pts:W.slice(J1)}]},
    paths:[PROM],   // promenade OSM 1101581904 (plus dessinée avec le décor une fois déclarée dans la spec)
    approach:[{w:.6,pts:PROM_W.concat([[-20.2,-9.11]])},{w:.4,pts:PROM_N.concat([[-20.2,-9.11]])}],
    board:{via:[[5.1,7.79],[5,6.79]],walk:5.25},   // couloir d'attente derrière les places (lot 6 : portillons rapprochés du bord du quai, engine/garage.js PGATE)
    exit:{door:[8.3,-3.11],path:[[8.3,-3.11],[8.3,-4.21],[-2.1,-4.21],[-2,-7.41],[0.2,-8.91],[2.8,-8.91],[4.4,-9.81],[4.6,-11.41],[9.3,-15.61],[10.9,-19.51],[5.8,-20.21],[0.4,-25.11]]}, // sortie par la boutique ; la suite suit les chemins OSM (la promenade 1101581904 prolonge le trajet en (-8,6 ; -25), moteur : chemins.js)
    catwalks:false,                        // passerelles de service et escaliers du lift et des freins (issue #7) : aucun sur Zeus (demande du propriétaire)
    jobsites:{liftFix:[46.8,38.89],chainRev:[46.8,38.89],trackRev:[7,106.39],brakeFix:[-17,32.89],brakeRev:[-17,32.89],trainRev:[55,-4.71],rearm:[13,2.49]},
    cams:{gare:{label:'Gare',x:14,z:1.89,s:19},file:{label:'File',x:-11,z:18.89,s:14},lift:{label:'Lift',x:44,z:39.89,s:8.5},descente:{label:'Descente',x:17,z:97.89,s:9},tunnel2:{label:'Tunnel à effets',x:75,z:55.89,s:7},croisement:{label:'Croisement',x:61,z:69.89,s:9},zeus:{label:'Zeus',x:-20,z:-1.11,s:19}},
    // Moteurs (pneus) par zone : gare, Frein 1, voie de garage = freins + moteurs (défaut du moteur, ESTIMÉ, à confirmer par le propriétaire) ; SITE.zones pour changer.
  };
})();
