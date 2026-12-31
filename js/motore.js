/* Motore di scacchi: regole complete e ricerca. Gira nella pagina e, per il computer, in un Worker. */
const Scacchi = (() => {
  // scacchiera 0x88: casella = riga*16+colonna, riga 0 = ottava. pezzi 1..6 bianchi (P N B R Q K), +8 neri
  const P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6, DIR = { 2: [-33, -31, -18, -14, 14, 18, 31, 33], 3: [-17, -15, 15, 17], 4: [-16, -1, 1, 16], 5: [-17, -16, -15, -1, 1, 15, 16, 17], 6: [-17, -16, -15, -1, 1, 15, 16, 17] };
  const VAL = [0, 100, 320, 330, 500, 900, 20000], LET = ' pnbrqk';
  const tab = {
    1: [0, 0, 0, 0, 0, 0, 0, 0, 50, 50, 50, 50, 50, 50, 50, 50, 10, 10, 20, 30, 30, 20, 10, 10, 5, 5, 10, 25, 25, 10, 5, 5, 0, 0, 0, 20, 20, 0, 0, 0, 5, -5, -10, 0, 0, -10, -5, 5, 5, 10, 10, -20, -20, 10, 10, 5, 0, 0, 0, 0, 0, 0, 0, 0],
    2: [-50, -40, -30, -30, -30, -30, -40, -50, -40, -20, 0, 0, 0, 0, -20, -40, -30, 0, 10, 15, 15, 10, 0, -30, -30, 5, 15, 20, 20, 15, 5, -30, -30, 0, 15, 20, 20, 15, 0, -30, -30, 5, 10, 15, 15, 10, 5, -30, -40, -20, 0, 5, 5, 0, -20, -40, -50, -40, -30, -30, -30, -30, -40, -50],
    3: [-20, -10, -10, -10, -10, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 10, 10, 5, 0, -10, -10, 5, 5, 10, 10, 5, 5, -10, -10, 0, 10, 10, 10, 10, 0, -10, -10, 10, 10, 10, 10, 10, 10, -10, -10, 5, 0, 0, 0, 0, 5, -10, -20, -10, -10, -10, -10, -10, -10, -20],
    4: [0, 0, 0, 0, 0, 0, 0, 0, 5, 10, 10, 10, 10, 10, 10, 5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, 0, 0, 0, 5, 5, 0, 0, 0],
    5: [-20, -10, -10, -5, -5, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 5, 5, 5, 0, -10, -5, 0, 5, 5, 5, 5, 0, -5, 0, 0, 5, 5, 5, 5, 0, -5, -10, 5, 5, 5, 5, 5, 0, -10, -10, 0, 5, 0, 0, 0, 0, -10, -20, -10, -10, -5, -5, -10, -10, -20],
    6: [-30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -20, -30, -30, -40, -40, -30, -30, -20, -10, -20, -20, -20, -20, -20, -20, -10, 20, 20, 0, 0, 0, 0, 20, 20, 20, 30, 10, 0, 0, 10, 30, 20],
    7: [-50, -40, -30, -20, -20, -30, -40, -50, -30, -20, -10, 0, 0, -10, -20, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -30, 0, 0, 0, 0, -30, -30, -50, -30, -30, -30, -30, -30, -30, -50]
  };
  class Gioco {
    constructor(fen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1') { this.leggi(fen); }
    leggi(fen) {
      const [b, t, c, e, h, f] = fen.split(' '); this.b = new Int8Array(128); this.re = [0, 0]; b.split('/').forEach((r, i) => { let j = 0; for (const x of r) { if (x >= '1' && x <= '8') j += +x; else { const p = LET.indexOf(x.toLowerCase()), n = x === x.toLowerCase(); this.b[i * 16 + j] = p + (n ? 8 : 0); if (p === K) this.re[n ? 1 : 0] = i * 16 + j; j++; } } });
      this.t = t === 'w' ? 0 : 1; this.c = (c.includes('K') ? 1 : 0) | (c.includes('Q') ? 2 : 0) | (c.includes('k') ? 4 : 0) | (c.includes('q') ? 8 : 0); this.ep = e === '-' ? -1 : (8 - +e[1]) * 16 + e.charCodeAt(0) - 97; this.h = +h || 0; this.f = +f || 1; this.st = []; this.pos = [this.chiave()];
    }
    fen() { let o = ''; for (let i = 0; i < 8; i++) { let v = 0; for (let j = 0; j < 8; j++) { const p = this.b[i * 16 + j]; if (!p) v++; else { if (v) o += v; v = 0; const l = LET[p & 7]; o += p & 8 ? l : l.toUpperCase(); } } if (v) o += v; if (i < 7) o += '/'; } const c = (this.c & 1 ? 'K' : '') + (this.c & 2 ? 'Q' : '') + (this.c & 4 ? 'k' : '') + (this.c & 8 ? 'q' : ''); return `${o} ${this.t ? 'b' : 'w'} ${c || '-'} ${this.ep < 0 ? '-' : Gioco.nome(this.ep)} ${this.h} ${this.f}`; }
    chiave() { return this.fen().split(' ').slice(0, 4).join(' '); }
    static nome(s) { return String.fromCharCode(97 + (s & 15)) + (8 - (s >> 4)); }
    attaccata(s, da) { // la casella s è attaccata dal colore da?
      const b = this.b, n = da ? 8 : 0, d = da ? -16 : 16; for (const x of [d - 1, d + 1]) { const q = s + x; if (!(q & 0x88) && b[q] === P + n) return true; }
      for (const x of DIR[N]) { const q = s + x; if (!(q & 0x88) && b[q] === N + n) return true; } for (const x of DIR[K]) { const q = s + x; if (!(q & 0x88) && b[q] === K + n) return true; }
      for (const x of DIR[B]) { let q = s + x; while (!(q & 0x88)) { const p = b[q]; if (p) { if (p === B + n || p === Q + n) return true; break; } q += x; } } for (const x of DIR[R]) { let q = s + x; while (!(q & 0x88)) { const p = b[q]; if (p) { if (p === R + n || p === Q + n) return true; break; } q += x; } } return false;
    }
    scacco(t = this.t) { return this.attaccata(this.re[t], 1 - t); }
    pseudo(solo) {
      const b = this.b, t = this.t, n = t ? 8 : 0, o = [];
      for (let s = 0; s < 120; s++) {
        if (s & 0x88) { s += 7; continue; } const p = b[s]; if (!p || (p & 8) !== n) continue; const k = p & 7;
        if (k === P) {
          const d = t ? 16 : -16, ult = t ? 7 : 0, q = s + d, agg = (a, z, c, e) => { if (z >> 4 === ult) for (const x of [Q, R, B, N]) o.push({ a, z, c, m: x, e: 0, k: 0 }); else o.push({ a, z, c, m: 0, e, k: 0 }); };
          if (!(q & 0x88) && !b[q]) { if (!solo || q >> 4 === ult) agg(s, q, 0, 0); if (!solo && s >> 4 === (t ? 1 : 6) && !b[q + d]) o.push({ a: s, z: q + d, c: 0, m: 0, e: 0, k: 0, d: 1 }); }
          for (const x of [d - 1, d + 1]) { const z = s + x; if (z & 0x88) continue; if (b[z] && (b[z] & 8) !== n) agg(s, z, b[z], 0); else if (z === this.ep) agg(s, z, P + (8 - n), 1); }
        } else if (k === N || k === K) { for (const x of DIR[k]) { const z = s + x; if (z & 0x88) continue; if (!b[z]) { if (!solo) o.push({ a: s, z, c: 0, m: 0, e: 0, k: 0 }); } else if ((b[z] & 8) !== n) o.push({ a: s, z, c: b[z], m: 0, e: 0, k: 0 }); } }
        else for (const x of DIR[k]) { let z = s + x; while (!(z & 0x88)) { if (!b[z]) { if (!solo) o.push({ a: s, z, c: 0, m: 0, e: 0, k: 0 }); } else { if ((b[z] & 8) !== n) o.push({ a: s, z, c: b[z], m: 0, e: 0, k: 0 }); break; } z += x; } }
      }
      if (!solo) { const r = t ? 4 : 116, c = t ? this.c >> 2 : this.c; if (this.re[t] === r && c & 3 && !this.attaccata(r, 1 - t)) { if (c & 1 && !b[r + 1] && !b[r + 2] && b[r + 3] === R + n && !this.attaccata(r + 1, 1 - t)) o.push({ a: r, z: r + 2, c: 0, m: 0, e: 0, k: 1 }); if (c & 2 && !b[r - 1] && !b[r - 2] && !b[r - 3] && b[r - 4] === R + n && !this.attaccata(r - 1, 1 - t)) o.push({ a: r, z: r - 2, c: 0, m: 0, e: 0, k: 2 }); } }
      return o;
    }
    fai(m) {
      const b = this.b, p = b[m.a], t = this.t; this.st.push([m, p, this.c, this.ep, this.h]); b[m.a] = 0; b[m.z] = m.m ? m.m + (t ? 8 : 0) : p; if (m.e) b[m.z + (t ? -16 : 16)] = 0; if ((p & 7) === K) this.re[t] = m.z; if (m.k === 1) { b[m.z + 1] = 0; b[m.z - 1] = R + (t ? 8 : 0); } if (m.k === 2) { b[m.z - 2] = 0; b[m.z + 1] = R + (t ? 8 : 0); }
      const via = s => s === 116 ? 3 : s === 119 ? 1 : s === 112 ? 2 : s === 4 ? 12 : s === 7 ? 4 : s === 0 ? 8 : 0; this.c &= ~(via(m.a) | via(m.z)); this.ep = m.d ? (m.a + m.z) >> 1 : -1; this.h = (p & 7) === P || m.c ? 0 : this.h + 1; if (t) this.f++; this.t = 1 - t;
    }
    disfa() { const [m, p, c, e, h] = this.st.pop(), b = this.b; this.t = 1 - this.t; const t = this.t; b[m.a] = p; b[m.z] = m.e ? 0 : m.c; if (m.e) b[m.z + (t ? -16 : 16)] = m.c; if ((p & 7) === K) this.re[t] = m.a; if (m.k === 1) { b[m.z - 1] = 0; b[m.z + 1] = R + (t ? 8 : 0); } if (m.k === 2) { b[m.z + 1] = 0; b[m.z - 2] = R + (t ? 8 : 0); } this.c = c; this.ep = e; this.h = h; if (t) this.f--; return m; }
    mosse() { return this.pseudo().filter(m => { this.fai(m); const ok = !this.scacco(1 - this.t); this.disfa(); return ok; }); }
    gioca(m) { this.fai(m); this.pos.push(this.chiave()); } annulla() { this.pos.pop(); return this.disfa(); }
    stato() { // '', matto, stallo, materiale, ripetizione, cinquanta
      const M = this.mosse(); if (!M.length) return this.scacco() ? 'matto' : 'stallo'; if (this.h >= 100) return 'cinquanta'; const k = this.pos[this.pos.length - 1]; if (this.pos.filter(x => x === k).length >= 3) return 'ripetizione';
      const L = []; for (let s = 0; s < 120; s++) if (!(s & 0x88) && this.b[s] && (this.b[s] & 7) !== K) L.push([this.b[s] & 7, ((s >> 4) + (s & 15)) % 2]); if (!L.length || (L.length === 1 && (L[0][0] === N || L[0][0] === B)) || (L.every(x => x[0] === B) && new Set(L.map(x => x[1])).size === 1)) return 'materiale'; return '';
    }
    san(m) { const p = this.b[m.a] & 7; if (m.k) return { p: K, t: m.k === 1 ? 'O-O' : 'O-O-O', m: 0 }; const L = this.mosse().filter(x => x.z === m.z && x.a !== m.a && (this.b[x.a] & 7) === p); let d = ''; if (p === P) d = m.c ? Gioco.nome(m.a)[0] : ''; else if (L.length) d = !L.some(x => (x.a & 15) === (m.a & 15)) ? Gioco.nome(m.a)[0] : !L.some(x => x.a >> 4 === m.a >> 4) ? Gioco.nome(m.a)[1] : Gioco.nome(m.a); return { p, t: d + (m.c ? 'x' : '') + Gioco.nome(m.z), m: m.m }; }
    valuta() { let v = 0, mat = 0, rb = 0, rn = 0, ab = 0, an = 0; const b = this.b; for (let s = 0; s < 120; s++) { if (s & 0x88) { s += 7; continue; } const p = b[s]; if (!p) continue; const k = p & 7, n = p & 8, i = n ? ((7 - (s >> 4)) * 8 + (s & 15)) : ((s >> 4) * 8 + (s & 15)); if (k === K) { if (n) rn = i; else rb = i; continue; } if (k !== P) mat += VAL[k]; if (k === B) n ? an++ : ab++; const x = VAL[k] + tab[k][i]; v += n ? -x : x; } const T_ = tab[mat < 2600 ? 7 : 6]; v += T_[rb] - T_[rn]; if (ab > 1) v += 30; if (an > 1) v -= 30; return this.t ? -v : v; }
  }
  /* ricerca */
  function pensa(fen, liv, storia = []) {
    const g = new Gioco(fen), t0 = Date.now(), LIM = [60, 250, 700, 1800][liv - 1], PROF = [1, 2, 4, 8][liv - 1], RUM = [140, 45, 8, 0][liv - 1]; let nodi = 0, stop = false; const kill = [];
    const ord = (M, d, tt) => M.forEach(m => { m.s = m === tt ? 1e6 : m.c ? 1e4 + VAL[m.c & 7] * 10 - VAL[g.b[m.a] & 7] : m.m ? 9e3 : kill[d] === m.a * 128 + m.z ? 8e3 : 0; }) || M.sort((a, b) => b.s - a.s);
    function quiete(a, b, d) { if (++nodi % 2048 === 0 && Date.now() - t0 > LIM) stop = true; const v = g.valuta(); if (v >= b) return b; if (v > a) a = v; if (d > 6 || stop) return a; for (const m of ord(g.pseudo(true), 99)) { g.fai(m); if (g.scacco(1 - g.t)) { g.disfa(); continue; } const x = -quiete(-b, -a, d + 1); g.disfa(); if (x >= b) return b; if (x > a) a = x; } return a; }
    function cerca(p, a, b, d) {
      if (stop) return 0; if (++nodi % 2048 === 0 && Date.now() - t0 > LIM) { stop = true; return 0; } if (g.h >= 100) return 0; const sc = g.scacco(); if (sc) p++; if (p <= 0) return liv > 1 ? quiete(a, b, 0) : g.valuta(); let n = 0; for (const m of ord(g.pseudo(), d)) { g.fai(m); if (g.scacco(1 - g.t)) { g.disfa(); continue; } n++; const x = -cerca(p - 1, -b, -a, d + 1); g.disfa(); if (x >= b) { if (!m.c) kill[d] = m.a * 128 + m.z; return b; } if (x > a) a = x; } if (!n) return sc ? -19000 + d : 0; return a;
    }
    let L = g.mosse(), best = L[0]; if (L.length < 2) return best; L = L.map(m => ({ m, v: 0, r: (Math.random() - .5) * RUM }));
    for (let p = 1; p <= PROF && !stop; p++) { let a = -1e6; const giro = []; for (const x of L) { g.fai(x.m); const k = g.chiave(), rip = storia.filter(s => s === k).length; let v = rip >= 2 ? 0 : -cerca(p - 1, -1e6, -(a - RUM), 1); g.disfa(); if (stop) break; v += x.r; giro.push({ ...x, v }); if (v > a) a = v; } if (giro.length && (!stop || giro.length > L.length / 2)) { const gg = giro.sort((q, w) => w.v - q.v); best = gg[0].m; L = [...gg, ...L.filter(x => !gg.some(y => y.m === x.m))]; if (Math.abs(gg[0].v) > 18000) break; } } return best;
  }
  return { Gioco, pensa };
})();
if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) onmessage = e => { const { id, fen, liv, storia } = e.data; postMessage({ id, m: Scacchi.pensa(fen, liv, storia) }); };
