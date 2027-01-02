/* Rise of Pizza - personaggi che si girano e camminano: un atlante ciascuno, mezzo giro da davanti a dietro, specchiato per l'altro lato */
(() => {
  const G = RP, DPR = Art.DPR, PASSO = [0, 1, 2, 1, 0, -1, -2, -1];
  /* fotogramma in piedi e angolo da davanti; i due prima e i due dopo sono il passo */
  const LUNGO = [[2, 0], [7, 35], [11, 65], [15, 90], [19, 110], [23, 134], [27, 157], [31, 180]], CORTO = [[2, 0], [7, 40], [11, 65], [16, 98], [20, 125], [24, 156], [28, 180]];
  /* larghezza, altezza, colonne, asse del corpo, piedi, cima */
  const AT = { ...Object.fromEntries(['diavola', 'formaggi', 'capricciosa', 'napoli', 'ortolana', 'hawaiana', 'americana'].map(k => [k, [300, 270, 7, 150, 236, 57.6]])), ratto: [402, 334, 6, 148, 323, 12], forchetta: [338, 326, 7, 165.5, 313, 9], cipolla: [358, 339, 6, 165.5, 325, 9], golem: [358, 317, 6, 171, 307, 11], drago: [389, 290, 6, 196, 275, 11], polpo: [361, 286, 6, 164.5, 279, 10], forno: [390, 346, 6, 167.5, 339, 23], imperatore: [374, 285, 6, 183.5, 267, 9], maestro: [147, 166, 10, 77, 160, 4] };
  for (let i = 1; i < 5; i++) AT['maestro' + i] = AT.maestro; // aiutanti: stessa figura, sciarpa di un altro colore
  const TMP = document.createElement('canvas'), gira = a => { a %= TAU; return a > Math.PI ? a - TAU : a < -Math.PI ? a + TAU : a; };
  G.carica3 = k => { const i = Art.img('r:v_' + k); return i.decode ? i.decode().catch(() => { }) : Promise.resolve(); };
  /* disegna k con i piedi in X,Y: a = dove guarda (radianti dello schermo, null = resta com'era), passo = fase della camminata o null se fermo; e ricorda il verso tra un fotogramma e l'altro */
  G.figura = (c, k, X, Y, alt, e, a, passo, t, o = {}) => {
    if (G.E3 && G.E3.figura(c, k, X, Y, alt, e, a, passo, t, o)) return true; /* comandanti in 3D; il disegno qui sotto resta per chi non ha il 3D */
    const m = AT[k], im = m && Art.img('r:v_' + k); if (!m || !Art.pronta(im)) return false; const [w, h, col, ax, pi, su] = m, D = k === 'drago' || k === 'polpo' ? CORTO : LUNGO;
    if (e.gv == null) e.gv = a ?? Math.PI / 2; const dt = Math.min(.06, Math.max(0, t - (e.gt ?? t))); e.gt = t; if (a != null) { const d = gira(a - e.gv), v = dt * (o.v || 13); e.gv = gira(e.gv + (Math.abs(d) <= v ? d : Math.sign(d) * v)); }
    const g = gira(e.gv - Math.PI / 2) * 180 / Math.PI, q = Math.abs(g); if (e.gs == null || (q > 7 && q < 173)) e.gs = g >= 0 ? 1 : -1; let i = e.gd ?? 0, b = Math.abs(D[i][1] - q) - 5; D.forEach((x, j) => { const z = Math.abs(x[1] - q); if (z < b) { b = z; i = j; } }); e.gd = i;
    const f = D[i][0] + (passo == null ? 0 : PASSO[Math.floor((((passo / TAU) % 1) + 1) % 1 * 8) % 8]), s = alt / (pi - su), sx = f % col * w, sy = Math.floor(f / col) * h;
    c.save(); c.translate(X, Y - (o.z || 0)); if (o.rot) c.rotate(o.rot); c.scale(e.gs * s * (o.sx || 1), s * (o.sy || 1)); if (o.al != null) c.globalAlpha *= o.al; c.imageSmoothingQuality = 'high'; c.drawImage(im, sx + .5, sy + .5, w - 1, h - 1, -ax, -pi, w, h);
    if (o.flash > 0) { TMP.width = w; TMP.height = h; const x = TMP.getContext('2d'); x.drawImage(im, sx, sy, w, h, 0, 0, w, h); x.globalCompositeOperation = 'source-in'; x.fillStyle = o.fc || '#fff'; x.fillRect(0, 0, w, h); c.globalAlpha *= Math.min(.5, o.flash * 5); c.drawImage(TMP, -ax, -pi, w, h); } c.restore(); return true;
  };
})();
