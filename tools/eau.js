#!/usr/bin/env node
/* Test d'un parcours d'eau (check.js, save.js et mobile.js sont écrits pour des trains) : node tools/eau.js <site> [--seulement=journee,sauvegarde,telephone,editeur]
   journée complète (carrière), sauvegarde et reprise, téléphone émulé (iPhone 13, tactile), éditeur (copie jetable du dépôt, rien n'est enregistré ici).
   Moteur local : MOTEUR=../osmrides/engine/ ; éditeur : dépôt du moteur OSMRIDES (défaut ../osmrides). Les parties tournent en parallèle. */
const { chromium, devices } = require('playwright'), path = require('path'), fs = require('fs'), os = require('os');
const A = process.argv.slice(2), site = A.find(a => !a.startsWith('-')) || 'menhir-express', SEUL = ((A.find(a => a.startsWith('--seulement=')) || '').slice(12) || 'journee,sauvegarde,telephone,editeur').split(',');
const root = path.resolve(__dirname, '..'), MO = process.env.MOTEUR ? '&moteur=' + process.env.MOTEUR : '', ENG = path.resolve(root, process.env.OSMRIDES || '../osmrides');
const URL = m => `file://${root}/jeu.html?type=parc&lieu=asterix&el=${site}${MO}&mode=${m}`;
let fails = 0; const sleep = ms => new Promise(r => setTimeout(r, ms));
const ok = (n, c, info) => { if (!c) fails++; console.log((c ? 'ok   ' : 'FAIL ') + n + (info !== undefined && !c ? ' ' + JSON.stringify(info) : '')); return c; };
// l'éditeur ne sert pas sw.js (mode hors ligne du jeu) : même message 404 pour toutes les attractions, ignoré
const surveille = (p, E) => { p.on('pageerror', e => E.push(String(e.message || e))); p.on('console', m => { if (m.type() === 'error' && !/bad HTTP response code \(404\) was received when fetching the script/.test(m.text()) && !/(\.game|\/lieu)\.js$/.test((m.location() || {}).url || '')) E.push('console: ' + m.text()); }); };
const pret = p => p.waitForFunction(() => window.G && window.t2zSave && typeof LIFTS !== 'undefined', null, { timeout: 20000 });
// avance de `s` secondes de jeu, relève les chevauchements de bateaux (1 pas sur 10 ; dans un bassin, deux bouées peuvent être côte à côte : distance réelle sur l'eau) ; par tranches, pour ne pas bloquer la page
const avance = async (p, s) => { const r = { c: 0, max: 0 }; for (let t = 0; t < s; t += 300) { const q = await p.evaluate(n => { let c = 0, m = 0; const libre = o => !!BASSIN && BASSIN.libre(milieu(o)), ecart = (o, b) => { const u = poseBateau(o), v = poseBateau(b); return Math.hypot(u.x - v.x, u.z - v.z); };
  for (let i = 0; i < n * 20; i++) { step(.05); if (i % 10) continue;
  if (typeof enPanne === 'function' && !G.job && enPanne().length) act('job', enPanne()[0].fix.type); // panne : l'équipe technique dépanne
  for (const o of bateaux) { m = Math.max(m, o.v); for (const b of bateaux) if (b !== o && aval(o.s, b.s) < EAU.len - .05 && !((libre(o) || libre(b)) && ecart(o, b) > EAU.len - .05)) c++; } } return [c, m]; }, Math.min(300, s - t)); r.c += q[0]; r.max = Math.max(r.max, q[1]); } return r; };
// parties reprises identiques, positions à 2 cm près (arrondis de la sauvegarde)
const pareil = (a, b) => { const A = JSON.parse(a), B = JSON.parse(b), P = x => x.b.map(q => q[0]); const ok = P(A).every((s, i) => Math.abs(s - P(B)[i]) < .021); for (const x of [A, B]) x.b = x.b.map(q => q[1]); return ok && JSON.stringify(A) === JSON.stringify(B); };
const marche = p => p.evaluate(() => { act('speed', 0); G.wx.next = 1e6; LIFTS.forEach((q, k) => { if (!G.lifts[k]) act('liftEau', k); }); if (!G.convoyeur) act('tapisGare'); if (!G.open) act('open'); BARS.forEach((b, i) => { if (!QOUV && !b.open) toggleBar(i); }); }); // barrières de file : ouvertes jusqu'à ce qu'un trajet soit libre

