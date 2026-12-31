/* Mirador · ilustraciones originales en SVG: matemáticas y estadística.
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const f = n => n.toFixed(1);
  const papel = () => { let p = ''; for (let x = 0; x <= 800; x += 25) p += `<path d="M${x} 0V450" stroke="#7fa3b0" stroke-opacity="${x % 100 ? .16 : .35}"/>`; for (let y = 0; y <= 450; y += 25) p += `<path d="M0 ${y}H800" stroke="#7fa3b0" stroke-opacity="${y % 100 ? .16 : .35}"/>`; return p; };
  const cielo = ['#f3f7f8', '#d6e4e9'];
  const norm = (x, m, s) => Math.exp(-((x - m) ** 2) / (2 * s * s));
  const curva = (m, s, alto, base, col, ancho) => { let d = ''; for (let x = 40; x <= 760; x += 6) d += `${x === 40 ? 'M' : 'L'}${x} ${f(base - alto * norm(x, m, s))}`; return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${ancho}" stroke-linecap="round"/>`; };
  Object.assign(window.MIRADOR_MOTIVOS = window.MIRADOR_MOTIVOS || {}, {
    'mat-caja': () => {
      let p = papel() + `<path d="M60 380H740" stroke="#2b4c58" stroke-width="4"/>`;
      [[150, 170, 230, 270, 330, '#37606e'], [330, 120, 200, 250, 300, '#c96f3b'], [510, 200, 250, 290, 360, '#4f8a6e']].forEach(([x, w1, q1, me, q3, c], i) => {
        const lo = q1 - 70 - i * 10, hi = q3 + 40;
        p += `<path d="M${x + 60} ${450 - hi}V${450 - q3}M${x + 60} ${450 - q1}V${450 - lo}" stroke="${c}" stroke-width="4"/><path d="M${x + 30} ${450 - hi}h60M${x + 30} ${450 - lo}h60" stroke="${c}" stroke-width="4"/>`;
        p += `<rect x="${x}" y="${450 - q3}" width="120" height="${q3 - q1}" rx="6" fill="${c}" opacity=".85"/><path d="M${x} ${450 - me}h120" stroke="#fff" stroke-width="5"/>`;
        for (let k = 0; k < 7; k++) p += `<circle cx="${x + 15 + k * 15}" cy="${f(450 - q1 + 10 - ((k * 37) % (q3 - q1 + 20)))}" r="4" fill="#fff" opacity=".7"/>`;
      });
      return {svg: p, cielo};
    },
    'mat-bayes': () => {
      let p = papel();
      const nodo = (x, y, r, c, t) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><text x="${x}" y="${y + 9}" text-anchor="middle" font-size="26" font-weight="700" fill="#fff" font-family="Georgia,serif">${t}</text>`;
      const rama = (x1, y1, x2, y2, w) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#2b4c58" stroke-width="${w}" stroke-linecap="round"/>`;
      p += rama(120, 225, 360, 120, 4) + rama(120, 225, 360, 330, 14) + rama(360, 120, 620, 70, 4) + rama(360, 120, 620, 170, 2) + rama(360, 330, 620, 280, 3) + rama(360, 330, 620, 390, 12);
      p += nodo(120, 225, 44, '#2b4c58', '?') + nodo(360, 120, 32, '#c96f3b', 'E') + nodo(360, 330, 40, '#4f8a6e', 'S');
      [[620, 70, '#c96f3b', '+'], [620, 170, '#9aa5aa', '−'], [620, 280, '#e0a36b', '+'], [620, 390, '#9aa5aa', '−']].forEach(([x, y, c, t]) => p += nodo(x, y, 26, c, t));
      p += `<g transform="translate(700 210) rotate(18)"><rect x="-34" y="-34" width="68" height="68" rx="12" fill="#fff" stroke="#2b4c58" stroke-width="4"/><circle cx="-14" cy="-14" r="7" fill="#2b4c58"/><circle cx="14" cy="14" r="7" fill="#2b4c58"/><circle cx="14" cy="-14" r="7" fill="#2b4c58"/><circle cx="-14" cy="14" r="7" fill="#2b4c58"/></g>`;
      return {svg: p, cielo};
    },
    'mat-campana': () => {
      let p = papel();
      for (let i = 0; i < 24; i++) { const x = 64 + i * 28, h = 300 * norm(x + 14, 400, 105) + ((i * 53) % 23) - 8; if (h > 4) p += `<rect x="${x + 2}" y="${f(380 - h)}" width="24" height="${f(h)}" fill="#37606e" opacity=".75" rx="3"/>`; }
      p += `<path d="M40 380H760" stroke="#2b4c58" stroke-width="4"/>` + curva(400, 105, 310, 380, '#c96f3b', 6);
      [-2, -1, 0, 1, 2].forEach(k => p += `<path d="M${400 + k * 105} 380v14" stroke="#2b4c58" stroke-width="3"/><text x="${400 + k * 105}" y="420" text-anchor="middle" font-size="22" fill="#2b4c58" font-family="Georgia,serif">${k ? (k > 0 ? '+' : '−') + Math.abs(k) + 'σ' : 'μ'}</text>`);
      return {svg: p, cielo};
    },
    'mat-intervalos': () => {
      let p = papel() + `<path d="M400 40V410" stroke="#2b4c58" stroke-width="5"/>`;
      for (let i = 0; i < 16; i++) { const y = 60 + i * 22, c = 400 + Math.sin(i * 2.3) * 70 + (i === 6 ? 150 : 0) + (i === 12 ? -160 : 0), m = 90 + (i * 17) % 40, fuera = Math.abs(c - 400) > m; p += `<path d="M${f(c - m)} ${y}H${f(c + m)}" stroke="${fuera ? '#c96f3b' : '#37606e'}" stroke-width="${fuera ? 9 : 7}" stroke-linecap="round"/><circle cx="${f(c)}" cy="${y}" r="7" fill="#fff" stroke="${fuera ? '#c96f3b' : '#37606e'}" stroke-width="4"/>`; }
      return {svg: p, cielo};
    },
    'mat-colas': () => {
      let p = papel() + `<path d="M40 370H760" stroke="#2b4c58" stroke-width="4"/>`;
      let d = 'M560 370'; for (let x = 560; x <= 760; x += 6) d += `L${x} ${f(370 - 280 * norm(x, 330, 95))}`; d += 'L760 370Z';
      p += `<path d="${d}" fill="#c96f3b" opacity=".55"/>` + curva(330, 95, 280, 370, '#37606e', 6) + curva(500, 95, 280, 370, '#4f8a6e', 5).replace('stroke-linecap', 'stroke-dasharray="14 10" stroke-linecap');
      p += `<path d="M560 70V370" stroke="#c96f3b" stroke-width="4" stroke-dasharray="8 8"/><text x="330" y="60" text-anchor="middle" font-size="30" fill="#37606e" font-family="Georgia,serif" font-style="italic">H₀</text><text x="520" y="60" text-anchor="middle" font-size="30" fill="#4f8a6e" font-family="Georgia,serif" font-style="italic">H₁</text>`;
      return {svg: p, cielo};
    },
    'mat-dispersion': () => {
      let p = papel() + `<path d="M80 390H740M80 390V50" stroke="#2b4c58" stroke-width="4"/>`;
      for (let i = 0; i < 46; i++) { const x = 110 + ((i * 97) % 600), r = Math.sin(i * 12.9898) * 43758.5453, e = (r - Math.floor(r) - .5) * 120; p += `<circle cx="${x}" cy="${f(360 - (x - 110) * .45 + e)}" r="9" fill="#37606e" opacity=".7"/>`; }
      p += `<path d="M100 370L730 86" stroke="#c96f3b" stroke-width="7" stroke-linecap="round"/>`;
      return {svg: p, cielo};
    }
  });
}
