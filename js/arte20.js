/* Mirador · ilustraciones originales en SVG: temas nuevos del inventario (tanda 13).
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const f = n => n.toFixed(1);
  const papel = '#f6ead0', tinta = '#5a3414', rojo = '#a8322a';
  Object.assign(window.MIRADOR_MOTIVOS = window.MIRADOR_MOTIVOS || {}, {
    // Pergamino con tetragrama rojo, neumas cuadrados y una inicial decorada
    'neumas-pergamino': P => {
      let p = `<path d="M130 60h540q20 0 20 20v300q0 20-20 20H130q-20 0-20-20V80q0-20 20-20z" fill="${papel}" stroke="${P.g}" stroke-width="3"/>`;
      [110, 230].forEach(y0 => {
        for (let i = 0; i < 4; i++) p += `<path d="M230 ${y0 + i * 16}H640" stroke="${rojo}" stroke-width="2"/>`;
        const notas = [2, 1, 1, 0, 2, 3, 2, 1, 2, 0, 1, 2];
        notas.forEach((n, i) => p += `<rect x="${250 + i * 32}" y="${y0 + n * 16 - 6 + (i % 3 ? 0 : 8)}" width="13" height="12" fill="${tinta}"/>`);
        p += `<path d="M232 ${y0 - 6}v14h8" fill="none" stroke="${tinta}" stroke-width="4"/>`;
        for (let i = 0; i < 9; i++) p += `<rect x="${240 + i * 44}" y="${y0 + 74}" width="${24 + (i % 3) * 6}" height="5" rx="2" fill="${tinta}" opacity=".55"/>`;
      });
      p += `<rect x="140" y="96" width="70" height="80" fill="#2a4fa0"/><text x="175" y="160" text-anchor="middle" font-family="Georgia,serif" font-size="64" font-weight="700" fill="#d9a23a">A</text>`;
      p += `<path d="M144 100h62v72h-62z" fill="none" stroke="#d9a23a" stroke-width="3"/>`;
      return p;
    },
    // Cuatro voces como líneas que se imitan, entrando una tras otra
    'voces-polifonia': P => {
      let p = `<rect x="60" y="60" width="680" height="330" rx="14" fill="${papel}" opacity=".9"/>`;
      const C = [rojo, '#2a4fa0', '#3f7a4a', '#b8710c'];
      for (let v = 0; v < 4; v++) {
        const y0 = 110 + v * 72;
        p += `<path d="M90 ${y0 + 20}H710" stroke="${P.g}" stroke-width="1" opacity=".35"/>`;
        let d = '';
        for (let x = 0; x <= 520; x += 6) { const t = x / 520 * 6 * Math.PI; d += (d ? 'L' : 'M') + f(110 + v * 50 + x * (1 - v * .09)) + ' ' + f(y0 + 20 - 18 * Math.sin(t) * Math.min(1, x / 60)); }
        p += `<path d="${d}" fill="none" stroke="${C[v]}" stroke-width="5" stroke-linecap="round"/>`;
        p += `<circle cx="${110 + v * 50}" cy="${y0 + 20}" r="9" fill="${C[v]}"/>`;
      }
      return p;
    },
    // Marco de rocalla con curvas en C y S alrededor de un clavecín
    'rocalla-piano': P => {
      const oro = '#c99a3c';
      let p = `<rect x="150" y="50" width="500" height="350" rx="30" fill="#fbeee0" stroke="${oro}" stroke-width="8"/>`;
      // conchas en las esquinas
      [[150, 50, 1, 1], [650, 50, -1, 1], [150, 400, 1, -1], [650, 400, -1, -1]].forEach(([x, y, sx, sy]) => {
        for (let i = 0; i < 5; i++) { const a = i * Math.PI / 8; p += `<path d="M${x} ${y}Q${f(x + sx * 70 * Math.cos(a))} ${f(y + sy * 70 * Math.sin(a))} ${f(x + sx * 55 * Math.cos(a + .2))} ${f(y + sy * 55 * Math.sin(a + .2))}" fill="none" stroke="${oro}" stroke-width="4"/>`; }
      });
      p += `<path d="M260 90c40-30 80 10 50 30s-10 50 30 40M540 90c-40-30-80 10-50 30s10 50-30 40" fill="none" stroke="${oro}" stroke-width="4"/>`;
      // clavecín
      p += `<path d="M230 260h340l-30 40H260z" fill="#7a4a12"/><path d="M230 260q0-60 80-60h260v60z" fill="#a8652a"/>`;
      for (let i = 0; i < 22; i++) p += `<rect x="${250 + i * 14}" y="262" width="12" height="20" fill="${i % 7 === 2 || i % 7 === 5 ? '#2a1d08' : '#fffaf0'}"/>`;
      p += `<path d="M262 300v60M538 300v60M400 300v60" stroke="#7a4a12" stroke-width="8"/>`;
      return p;
    },
    // Columna clásica a la izquierda y mar en tormenta con un barco a la derecha
    'columna-y-tormenta': P => {
      let p = `<path d="M400 0H800V450H400Z" fill="#3a4658"/><circle cx="640" cy="120" r="140" fill="#9aa6b4" opacity=".35"/>`;
      for (let i = 0; i < 5; i++) p += `<path d="M400 ${300 + i * 30}Q500 ${270 + i * 30} 600 ${300 + i * 30}T800 ${300 + i * 30}" fill="none" stroke="#c9d4df" stroke-width="${6 - i}" opacity=".7"/>`;
      p += `<path d="M560 300l60-90 6 90zM540 300h110l-20 22h-70z" fill="#1d2430"/>`;
      p += `<path d="M700 40l-30 70h24l-26 60" fill="none" stroke="#f5e9a0" stroke-width="5"/>`;
      p += `<rect width="400" height="450" fill="#f8efdc"/>`;
      p += `<rect x="130" y="380" width="180" height="30" fill="#e5d6b6"/><rect x="150" y="350" width="140" height="30" fill="#efe3c6"/>`;
      p += `<rect x="170" y="120" width="100" height="230" fill="#f4ead6" stroke="#c9b48f" stroke-width="3"/>`;
      for (let x = 182; x < 270; x += 14) p += `<path d="M${x} 124v222" stroke="#c9b48f" stroke-width="2"/>`;
      p += `<path d="M150 120h140l-16-24H166z" fill="#efe3c6"/><path d="M140 96h160v-14H140z" fill="#e5d6b6"/><circle cx="160" cy="104" r="10" fill="none" stroke="#c9b48f" stroke-width="3"/><circle cx="280" cy="104" r="10" fill="none" stroke="#c9b48f" stroke-width="3"/>`;
      p += `<path d="M400 0V450" stroke="${P.g}" stroke-width="4"/>`;
      return p;
    },
    // Sol naranja sobre agua azul hecha de pinceladas cortas y puntos
    'pinceladas-sol': P => {
      let p = `<rect width="800" height="450" fill="#9db7c9"/>`;
      let s = 7; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
      for (let i = 0; i < 150; i++) { const x = r() * 800, y = 230 + r() * 220, w = 20 + r() * 26; p += `<path d="M${f(x)} ${f(y)}h${f(w)}" stroke="${['#3d6c9c', '#5b8fbf', '#2c4f78', '#8fb3d4', '#c98b5a'][i % 5]}" stroke-width="${4 + r() * 3}" stroke-linecap="round" opacity=".85"/>`; }
      for (let i = 0; i < 80; i++) { const x = r() * 800, y = r() * 230, w = 16 + r() * 24; p += `<path d="M${f(x)} ${f(y)}h${f(w)}" stroke="${['#b9cbd6', '#d7c1a3', '#a9bccb', '#e8d2b0'][i % 4]}" stroke-width="5" stroke-linecap="round" opacity=".8"/>`; }
      p += `<circle cx="470" cy="160" r="30" fill="#ee6a2c"/>`;
      for (let i = 0; i < 10; i++) p += `<path d="M${450 + (i % 3) * 8} ${250 + i * 18}h${46 - i * 3}" stroke="#ee6a2c" stroke-width="6" stroke-linecap="round"/>`;
      p += `<path d="M230 330q30-12 60 0l-8 12h-44z" fill="#2a3a4a"/><path d="M262 330v-20" stroke="#2a3a4a" stroke-width="3"/>`;
      return p;
    }
  });
}
