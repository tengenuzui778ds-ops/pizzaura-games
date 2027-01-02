/* Rise of Pizza - il mare di sugo: onde, riflessi e gocce d'olio calcolati dalla scheda grafica su una tela sotto al gioco; senza WebGL resta il disegno semplice */
(() => {
  const G = RP, RIS = Math.min(Art.DPR, 1.3), giro = (v, m) => ((v % m) + m) % m; let cv = null, gl = null, U = null, rotto = false, tx = null, qui = null;
  const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}', FS = `precision highp float;uniform vec2 S,C;uniform float Z,t;uniform sampler2D M;
float ca(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float ru(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ca(i),ca(i+vec2(1,0)),f.x),mix(ca(i+vec2(0,1)),ca(i+vec2(1,1)),f.x),f.y);}
vec2 flusso(vec2 q){return vec2(sin(q.y*.017+t*1.05)+.7*sin(q.x*.011+q.y*.023-t*.83),cos(q.x*.019-t*.94)+.7*sin(q.x*.026+q.y*.012+t*.71));}
float onda(vec2 q){float h=sin(dot(q,vec2(.0125,.0060))-t*1.25)*.46+sin(dot(q,vec2(-.0072,.0158))-t*1.05)*.36+sin(dot(q,vec2(.0250,-.0131))-t*1.9)*.16;return h+(ru(q*.021+vec2(t*.42,-t*.3))-.5)*.95;}
void main(){vec2 f=vec2(gl_FragCoord.x,S.y-gl_FragCoord.y);vec2 w=C+(f-S*.5)/Z,q=vec2(w.x,w.y*1.7);vec2 d=flusso(q);
vec2 T=vec2(704.,462.);vec3 a=texture2D(M,(w+d*vec2(15.,9.)+vec2(t*15.,t*7.))/T).rgb,b=texture2D(M,(w*.71-d*vec2(11.,7.)+vec2(-t*10.,t*12.)+190.)/T).rgb;vec3 c=mix(a,b,.42);
float e=5.,h=onda(q),hx=onda(q+vec2(e,0.))-h,hy=onda(q+vec2(0.,e))-h;vec3 n=normalize(vec3(-hx*3.4,-hy*3.4,1.));vec3 L=normalize(vec3(-.45,-.62,.62));float l=dot(n,L);
c*=.80+.42*l+.10*h;c+=vec3(.12,.02,.0)*smoothstep(.2,1.1,h);float s=pow(max(dot(n,normalize(L+vec3(0.,0.,1.))),0.),70.);c+=vec3(1.,.72,.5)*s*.5;
float r=abs(ru(q*.034+d*.35+vec2(-t*.16,t*.1))-.5);float sc=smoothstep(.07,.0,r)*smoothstep(.25,.95,h);c=mix(c,vec3(1.,.60,.42),sc*.30);
vec2 g=q+vec2(t*9.,-t*5.)+d*6.;vec2 k=floor(g/118.);for(int i=0;i<1;i++){float z0=ca(k+3.7);if(z0>.55){vec2 o=(k+.5+(vec2(ca(k+1.3),ca(k+8.1))-.5)*.5)*118.;float R=(6.+22.*ca(k+5.9))*(.93+.07*sin(t*1.6+z0*40.));float u=length(g-o)/R;float in_=smoothstep(1.,.9,u);c=mix(c,c*vec3(1.16,1.1,.72)+vec3(.15,.085,.0),in_*.55);c+=vec3(1.,.74,.3)*(smoothstep(.78,.95,u)*smoothstep(1.06,.95,u))*.42;c+=vec3(1.,.92,.7)*smoothstep(.34,.0,length((g-o)/R+vec2(.38,.42)))*.55;}}
gl_FragColor=vec4(c,1.);}`;
  function accendi() {
    if (gl || rotto) return !!gl; try {
      cv = document.createElement('canvas'); cv.className = 'rcanvas rmarecv'; gl = cv.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' }); if (!gl) throw 0;
      const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; }, p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw 0; gl.useProgram(p); U = Object.fromEntries(['S', 'C', 'Z', 't', 'M'].map(n => [n, gl.getUniformLocation(p, n)]));
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      cv.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = tx = null; rotto = true; cv.remove(); qui = null; }); return true;
    } catch (e) { gl = null; rotto = true; return false; }
  }
  function trama() { const i = Art.img('r:_mare'); if (!Art.pronta(i)) return false; const v = document.createElement('canvas'); v.width = 1024; v.height = 512; v.getContext('2d').drawImage(i, 0, 0, 1024, 512); tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, v); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); return true; }
  /* altezza dell'onda in un punto del mondo: la stessa del disegno, così quello che galleggia ci sale e ci scende sopra */
  const onda = (x, y, t) => { const Y = y * 1.7; return Math.sin(x * .0125 + Y * .006 - t * 1.25) * .46 + Math.sin(-x * .0072 + Y * .0158 - t * 1.05) * .36 + Math.sin(x * .025 - Y * .0131 - t * 1.9) * .16; }; G.onda = onda;
  const semplice = (c, C, t) => {
    const z = C.z, W = 704 * z, H = 462 * z, i = Art.get('r:_mare', W * Art.DPR); c.fillStyle = '#b12a18'; c.fillRect(0, 0, C.w, C.h); if (i.width < 2) return;
    const strato = (dx, dy, al, k) => { const w = W * k, h = H * k, ox = giro(C.w / 2 - C.x * z + dx * z, w), oy = giro(C.h / 2 - C.y * z + dy * z, h); c.globalAlpha = al; for (let x = ox - w; x < C.w; x += w) for (let y = oy - h; y < C.h; y += h) c.drawImage(i, x, y, w + .8, h + .8); }; strato(t * 17 + Math.sin(t * .6) * 16, t * 8, 1, 1); strato(-t * 12, t * 13 + Math.sin(t * .5) * 14, .42, 1.36); c.globalAlpha = 1;
  };
  G.mare = (c, C, t) => {
    const D = c.canvas.width / C.w || Art.DPR; /* la misura vera della tela: sui telefoni lenti è più piccola */ c.setTransform(D, 0, 0, D, 0, 0); if (CALMO()) t = 0; if (!accendi() || (!tx && !trama())) return semplice(c, C, t);
    const tela = c.canvas; if (cv.nextSibling !== tela) { tela.parentNode.insertBefore(cv, tela); qui = tela; } const w = Math.round(C.w * RIS), h = Math.round(C.h * RIS); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
    gl.uniform2f(U.S, w, h); gl.uniform2f(U.C, C.x, C.y); gl.uniform1f(U.Z, C.z * RIS); gl.uniform1f(U.t, t % 3000); gl.drawArrays(gl.TRIANGLES, 0, 3); c.clearRect(0, 0, C.w, C.h);
  };
  G.mareDiRiserva = v => { rotto = v; if (v) { cv?.remove(); gl = null; } };
})();
