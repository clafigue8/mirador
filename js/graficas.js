/* Mirador · gráficas interactivas propias para Matemáticas y estadística.
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const f1 = x => x.toLocaleString('es', {maximumFractionDigits: 1});
  const pct = x => (x * 100).toLocaleString('es', {maximumFractionDigits: 1}) + ' %';
  const erf = x => { const s = Math.sign(x); x = Math.abs(x); const t = 1 / (1 + .3275911 * x); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - .284496736) * t + .254829592) * t * Math.exp(-x * x); return s * y; };
  const Phi = z => .5 * (1 + erf(z / Math.SQRT2));
  const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const control = (id, et, min, max, paso, val, fmt) => `<label class="g-ctl"><span>${et}: <b data-v="${id}">${fmt(val)}</b></span><input type="range" data-k="${id}" min="${min}" max="${max}" step="${paso}" value="${val}"></label>`;
  const leer = el => { const o = {}; el.querySelectorAll('input[type=range]').forEach(i => o[i.dataset.k] = +i.value); return o; };
  const unir = (el, fmts, dibujar) => {
    const upd = () => { const o = leer(el); for (const k in fmts) { const b = el.querySelector(`[data-v="${k}"]`); if (b) b.textContent = fmts[k](o[k]); } dibujar(o); };
    el.querySelectorAll('input[type=range]').forEach(i => i.addEventListener('input', upd)); upd();
  };

  window.MIRADOR_GRAFICAS = {
    bayes(el, c) {
      const fm = {p: v => f1(v) + ' %', s: v => f1(v) + ' %', e: v => f1(v) + ' %'};
      el.innerHTML = `<p class="g-nota">Mil personas se hacen una prueba. Mueve la frecuencia de la enfermedad y la calidad de la prueba, y mira cuántos de los positivos están enfermos de verdad.</p>
        ${control('p', 'Personas enfermas', .1, 50, .1, 1, fm.p)}${control('s', 'Sensibilidad (detecta a los enfermos)', 50, 100, .5, 90, fm.s)}${control('e', 'Especificidad (descarta a los sanos)', 50, 99.9, .1, 95, fm.e)}
        <svg viewBox="0 0 600 260" class="g-svg" role="img" aria-label="Mil cuadritos, uno por persona"></svg><p class="g-res" aria-live="polite"></p>
        <p class="g-ley"><i style="background:${c}"></i>enfermo con positivo <i style="background:#e0812b"></i>sano con positivo <i style="background:#5b5b5b"></i>enfermo no detectado <i style="background:#d9dde0"></i>sano con negativo</p>`;
      const svg = el.querySelector('svg'), res = el.querySelector('.g-res');
      unir(el, fm, ({p, s, e}) => {
        const N = 1000, enf = N * p / 100, vp = enf * s / 100, fn = enf - vp, fp = (N - enf) * (1 - e / 100);
        const nvp = Math.round(vp), nfn = Math.round(fn), nfp = Math.round(fp);
        let h = '';
        for (let i = 0; i < N; i++) {
          const col = i < nvp ? c : i < nvp + nfn ? '#5b5b5b' : i < nvp + nfn + nfp ? '#e0812b' : '#d9dde0';
          h += `<rect x="${(i % 50) * 12}" y="${Math.floor(i / 50) * 13}" width="10" height="11" rx="2" fill="${col}"/>`;
        }
        svg.innerHTML = h;
        const vpp = vp + fp ? vp / (vp + fp) : 0;
        res.innerHTML = `De cada mil, dan positivo unas <b>${Math.round(vp + fp)}</b> personas, y de ellas ${vpp < 0.5 ? "solo " : ""}<b>${Math.round(vp)}</b> están enfermas. Un positivo acierta el <b>${pct(vpp)}</b> de las veces.`;
      });
    },

    normal(el, c) {
      const fm = {m: v => f1(v), d: v => f1(v), a: v => f1(v), b: v => f1(v)};
      el.innerHTML = `<p class="g-nota">Cambia la media μ y la desviación estándar σ de una curva normal, y elige un tramo entre a y b para ver qué fracción del área cae ahí.</p>
        ${control('m', 'Media μ', -3, 3, .1, 0, fm.m)}${control('d', 'Desviación σ', .4, 3, .1, 1, fm.d)}${control('a', 'Desde a', -6, 6, .1, -1, fm.a)}${control('b', 'Hasta b', -6, 6, .1, 1, fm.b)}
        <svg viewBox="0 0 600 240" class="g-svg" role="img" aria-label="Curva normal con un tramo sombreado"></svg><p class="g-res" aria-live="polite"></p>`;
      const svg = el.querySelector('svg'), res = el.querySelector('.g-res');
      const X = x => 30 + (x + 6) / 12 * 540, Y = y => 210 - y * 400;
      unir(el, fm, ({m, d, a, b}) => {
        if (a > b) [a, b] = [b, a];
        const pdf = x => Math.exp(-((x - m) ** 2) / (2 * d * d)) / (d * Math.sqrt(2 * Math.PI));
        let cur = '', area = `M${X(a)} ${Y(0)}`;
        for (let x = -6; x <= 6.001; x += .05) cur += `${x === -6 ? 'M' : 'L'}${X(x).toFixed(1)} ${Math.max(Y(pdf(x)), 8).toFixed(1)}`;
        for (let x = a; x <= b + .001; x += .05) area += `L${X(x).toFixed(1)} ${Math.max(Y(pdf(x)), 8).toFixed(1)}`;
        area += `L${X(b)} ${Y(0)}Z`;
        let ej = `<path d="M30 210H570" stroke="#7a8a90"/>`;
        for (let k = -6; k <= 6; k += 2) ej += `<path d="M${X(k)} 210v6" stroke="#7a8a90"/><text x="${X(k)}" y="232" text-anchor="middle" font-size="14" fill="currentColor">${k}</text>`;
        svg.innerHTML = ej + `<path d="${area}" fill="${c}" opacity=".35"/><path d="${cur}" fill="none" stroke="${c}" stroke-width="3"/><path d="M${X(m)} 210V${Math.max(Y(pdf(m)), 8)}" stroke="${c}" stroke-dasharray="4 4"/>`;
        const P = Phi((b - m) / d) - Phi((a - m) / d);
        res.innerHTML = `Probabilidad de caer entre ${f1(a)} y ${f1(b)}: <b>${pct(P)}</b>. En unidades de σ, el tramo va de ${f1((a - m) / d)} a ${f1((b - m) / d)}.`;
      });
    },

    intervalos(el, c) {
      el.innerHTML = `<p class="g-nota">Una población tiene media verdadera 50 y desviación 10. Cada vez que tocas el botón se toman 50 muestras de 25 datos y se calcula un intervalo con cada una. Las líneas grises atrapan el 50; las de color, no.</p>
        <div class="g-fila"><label class="g-sel">Confianza <select data-k="nc"><option value="1.645">90 %</option><option value="1.96" selected>95 %</option><option value="2.576">99 %</option></select></label><button type="button" class="g-btn">Tomar 50 muestras</button></div>
        <svg viewBox="0 0 600 330" class="g-svg" role="img" aria-label="Cincuenta intervalos de confianza alrededor de la media verdadera"></svg><p class="g-res" aria-live="polite"></p>`;
      const svg = el.querySelector('svg'), res = el.querySelector('.g-res'), sel = el.querySelector('select');
      let tot = 0, ok = 0;
      const X = x => 300 + (x - 50) * 30;
      const correr = () => {
        const z = +sel.value; let h = `<path d="M${X(50)} 0V330" stroke="currentColor" stroke-width="2"/><text x="${X(50) + 6}" y="326" font-size="14" fill="currentColor">μ = 50</text>`, dentro = 0;
        for (let i = 0; i < 50; i++) {
          let s = 0; for (let j = 0; j < 25; j++) s += 50 + 10 * gauss();
          const xb = s / 25, me = z * 10 / 5, bien = xb - me <= 50 && 50 <= xb + me; if (bien) dentro++;
          const y = 8 + i * 6.2;
          h += `<path d="M${X(xb - me).toFixed(1)} ${y}H${X(xb + me).toFixed(1)}" stroke="${bien ? '#9aa5aa' : c}" stroke-width="${bien ? 2.5 : 4}"/><circle cx="${X(xb).toFixed(1)}" cy="${y}" r="2.5" fill="${bien ? '#6b777c' : c}"/>`;
        }
        tot += 50; ok += dentro; svg.innerHTML = h;
        res.innerHTML = `Esta vez, <b>${dentro} de 50</b> intervalos contienen la media verdadera. En total llevas ${ok} de ${tot} (${pct(ok / tot)}).`;
      };
      el.querySelector('.g-btn').addEventListener('click', correr);
      sel.addEventListener('change', () => { tot = 0; ok = 0; correr(); });
      correr();
    },

    regresion(el, c) {
      const fm = {r: v => f1(v)};
      el.innerHTML = `<p class="g-nota">Cuarenta puntos inventados. Mueve la fuerza de la relación y mira cómo cambian la recta de mínimos cuadrados, la correlación r y el R².</p>
        ${control('r', 'Fuerza de la relación', -.95, .95, .05, .6, fm.r)}<div class="g-fila"><button type="button" class="g-btn">Datos nuevos</button></div>
        <svg viewBox="0 0 600 300" class="g-svg" role="img" aria-label="Diagrama de dispersión con su recta de regresión"></svg><p class="g-res" aria-live="polite"></p>`;
      const svg = el.querySelector('svg'), res = el.querySelector('.g-res');
      let zx = [], ze = [];
      const nuevos = () => { zx = Array.from({length: 40}, gauss); ze = Array.from({length: 40}, gauss); };
      const X = x => 300 + x * 80, Y = y => 150 - y * 45;
      const dib = ({r}) => {
        const xs = zx.map(z => z * .8), ys = zx.map((z, i) => r * z + Math.sqrt(1 - r * r) * ze[i]);
        const n = 40, mx = xs.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n;
        let sxy = 0, sxx = 0, syy = 0; for (let i = 0; i < n; i++) { sxy += (xs[i] - mx) * (ys[i] - my); sxx += (xs[i] - mx) ** 2; syy += (ys[i] - my) ** 2; }
        const b1 = sxy / sxx, b0 = my - b1 * mx, rr = sxy / Math.sqrt(sxx * syy);
        let h = `<path d="M20 150H580M300 10V290" stroke="#c3cbce"/>`;
        xs.forEach((x, i) => h += `<circle cx="${X(x).toFixed(1)}" cy="${Math.min(Math.max(Y(ys[i]), 6), 294).toFixed(1)}" r="5" fill="${c}" opacity=".75"/>`);
        h += `<path d="M${X(-3.4)} ${Y(b0 + b1 * -3.4)}L${X(3.4)} ${Y(b0 + b1 * 3.4)}" stroke="currentColor" stroke-width="3"/>`;
        svg.innerHTML = h;
        res.innerHTML = `Recta: ŷ = ${f1(b0)} + ${f1(b1)}·x. Correlación r = <b>${rr.toFixed(2).replace('.', ',')}</b>, R² = <b>${(rr * rr).toFixed(2).replace('.', ',')}</b>: la recta explica el ${pct(rr * rr)} de la variación de y en estos datos.`;
      };
      nuevos();
      el.querySelector('.g-btn').addEventListener('click', () => { nuevos(); dib(leer(el)); });
      unir(el, fm, dib);
    }
  };
}
