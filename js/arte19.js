/* Mirador · ilustraciones originales en SVG: temas nuevos del inventario (tanda 12).
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const f = n => n.toFixed(1);
  const piedra = '#f4ead6', sombra = '#c9b48f';
  Object.assign(window.MIRADOR_MOTIVOS = window.MIRADOR_MOTIVOS || {}, {
    // Templo dórico en una colina: frontón, friso con triglifos y columnas estriadas
    'templo-dorico': P => {
      let p = `<circle cx="640" cy="110" r="46" fill="${P.sol}" opacity=".9"/>`;
      p += `<path d="M0 450V360Q200 300 400 315T800 350V450Z" fill="${P.far}"/><path d="M0 450V400Q300 360 800 395V450Z" fill="${P.g}" opacity=".55"/>`;
      p += `<path d="M190 330h420v-14H190zM200 316h400v-10H200z" fill="${sombra}"/>`;
      for (let i = 0; i < 8; i++) { const x = 214 + i * 52; p += `<rect x="${x}" y="190" width="28" height="116" fill="${piedra}"/><path d="M${x + 7} 192v112M${x + 14} 192v112M${x + 21} 192v112" stroke="${sombra}" stroke-width="1.5"/><rect x="${x - 4}" y="182" width="36" height="9" fill="${piedra}"/>`; }
      p += `<rect x="196" y="154" width="408" height="28" fill="${piedra}"/>`;
      for (let i = 0; i < 16; i++) p += `<rect x="${206 + i * 25.5}" y="158" width="9" height="20" fill="${sombra}"/>`;
      p += `<path d="M186 154L400 92L614 154Z" fill="${piedra}" stroke="${sombra}" stroke-width="4"/><path d="M226 146L400 104L574 146Z" fill="${sombra}" opacity=".45"/>`;
      return p;
    },
    // Altar de Pérgamo: escalinata ancha entre dos alas con friso de figuras en lucha
    'altar-pergamo': P => {
      let p = `<rect y="330" width="800" height="120" fill="${P.g}" opacity=".35"/>`;
      p += `<rect x="90" y="150" width="200" height="190" fill="${piedra}"/><rect x="510" y="150" width="200" height="190" fill="${piedra}"/>`;
      p += `<rect x="90" y="110" width="620" height="40" fill="${piedra}"/>`;
      for (let i = 0; i < 12; i++) p += `<rect x="${110 + i * 50}" y="70" width="16" height="40" fill="${piedra}"/>`;
      p += `<rect x="86" y="62" width="628" height="10" fill="${sombra}"/>`;
      for (let y = 150; y < 340; y += 14) p += `<rect x="${290 - (y - 150) * .12}" y="${y}" width="${220 + (y - 150) * .24}" height="14" fill="${((y - 150) / 14) % 2 ? piedra : '#b59a6c'}"/>`;
      // friso: figuras esquemáticas en movimiento
      const fig = (x, s) => `<g fill="#9c7a4a"><circle cx="${x}" cy="${248}" r="9"/><path d="M${x} 256l${-8 * s} 40h8l8-18 8 18h8l-14-40z"/><path d="M${x - 4} 262l${22 * s} -18" stroke="#9c7a4a" stroke-width="6" stroke-linecap="round"/></g>`;
      [120, 170, 220, 260].forEach((x, i) => p += fig(x, i % 2 ? 1 : -1));
      [540, 590, 640, 680].forEach((x, i) => p += fig(x, i % 2 ? -1 : 1));
      p += `<rect x="90" y="232" width="200" height="80" fill="none" stroke="${sombra}" stroke-width="3"/><rect x="510" y="232" width="200" height="80" fill="none" stroke="${sombra}" stroke-width="3"/>`;
      return p;
    },
    // Acueducto de dos niveles de arcos sobre un río, con el canal en lo alto
    'acueducto-arcos': P => {
      let p = `<circle cx="140" cy="100" r="40" fill="${P.sol}" opacity=".9"/>`;
      p += `<path d="M0 450V330Q200 300 400 320T800 330V450Z" fill="${P.g}" opacity=".5"/><path d="M220 450Q400 380 600 450Z" fill="#6fa8c9"/>`;
      const fila = (y0, h, n, w, x0) => { let q = `<rect x="${x0}" y="${y0}" width="${n * w}" height="${h}" fill="${piedra}"/>`; for (let i = 0; i < n; i++) { const x = x0 + i * w + w * .16, a = w * .68; q += `<path d="M${f(x)} ${y0 + h}V${f(y0 + h * .45)}A${f(a / 2)} ${f(a / 2)} 0 0 1 ${f(x + a)} ${f(y0 + h * .45)}V${y0 + h}Z" fill="${P.s1}"/>`; } return q; };
      p += fila(260, 120, 6, 110, 70);
      p += fila(170, 90, 12, 55, 70);
      p += `<rect x="70" y="150" width="660" height="20" fill="${sombra}"/><path d="M70 150h660" stroke="${P.g}" stroke-width="3"/>`;
      return p;
    },
    // Portada románica: arco de medio punto con arquivoltas y tímpano con figura central
    'portico-romanico': P => {
      let p = `<rect x="160" y="70" width="480" height="380" fill="${piedra}"/>`;
      for (let y = 70; y < 450; y += 30) p += `<path d="M160 ${y}h480" stroke="${sombra}" stroke-width="2"/>`;
      [190, 165, 140, 115].forEach((r, i) => p += `<path d="M${400 - r} 450V260A${r} ${r} 0 0 1 ${400 + r} 260V450" fill="${i % 2 ? piedra : sombra}" stroke="${P.g}" stroke-width="2"/>`);
      p += `<path d="M310 260A90 90 0 0 1 490 260Z" fill="#e7d3ad" stroke="${P.g}" stroke-width="3"/>`;
      p += `<ellipse cx="400" cy="222" rx="22" ry="34" fill="none" stroke="${P.g}" stroke-width="3"/><circle cx="400" cy="205" r="8" fill="${P.g}"/><path d="M392 220h16v24h-16z" fill="${P.g}"/>`;
      p += `<path d="M310 260h180" stroke="${P.g}" stroke-width="5"/><rect x="315" y="260" width="170" height="190" fill="${P.g}" opacity=".85"/><path d="M400 260V450" stroke="${P.s2}" stroke-width="4"/>`;
      p += `<path d="M170 70l30-30h400l30 30Z" fill="${sombra}"/>`;
      return p;
    },
    // Rosetón gótico con vidrios de colores dentro de un arco apuntado
    'roseton-gotico': P => {
      let p = `<rect x="200" y="30" width="400" height="420" fill="${piedra}"/>`;
      p += `<path d="M230 450V200Q230 60 400 40Q570 60 570 200V450Z" fill="${sombra}"/>`;
      const C = ['#2a4fa0', '#b8322a', '#2a4fa0', '#d9a23a', '#2a4fa0', '#3f8a5c'];
      p += `<circle cx="400" cy="200" r="130" fill="#1d2f5e"/>`;
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, a2 = a + Math.PI / 6; p += `<path d="M400 200L${f(400 + 120 * Math.cos(a))} ${f(200 + 120 * Math.sin(a))}A120 120 0 0 1 ${f(400 + 120 * Math.cos(a2))} ${f(200 + 120 * Math.sin(a2))}Z" fill="${C[i % 6]}" stroke="${piedra}" stroke-width="5"/>`; p += `<circle cx="${f(400 + 95 * Math.cos(a + Math.PI / 12))}" cy="${f(200 + 95 * Math.sin(a + Math.PI / 12))}" r="16" fill="${C[(i + 3) % 6]}" stroke="${piedra}" stroke-width="4"/>`; }
      p += `<circle cx="400" cy="200" r="34" fill="#d9a23a" stroke="${piedra}" stroke-width="6"/><circle cx="400" cy="200" r="130" fill="none" stroke="${piedra}" stroke-width="8"/>`;
      [270, 340, 410, 480].forEach(x => p += `<path d="M${x} 450V370Q${x} 345 ${x + 25} 340Q${x + 50} 345 ${x + 50} 370V450Z" fill="#2a4fa0" stroke="${piedra}" stroke-width="4"/>`);
      return p;
    }
  });
}
