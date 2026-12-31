/* Mirador · ilustraciones originales en SVG: temas nuevos del inventario (tanda 6).
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const {cerros, suelo} = window.MIRADOR_ARTE_H;
  Object.assign(window.MIRADOR_MOTIVOS = window.MIRADOR_MOTIVOS || {}, {
    // Chimeneas de fábrica, un engranaje y un periódico obrero
    'puno-engranaje': P => {
      let p = `<circle cx="660" cy="96" r="32" fill="${P.sol}"/>`;
      [[120, 120], [190, 90], [560, 110]].forEach(([x, y]) => { p += `<rect x="${x}" y="${y}" width="30" height="${330 - y}" fill="#8a5a3c"/><path d="M${x + 15} ${y}c-20-30 20-40 0-70 30 10 40 40 10 70" fill="#d9cbb2" opacity=".55"/>`; });
      p += `<rect x="80" y="230" width="640" height="100" fill="#a46c48"/>`;
      for (let x = 100; x < 720; x += 50) p += `<path d="M${x} 230l25-30v30" fill="#8a5a3c"/><rect x="${x + 8}" y="260" width="22" height="30" fill="#fff1d8" opacity=".7"/>`;
      p += suelo(P, 330);
      let g = '';
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g += `<rect x="-14" y="-96" width="28" height="30" fill="#5e2c1b" transform="rotate(${i * 30})"/>`; }
      p += `<g transform="translate(400 330)">${g}<circle r="74" fill="#5e2c1b"/><circle r="30" fill="${P.s2}"/></g>`;
      p += `<g transform="translate(640 390) rotate(-8)"><rect x="-70" y="-44" width="140" height="88" fill="#f4ead6"/><rect x="-60" y="-34" width="120" height="14" fill="#b5302a"/>`;
      for (let y = -12; y < 36; y += 10) p += `<rect x="-60" y="${y}" width="${y % 20 ? 54 : 120}" height="4" fill="#7a3b25" opacity=".6"/>`;
      p += `</g>`;
      return p;
    },
    // Junco chino de velas de estera frente a un navío de guerra de vapor
    'junco-opio': P => {
      let p = `<circle cx="160" cy="96" r="34" fill="${P.sol}"/>` + cerros(P);
      p += `<path d="M0 270C200 260 500 280 800 266V450H0Z" fill="#5f8aa8"/><path d="M0 330c200 -8 500 10 800 -4V450H0Z" fill="#4a7592"/>`;
      p += `<g transform="translate(600 270)"><path d="M-110 0h220l-20 26h-180z" fill="#3a3a3a"/><rect x="-30" y="-60" width="22" height="60" fill="#2b2b2b"/><path d="M-20 -60c-10-30 20-40 0-70 30 0 40 40 10 70" fill="#9a9a9a" opacity=".6"/><path d="M50 0V-100M-70 0V-80" stroke="#2b2b2b" stroke-width="5"/><circle cx="-60" cy="10" r="20" fill="none" stroke="#2b2b2b" stroke-width="6"/></g>`;
      p += `<g transform="translate(300 350)"><path d="M-140 -10c40 30 240 30 280 0l-10 -20h-260z" fill="#7a3b25"/><path d="M-140 -10l-16 -30 26 10zM140 -10l22 -40-30 18z" fill="#7a3b25"/>`;
      const vela = (x, h, w) => { let v = `<path d="M${x} -30V${-30 - h - 20}" stroke="#4a2c1c" stroke-width="5"/><path d="M${x} ${-30 - h}h${w}c10 ${h / 2} 10 ${h} 0 ${h}h${-w}z" fill="#c9783a"/>`; for (let y = -30 - h + 14; y < -30; y += 14) v += `<path d="M${x} ${y}h${w + 6}" stroke="#7a3b25" stroke-width="2"/>`; return v; };
      p += vela(-70, 120, 70) + vela(10, 160, 90) + vela(90, 90, 50) + `</g>`;
      return p;
    },
    // Monte Fuji nevado y un tren de vapor cruzando un puente
    'tren-fuji': P => {
      let p = `<circle cx="640" cy="90" r="40" fill="#d94a3a"/>`;
      p += `<path d="M160 320L360 110h80l200 210z" fill="#7b8fb0"/><path d="M360 110h80l40 42-26 14-20-16-22 18-22-18-24 16-26-14z" fill="#fff"/>`;
      p += `<path d="M0 300C200 290 600 310 800 296V450H0Z" fill="#8fae5a"/>`;
      p += `<rect x="0" y="330" width="800" height="12" fill="#5e2c1b"/>`;
      for (let x = 20; x < 800; x += 80) p += `<path d="M${x} 342v80h40v-80" fill="none" stroke="#5e2c1b" stroke-width="8"/>`;
      p += `<g transform="translate(250 330)"><rect x="0" y="-60" width="120" height="50" fill="#2b2b2b"/><rect x="80" y="-90" width="40" height="40" fill="#2b2b2b"/><rect x="16" y="-90" width="18" height="30" fill="#2b2b2b"/><path d="M25 -90c-30-20 0-50-30-70 40 0 60 40 40 70" fill="#e9e4da" opacity=".8"/><circle cx="30" cy="-6" r="14" fill="#b5302a"/><circle cx="90" cy="-6" r="14" fill="#b5302a"/>`;
      p += `<rect x="130" y="-50" width="100" height="40" fill="#7a3b25"/><rect x="240" y="-50" width="100" height="40" fill="#7a3b25"/><circle cx="155" cy="-6" r="10" fill="#2b2b2b"/><circle cx="205" cy="-6" r="10" fill="#2b2b2b"/><circle cx="265" cy="-6" r="10" fill="#2b2b2b"/><circle cx="315" cy="-6" r="10" fill="#2b2b2b"/></g>`;
      return p;
    },
    // Fachada de la Bolsa con columnas y una gráfica que se desploma
    'bolsa-1929': P => {
      let p = '';
      p += `<path d="M180 120h440l-220 -60z" fill="#d9c49a"/><rect x="180" y="120" width="440" height="24" fill="#c9b080"/>`;
      for (let x = 200; x < 620; x += 60) p += `<rect x="${x}" y="144" width="30" height="170" fill="#ece0c4"/>`;
      p += `<rect x="170" y="314" width="460" height="20" fill="#c9b080"/>`;
      p += suelo(P, 334);
      p += `<g transform="translate(400 230)"><rect x="-150" y="-80" width="300" height="160" fill="#fff6e0" stroke="#5e2c1b" stroke-width="4"/>`;
      for (let y = -50; y < 80; y += 30) p += `<path d="M-140 ${y}h280" stroke="#d9a07a" stroke-width="1.5"/>`;
      p += `<path d="M-140 0l30 -30 30 10 30 -40 30 -10 20 10 20 90 20 30 30 30" stroke="#b5302a" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M130 72l14 -4-6 14z" fill="#b5302a"/></g>`;
      for (let i = 0; i < 8; i++) p += `<rect x="${120 + i * 80}" y="${360 + (i % 3) * 20}" width="34" height="24" fill="#f4ead6" transform="rotate(${(i * 37) % 50 - 25} ${137 + i * 80} ${372 + (i % 3) * 20})"/>`;
      return p;
    },
    // Fasces: haz de varas atado con un hacha, ante una arquería de piedra
    'fasces': P => {
      let p = `<circle cx="650" cy="90" r="34" fill="${P.sol}"/>`;
      p += `<rect x="60" y="150" width="680" height="190" fill="#e3d2b4"/>`;
      for (let x = 90; x < 720; x += 100) p += `<path d="M${x} 340v-110a40 40 0 0 1 80 0v110z" fill="#7a5a40"/>`;
      p += `<rect x="60" y="140" width="680" height="16" fill="#c9b080"/>`;
      p += suelo(P, 340);
      p += `<g transform="translate(400 250)">`;
      for (let i = -3; i <= 3; i++) p += `<rect x="${i * 12 - 6}" y="-150" width="12" height="260" rx="5" fill="${i % 2 ? '#8a5a3c' : '#a46c48'}"/>`;
      p += `<path d="M-46 -110h92M-46 -40h92M-46 30h92M-46 90h92" stroke="#b5302a" stroke-width="7"/>`;
      p += `<path d="M0 -150V-190" stroke="#5e2c1b" stroke-width="8"/><path d="M4 -196c40 -10 60 14 56 40 -20 -4 -40 -6 -56 0z" fill="#9aa3ad"/></g>`;
      return p;
    }
  });
}
