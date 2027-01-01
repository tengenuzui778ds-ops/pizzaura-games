/* Pizzaura Games - musica di sottofondo: un brano per l'app e uno per Rise of Pizza, solo strumentali, che si ripetono senza stacco.
   Ogni file ha PR secondi di giro in più prima e dopo: così il punto di ripresa cade sempre dentro la musica */
const Musica = (() => {
  const BR = { app: ['audio/app.mp3', 72.86928125], rise: ['audio/rise.mp3', 76.7930625] }, PR = .2, FREQ = 32000, grezzi = {}; let ac = null, master = null, voce = null, vuole = 'app', giro = 0, piano = null, muovi = false;
  const acceso = () => { const D = Dati.d; return D.musica && !D.muto && D.volMusica > 0; }, forza = () => acceso() ? Math.pow(clamp(Dati.d.volMusica, 0, 100) / 100, 1.7) * .95 : 0;
  const contesto = () => { if (ac) return ac; const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ac = new A({ latencyHint: 'playback' }); master = ac.createGain(); master.gain.value = forza(); master.connect(ac.destination); return ac; };
  const sfuma = (g, v, s) => { const t = ac.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(v, t + s); };
  async function brano(k) { if (!grezzi[k]) { const r = await fetch(BR[k][0]); if (!r.ok) throw 0; grezzi[k] = await r.arrayBuffer(); } const O = window.OfflineAudioContext || window.webkitOfflineAudioContext, b = new O(2, 1, FREQ); return new Promise((si, no) => { const p = b.decodeAudioData(grezzi[k].slice(0), si, no); p?.catch?.(no); }); }
  function zitta(s = .9) { if (!voce) return; const v = voce; voce = null; try { sfuma(v.g.gain, 0, s); v.s.stop(ac.currentTime + s + .05); } catch (e) { } }
  /* se il browser non lascia leggere il file, si ripiega su un lettore semplice */
  function semplice(k) { if (piano?.k !== k) { piano?.a.pause(); const a = new Audio(BR[k][0]); a.loop = true; piano = { k, a }; } piano.a.volume = Math.min(1, forza()); if (acceso() && !document.hidden) piano.a.play().catch(() => { }); else piano.a.pause(); }
  async function suona() {
    if (!acceso() || document.hidden) return ferma(); if (piano) return semplice(vuole); if (!contesto()) return; if (ac.state !== 'running') ac.resume().catch(() => { }); sfuma(master.gain, forza(), .25); if (voce?.k === vuole || muovi === vuole) return;
    const k = muovi = vuole, n = ++giro; let b; try { b = await brano(k); } catch (e) { if (n === giro) { muovi = false; semplice(k); } return; } if (n !== giro) return; muovi = false; if (!acceso()) return;
    zitta(1.1); const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.loop = true; s.loopStart = PR; s.loopEnd = PR + BR[k][1]; g.gain.value = 0; s.connect(g).connect(master); s.start(ac.currentTime + .05, PR); voce = { k, s, g }; sfuma(g.gain, 1, 1.8);
  }
  function ferma() { if (piano) return piano.a.pause(); if (!ac) return; sfuma(master.gain, 0, .3); clearTimeout(ferma.t); ferma.t = setTimeout(() => { if (!acceso() || document.hidden) ac.suspend().catch(() => { }); }, document.hidden ? 0 : 420); }
  const tocco = () => { if (acceso() && (!ac || ac.state !== 'running' || !voce || piano?.a.paused)) suona(); };
  ['pointerup', 'touchend', 'keydown', 'click'].forEach(e => addEventListener(e, tocco, { passive: true })); document.addEventListener('visibilitychange', () => suona());
  return { per(k) { vuole = k; suona(); }, aggiorna() { suona(); }, get accesa() { return acceso(); }, _: { get voce() { return voce; }, get ac() { return ac; }, get piano() { return piano; }, BR } };
})();
