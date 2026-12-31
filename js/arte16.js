/* Mirador · ilustraciones originales en SVG: temas nuevos del inventario (tanda 10).
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const {estrellas} = window.MIRADOR_ARTE_H;
  Object.assign(window.MIRADOR_MOTIVOS = window.MIRADOR_MOTIVOS || {}, {
    // Púlsar: esfera pequeña con dos haces de luz y líneas de campo
    'pulsar-haces': P => {
      let p = estrellas(60, 21);
      p += `<g transform="rotate(-24 400 210)">`;
      p += `<path d="M400 210L330 40H470Z" fill="${P.luz}" opacity=".28"/><path d="M400 210L330 380H470Z" fill="${P.luz}" opacity=".28"/>`;
      p += `<path d="M400 210L372 60H428Z" fill="${P.sol}" opacity=".5"/><path d="M400 210L372 360H428Z" fill="${P.sol}" opacity=".5"/>`;
      [60, 100, 140].forEach(r => p += `<ellipse cx="${400 - r * .55}" cy="210" rx="${r * .55}" ry="${r * .32}" fill="none" stroke="${P.luz}" stroke-width="2" opacity=".5"/><ellipse cx="${400 + r * .55}" cy="210" rx="${r * .55}" ry="${r * .32}" fill="none" stroke="${P.luz}" stroke-width="2" opacity=".5"/>`);
      p += `</g><circle cx="400" cy="210" r="26" fill="${P.sol}"/><circle cx="400" cy="210" r="40" fill="${P.luz}" opacity=".2"/>`;
      p += `<path d="M0 400h120l10-30 12 60 12-60 12 30h140l10-30 12 60 12-60 12 30h140l10-30 12 60 12-60 12 30H800" fill="none" stroke="${P.luz}" stroke-width="3" opacity=".8"/>`;
      return p;
    },
    // Detector subterráneo: tanque de agua con fotomultiplicadores y un anillo de luz
    'detector-neutrinos': P => {
      let p = `<rect width="800" height="450" fill="${P.g2}" opacity=".5"/>`;
      p += `<path d="M180 70h440v300H180z" fill="${P.s2}" opacity=".55" stroke="${P.luz}" stroke-width="3"/>`;
      for (let y = 90; y <= 350; y += 32) for (let x = 200; x <= 600; x += 32) p += `<circle cx="${x}" cy="${y}" r="10" fill="#d9a441" opacity=".85"/><circle cx="${x}" cy="${y}" r="5" fill="#2a1d08"/>`;
      p += `<ellipse cx="420" cy="220" rx="120" ry="80" fill="none" stroke="${P.sol}" stroke-width="10" opacity=".75"/>`;
      p += `<path d="M120 400L330 240" stroke="${P.luz}" stroke-width="3" stroke-dasharray="10 8"/><circle cx="330" cy="240" r="7" fill="${P.sol}"/>`;
      p += `<path d="M0 30h800M0 420h800" stroke="${P.far}" stroke-width="30"/>`;
      return p;
    },
    // Reloj que se curva en espiral hacia un punto, como una curva cerrada en el tiempo
    'reloj-espiral': P => {
      let p = estrellas(45, 33), d = '';
      for (let t = 0; t < 6 * Math.PI; t += .08) { const r = 12 + t * 13; d += (d ? 'L' : 'M') + (400 + r * Math.cos(t)).toFixed(1) + ' ' + (215 + r * .62 * Math.sin(t)).toFixed(1); }
      p += `<path d="${d}" fill="none" stroke="${P.luz}" stroke-width="3" opacity=".7"/>`;
      p += `<circle cx="400" cy="215" r="70" fill="${P.s1}" stroke="${P.sol}" stroke-width="6"/>`;
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; p += `<path d="M${(400 + 58 * Math.cos(a)).toFixed(1)} ${(215 + 58 * Math.sin(a)).toFixed(1)}L${(400 + 66 * Math.cos(a)).toFixed(1)} ${(215 + 66 * Math.sin(a)).toFixed(1)}" stroke="${P.sol}" stroke-width="4"/>`; }
      p += `<path d="M400 215L400 168M400 215L436 236" stroke="${P.sol}" stroke-width="6" stroke-linecap="round"/><circle cx="400" cy="215" r="6" fill="${P.sol}"/>`;
      p += `<path d="M520 120a150 150 0 0 1 0 190" fill="none" stroke="#e8a860" stroke-width="4"/><path d="M510 300l12 14 8-18z" fill="#e8a860"/>`;
      return p;
    },
    // Rendijas dobles con ondas que interfieren y un patrón de franjas
    'ondas-cuanticas': P => {
      let p = `<path d="M300 60v110M300 190v70M300 280v110" stroke="${P.sol}" stroke-width="10"/>`;
      for (let r = 20; r <= 200; r += 24) p += `<path d="M300 180m0 -${r}a${r} ${r} 0 0 1 0 ${2 * r}" fill="none" stroke="${P.luz}" stroke-width="2" opacity="${(1 - r / 240).toFixed(2)}"/><path d="M300 270m0 -${r}a${r} ${r} 0 0 1 0 ${2 * r}" fill="none" stroke="${P.luz}" stroke-width="2" opacity="${(1 - r / 240).toFixed(2)}"/>`;
      for (let x = 70; x < 280; x += 30) p += `<path d="M${x} 120v210" stroke="${P.luz}" stroke-width="2" opacity=".5"/>`;
      p += `<path d="M620 60v330" stroke="${P.far}" stroke-width="24"/>`;
      for (let y = 70; y < 390; y += 4) { const I = Math.cos((y - 225) / 14) ** 2 * Math.exp(-(((y - 225) / 120) ** 2)); p += `<path d="M610 ${y}h${(20 + 120 * I).toFixed(0)}" stroke="${P.sol}" stroke-width="3" opacity="${(.15 + .85 * I).toFixed(2)}"/>`; }
      return p;
    },
    // Burbujas de universos con distintas constantes, cada una con sus propias galaxias
    'burbujas-universos': P => {
      let p = estrellas(30, 44);
      const B = [[230, 200, 120, '#7fd3c4'], [470, 150, 85, '#e8a860'], [600, 290, 95, '#b79be8'], [380, 330, 60, '#f2d76b'], [700, 110, 45, '#7fd3c4']];
      B.forEach(([x, y, r, c], i) => {
        p += `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".16" stroke="${c}" stroke-width="3"/>`;
        for (let k = 0; k < 3 + (i % 3); k++) { const a = k * 2.1 + i, d = r * (.25 + .18 * k); p += `<ellipse cx="${(x + d * Math.cos(a)).toFixed(0)}" cy="${(y + d * .7 * Math.sin(a)).toFixed(0)}" rx="${(r * .14).toFixed(0)}" ry="${(r * .05).toFixed(0)}" fill="${c}" opacity=".8" transform="rotate(${(k * 40 + i * 15)} ${(x + d * Math.cos(a)).toFixed(0)} ${(y + d * .7 * Math.sin(a)).toFixed(0)})"/>`; }
      });
      return p;
    }
  });
}
