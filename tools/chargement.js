#!/usr/bin/env node
/* Test de l'écran de chargement de jeu.html : NODE_PATH=$(npm root -g) MOTEUR=../osmrides/engine/ node tools/chargement.js [zeus menhir-express] [--shots=DIR]
   Serveur local lent (LENT ms par fichier). Ordinateur et iPhone 13 : écran dès l'ouverture, noms du catalogue, barre qui avance avec les fichiers sans reculer, effacé quand le jeu est prêt.
   Puis : fichier manquant, configuration illisible, moteur qui n'annonce rien, éditeur, essai automatique, page du lieu, mouvement réduit, file://. */
const { chromium, devices } = require('playwright'), http = require('http'), path = require('path'), fs = require('fs');
const root = path.resolve(__dirname, '..'), haut = path.dirname(root), LENT = 40, MOT = process.env.MOTEUR || '../osmrides/engine/';
const sites = process.argv.slice(2).filter(a => !a.startsWith('--')), shots = (process.argv.find(a => a.startsWith('--shots=')) || '').slice(8);
if (!sites.length) sites.push('zeus', 'menhir-express');
let fails = 0; const ok = (n, v, x) => { if (!v) fails++; console.log((v ? 'ok   ' : 'FAIL ') + n + (v || x === undefined ? '' : ' ' + JSON.stringify(x))); };
const srv = http.createServer((q, r) => { const f = path.join(haut, decodeURIComponent(q.url.split('?')[0]));
  setTimeout(() => fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': /\.js$/.test(f) ? 'text/javascript' : /\.html$/.test(f) ? 'text/html' : 'application/octet-stream' }); r.end(e ? '' : d); }), LENT); });
// chaque valeur prise par la barre, et l'écran au moment où le corps de la page est lu
const suivi = () => { window.V = []; new MutationObserver(() => { const b = document.getElementById('chBarre'); if (b && !document.getElementById('charge').hidden) { const v = +b.getAttribute('aria-valuenow'); if (V[V.length - 1] !== v) V.push(v); } })
  .observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-valuenow'] }); };
(async () => {
  await new Promise(r => srv.listen(0, r)); const base = `http://localhost:${srv.address().port}/${path.basename(root)}/`, b = await chromium.launch();
  const adresse = (el, plus) => `jeu.html?type=parc&lieu=asterix&el=${el}&moteur=${MOT}&mode=sandbox${plus || ''}`;
  const ouvre = async (vp, url, avant) => { const c = await b.newContext(Object.assign({ serviceWorkers: 'block' }, vp)), p = await c.newPage(); p.err = []; p.on('pageerror', e => p.err.push(String(e.message || e)));
    await p.addInitScript(suivi); if (avant) await avant(p); await p.goto(url, { waitUntil: 'commit' }); return p; };
  const jeu = p => p.waitForFunction(() => window.G && typeof applyGame === 'function' && document.readyState === 'complete' && !document.getElementById('charge'), null, { timeout: 30000 }).then(() => true, () => false);
  const PC = { viewport: { width: 1280, height: 800 } }, TEL = devices['iPhone 13'];
  const ecran = async (el, nom, vp) => {
    const p = await ouvre(vp, base + adresse(el)); await p.waitForFunction(() => window.V && V[V.length - 1] >= 40, null, { timeout: 30000 });
    const e = await p.evaluate(() => { const r = document.getElementById('charge').getBoundingClientRect(), b = document.getElementById('chBarre'); return { plein: r.width === innerWidth && r.height === innerHeight,
      dessus: !!document.elementFromPoint(innerWidth / 2, innerHeight / 2).closest('#charge'), nom: document.getElementById('chNom').textContent, lieu: document.getElementById('chLieu').textContent,
      role: b.getAttribute('role'), large: document.documentElement.scrollWidth <= innerWidth, attendu: LIEUX[0].elements.find(x => location.search.includes('el=' + x.id)).nom, nomLieu: LIEUX[0].nom }; });
    if (shots) { fs.mkdirSync(shots, { recursive: true }); await p.screenshot({ path: path.join(shots, el + '-' + nom + '.png') }); }
    ok(`${el} ${nom} : plein écran, au-dessus du jeu, sans débordement`, e.plein && e.dessus && e.large, e);
    ok(`${el} ${nom} : noms du catalogue, rôle progressbar`, e.nom === e.attendu && e.lieu === e.nomLieu && e.role === 'progressbar', e);
    ok(`${el} ${nom} : effacé, jeu prêt`, await jeu(p));
    const V = await p.evaluate(() => V); ok(`${el} ${nom} : barre jamais en recul, plus de 25 pas, jusqu'à 100`, V.every((v, i) => !i || v > V[i - 1]) && V.length > 25 && V[V.length - 1] === 100, V);
    ok(`${el} ${nom} : aucune erreur de page`, !p.err.length, p.err); await p.context().close();
  };
  for (const el of sites) await Promise.all([ecran(el, 'ordinateur', PC), ecran(el, 'téléphone', TEL)]);
  const el = sites[0], file = []; // cas indépendants, lancés deux par deux
  const cas = (nom, url, avant, verifie, vp) => file.push(async () => { const p = await ouvre(vp || PC, url, avant); ok(nom, await verifie(p), p.err); await p.context().close(); });
  const message = re => p => p.waitForFunction(r => new RegExp(r).test(document.body.innerText) && !document.getElementById('charge'), re, { timeout: 20000 }).then(() => true, () => false);
  cas('attraction inconnue : message lisible', base + adresse('rien'), null, message('Attraction inconnue'));
  cas('moteur introuvable : message lisible', base + adresse(el), p => p.route('**/engine/moteur.js', r => r.abort()), message('introuvable'));
  cas('fichier du moteur absent : message lisible', base + adresse(el), p => p.route('**/noyau/carte.js', r => r.abort()), message('Moteur incomplet'));
  cas('configuration illisible : écran retiré', base + adresse(el), p => p.route('**/' + el + '.js', r => r.fulfill({ contentType: 'text/javascript', body: 'const SITE={;' })),
    p => p.waitForFunction(() => document.getElementById('app') && !document.getElementById('charge'), null, { timeout: 20000 }).then(() => true, () => false));
  const muet = noms => p => p.addInitScript(n => { const d = window.dispatchEvent; window.dispatchEvent = e => n.includes(e.type) ? true : d.call(window, e); }, noms);
  cas('moteur qui n\'annonce pas sa progression : écran effacé, jeu prêt', base + adresse(el), muet(['t2z-moteur-progres']), jeu);
  cas('moteur très ancien, aucun évènement : écran effacé, jeu prêt', base + adresse(el), muet(['t2z-moteur-progres', 't2z-moteur-charge']), jeu);
  for (const [n, plus] of [['éditeur', '&editeur=1'], ['essai automatique', '&editeur=1&essai=1']]) cas(n + ' : jamais d\'écran', base + adresse(el, plus), null, async p => await jeu(p) && !(await p.evaluate(() => V.length)));
  cas('page du lieu : écran sans lien de sortie', base + adresse(el, '&dans=lieu'), null, async p => { await p.waitForFunction(() => window.V && V.length > 3); return !(await p.$('#chRetour')) && jeu(p); });
  cas('mouvement réduit : aucune transition', base + adresse(el), null, async p => { await p.waitForFunction(() => window.V && V.length > 3); return p.evaluate(() => getComputedStyle(document.querySelector('#chBarre i')).transitionDuration === '0s'); }, Object.assign({ reducedMotion: 'reduce' }, PC));
  cas('file:// : jeu prêt', 'file://' + root + '/' + adresse(el), null, async p => await jeu(p) && !p.err.length);
  const suite = async () => { while (file.length) await file.shift()(); }; await Promise.all([suite(), suite()]);
  await b.close(); srv.close(); console.log(fails ? 'FAIL (' + fails + ')' : 'PASS'); process.exit(fails ? 1 : 0);
})();
