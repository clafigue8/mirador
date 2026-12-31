/* Mirador · ilustraciones originales en SVG: inteligencia artificial.
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const {estrellas} = window.MIRADOR_ARTE_H;
  const V = '#b9a6ff', N = '#ffb070', C = '#7fe3d0', B = '#f4efff';
  const rej = () => { let p = ''; for (let x = 0; x <= 800; x += 40) p += `<path d="M${x} 0V450" stroke="#ffffff" stroke-opacity=".05"/>`; for (let y = 0; y <= 450; y += 40) p += `<path d="M0 ${y}H800" stroke="#ffffff" stroke-opacity=".05"/>`; return p; };
  const r = s => () => (s = (s * 9301 + 49297) % 233280) / 233280;
  Object.assign(window.MIRADOR_MOTIVOS = window.MIRADOR_MOTIVOS || {}, {
    // Consola antigua con cintas, tablero de ajedrez y un globo de conversación
    'ia-historia': P => {
      let p = rej();
      p += `<rect x="70" y="110" width="230" height="210" rx="10" fill="#3a3170" stroke="${V}" stroke-width="3"/>`;
      [[130, 170], [240, 170]].forEach(([x, y]) => p += `<circle cx="${x}" cy="${y}" r="36" fill="#241d4f" stroke="${V}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="8" fill="${V}"/>`);
      for (let i = 0; i < 12; i++) p += `<circle cx="${100 + (i % 6) * 34}" cy="${240 + Math.floor(i / 6) * 28}" r="7" fill="${i % 3 ? '#5a4fa0' : N}"/>`;
      p += `<rect x="330" y="200" width="160" height="120" fill="#2b2360"/>`;
      for (let i = 0; i < 16; i++) p += `<rect x="${330 + (i % 4) * 40}" y="${200 + Math.floor(i / 4) * 30}" width="40" height="30" fill="${(i + Math.floor(i / 4)) % 2 ? '#e6dcff' : '#6b5bb8'}" opacity=".85"/>`;
      p += `<path d="M395 196c-8-20 2-40 14-46-6-6-2-16 6-16s12 10 6 16c12 6 22 26 14 46z" fill="${B}" stroke="#241d4f" stroke-width="2"/>`;
      p += `<path d="M540 120h200a20 20 0 0 1 20 20v90a20 20 0 0 1-20 20H610l-30 30v-30h-40a20 20 0 0 1-20-20v-90a20 20 0 0 1 20-20z" fill="#2b2360" stroke="${C}" stroke-width="3"/>`;
      [150, 180, 210].forEach((y, i) => p += `<rect x="550" y="${y}" width="${180 - i * 40}" height="12" rx="6" fill="${C}" opacity="${.9 - i * .2}"/>`);
      return p;
    },
    // Valle de pérdida con la bola que baja por pasos
    'ia-gradiente': P => {
      let p = rej() + estrellas(P, 20);
      for (let k = 1; k <= 5; k++) p += `<ellipse cx="400" cy="330" rx="${k * 70}" ry="${k * 16}" fill="none" stroke="${V}" stroke-opacity="${.5 - k * .07}" stroke-width="2"/>`;
      let c = ''; for (let x = 60; x <= 740; x += 10) { const y = 320 - 220 * (((x - 400) / 340) ** 2); c += (c ? 'L' : 'M') + x + ' ' + (330 - (320 - y)).toFixed(1); }
      p += `<path d="${c}" fill="none" stroke="${C}" stroke-width="4"/>`;
      const W = [110, 250, 335, 375, 394], Y = x => 330 - 220 * ((x - 400) / 340) ** 2;
      for (let i = 1; i < W.length; i++) p += `<path d="M${W[i - 1]} ${(Y(W[i - 1]) - 10).toFixed(1)}L${W[i]} ${(Y(W[i]) - 10).toFixed(1)}" stroke="${N}" stroke-width="2" stroke-dasharray="5 4"/>`;
      W.forEach((x, i) => p += `<circle cx="${x}" cy="${(Y(x) - (i === W.length - 1 ? 16 : 10)).toFixed(1)}" r="${i === W.length - 1 ? 14 : 8}" fill="${i === W.length - 1 ? N : V}" opacity="${i === W.length - 1 ? 1 : .7}"/>`);
      return p;
    },
    // Dos clases de puntos y una frontera curva
    'ia-clasificar': P => {
      let p = rej(); const a = r(7), L = x => 80 + (x - 120) * .43;
      p += `<path d="M120 80L700 330V450H120z" fill="${N}" opacity=".12"/><path d="M120 80L700 330" fill="none" stroke="${B}" stroke-width="3" stroke-dasharray="10 6"/>`;
      let n = 0;
      while (n < 26) { const x = 140 + a() * 520, y = 70 + a() * 260, d = y - L(x); if (Math.abs(d) < 24) continue; n++; p += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="9" fill="${d > 0 ? N : V}" stroke="#1c1640" stroke-width="2"/>`; }
      p += `<circle cx="420" cy="${L(420).toFixed(0)}" r="13" fill="none" stroke="${C}" stroke-width="4"/><circle cx="420" cy="${L(420).toFixed(0)}" r="4" fill="${C}"/>`;
      return p;
    },
    // Tres grupos con sus centroides
    'ia-grupos': P => {
      let p = rej(); const a = r(13);
      [[220, 150, V], [520, 130, N], [400, 280, C]].forEach(([cx, cy, col]) => {
        p += `<circle cx="${cx}" cy="${cy}" r="78" fill="${col}" opacity=".08"/>`;
        for (let i = 0; i < 14; i++) { const t = a() * 6.28, d = a() * 62; p += `<circle cx="${(cx + Math.cos(t) * d).toFixed(0)}" cy="${(cy + Math.sin(t) * d * .8).toFixed(0)}" r="7" fill="${col}"/>`; }
        p += `<path d="M${cx - 12} ${cy - 12}L${cx + 12} ${cy + 12}M${cx + 12} ${cy - 12}L${cx - 12} ${cy + 12}" stroke="${B}" stroke-width="5"/>`;
      });
      return p;
    },
    // Red neuronal por capas
    'ia-red': P => {
      let p = rej() + estrellas(P, 16);
      const capas = [[3, 170], [5, 330], [5, 490], [2, 640]].map(([n, x]) => Array.from({length: n}, (_, i) => [x, 200 + (i - (n - 1) / 2) * 52]));
      for (let k = 0; k < capas.length - 1; k++) capas[k].forEach(([x1, y1], i) => capas[k + 1].forEach(([x2, y2], j) => p += `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${(i + j) % 3 ? V : N}" stroke-opacity="${(i + j) % 3 ? .35 : .8}" stroke-width="${(i + j) % 3 ? 1.5 : 3}"/>`));
      capas.forEach((cap, k) => cap.forEach(([x, y]) => p += `<circle cx="${x}" cy="${y}" r="18" fill="#241d4f" stroke="${k === 0 ? C : k === 3 ? N : V}" stroke-width="4"/>`));
      return p;
    },
    // Curvas de error de entrenamiento y de prueba
    'ia-curvas': P => {
      let p = rej();
      p += `<path d="M110 80V330H700" fill="none" stroke="${B}" stroke-width="3"/>`;
      const tr = x => 110 + 200 * (1 - Math.exp(-4 * x)), te = x => tr(x) - 260 * x ** 3;
      let t = '', q = '', xm = 0;
      for (let x = 0; x <= 1.001; x += .02) { const X = 120 + x * 570; t += (t ? 'L' : 'M') + X.toFixed(0) + ' ' + tr(x).toFixed(0); q += (q ? 'L' : 'M') + X.toFixed(0) + ' ' + Math.max(70, te(x)).toFixed(0); if (te(x) > te(xm)) xm = x; }
      p += `<path d="${t}" fill="none" stroke="${V}" stroke-width="5"/><path d="${q}" fill="none" stroke="${N}" stroke-width="5"/>`;
      const XM = 120 + xm * 570;
      p += `<path d="M${XM.toFixed(0)} 90V330" stroke="${C}" stroke-width="3" stroke-dasharray="8 6"/><circle cx="${XM.toFixed(0)}" cy="${te(xm).toFixed(0)}" r="10" fill="${C}"/>`;
      return p;
    },
    // Fichas de palabras unidas por arcos de atención
    'ia-lenguaje': P => {
      let p = rej() + estrellas(P, 14);
      const X = [120, 230, 340, 450, 560, 670];
      [[0, 2, .9], [1, 2, .5], [2, 4, .8], [3, 4, .4], [0, 5, .6], [4, 5, .9], [1, 3, .3]].forEach(([a, b, w]) => { const m = (X[a] + X[b]) / 2, h = 50 + (X[b] - X[a]) * .35; p += `<path d="M${X[a] + 40} 270Q${m + 40} ${270 - h} ${X[b] + 40} 270" fill="none" stroke="${w > .7 ? N : V}" stroke-width="${2 + w * 5}" stroke-opacity="${.3 + w * .6}"/>`; });
      X.forEach((x, i) => p += `<rect x="${x}" y="270" width="80" height="44" rx="10" fill="#2b2360" stroke="${i === 5 ? C : V}" stroke-width="3"/><rect x="${x + 14}" y="287" width="${30 + (i * 13) % 26}" height="10" rx="5" fill="${i === 5 ? C : B}" opacity=".85"/>`);
      return p;
    },
    // Robot en una cuadrícula buscando la meta
    'ia-refuerzo': P => {
      let p = rej();
      for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) p += `<rect x="${170 + i * 78}" y="${80 + j * 64}" width="72" height="58" rx="8" fill="${(i === 2 && j < 3) || (i === 4 && j > 0) ? '#0c0920' : '#2b2360'}" stroke="${V}" stroke-opacity=".4"/>`;
      p += `<path d="M206 300V140H284V108H440V140H518V108H596" fill="none" stroke="${C}" stroke-width="4" stroke-dasharray="10 7"/>`;
      p += `<path d="M596 92l9 18 20 3-14 14 3 20-18-9-18 9 3-20-14-14 20-3z" fill="${N}" transform="translate(13 0)"/>`;
      p += `<g transform="translate(206 300)"><rect x="-24" y="-30" width="48" height="40" rx="10" fill="${B}"/><circle cx="-9" cy="-12" r="5" fill="#1c1640"/><circle cx="9" cy="-12" r="5" fill="#1c1640"/><path d="M0 -30v-12" stroke="${B}" stroke-width="4"/><circle cx="0" cy="-45" r="5" fill="${N}"/></g>`;
      return p;
    },
    // Balanza con dos grupos de personas
    'ia-balanza': P => {
      let p = rej() + estrellas(P, 14);
      p += `<path d="M400 110V330M340 330h120" stroke="${B}" stroke-width="8" stroke-linecap="round"/><path d="M230 140L570 118" stroke="${B}" stroke-width="7" stroke-linecap="round"/><circle cx="400" cy="128" r="12" fill="${N}"/>`;
      [[230, 140, V], [570, 118, C]].forEach(([x, y, col]) => { p += `<path d="M${x} ${y}l-60 110M${x} ${y}l60 110" stroke="${B}" stroke-width="2" stroke-opacity=".7"/><path d="M${x - 75} ${y + 110}h150a75 26 0 0 1-150 0z" fill="#2b2360" stroke="${col}" stroke-width="3"/>`;
        for (let i = 0; i < 5; i++) p += `<g transform="translate(${x - 48 + i * 24} ${y + 98})"><circle cy="-14" r="7" fill="${col}"/><path d="M-9 4a9 10 0 0 1 18 0z" fill="${col}"/></g>`; });
      return p;
    }
  });
}
