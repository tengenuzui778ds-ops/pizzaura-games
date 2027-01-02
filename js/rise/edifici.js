/* Rise of Pizza - l'aspetto degli edifici: cambia ogni tre livelli, e tra un cambio e l'altro si accendono i bracieri sugli angoli. Il Gran Forno è diverso per ogni comandante */
(() => {
  const G = RP, TAU = Math.PI * 2, B = G.BASI || {}, SOLITA = [372, 377, 186, 289, 160.5];
  G.GRADI = [1, 4, 7, 10, 13]; G.grado = l => l >= 13 ? 5 : l >= 10 ? 4 : l >= 7 ? 3 : l >= 4 ? 2 : 1;
  const MEM = new Map();
  /* il nome dell'immagine giusta: se un aspetto manca si usa quello prima */
  G.aspetto = (k, l = 1, imp) => { if (k === 'forno') imp = imp || G.S?.imp || 'napoli'; const g0 = G.grado(l), m = k + g0 + (imp && k === 'forno' ? imp : ''); let v = MEM.get(m); if (v) return v; v = k; const p = k === 'forno' ? 'forno_' + imp : k; for (let g = g0; g > 0; g--) { const n = g === 1 && k !== 'forno' ? k : p + '_' + g; if (B[n]) { v = n; break; } } MEM.set(m, v); return v; };
  /* misure dell'immagine: [larga, alta, centro x, centro y a terra, mezzo lato della base] */
  G.base = n => B[n] || SOLITA;
  /* la casa non ha livelli: la seconda, la terza e la quarta sono ogni volta più belle */
  G.livVista = (e, S = G.S) => { const vi = G.ED[e.k].vice; if (vi) return G.viceGrado(S.vi?.[vi]?.l || 1); if (e.k !== 'casa') return e.l; let i = 0; for (const q of S.ed) { if (q === e) break; if (q.k === 'casa') i++; } return G.GRADI[Math.min(4, i)]; };
  /* uno o due bracieri accesi sugli angoli della base */
  G.bracieri = (c, X, Y, n, q, t, k = 0) => { const w = n * 32 * .74, h = n * 16 * .74; [[-1, 1], [1, 1]].slice(0, q).forEach(([a], i) => { const x = X + a * w * .5, y = Y + h * .78; c.fillStyle = 'rgba(25,14,4,.3)'; c.beginPath(); c.ellipse(x, y + 1, 5.4, 2.4, 0, 0, TAU); c.fill(); c.strokeStyle = '#3a1d0c'; c.lineWidth = 1.7; c.beginPath(); c.moveTo(x - 3.2, y); c.lineTo(x - 1.4, y - 8); c.moveTo(x + 3.2, y); c.lineTo(x + 1.4, y - 8); c.stroke(); c.fillStyle = '#f0b93a'; c.strokeStyle = '#7a3c0c'; c.lineWidth = .9; c.beginPath(); c.moveTo(x - 5, y - 11); c.lineTo(x + 5, y - 11); c.quadraticCurveTo(x + 4, y - 6.4, x, y - 6.2); c.quadraticCurveTo(x - 4, y - 6.4, x - 5, y - 11); c.fill(); c.stroke(); const s = 1 + .14 * Math.sin(t * 9 + i * 2 + k), o = Math.sin(t * 6.3 + i + k) * 1.1; [['#ff5a14', 4, 10], ['#ffb02a', 2.7, 7], ['#fff3b0', 1.4, 4]].forEach(([f, r, u]) => { c.fillStyle = f; c.beginPath(); c.moveTo(x - r, y - 11); c.quadraticCurveTo(x - r * .9, y - 11 - u * .5 * s, x + o, y - 11 - u * s); c.quadraticCurveTo(x + r * .9, y - 11 - u * .5 * s, x + r, y - 11); c.fill(); }); }); };
})();