const parties = {
  async journee(b) {
    const E = [], p = await b.newPage({ viewport: { width: 1280, height: 800 } }); surveille(p, E); await p.goto(URL('career')); await pret(p); await p.click('[data-act=closeHelp]').catch(() => {});
    const d = await p.evaluate(() => ({ n: bateaux.length, range: bateaux.every(o => o.v === 0), frein: FREINS.length, plateau: typeof PLATEAU !== 'undefined' && !!PLATEAU, lifts: LIFTS.map((q, k) => surLift(k)), gare: dansStation() }));
    ok('départ : bateaux rangés, à l\'arrêt (ou en gare et sur les lignes de frein ; bouées à plateau tournant : réparties)', (d.range || d.frein || d.plateau) && d.gare > 0 && (d.frein || d.plateau || d.lifts.every(Boolean)), d);
    await marche(p); let c = 0, v = 0, g; do { const r = await avance(p, 900); c += r.c; v = Math.max(v, r.max); g = await p.evaluate(() => ({ min: Math.round(G.played / (ESTIME.HORLOGE || .5) / 2), riders: G.stats.riders, disp: G.stats.disp, sat: Math.round(G.sat), money: Math.round(G.money), over: G.over, tours: Math.min(...bateaux.map(o => o.tours)), file: G.queue.length })); } while (g.min < 540 && !g.over); // min : secondes de simulation / 2 (540 = 1080 s, la journée de l'ancienne horloge)
    console.log('     journée : ' + JSON.stringify(g));
    ok('journée complète sans fin de partie', g.min >= 540 && !g.over, g); ok('passagers transportés', g.riders > 300, g); ok('satisfaction au moins 50 %', g.sat >= 50, g);
    ok('aucun chevauchement de bateaux, vitesse plausible', c === 0 && v < 25, [c, v]); ok('tous les bateaux bouclent', g.tours >= 3, g);
    await p.evaluate(() => act('evac')); await avance(p, 1); ok('évacuation : le quai se vide', await p.evaluate(() => G.plat.every(x => !x)));
    await p.evaluate(() => { act('bilan'); }); ok('bilan affiché', await p.evaluate(() => !$('mBil').classList.contains('hidden')));
    ok('journée : 0 erreur de page', !E.length, E.slice(0, 3)); await p.close();
  },
  async sauvegarde(b) {
    const E = [], ctx = await b.newContext({ viewport: { width: 1280, height: 800 } }), p = await ctx.newPage(); surveille(p, E); await p.goto(URL('career')); await pret(p); await marche(p); await avance(p, 900);
    const snap = () => JSON.stringify({ t: +G.time.toFixed(1), r: G.stats.riders, m: Math.round(G.money), q: G.queue.length, l: G.lifts, c: G.convoyeur, f: G.freins, o: G.open, a: G.auto, b: bateaux.map(o => [+o.s.toFixed(2), o.seats.filter(Boolean).length]), p: G.plat.map(x => x ? 1 : 0) });
    await p.evaluate(() => { act('liftEau', LIFTS.length - 1); act('auto'); }); await avance(p, 5); const av = await p.evaluate(() => { t2zSave.save(); return null; }).then(() => p.evaluate(snap));
    await p.reload(); await pret(p); const ap = await p.evaluate(snap); ok('partie reprise à l\'identique (bateaux, passagers, lifts, tapis, file)', pareil(av, ap), { av, ap });
    await p.evaluate(() => { act('auto'); act('liftEau', LIFTS.length - 1); act('speed', 0); G.wx.next = 1e6; }); const r0 = await p.evaluate(() => G.stats.riders), r = await avance(p, 600); ok('la partie reprise continue', r.c === 0 && await p.evaluate(x => G.stats.riders > x, r0));
    await p.goto(URL('sandbox')); await pret(p); ok('bac à sable séparé de la carrière', await p.evaluate(() => G.sandbox && G.stats.riders === 0));
    ok('sauvegarde : 0 erreur de page', !E.length, E.slice(0, 3)); await ctx.close();
  },
  async telephone(b) {
    for (const [nom, w, h] of [['portrait', 390, 844], ['petit', 360, 640], ['paysage', 844, 390]]) {
      const E = [], ctx = await b.newContext({ ...devices['iPhone 13'], viewport: { width: w, height: h }, screen: { width: w, height: h } }), p = await ctx.newPage(), T = n => 'téléphone ' + nom + ' : ' + n; surveille(p, E);
      await p.goto(URL('sandbox')); await pret(p); await p.evaluate(() => act('help')); const a = await p.evaluate(() => { const r = document.querySelector('#mHelp [data-act=closeHelp]').getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight + 1; });
      ok(T('aide : bouton Fermer visible'), a); await p.tap('[data-act=closeHelp]'); await p.evaluate(() => { act('speed', 0); G.wx.next = 1e6; });
      const deb = () => document.documentElement.scrollWidth <= innerWidth && document.body.scrollWidth <= innerWidth; ok(T('pas de défilement horizontal'), await p.evaluate(deb));
      await p.tap('#tabs [data-arg=pupitre]'); await sleep(350);
      const pet = await p.evaluate(() => [...document.querySelectorAll('#desk button')].map(e => [e.id, e.getBoundingClientRect()]).filter(([, r]) => r.width > 0 && Math.min(r.width, r.height) < 43.5).map(([i, r]) => i + ' ' + Math.round(r.width) + 'x' + Math.round(r.height))); ok(T('boutons du pupitre d\'au moins 44 px'), !pet.length, pet);
      const coupe = await p.evaluate(() => [...document.querySelectorAll('#desk button')].filter(e => e.getBoundingClientRect().width > 0 && e.scrollWidth > e.clientWidth + 1).map(e => e.id + ' « ' + e.textContent + ' »'));
      for (const [id, f] of [['#bOpen', 'G.open'], ['#bLift0', 'G.lifts[0]'], ['#bLift1', 'G.lifts[1]'], ['#bTapisG', 'G.convoyeur'], ['#bFr0', 'G.freins[0]'], ['#bAuto', 'G.auto']]) { if (!await p.$(id) || !await p.locator(id).isVisible()) continue; const v = await p.evaluate(f); await p.tap(id); ok(T('toucher ' + id), v !== await p.evaluate(f)); if (v) await p.tap(id); }
      const coupe2 = await p.evaluate(() => [...document.querySelectorAll('#desk button')].filter(e => e.getBoundingClientRect().width > 0 && e.scrollWidth > e.clientWidth + 1).map(e => e.id + ' « ' + e.textContent + ' »')); ok(T('textes des boutons non coupés'), !coupe.length && !coupe2.length, coupe.concat(coupe2));
      await p.tap('#bStop'); ok(T('arrêt d\'urgence'), await p.evaluate(() => G.estop)); await p.tap('#bStop'); ok(T('pupitre sans débordement'), await p.evaluate(deb));
      await p.tap('#tabs [data-arg=carte]'); await sleep(350); await avance(p, 60); const s0 = await p.evaluate(() => { for (let i = 0; i < 6; i++) render(.05); cam.g = null; return [cam.x, cam.z, cam.s]; }), cdp = await ctx.newCDPSession(p);
      const r = await p.evaluate(() => { const r = cv.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height * .5]; }), to = (t, P) => cdp.send('Input.dispatchTouchEvent', { type: t, touchPoints: P.map((q, i) => ({ x: q[0], y: q[1], id: i })) });
      await to('touchStart', [r]); for (let i = 1; i <= 8; i++) { await to('touchMove', [[r[0] - 8 * i, r[1] + 4 * i]]); await sleep(16); } await to('touchEnd', []); const s1 = await p.evaluate(() => [cam.x, cam.z, cam.s]); ok(T('un doigt déplace la carte'), Math.hypot(s1[0] - s0[0], s1[1] - s0[1]) > .5, [s0, s1]);
      const pin = d => [[r[0] - d / 2, r[1]], [r[0] + d / 2, r[1]]]; await to('touchStart', pin(60)); for (let i = 1; i <= 8; i++) { await to('touchMove', pin(60 + 12 * i)); await sleep(16); } await to('touchEnd', []); ok(T('deux doigts zooment'), await p.evaluate(s => cam.s > s * 1.4, s1[2]));
      ok(T('0 erreur de page'), !E.length, E.slice(0, 3)); await ctx.close(); }
  },
  async editeur(b) {
    const L = require(path.join(ENG, 'tools/recette/lib.js')), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'eau-ed-')), dir = path.join(tmp, 'jeu');
    fs.cpSync(root, dir, { recursive: true, filter: f => path.basename(f) !== '.git' }); const s = L.lancerEditeur(dir, 8798);
    try { await s.pret; const E = [], p = await b.newPage({ viewport: { width: 1280, height: 800 } }); surveille(p, E);
      const vu = () => p.waitForFunction(() => window.ED && ED.ready && ED.isReady(), null, { timeout: 60000 }), e = x => p.evaluate(x), charge = async (n, f) => { await f(); await p.waitForFunction(k => ED.chargements() > k && ED.ready && ED.isReady(), n, { timeout: 60000 }).catch(() => {}); await sleep(400); };
      await p.goto('http://127.0.0.1:8798/editor/?site=parc/asterix/' + site); await vu(); await sleep(500);
      ok('éditeur : l\'attraction s\'ouvre, 0 erreur', !E.length && await e(`ED.E('bateaux.length')`) === await e(`ED.E('EAU.boats')`), E.slice(0, 3));
      ok('éditeur : garde-corps en bois lus', await e(`(ED.draft().look||{}).rail`) === 'wood');
      // réglages : fenêtre ouverte en cliquant l'objet (moteur après 0.29.0) ; avant, panneau « Bateaux » dont les champs portent un numéro
      const clic = await e(`!!ED.objet`), ongl = await e(`ED.onglets().includes('bateaux')`), nbB = ongl ? '[data-p="water.boats"]' : '[data-eau="boats"]', plB = ongl ? '[data-p="water.boat.seats"]' : '[data-eau="boat.seats"]', // bateaux : onglet de la fenêtre « Attraction » (moteur après 0.30.0)
        fen = async id => { if (clic) { await p.evaluate(([id, o]) => o && id === 'bateau' ? ED.attr('bateaux') : ED.objet({ t: 'secEau', id }), [id, ongl]); await sleep(100); } }, ch = (c, k) => '#eau' + c + (clic ? '' : k), va = q => e(`!!document.querySelector('${q}')`), frein = async k => { await fen('F' + (k + 1)); return va(ch('F', k)); };
      await fen('bateau'); const nbp = await va(nbB) && await va(plB); await fen('Lift' + await e(`ED.E('LIFTS.length')`)); ok('éditeur : réglages des bateaux et du dernier lift', nbp && await va(ch('M', await e(`ED.E('LIFTS.length')`) - 1)));
      const nb = await e(`ED.E('EAU.boats')`) > 20 ? 20 : 7, dl = await e(`ED.E('LIFTS.length')`) - 1;
      const met = (sel, v) => p.evaluate(([q, v]) => { const i = document.querySelector(q); i.value = v; i.dispatchEvent(new Event('change')); }, [sel, v]);
      await fen('bateau'); await charge(await e('ED.chargements()'), () => met(nbB, String(nb))); ok('éditeur : ' + nb + ' bateaux appliqués', await e(`ED.draft().site.water.boats`) === nb && await e(`ED.E('bateaux.length')`) === nb, await e(`ED.E('bateaux.length')`));
      await fen('Lift' + (dl + 1)); await charge(await e('ED.chargements()'), () => met(ch('M', dl), 'planches')); ok('éditeur : dernier lift à planches', await e(`ED.E("SECT.filter(q=>q.t==='lift')[LIFTS.length-1].belt")`) === 'planches');
      if (await e(`ED.E('FREINS.length') > 1`)) { // lignes de frein : départs par capteurs (moteur 0.28.1)
        await p.evaluate(() => setSite(['scripts'], { capteurs: [{ id: 'c1', name: 'A', x: 0, z: 0, y: 0 }], liste: [{ id: 's1', name: 'S', quand: { q: 'arrive', c: 'c1' }, blocs: [{ b: 'frein', z: 'F1', e: 'serre' }] }] })); await p.waitForFunction(() => !document.querySelector('#eauF0,#eauF'), null, { timeout: 8000 }).catch(() => {}); // appliqué sans recharger
        ok('éditeur : frein commandé par un script, nombre de bateaux non demandé', !(await frein(0)));
        if (await e(`!!document.querySelector('#eauDep')`)) { ok('éditeur : départ des freins par scripts', await e(`document.querySelector('#eauDep').value === 'scripts'`) && !(await frein(1)));
          await charge(await e('ED.chargements()'), () => met('#eauDep', 'cantons')); ok('éditeur : retour aux cantons, scripts arrêtés', await frein(0) && await e(`ED.E('departs()') === 'cantons' && /cantons/.test(ED.E('scriptsEd()').coupe)`)); } }
      if (await e(`ED.E("typeof contoursQuai==='function'&&!!QUAI&&!(typeof PLATEAU!=='undefined'&&PLATEAU)")`)) { // zone d'attente du quai (moteur 0.29.0) : un vrai glisser d'un sommet sur la carte
        await p.evaluate(() => { ED.objet ? ED.objet('quai') : document.querySelector('#bLookQuai').click(); }); await sleep(300); await p.evaluate(() => document.querySelector('#bQArea').click()); await sleep(300);
        ok('éditeur : quai cliquable, zone d\'attente proposée ou dessinée, pas de travées', await e(`ED.quais().length === 2 && (ED.areaEd() ? JSON.stringify(ED.area()) === JSON.stringify(ED.draft().boardAreas[0].pts) : ED.area().length === 4) && !document.querySelector('#bQDepth')`));
        const v = await e(`(() => { const P = ED.area(), q = P[2], w = P[1], l = Math.hypot(q[0] - w[0], q[1] - w[1]); return [q, [q[0] + (q[0] - w[0]) / l * 4, q[1] + (q[1] - w[1]) / l * 4]]; })()`), px = q => p.evaluate(q => ED.toScr(q[0], q[1]), q);
        const A = await px(v[0]), B = await px(v[1]); await p.keyboard.down('Alt'); await p.mouse.move(A[0], A[1]); await p.mouse.down(); await p.mouse.move((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, { steps: 4 }); await p.mouse.move(B[0], B[1], { steps: 4 }); await p.mouse.up(); await p.keyboard.up('Alt'); await sleep(400);
        const z = await e(`({ ed: ED.areaEd(), n: ED.E('BRES.length'), p: ED.area()[2] })`); ok('éditeur : sommet glissé, la zone s\'agrandit et reçoit des places', z.ed && z.n > 0 && Math.hypot(z.p[0] - v[1][0], z.p[1] - v[1][1]) < .5, [z, v, A, B]);
        if (process.env.CAPTURE) await p.screenshot({ path: process.env.CAPTURE }); }
      if (await e(`ED.E("typeof PLATEAU!=='undefined'&&!!PLATEAU")`)) { // gare à plateau tournant : vitesse au bord, seule, bornée
        await p.evaluate(() => ED.attr('gare')); await sleep(200); ok('éditeur : onglet Gare, vitesse du plateau de 0,1 à 0,8 m/s, pas de zone d\'attente', await va('[data-p="water.stationSpeed"]') && !(await va('#eauQuai')) && !(await va('#eauTG')) && /plateau/i.test(await e(`document.querySelector('[data-p="water.stationSpeed"]').closest('.fld').textContent`)));
        await charge(await e('ED.chargements()'), () => met('[data-p="water.stationSpeed"]', '0.6')); ok('éditeur : vitesse du plateau appliquée', await e(`ED.E('G.vGare')`) === .6, await e(`ED.E('G.vGare')`)); }
      const er = await e(`JSON.stringify(ED.errors?ED.errors():[])`).catch(() => '[]'); ok('éditeur : 0 erreur après réglages', !E.length, [E.slice(0, 3), er]); await p.close();
    } finally { await s.arreter(); fs.rmSync(tmp, { recursive: true, force: true }); }
  }
};
(async () => { const b = await chromium.launch();
  await Promise.all(SEUL.map(async k => { const t = Date.now(); try { await parties[k](b); } catch (e) { ok(k + ' : exception', false, String(e.message).split('\n')[0]); } console.log('-- ' + k + ' ' + Math.round((Date.now() - t) / 1000) + ' s'); }));
  await b.close(); console.log(fails ? `FAIL (${fails})` : 'PASS'); process.exit(fails ? 1 : 0); })();
