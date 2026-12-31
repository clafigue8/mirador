/* Mirador · ilustraciones originales en SVG: temas nuevos del inventario (tanda 11).
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const {estrellas} = window.MIRADOR_ARTE_H;
  const f = n => n.toFixed(1);
  Object.assign(window.MIRADOR_MOTIVOS = window.MIRADOR_MOTIVOS || {}, {
    // Astrolabio: disco graduado con anillo zodiacal excéntrico y una regla
    'astrolabio-zodiaco': P => {
      let p = estrellas(55, 41);
      p += `<circle cx="400" cy="230" r="150" fill="#b98a3e" opacity=".9"/><circle cx="400" cy="230" r="136" fill="${P.g}" opacity=".85"/>`;
      for (let i = 0; i < 72; i++) { const a = i * Math.PI / 36, r1 = i % 6 ? 140 : 132; p += `<path d="M${f(400 + r1 * Math.cos(a))} ${f(230 + r1 * Math.sin(a))}L${f(400 + 148 * Math.cos(a))} ${f(230 + 148 * Math.sin(a))}" stroke="#f3d9a0" stroke-width="2"/>`; }
      [40, 80, 120].forEach(r => p += `<circle cx="400" cy="230" r="${r}" fill="none" stroke="${P.luz}" stroke-width="1.5" opacity=".5"/>`);
      p += `<circle cx="420" cy="205" r="78" fill="none" stroke="#e8c070" stroke-width="12" opacity=".85"/>`;
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; p += `<path d="M${f(420 + 72 * Math.cos(a))} ${f(205 + 72 * Math.sin(a))}L${f(420 + 84 * Math.cos(a))} ${f(205 + 84 * Math.sin(a))}" stroke="${P.g}" stroke-width="2.5"/>`; }
      p += `<path d="M260 300L540 160" stroke="#f3d9a0" stroke-width="10" stroke-linecap="round"/><circle cx="400" cy="230" r="10" fill="#f3d9a0"/>`;
      p += `<circle cx="400" cy="70" r="16" fill="none" stroke="#b98a3e" stroke-width="7"/>`;
      return p;
    },
    // Cuerdas de distinto largo (razones 1, 2/3, 1/2) con órbitas y un dodecaedro esquemático
    'esferas-armonia': P => {
      let p = estrellas(50, 52);
      [70, 120, 170].forEach((r, i) => p += `<ellipse cx="560" cy="200" rx="${r}" ry="${r * .42}" fill="none" stroke="${P.luz}" stroke-width="2" opacity=".55"/><circle cx="${560 + r * Math.cos(i * 2)}" cy="${f(200 + r * .42 * Math.sin(i * 2))}" r="${8 - i}" fill="${P.sol}"/>`);
      p += `<circle cx="560" cy="200" r="20" fill="#f2c46b"/>`;
      // monocordio
      p += `<rect x="60" y="300" width="380" height="34" rx="6" fill="#b98a3e"/>`;
      [[300, 1], [254, 2 / 3], [207, .5]].forEach(([y, k], i) => { const L = 340 * k; p += `<path d="M80 ${y - 40 - i * 34}H${f(80 + L)}" stroke="${P.sol}" stroke-width="3"/><path d="M${f(80 + L)} ${y - 48 - i * 34}v16" stroke="#e8c070" stroke-width="5"/>`; });
      // pentágono con estrella (cara del dodecaedro)
      let d = '', s = '';
      for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; d += (i ? 'L' : 'M') + f(640 + 55 * Math.cos(a)) + ' ' + f(360 + 55 * Math.sin(a)); const b = -Math.PI / 2 + i * 4 * Math.PI / 5; s += (i ? 'L' : 'M') + f(640 + 55 * Math.cos(b)) + ' ' + f(360 + 55 * Math.sin(b)); }
      p += `<path d="${d}Z" fill="none" stroke="#e8c070" stroke-width="4"/><path d="${s}Z" fill="none" stroke="${P.luz}" stroke-width="2" opacity=".7"/>`;
      return p;
    },
    // Silueta de cerebro de perfil con una red de neuronas encendidas
    'cerebro-red': P => {
      let p = estrellas(30, 63);
      p += `<path d="M250 260C230 170 300 95 400 95C500 95 575 150 570 230C566 290 520 320 470 318L455 352C452 362 440 366 432 358L410 320C330 330 262 310 250 260Z" fill="${P.s2}" stroke="${P.luz}" stroke-width="4" opacity=".9"/>`;
      p += `<path d="M300 160c30 20 60-10 90 10s50-20 80 0 40 20 70 10M280 220c40 10 70-20 110 0s60-10 100 5M330 280c30-10 60 10 90-5" fill="none" stroke="${P.luz}" stroke-width="3" opacity=".45"/>`;
      const N = [[310, 190], [360, 140], [430, 130], [500, 165], [540, 220], [470, 230], [400, 210], [340, 250], [420, 280], [500, 280]];
      const E = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0], [6, 2], [6, 7], [7, 8], [8, 5], [5, 9], [9, 4], [1, 6], [8, 9]];
      E.forEach(([a, b]) => p += `<path d="M${N[a][0]} ${N[a][1]}L${N[b][0]} ${N[b][1]}" stroke="${P.sol}" stroke-width="2" opacity=".6"/>`);
      N.forEach(([x, y], i) => p += `<circle cx="${x}" cy="${y}" r="${i % 3 ? 6 : 9}" fill="${i % 3 ? P.luz : '#f2c46b'}"/>`);
      return p;
    },
    // Eratóstenes: dos obeliscos, rayos paralelos del Sol, uno sin sombra y otro con sombra
    'eratostenes-sombra': P => {
      let p = `<circle cx="400" cy="900" r="640" fill="${P.s2}" opacity=".6"/>`;
      p += `<path d="M120 40l30 130M260 30l30 130M400 25l30 130M540 30l30 130M680 40l30 130" stroke="#f2c46b" stroke-width="3" opacity=".7"/>`;
      p += `<circle cx="700" cy="40" r="26" fill="#f2c46b"/>`;
      // Siena (sin sombra) y Alejandría (con sombra)
      p += `<g transform="rotate(-14 260 268)"><rect x="252" y="190" width="16" height="78" fill="${P.sol}"/><path d="M252 190l8-16 8 16z" fill="${P.sol}"/></g>`;
      p += `<g transform="rotate(14 540 268)"><rect x="532" y="190" width="16" height="78" fill="${P.sol}"/><path d="M532 190l8-16 8 16z" fill="${P.sol}"/><path d="M532 268l-34 -2l0 6z" fill="${P.g2}" opacity=".8"/></g>`;
      p += `<path d="M260 268L400 900M540 268L400 900" stroke="${P.luz}" stroke-width="2" stroke-dasharray="8 7" opacity=".7"/>`;
      p += `<path d="M384 420a60 60 0 0 1 32 0" fill="none" stroke="#e8c070" stroke-width="4"/>`;
      return p;
    },
    // Planeta con un termómetro que sube y una curva de concentración creciente
    'planeta-termometro': P => {
      let p = `<circle cx="300" cy="235" r="140" fill="#5a9fd4"/>`;
      p += `<path d="M190 180c40-30 90-10 120 10s70 0 80 40-40 60-80 50-90 20-110-20-30-60-10-80zM330 320c30-10 60 0 70 20s-30 30-60 20-30-30-10-40z" fill="${P.g}" opacity=".85"/>`;
      p += `<path d="M180 120c60-30 160-30 240 10" fill="none" stroke="#fff" stroke-width="10" opacity=".55" stroke-linecap="round"/>`;
      // termómetro
      p += `<rect x="560" y="70" width="40" height="250" rx="20" fill="#fff" stroke="${P.g}" stroke-width="5"/><circle cx="580" cy="340" r="36" fill="#d4482e" stroke="${P.g}" stroke-width="5"/>`;
      p += `<rect x="570" y="140" width="20" height="200" fill="#d4482e"/>`;
      for (let y = 100; y <= 300; y += 25) p += `<path d="M600 ${y}h14" stroke="${P.g}" stroke-width="3"/>`;
      // curva creciente (concentración) con dientes estacionales
      let d = '';
      for (let x = 0; x <= 230; x += 4) { const y = 410 - (x / 230) ** 1.6 * 80 - 6 * Math.sin(x / 9); d += (d ? 'L' : 'M') + f(470 + x) + ' ' + f(y); }
      p += `<path d="${d}" fill="none" stroke="#d4482e" stroke-width="4"/>`;
      return p;
    }
  });
}
