/* Mirador · original interactive charts for Artificial intelligence (English version).
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const f1 = (x, d = 1) => x.toLocaleString('en', {maximumFractionDigits: d, minimumFractionDigits: 0});
  const f2 = x => x.toLocaleString('en', {maximumFractionDigits: 2, minimumFractionDigits: 2});
  const pct = x => (x * 100).toLocaleString('en', {maximumFractionDigits: 0}) + '%';
  const NAR = '#e0812b', GRIS = '#8a969b', CLARO = '#d9dde0';
  const azar = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const gaussR = r => () => { let u = 0, v = 0; while (!u) u = r(); while (!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const erf = x => { const s = Math.sign(x); x = Math.abs(x); const t = 1 / (1 + .3275911 * x); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - .284496736) * t + .254829592) * t * Math.exp(-x * x); return s * y; };
  const Phi = z => .5 * (1 + erf(z / Math.SQRT2));
  const control = (id, et, min, max, paso, val, fmt) => `<label class="g-ctl" data-ctl="${id}"><span>${et}: <b data-v="${id}">${fmt(val)}</b></span><input type="range" data-k="${id}" min="${min}" max="${max}" step="${paso}" value="${val}"></label>`;
  const boton = (id, txt) => `<button type="button" class="g-btn" data-b="${id}" style="background:var(--c,#5b3fa0)">${txt}</button>`;
  const leer = el => { const o = {}; el.querySelectorAll('input[type=range]').forEach(i => o[i.dataset.k] = +i.value); return o; };
  const unir = (el, fmts, dibujar) => {
    const upd = () => { const o = leer(el); for (const k in fmts) { const b = el.querySelector(`[data-v="${k}"]`); if (b) b.textContent = fmts[k](o[k]); } dibujar(o); };
    el.querySelectorAll('input[type=range]').forEach(i => i.addEventListener('input', upd)); upd(); return upd;
  };
  const vivo = el => el.isConnected;

  Object.assign(window.MIRADOR_GRAFICAS_EN = window.MIRADOR_GRAFICAS_EN || {}, {

    /* Gradient descent on L(w) = (w − 3)² */
    gradiente(el, c) {
      const fm = {eta: v => f2(v), w0: v => f1(v)};
      el.innerHTML = `<p class="g-nota">The curve is the loss L(w) = (w − 3)², with its minimum at w = 3. Choose the learning rate η and the starting point, then press Animate: at each step the ball moves w ← w − η·2(w − 3).</p>
        ${control('eta', 'Learning rate η', .02, 1.1, .02, .1, fm.eta)}${control('w0', 'Starting point w₀', -2, 8, .5, -1, fm.w0)}
        <div class="g-fila">${boton('anim', 'Animate')}</div>
        <svg viewBox="0 0 600 260" class="g-svg" role="img" aria-label="Loss curve and descent steps"></svg><p class="g-res" aria-live="polite"></p>`;
      const svg = el.querySelector('svg'), res = el.querySelector('.g-res');
      const X = w => 40 + (w + 3) / 12 * 540, Y = L => 230 - Math.min(L, 40) / 40 * 210;
      let curva = ''; for (let w = -3; w <= 9.001; w += .1) curva += (curva ? 'L' : 'M') + X(w).toFixed(1) + ' ' + Y((w - 3) ** 2).toFixed(1);
      const base = `<line x1="40" y1="230" x2="580" y2="230" stroke="${GRIS}"/><path d="${curva}" fill="none" stroke="#2b3a40" stroke-width="2"/><line x1="${X(3)}" y1="226" x2="${X(3)}" y2="234" stroke="#2b3a40"/><text x="${X(3)}" y="250" text-anchor="middle" font-size="13" fill="#2b3a40">w = 3</text>`;
      let tim = null, pasos = [];
      const dibujar = () => {
        let h = base;
        for (let i = 1; i < pasos.length; i++) h += `<line x1="${X(Math.max(-3, Math.min(9, pasos[i - 1])))}" y1="${Y((pasos[i - 1] - 3) ** 2)}" x2="${X(Math.max(-3, Math.min(9, pasos[i])))}" y2="${Y((pasos[i] - 3) ** 2)}" stroke="${NAR}" stroke-width="1.5" stroke-dasharray="4 3"/>`;
        pasos.forEach((w, i) => { const wc = Math.max(-3, Math.min(9, w)); h += `<circle cx="${X(wc)}" cy="${Y((w - 3) ** 2)}" r="${i === pasos.length - 1 ? 8 : 4}" fill="${i === pasos.length - 1 ? c : NAR}" opacity="${i === pasos.length - 1 ? 1 : .6}"/>`; });
        svg.innerHTML = h;
        const w = pasos[pasos.length - 1], L = (w - 3) ** 2, n = pasos.length - 1;
        res.innerHTML = Math.abs(w - 3) > 50 ? `After <b>${n}</b> steps the ball escaped the valley: with such a large η, each jump takes it farther from the minimum.` : `Step <b>${n}</b>: w = <b>${f2(w)}</b>, loss L = <b>${f2(L)}</b>.${n && L < .001 ? ' It has reached the bottom of the valley.' : ''}`;
      };
      const reset = ({w0}) => { clearInterval(tim); tim = null; pasos = [w0]; dibujar(); };
      unir(el, fm, reset);
      el.querySelector('[data-b="anim"]').onclick = () => {
        const {eta, w0} = leer(el); clearInterval(tim); pasos = [w0]; dibujar();
        tim = setInterval(() => { if (!vivo(el)) return clearInterval(tim); const w = pasos[pasos.length - 1]; pasos.push(w - eta * 2 * (w - 3)); dibujar(); if (pasos.length > 30 || Math.abs(pasos[pasos.length - 1] - 3) < 1e-4 || Math.abs(pasos[pasos.length - 1]) > 1e3) clearInterval(tim); }, 450);
      };
    },

    /* k nearest neighbors */
    knn(el, c) {
      const fm = {k: v => String(v)};
      el.innerHTML = `<p class="g-nota">Each point is an example with its class: purple or orange. The background shows which class the method would assign to a new point at that spot, by a vote of its k nearest neighbors.</p>
        ${control('k', 'Number of neighbors k', 1, 15, 2, 1, fm.k)}<div class="g-fila">${boton('nuevo', 'New points')}</div>
        <svg viewBox="0 0 600 300" class="g-svg" role="img" aria-label="Plane with two classes and the decision boundary"></svg><p class="g-res" aria-live="polite"></p>
        <p class="g-ley"><i style="background:${c}"></i>class A <i style="background:${NAR}"></i>class B</p>`;
      const svg = el.querySelector('svg'), res = el.querySelector('.g-res');
      let P = [], semilla = 7;
      const generar = () => { const r = azar(semilla++), g = gaussR(r); P = []; for (let i = 0; i < 46; i++) { const cl = i % 2; const cx = cl ? 380 : 220, cy = cl ? 170 : 130; P.push({x: Math.max(15, Math.min(585, cx + g() * 95)), y: Math.max(15, Math.min(285, cy + g() * 70)), cl}); } };
      const votar = (x, y, k, sin) => { const d = P.map((p, i) => [i === sin ? 1e12 : (p.x - x) ** 2 + (p.y - y) ** 2, p.cl]).sort((a, b) => a[0] - b[0]); let s = 0; for (let i = 0; i < k; i++) s += d[i][1]; return s * 2 > k ? 1 : 0; };
      const dib = ({k}) => {
        let h = ''; const t = 15;
        for (let y = 0; y < 300; y += t) for (let x = 0; x < 600; x += t) h += `<rect x="${x}" y="${y}" width="${t}" height="${t}" fill="${votar(x + t / 2, y + t / 2, k) ? NAR : c}" opacity=".18"/>`;
        P.forEach(p => h += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="6" fill="${p.cl ? NAR : c}" stroke="#fff" stroke-width="1.5"/>`);
        svg.innerHTML = h;
        const ok = P.filter((p, i) => votar(p.x, p.y, k, i) === p.cl).length;
        res.innerHTML = `With k = <b>${k}</b>, if each point's label is hidden and its neighbors are asked, it gets <b>${ok} of ${P.length}</b> right (${pct(ok / P.length)}).${k === 1 ? ' The boundary follows every stray point: it is very jagged.' : k >= 11 ? ' The boundary is smooth, but it may ignore real details.' : ''}`;
      };
      generar(); const upd = unir(el, fm, dib);
      el.querySelector('[data-b="nuevo"]').onclick = () => { generar(); upd(); };
    },

    /* k-means step by step */
    kmedias(el, c) {
      const COL = [c, NAR, '#2a8c6e', '#c0392b', '#3a6fb0', '#9a7b14'];
      const fm = {k: v => String(v)};
      el.innerHTML = `<p class="g-nota">Choose how many clusters to look for. Each Step alternates between two things: assigning each point to the nearest centroid (cross) and moving each centroid to the average of its points. J is the sum of squared distances.</p>
        ${control('k', 'Number of clusters k', 2, 6, 1, 3, fm.k)}<div class="g-fila">${boton('paso', 'Step')} ${boton('anim', 'Animate')} ${boton('nuevo', 'New points')}</div>
        <svg viewBox="0 0 600 300" class="g-svg" role="img" aria-label="Points clustered by k-means"></svg><p class="g-res" aria-live="polite"></p>`;
      const svg = el.querySelector('svg'), res = el.querySelector('.g-res');
      let P = [], C = [], A = [], it = 0, fase = 0, quieto = false, semilla = 11, tim = null;
      const generar = () => { const r = azar(semilla++), g = gaussR(r); const centros = [[150, 90], [430, 80], [300, 220], [500, 230]]; P = []; for (let i = 0; i < 64; i++) { const cc = centros[i % 4]; P.push([Math.max(10, Math.min(590, cc[0] + g() * 45)), Math.max(10, Math.min(290, cc[1] + g() * 38))]); } };
      const iniciar = k => { const r = azar(semilla * 31); const idx = new Set(); while (idx.size < k) idx.add(Math.floor(r() * P.length)); C = [...idx].map(i => P[i].slice()); A = P.map(() => -1); it = 0; fase = 0; quieto = false; };
      const J = () => P.reduce((s, p, i) => A[i] < 0 ? s : s + (p[0] - C[A[i]][0]) ** 2 + (p[1] - C[A[i]][1]) ** 2, 0);
      const paso = () => {
        if (quieto) return;
        if (fase === 0) { let cambio = false; P.forEach((p, i) => { let m = 0, md = 1e18; C.forEach((q, j) => { const d = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2; if (d < md) { md = d; m = j; } }); if (A[i] !== m) { cambio = true; A[i] = m; } }); it++; if (!cambio && it > 1) quieto = true; fase = 1; }
        else { C = C.map((q, j) => { const g = P.filter((_, i) => A[i] === j); return g.length ? [g.reduce((s, p) => s + p[0], 0) / g.length, g.reduce((s, p) => s + p[1], 0) / g.length] : q; }); fase = 0; }
      };
      const dib = () => {
        let h = '';
        P.forEach((p, i) => h += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="5.5" fill="${A[i] < 0 ? CLARO : COL[A[i]]}" stroke="#fff"/>`);
        C.forEach((q, j) => h += `<g transform="translate(${q[0].toFixed(1)} ${q[1].toFixed(1)})"><path d="M-9 -9L9 9M9 -9L-9 9" stroke="#fff" stroke-width="7"/><path d="M-9 -9L9 9M9 -9L-9 9" stroke="${COL[j]}" stroke-width="3.5"/></g>`);
        svg.innerHTML = h;
        res.innerHTML = A[0] < 0 ? 'The centroids start at randomly chosen points. Press Step.' : quieto ? `Iteration <b>${it}</b>: no point changed clusters, so the algorithm has finished. J = <b>${f1(J() / 1000)}</b> thousand.` : `Iteration <b>${it}</b>, ${fase === 1 ? 'points assigned; next the centroids move' : 'centroids moved to the average of their cluster'}. J = <b>${f1(J() / 1000)}</b> thousand.`;
      };
      generar(); unir(el, fm, ({k}) => { clearInterval(tim); iniciar(k); dib(); });
      el.querySelector('[data-b="paso"]').onclick = () => { clearInterval(tim); paso(); dib(); };
      el.querySelector('[data-b="anim"]').onclick = () => { clearInterval(tim); tim = setInterval(() => { if (!vivo(el) || quieto) return clearInterval(tim); paso(); dib(); }, 600); };
      el.querySelector('[data-b="nuevo"]').onclick = () => { clearInterval(tim); generar(); iniciar(leer(el).k); dib(); };
    },

    /* A neuron with two inputs */
    neurona(el, c) {
      const fm = {w1: v => f1(v), w2: v => f1(v), b: v => f1(v)};
      el.innerHTML = `<p class="g-nota">The neuron computes z = w₁·x₁ + w₂·x₂ + b and answers “class A” if z &gt; 0. The line z = 0 is its boundary. Move the weights and the bias to separate the points.</p>
        <label class="g-sel">Points: <select><option value="lin">Separable by a straight line</option><option value="xor">XOR</option></select></label>
        ${control('w1', 'Weight w₁', -3, 3, .1, 1, fm.w1)}${control('w2', 'Weight w₂', -3, 3, .1, 1, fm.w2)}${control('b', 'Bias b', -3, 3, .1, 0, fm.b)}
        <svg viewBox="0 0 300 300" class="g-svg" style="max-width:420px;margin-inline:auto" role="img" aria-label="Plane with the decision line of a neuron"></svg><p class="g-res" aria-live="polite"></p>
        <p class="g-ley"><i style="background:${c}"></i>class A <i style="background:${NAR}"></i>class B · a red ring marks a misclassified point</p>`;
      const svg = el.querySelector('svg'), res = el.querySelector('.g-res'), sel = el.querySelector('select');
      const r = azar(5), g = gaussR(r);
      const LIN = [], XOR = [];
      for (let i = 0; i < 24; i++) { const cl = i % 2; LIN.push([(cl ? -.9 : .9) + g() * .45, (cl ? -.5 : .7) + g() * .45, cl ? 0 : 1]); }
      [[-1.3, -1.3, 0], [1.3, 1.3, 0], [-1.3, 1.3, 1], [1.3, -1.3, 1]].forEach(([x, y, cl]) => { for (let i = 0; i < 6; i++) XOR.push([x + g() * .35, y + g() * .35, cl]); });
      const S = v => 150 + v * 55;
      const dib = ({w1, w2, b}) => {
        const D = sel.value === 'xor' ? XOR : LIN;
        let h = '';
        const t = 10;
        for (let y = 0; y < 300; y += t) for (let x = 0; x < 300; x += t) { const X = (x + t / 2 - 150) / 55, Y = (150 - (y + t / 2)) / 55; h += `<rect x="${x}" y="${y}" width="${t}" height="${t}" fill="${w1 * X + w2 * Y + b > 0 ? c : NAR}" opacity=".16"/>`; }
        h += `<line x1="0" y1="150" x2="300" y2="150" stroke="${GRIS}" stroke-width=".6"/><line x1="150" y1="0" x2="150" y2="300" stroke="${GRIS}" stroke-width=".6"/>`;
        if (Math.abs(w2) > 1e-6 || Math.abs(w1) > 1e-6) {
          let p1, p2;
          if (Math.abs(w2) > Math.abs(w1)) { p1 = [-3, (-b - w1 * -3) / w2]; p2 = [3, (-b - w1 * 3) / w2]; } else { p1 = [(-b - w2 * -3) / w1, -3]; p2 = [(-b - w2 * 3) / w1, 3]; }
          h += `<line x1="${S(p1[0])}" y1="${300 - S(p1[1])}" x2="${S(p2[0])}" y2="${300 - S(p2[1])}" stroke="#2b3a40" stroke-width="2.5"/>`;
        }
        let ok = 0;
        D.forEach(([x, y, cl]) => { const pred = w1 * x + w2 * y + b > 0 ? 1 : 0, bien = pred === cl; if (bien) ok++; h += `<circle cx="${S(x).toFixed(1)}" cy="${(300 - S(y)).toFixed(1)}" r="6" fill="${cl ? c : NAR}" stroke="${bien ? '#fff' : '#c0392b'}" stroke-width="${bien ? 1.5 : 3}"/>`; });
        svg.innerHTML = h;
        res.innerHTML = `The neuron correctly classifies <b>${ok} of ${D.length}</b> points.${sel.value === 'xor' ? ' With XOR, no straight line can separate them all: at least two layers are needed.' : ok === D.length ? ' It separated them all.' : ''}`;
      };
      const upd = unir(el, fm, dib); sel.onchange = upd;
    },

    /* Overfitting with polynomials */
    sobreajuste(el, c) {
      const fm = {d: v => String(v)};
      el.innerHTML = `<p class="g-nota">The filled points are the training data: a smooth curve plus noise. The hollow ones are new data the model did not see. Raise the degree of the polynomial and compare the two errors.</p>
        ${control('d', 'Polynomial degree', 1, 12, 1, 1, fm.d)}<div class="g-fila">${boton('nuevo', 'New data')}</div>
        <svg viewBox="0 0 600 270" class="g-svg" role="img" aria-label="Polynomial fit to noisy data"></svg>
        <svg viewBox="0 0 600 80" class="g-svg" role="img" aria-label="Training and test error"></svg><p class="g-res" aria-live="polite"></p>
        <p class="g-ley"><i style="background:${c}"></i>training <i style="background:${NAR}"></i>test <i style="background:${GRIS}"></i>true curve</p>`;
      const [svg, barras] = el.querySelectorAll('svg'), res = el.querySelector('.g-res');
      const f = x => Math.sin(Math.PI * x);
      let TR = [], TE = [], semilla = 3;
      const generar = () => { const r = azar(semilla++), g = gaussR(r); TR = []; TE = []; for (let i = 0; i < 12; i++) { const x = -1 + 2 * (i + .2 + r() * .6) / 12; TR.push([x, f(x) + g() * .3]); } for (let i = 0; i < 60; i++) { const x = -1 + 2 * r(); TE.push([x, f(x) + g() * .3]); } };
      const ajustar = d => {
        const n = d + 1, M = Array.from({length: n}, () => Array(n + 1).fill(0));
        TR.forEach(([x, y]) => { const p = Array.from({length: n}, (_, i) => x ** i); for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) M[i][j] += p[i] * p[j]; M[i][n] += p[i] * y; } });
        for (let i = 0; i < n; i++) M[i][i] += 1e-9;
        for (let i = 0; i < n; i++) { let m = i; for (let r = i + 1; r < n; r++) if (Math.abs(M[r][i]) > Math.abs(M[m][i])) m = r; [M[i], M[m]] = [M[m], M[i]]; for (let r = 0; r < n; r++) if (r !== i) { const q = M[r][i] / M[i][i]; for (let k = i; k <= n; k++) M[r][k] -= q * M[i][k]; } }
        const w = M.map((row, i) => row[n] / row[i]);
        return x => w.reduce((s, wi, i) => s + wi * x ** i, 0);
      };
      const X = x => 30 + (x + 1) / 2 * 540, Y = y => 135 - y * 70;
      const rmse = (D, h) => Math.sqrt(D.reduce((s, [x, y]) => s + (h(x) - y) ** 2, 0) / D.length);
      const dib = ({d}) => {
        const h = ajustar(d);
        let s = `<line x1="30" y1="${Y(0)}" x2="570" y2="${Y(0)}" stroke="${CLARO}"/>`;
        let pv = '', pa = '';
        for (let x = -1; x <= 1.0001; x += .01) { pv += (pv ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1); pa += (pa ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Math.max(-5, Math.min(275, Y(h(x)))).toFixed(1); }
        s += `<path d="${pv}" fill="none" stroke="${GRIS}" stroke-width="2" stroke-dasharray="6 4"/><path d="${pa}" fill="none" stroke="${c}" stroke-width="3"/>`;
        TE.forEach(([x, y]) => s += `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="4" fill="none" stroke="${NAR}" stroke-width="1.6"/>`);
        TR.forEach(([x, y]) => s += `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="6" fill="${c}" stroke="#fff" stroke-width="1.5"/>`);
        svg.innerHTML = s;
        const et = rmse(TR, h), ep = rmse(TE, h), top = Math.max(1.2, et, Math.min(ep, 3));
        const W = v => Math.min(v, top) / top * 440;
        barras.innerHTML = `<text x="0" y="24" font-size="14" fill="#2b3a40">Training</text><rect x="120" y="10" width="${W(et).toFixed(1)}" height="20" rx="4" fill="${c}"/><text x="${128 + W(et)}" y="25" font-size="13" fill="#2b3a40">${f2(et)}</text>
          <text x="0" y="64" font-size="14" fill="#2b3a40">Test</text><rect x="120" y="50" width="${W(ep).toFixed(1)}" height="20" rx="4" fill="${NAR}"/><text x="${128 + W(ep)}" y="65" font-size="13" fill="#2b3a40">${ep > 99 ? 'over 99' : f2(ep)}</text>`;
        res.innerHTML = `Degree <b>${d}</b>: root mean squared error of <b>${f2(et)}</b> on training and <b>${ep > 99 ? 'over 99' : f2(ep)}</b> on test. ${d <= 2 ? 'The model is too simple: underfitting.' : et < ep * .6 && d >= 7 ? 'It memorizes the noise in the 12 points and fails on new data: overfitting.' : 'Reasonable zone: both errors are close to the real noise, which is 0.3.'}`;
      };
      generar(); const upd = unir(el, fm, dib);
      el.querySelector('[data-b="nuevo"]').onclick = () => { generar(); upd(); };
    },

    /* Temperature when sampling the next word */
    temperatura(el, c) {
      const PAL = [['coffee', 3], ['tea', 2.2], ['juice', 1.6], ['water', 1.3], ['cocoa', .9], ['smoothie', .4], ['wine', -.6]];
      const fm = {T: v => f2(v)};
      el.innerHTML = `<p class="g-nota">A toy model has to complete the sentence “With breakfast this morning I had some…”. Each word has a score (logit). The temperature T divides those scores before the softmax.</p>
        ${control('T', 'Temperature T', .1, 2, .05, 1, fm.T)}<div class="g-fila">${boton('m', 'Sample 10 times')}</div>
        <svg viewBox="0 0 600 250" class="g-svg" role="img" aria-label="Probability of each word"></svg><p class="g-res" aria-live="polite"></p>`;
      const svg = el.querySelector('svg'), res = el.querySelector('.g-res');
      let P = [], salida = '';
      const r = azar(Date.now() % 100000);
      const dib = ({T}) => {
        const z = PAL.map(([, l]) => l / T), m = Math.max(...z), e = z.map(v => Math.exp(v - m)), s = e.reduce((a, b) => a + b, 0); P = e.map(v => v / s);
        let h = '';
        PAL.forEach(([w], i) => { const y = 10 + i * 34, W = P[i] * 420; h += `<text x="0" y="${y + 18}" font-size="14" fill="#2b3a40">${w}</text><rect x="90" y="${y}" width="${Math.max(1, W).toFixed(1)}" height="24" rx="4" fill="${i ? NAR : c}" opacity="${i ? .85 : 1}"/><text x="${98 + W}" y="${y + 17}" font-size="13" fill="#2b3a40">${(P[i] * 100).toLocaleString('en', {maximumFractionDigits: 1})}%</text>`; });
        svg.innerHTML = h;
        const H = -P.reduce((a, p) => a + (p > 0 ? p * Math.log2(p) : 0), 0);
        res.innerHTML = `At T = <b>${f2(T)}</b>, “coffee” has a <b>${pct(P[0])}</b> probability. Uncertainty (entropy): <b>${f2(H)}</b> bits out of a maximum of ${f2(Math.log2(PAL.length))}.${T < .4 ? ' It will almost always pick the same word.' : T > 1.5 ? ' Unlikely words gain ground: more variety, more risk of oddities.' : ''}${salida ? '<br>Samples: ' + salida : ''}`;
      };
      const upd = unir(el, fm, o => { salida = ''; dib(o); });
      el.querySelector('[data-b="m"]').onclick = () => { const out = []; for (let k = 0; k < 10; k++) { let u = r(), i = 0; while (i < P.length - 1 && (u -= P[i]) > 0) i++; out.push(PAL[i][0]); } salida = out.join(', '); dib(leer(el)); };
    },

    /* Three-armed bandit with ε-greedy */
    bandido(el, c) {
      const fm = {e: v => f2(v)};
      el.innerHTML = `<p class="g-nota">Three machines pay out a prize with probabilities the agent does not know. In each round, with probability ε it picks a machine at random (explores); otherwise it picks the one with the best average so far (exploits). Press Play to watch 500 rounds.</p>
        ${control('e', 'Exploration ε', 0, .5, .01, .1, fm.e)}<div class="g-fila">${boton('jugar', 'Play 500 rounds')} ${boton('rev', 'New machines')}</div>
        <svg viewBox="0 0 600 230" class="g-svg" role="img" aria-label="Agent's estimates for each machine"></svg><p class="g-res" aria-live="polite"></p>
        <p class="g-ley"><i style="background:${c}"></i>agent's estimate <i style="background:${NAR}"></i>true probability (revealed when playing)</p>`;
      const svg = el.querySelector('svg'), res = el.querySelector('.g-res');
      let real = [], Q = [0, 0, 0], N = [0, 0, 0], t = 0, premio = 0, explora = 0, tim = null, semilla = 21, r = azar(1);
      const nuevas = () => { r = azar(semilla++); const base = [.25, .45, .65]; real = base.map(v => v + (r() - .5) * .1).sort(() => r() - .5); reiniciar(); };
      const reiniciar = () => { clearInterval(tim); Q = [0, 0, 0]; N = [0, 0, 0]; t = 0; premio = 0; explora = 0; };
      const ronda = e => { let a; if (r() < e || t === 0) { a = Math.floor(r() * 3); explora++; } else a = Q.indexOf(Math.max(...Q)); const x = r() < real[a] ? 1 : 0; N[a]++; Q[a] += (x - Q[a]) / N[a]; premio += x; t++; };
      const dib = () => {
        let h = `<line x1="40" y1="200" x2="580" y2="200" stroke="${GRIS}"/>`;
        [0, .5, 1].forEach(v => h += `<text x="30" y="${205 - v * 170}" font-size="12" text-anchor="end" fill="#2b3a40">${f1(v)}</text>`);
        for (let a = 0; a < 3; a++) {
          const x = 90 + a * 170;
          h += `<rect x="${x}" y="${200 - Q[a] * 170}" width="70" height="${Q[a] * 170}" rx="4" fill="${c}"/>`;
          if (t) h += `<line x1="${x - 10}" y1="${200 - real[a] * 170}" x2="${x + 80}" y2="${200 - real[a] * 170}" stroke="${NAR}" stroke-width="3" stroke-dasharray="6 3"/>`;
          h += `<text x="${x + 35}" y="222" font-size="13" text-anchor="middle" fill="#2b3a40">Machine ${a + 1} · ${N[a]} plays</text>`;
        }
        svg.innerHTML = h;
        const mejor = real.indexOf(Math.max(...real));
        res.innerHTML = t ? `Round <b>${t}</b>: ${premio} prizes (${pct(premio / t)} of rounds). It explored ${explora} times. It played the best machine, number ${mejor + 1}, <b>${pct(N[mejor] / t)}</b> of the time; the best possible would be winning about ${pct(real[mejor])}.` : 'Press Play. Try ε = 0: sometimes it gets stuck on a bad machine because it never goes back to try the others.';
      };
      nuevas(); unir(el, fm, () => { reiniciar(); dib(); });
      el.querySelector('[data-b="jugar"]').onclick = () => { reiniciar(); const {e} = leer(el); tim = setInterval(() => { if (!vivo(el)) return clearInterval(tim); for (let k = 0; k < 10; k++) ronda(e); dib(); if (t >= 500) clearInterval(tim); }, 60); };
      el.querySelector('[data-b="rev"]').onclick = () => { nuevas(); dib(); };
    },

    /* One threshold, two groups */
    equidad(el, c) {
      const G = [{n: 'Group A', p: .5, mp: .62, mn: .40, s: .12}, {n: 'Group B', p: .3, mp: .56, mn: .36, s: .12}];
      const fm = {t: v => f2(v), ta: v => f2(v), tb: v => f2(v)};
      el.innerHTML = `<p class="g-nota">A model gives each person a score from 0 to 1, and anyone above the threshold is approved. In group A, half of the people truly meet the criterion; in group B, 30%. The solid curves are those who meet it and the dashed ones are those who do not.</p>
        <label class="g-sel">Threshold: <select><option value="1">One shared</option><option value="2">One per group</option></select></label>
        ${control('t', 'Shared threshold', .2, .8, .01, .5, fm.t)}${control('ta', 'Group A threshold', .2, .8, .01, .5, fm.ta)}${control('tb', 'Group B threshold', .2, .8, .01, .5, fm.tb)}
        <svg viewBox="0 0 600 300" class="g-svg" role="img" aria-label="Score distribution of two groups and threshold"></svg>
        <div class="g-res" aria-live="polite"></div>`;
      const svg = el.querySelector('svg'), res = el.querySelector('.g-res'), sel = el.querySelector('select');
      const dens = (x, m, s) => Math.exp(-.5 * ((x - m) / s) ** 2) / (s * Math.sqrt(2 * Math.PI));
      const X = v => 40 + v * 520;
      const dib = o => {
        const dos = sel.value === '2';
        el.querySelector('[data-ctl="t"]').hidden = dos; el.querySelector('[data-ctl="ta"]').hidden = !dos; el.querySelector('[data-ctl="tb"]').hidden = !dos;
        const U = dos ? [o.ta, o.tb] : [o.t, o.t];
        let h = '', filas = '';
        G.forEach((g, k) => {
          const y0 = 130 + k * 150, esc = 26;
          let pp = '', pn = '';
          for (let x = 0; x <= 1.0001; x += .01) { pp += (pp ? 'L' : 'M') + X(x).toFixed(1) + ' ' + (y0 - g.p * dens(x, g.mp, g.s) * esc).toFixed(1); pn += (pn ? 'L' : 'M') + X(x).toFixed(1) + ' ' + (y0 - (1 - g.p) * dens(x, g.mn, g.s) * esc).toFixed(1); }
          h += `<text x="40" y="${y0 - 100}" font-size="14" font-weight="700" fill="#2b3a40">${g.n} · meets the criterion: ${pct(g.p)}</text><line x1="40" y1="${y0}" x2="560" y2="${y0}" stroke="${GRIS}"/>`;
          h += `<path d="${pp}" fill="none" stroke="${c}" stroke-width="2.5"/><path d="${pn}" fill="none" stroke="${NAR}" stroke-width="2.5" stroke-dasharray="6 4"/>`;
          h += `<rect x="${X(U[k])}" y="${y0 - 90}" width="${560 - X(U[k])}" height="90" fill="${c}" opacity=".08"/><line x1="${X(U[k])}" y1="${y0 - 92}" x2="${X(U[k])}" y2="${y0 + 4}" stroke="#2b3a40" stroke-width="2"/><text x="${X(U[k]) + 4}" y="${y0 + 16}" font-size="12" fill="#2b3a40">threshold ${f2(U[k])}</text>`;
          const tvp = 1 - Phi((U[k] - g.mp) / g.s), tfp = 1 - Phi((U[k] - g.mn) / g.s), sel_ = g.p * tvp + (1 - g.p) * tfp, vpp = g.p * tvp / sel_;
          filas += `<tr><th>${g.n}</th><td>${pct(sel_)}</td><td>${pct(tvp)}</td><td>${pct(tfp)}</td><td>${pct(vpp)}</td></tr>`;
        });
        svg.innerHTML = h;
        res.innerHTML = `<table class="g-tabla" style="width:100%;border-collapse:collapse;font-size:.92rem"><thead><tr><th></th><th>Approved</th><th>True positives</th><th>False positives</th><th>Correct among approved</th></tr></thead><tbody>${filas}</tbody></table><p class="g-nota">Try to equalize one column between the two groups by moving the thresholds: you will see the others pull apart. With different base rates, they cannot all be equalized at once.</p>`;
      };
      const upd = unir(el, fm, dib); sel.onchange = upd;
    }
  });
}
