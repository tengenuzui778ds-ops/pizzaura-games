/* Rise of Pizza - gli attacchi dei boss arrivati con la 4.5. Ogni funzione parte quando il boss la sceglie e torna quanti secondi dura.
   K sono gli attrezzi dell'arena: K.B il boss, K.T chi sta puntando, K.ira(a, b) b quando è infuriato */
(() => {
  const G = RP, R = Math.random, tra = (a, b) => a + R() * (b - a);
  const dentro = (K, x, y, m = 1.2) => [clamp(x, m, K.LX - m), clamp(y, m + .3, K.LY - m)];
  G.MOSSE = {
    moscone: K => [
      () => { const n = K.ira(2, 4); let i = 0; const go = () => { if (i++ < n) K.carica(K.ang(K.B, K.T), 7, 10.5, .42, .95, () => K.dopo(.16, go)); }; go(); return .9 + n * 1.05; },
      () => { for (let i = 0; i < K.ira(4, 7); i++) K.dopo(i * .2, () => K.lancia({ x0: K.B.x, y0: K.B.y, x: K.T.x + tra(-1.6, 1.6), y: K.T.y + tra(-1.6, 1.6), T: .8, r: .95, d: .6, s: 'r:p_larva', w: .8, seg: 1, poi: (x, y) => K.pozza({ x, y, r: 1.1, t: 5, T: 5, d: .5, lenta: .6, col: '#9ccf3a' }) })); return 2; },
      () => { for (let i = 0; i < K.ira(7, 12); i++) K.dopo(i * .13, () => K.nem({ a: R() * TAU, v: 3.9, d: .42, s: 'r:p_mosca', w: .62, r: .26, cerca: 1.9, vita: 4.2 })); return 2.1; },
      () => { const g = R() * 6; for (let i = 0; i < K.ira(30, 46); i++) K.dopo(i * .06, () => K.nem({ a: g + Math.sin(i * .32) * 1.5 + i * .09, v: 4.9, d: .42, s: null, col: '#b6f25a', r: .2 })); return K.ira(2.2, 3.1); }
    ],
    tartufo: K => [
      () => { for (let i = 0; i < K.ira(3, 5); i++) K.dopo(i * .4, () => K.segL(K.B.x, K.B.y, K.ang(K.B, K.T), 8.5, .95, .52, .9, { col: '#ffd76a' })); K.dopo(K.ira(1.3, 2.1), () => K.segC(K.ang(K.B, K.T), 3.4, 1, .5, 1, { col: '#ffd76a' })); return K.ira(2.2, 3); },
      () => { for (let i = 0; i < K.ira(3, 5); i++) K.dopo(i * .42, () => K.lancia({ x0: K.B.x, y0: K.B.y, x: K.T.x + tra(-.9, .9), y: K.T.y + tra(-.9, .9), T: .9, r: 1.35, d: .95, s: 'r:p_tartufo', w: 1.05, seg: 1, alt: 2.8, poi: (x, y) => { const g = R(); for (let j = 0; j < 6; j++) K.nem({ x, y, a: g + j / 6 * TAU, v: 4.6, d: .4, s: null, col: '#a9805a', r: .2, vita: 1.1 }); } })); return 2.5; },
      () => { const a = K.ang(K.B, K.T), d = Math.min(8, K.dist(K.B, K.T)), n = Math.ceil(d / 1.1); for (let i = 1; i < n; i++) K.dopo(i * .12, () => K.seg(K.B.x + Math.cos(a) * i * 1.1, K.B.y + Math.sin(a) * i * 1.1, .8, .5, .7, { col: '#a9805a' })); K.dopo(n * .12 + .15, () => K.salta(...dentro(K, K.T.x, K.T.y, 1.4), .8, 2, 1.2, { col: '#a9805a' })); return n * .12 + 1.7; },
      () => { K.anello(K.ira(18, 26), 4, .5, { buco: 3, s: 'moneta', w: .55 }); K.dopo(.7, () => K.anello(K.ira(18, 26), 4.4, .5, { buco: 3, s: 'moneta', w: .55 })); return 1.9; }
    ],
    bufala: K => [
      () => { const n = K.ira(2, 4); let i = 0; const go = () => { if (i++ < n) K.carica(K.ang(K.B, K.T), 10, 12, .6, 1.15, () => { for (let j = 0; j < 3; j++) { const [x, y] = dentro(K, K.T.x + tra(-2, 2), K.T.y + tra(-2, 2), .9); K.dopo(j * .1, () => K.seg(x, y, .95, .7, .7, { col: '#d9c08a' })); } K.dopo(.3, go); }); }; go(); return 1 + n * 1.35; },
      () => { K.seg(K.B.x, K.B.y, 2.5, .75, 1.1, { col: '#e9d7b4' }); for (let i = 0; i < K.ira(2, 3); i++) K.dopo(.75 + i * .5, () => K.anello(22, 4.6, .55, { buco: 2, s: null, col: '#fff0cf', r: .25 })); return K.ira(2.3, 2.8); },
      () => { for (let i = -1; i <= 1; i++) { const a = K.ang(K.B, K.T) + i * .34, l = (x, y, n) => { const [X, Y] = dentro(K, x + Math.cos(a) * 2.3, y + Math.sin(a) * 2.3, .8); K.lancia({ x0: x, y0: y, x: X, y: Y, T: .55, r: 1, d: .7, s: 'mozzarella', w: .95, seg: 1, poi: () => n > 1 && K.dopo(.04, () => l(X, Y, n - 1)) }); }; l(K.B.x, K.B.y, K.ira(3, 4)); } return 2.2; },
      () => { K.segC(K.ang(K.B, K.T), 5.2, .7, .75, 1, { col: '#fff4dc', lenta: 1.4 }); K.dopo(.85, () => K.B.hp > 0 && K.carica(K.ang(K.B, K.T), 9, 11, .45, 1.1)); return 2.3; }
    ],
    fantasma: K => [
      () => { const n = K.ira(4, 7), g = K.ang(K.B, K.T); for (let i = 0; i < n; i++) K.dopo(i * .22, () => K.nem({ a: g + (i - (n - 1) / 2) * .5, v: 4, d: .62, s: 'r:p_disco', w: .95, r: .36, cerca: 1.5, vita: 4.4 })); return 2.2; },
      () => { const n = K.ira(2, 3); let i = 0; const go = () => { if (i++ >= n || K.B.hp <= 0) return; const a = K.ang(K.T, K.B) + N(), [x, y] = dentro(K, K.T.x + Math.cos(a) * 1.5, K.T.y + Math.sin(a) * 1.5, 1.2); K.salta(x, y, .6, 1.5, .8, { col: '#8fe6ff' }); K.dopo(.75, () => { K.segC(K.ang(K.B, K.T), 3.1, .8, .5, .9, { col: '#bff3ff' }); K.dopo(.55, go); }); }; go(); return .5 + n * 1.35; },
      () => { const x = K.T.x, y = K.T.y, g = R() * TAU, v = 1 + Math.floor(R() * 8); for (let i = 0; i < 10; i++) if (i !== v) K.seg(...dentro(K, x + Math.cos(g + i / 10 * TAU) * 2.1, y + Math.sin(g + i / 10 * TAU) * 2.1, .7), .85, 1, .8, { col: '#8fe6ff' }); K.dopo(.75, () => K.seg(...dentro(K, x, y, .7), 1.5, .8, 1, { col: '#8fe6ff' })); return 2.1; },
      () => { K.pozza({ x: K.T.x, y: K.T.y, r: 2, t: 4.5, T: 4.5, d: .3, lenta: .5, col: '#5ac8e0' }); K.anello(K.ira(16, 24), 3.8, .48, { buco: 2, s: null, col: '#bff3ff', r: .25 }); return 1.5; }
    ],
    granchio: K => [
      () => { for (let i = 0; i < K.ira(2, 3); i++) K.dopo(i * .8, () => { const g = R() * N(), x = K.T.x, y = K.T.y; for (const a of [g, g + N() / 2]) K.segL(x - Math.cos(a) * 4, y - Math.sin(a) * 4, a, 8, 1, .7, .95, { col: '#ffb08a' }); }); return K.ira(2, 2.8); },
      () => { for (let i = 0; i < K.ira(9, 15); i++) K.dopo(i * .12, () => K.nem({ a: R() * TAU, v: tra(2.1, 3), d: .5, s: 'r:p_bolla', w: .78, r: .32, cerca: .85, vita: 5.5 })); return 2; },
      () => { const d = K.B.x < K.LX / 2 ? 0 : N(), s = k => K.carica(k, 8, 9.5, .45, 1); s(d); for (let i = 0; i < 7; i++) K.dopo(.5 + i * .11, () => { const a = K.ang(K.B, K.T); for (let j = -1; j <= 1; j++) K.nem({ a: a + j * .26, v: 5.4, d: .42, s: null, col: '#ffd0a0', r: .22 }); }); K.dopo(1.7, () => K.B.hp > 0 && s(d + N())); return 3; },
      () => { K.salta(...dentro(K, K.T.x, K.T.y, 1.4), .95, 2, 1.2, { col: '#efd9a4' }); K.dopo(1.05, () => K.anello(K.ira(12, 18), 4.4, .5, { s: 'r:p_bolla', w: .6, r: .28 })); return 2.1; }
    ],
    gorgone: K => [
      () => { const n = K.ira(7, 11), v = R() < .5 ? 1 : -1, g = K.ang(K.B, K.T) - v * .18 * (n / 2); for (let i = 0; i < n; i++) K.dopo(i * .13, () => K.segL(K.B.x, K.B.y, g + v * i * .19, 7.5, .7, .55, .8, { col: '#f4cf62' })); return n * .13 + 1.1; },
      () => { for (let i = 0; i < K.ira(3, 5); i++) K.dopo(i * .4, () => K.lancia({ x0: K.B.x, y0: K.B.y, x: K.T.x + tra(-1, 1), y: K.T.y + tra(-1, 1), T: .85, r: 1.15, d: .85, s: 'r:p_polpetta', w: 1, seg: 1, poi: (x, y) => { const g = R() * 2; for (let j = 0; j < 4; j++) K.nem({ x, y, a: g + j / 4 * TAU, v: 4.4, d: .42, s: 'r:p_polpetta', w: .45, r: .2, vita: 1.4 }); } })); return 2.4; },
      () => { K.segC(K.ang(K.B, K.T), 7.5, .3, 1, .75, { col: '#b6ff6a', gelo: 1 }); if (K.B.ira) K.dopo(1.05, () => K.B.hp > 0 && K.segC(K.ang(K.B, K.T), 7.5, .3, .8, .75, { col: '#b6ff6a', gelo: 1 })); return K.ira(1.7, 2.5); },
      () => { for (let i = 0; i < 3; i++) K.dopo(i * .35, () => K.pozza({ x: K.T.x, y: K.T.y, r: 1.5, t: 5, T: 5, d: .4, lenta: .6, col: '#ffdc7a' })); K.evoca(K.ira(2, 4)); return 1.6; }
    ],
    aglio: K => [
      () => { const n = K.ira(12, 20), g = K.ang(K.B, K.T); for (let i = 0; i < n; i++) K.dopo(i * .11, () => K.nem({ a: g + Math.sin(i * 1.1) * 1.1, v: 4.6, d: .46, s: 'r:p_pipistrello', w: .72, r: .25, cerca: 1.1, vita: 4 })); return n * .11 + .7; },
      () => { const a = K.ang(K.T, K.B) + N(), [x, y] = dentro(K, K.T.x + Math.cos(a) * 1.3, K.T.y + Math.sin(a) * 1.3, 1.1); K.salta(x, y, .7, 1.4, .8, { col: '#c0203a' }); K.dopo(.85, () => { const s = K.ang(K.B, K.T); K.segC(s, 3.2, .75, .45, 1.1, { col: '#ff5a6a' }); K.dopo(.5, () => K.segC(K.ang(K.B, K.T), 3.6, .9, .42, 1.1, { col: '#ff5a6a' })); }); return 2.5; },
      () => { for (let k = 0; k < K.ira(3, 4); k++) K.dopo(k * .42, () => { const n = 6 + k * 3; for (let i = 0; i < n; i++) K.seg(...dentro(K, K.B.x + Math.cos(i / n * TAU + k) * (1.5 + k * 1.35), K.B.y + Math.sin(i / n * TAU + k) * (1.5 + k * 1.35), .6), .72, .6, .75, { col: '#d8a8e8' }); }); return K.ira(2.3, 2.7); },
      () => { K.segC(K.ang(K.B, K.T), 5, .6, .75, 1, { col: '#e8f0c0', lenta: 1 }); K.dopo(.8, () => K.pozza({ ...xy(dentro(K, K.T.x, K.T.y, 1)), r: 1.7, t: 5, T: 5, d: .6, lenta: .6, col: '#9ccf3a' })); return 1.9; }
    ],
    wasabi: K => [
      () => { const n = K.ira(4, 7); for (let i = 0; i < n; i++) K.dopo(i * .3, () => { const a = R() * TAU, l = 5; K.segL(K.T.x - Math.cos(a) * l, K.T.y - Math.sin(a) * l, a, l * 2, .62, .52, 1, { col: '#eaffd0' }); }); return n * .3 + .9; },
      () => { for (let k = 0; k < K.ira(3, 5); k++) K.dopo(k * .32, () => { const a = K.ang(K.B, K.T); for (let i = -2; i <= 2; i++) K.nem({ a: a + i * .21 + (k % 2) * .1, v: 7, d: .48, s: 'r:p_shuriken', w: .6, r: .22 }); }); return 1.9; },
      () => { const n = K.ira(3, 4); let i = 0; const go = () => { if (i++ >= n || K.B.hp <= 0) return; K.salta(...dentro(K, K.T.x + tra(-1.2, 1.2), K.T.y + tra(-1.2, 1.2), 1.2), .5, 1.5, .95, { col: '#8fd04a' }); K.dopo(.62, go); }; go(); return .5 + n * .68; },
      () => { for (let i = 0; i < K.ira(4, 6); i++) K.dopo(i * .22, () => K.lancia({ x0: K.B.x, y0: K.B.y, x: K.T.x + tra(-2, 2), y: K.T.y + tra(-2, 2), T: .7, r: 1, d: .6, s: 'r:p_wasabi', w: .8, seg: 1, poi: (x, y) => K.pozza({ x, y, r: 1.2, t: 5.5, T: 5.5, d: .7, lenta: .7, col: '#9ccf3a' }) })); return 1.9; }
    ],
    microonde: K => [
      () => { const n = K.ira(14, 20), v = R() < .5 ? 1 : -1, g = K.ang(K.B, K.T) - v * .9; for (let i = 0; i < n; i++) K.dopo(i * .11, () => { K.segL(K.B.x, K.B.y, g + v * i * .2, 10, .62, .5, .85, { col: '#fff07a' }); if (K.B.ira) K.segL(K.B.x, K.B.y, g + N() + v * i * .2, 10, .62, .5, .85, { col: '#fff07a' }); }); return n * .11 + .9; },
      () => { for (let i = 0; i < K.ira(14, 22); i++) K.dopo(i * .1, () => K.lancia({ x0: K.B.x, y0: K.B.y, x: i % 3 ? K.T.x + tra(-3, 3) : K.T.x, y: i % 3 ? K.T.y + tra(-3, 3) : K.T.y, T: .75, r: .75, d: .5, s: 'r:p_popcorn', w: .6, seg: 1, alt: 2.6 })); return 2.5; },
      () => { for (let k = 0; k < K.ira(3, 4); k++) K.dopo(k * .5, () => K.anello(20 + k * 2, 3.6 + k * .7, .48, { buco: 2, s: null, col: '#8fe0ff', r: .22 })); return K.ira(2.2, 2.7); },
      () => { for (let i = 0; i < K.ira(4, 6); i++) K.dopo(i * .28, () => K.seg(K.T.x, K.T.y, 1, .62, .8, { col: '#8fe0ff' })); K.dopo(K.ira(1.3, 1.9), () => K.seg(K.B.x, K.B.y, 3.3, 1.05, 1.35, { col: '#fff07a' })); return K.ira(2.9, 3.4); }
    ],
    faraone: K => [
      () => { const n = K.ira(7, 11); for (let i = 0; i < n; i++) K.dopo(i * .15, () => K.nem({ a: i / n * TAU, v: 3.3, d: .5, s: 'r:p_scarabeo', w: .66, r: .28, cerca: 1.5, vita: 5, dritto: 1 })); return 2.3; },
      () => { const a = K.ang(K.B, K.T); for (let i = 1; i <= 8; i++) K.dopo(i * .13, () => { for (const s of [-1.5, 0, 1.5]) { const x = K.B.x + Math.cos(a) * i * 1.25 - Math.sin(a) * s, y = K.B.y + Math.sin(a) * i * 1.25 + Math.cos(a) * s; if (x > .4 && y > .6 && x < K.LX - .4 && y < K.LY - .4) K.seg(x, y, .68, .62, .8, { col: '#ffe08a' }); } }); return 2.1; },
      () => { for (let k = 0; k < K.ira(2, 3); k++) K.dopo(k * .75, () => { for (let i = 0; i < 4; i++) K.segL(K.B.x, K.B.y, i * N() / 2 + k * N() / 4, 9, .95, .7, 1, { col: '#f4e4c0' }); }); return K.ira(2.1, 2.9); },
      () => { K.pozza({ x: K.T.x, y: K.T.y, r: 2.3, t: 4.5, T: 4.5, d: .35, lenta: .4, col: '#ffdc7a' }); const g = R() * 6; for (let i = 0; i < K.ira(28, 42); i++) K.dopo(i * .07, () => K.nem({ a: g + i * .42, v: 4.6, d: .42, s: null, col: '#f2cf7a', r: .22 })); return K.ira(2.5, 3.3); }
    ],
    fenice: K => [
      () => { const g = K.ang(K.B, K.T); for (let k = 0; k < K.ira(3, 5); k++) K.dopo(k * .36, () => { for (let i = -3; i <= 3; i++) K.nem({ a: g + i * .2 + (k % 2) * .1, v: 6.3, d: .5, s: 'r:p_piuma', w: .66, r: .24, dritto: 1 }); }); return K.ira(2, 2.6); },
      () => { const n = K.ira(2, 3); let i = 0; const go = () => { if (i++ >= n || K.B.hp <= 0) return; K.salta(...dentro(K, K.T.x, K.T.y, 1.4), .9, 2, 1.15, { col: '#ff8a2a', poi: 1 }); K.dopo(1.1, go); }; go(); return .5 + n * 1.15; },
      () => { let g = R() * 6; const n = K.ira(36, 56); for (let i = 0; i < n; i++) K.dopo(i * .06, () => { for (const s of [0, N()]) K.nem({ a: g + s + i * .26, v: 4.9, d: .42, s: null, col: '#ffae3a', fuoco: 1, r: .22 }); }); return n * .06 + .6; },
      () => { for (let i = 0; i < K.ira(3, 5); i++) K.dopo(i * .36, () => K.lancia({ x0: K.B.x, y0: K.B.y, x: K.T.x + tra(-1.5, 1.5), y: K.T.y + tra(-1.5, 1.5), T: .95, r: 1.2, d: .85, s: 'r:o_uovo', w: 1, seg: 1, alt: 2.6, poi: (x, y) => { K.pozza({ x, y, r: 1.05, t: 5, T: 5, d: .8, col: '#ff4a14', lava: 1 }); for (let j = 0; j < 5; j++) K.nem({ x, y, a: j / 5 * TAU, v: 4.2, d: .4, s: null, col: '#ffae3a', fuoco: 1, r: .2, vita: 1.3 }); } })); return 2.4; }
    ],
    divoratore: K => [
      () => { K.fai('t', K.B.x, K.B.y, 1.9, 2.6); K.seg(K.B.x, K.B.y, 2.9, 1.9, 1.5, { col: '#c88aff' }); return 2.7; },
      () => { for (let i = 0; i < K.ira(8, 13); i++) { const [x, y] = i % 3 ? [1 + R() * (K.LX - 2), 1.4 + R() * (K.LY - 2.8)] : [0, 0]; K.dopo(i * .16, () => { const X = i % 3 ? x : K.T.x, Y = i % 3 ? y : K.T.y; K.lancia({ x0: X + 1.4, y0: Y - 1.4, x: X, y: Y, T: .85, r: 1.3, d: .9, s: 'r:p_meteora', w: 1.3, seg: 1, alt: 9 }); }); } return 2.6; },
      () => { const g = R() * TAU, n = K.ira(6, 8); for (let k = 0; k < 2; k++) K.dopo(k * .8, () => { for (let i = 0; i < n; i++) K.segL(K.B.x, K.B.y, g + i / n * TAU + k * N() / n, 9, .9, .7, 1, { col: '#c88aff' }); }); return 2.3; },
      () => { const g = R() * 6, n = K.ira(28, 40); for (let i = 0; i < n; i++) K.dopo(i * .075, () => { for (let s = 0; s < 3; s++) K.nem({ a: g + i * .21 + s * TAU / 3, v: 4.4, d: .42, s: null, col: '#d8a8ff', r: .22 }); }); return n * .075 + .5; },
      () => { if (!K.B.ira) return .1; for (let i = 0; i < 14; i++) K.dopo(i * .15, () => K.seg(.8 + R() * (K.LX - 1.6), 1 + R() * (K.LY - 2), 1.15, .85, .75, { col: '#c88aff' })); K.dopo(.6, () => K.anello(24, 4.4, .5, { buco: 2, s: null, col: '#d8a8ff', r: .24 })); return 2.9; }
    ]
  };
  function N() { return Math.PI; } const xy = ([x, y]) => ({ x, y });
})();
