/* Mirador · ilustraciones originales en SVG: temas nuevos del inventario (tanda 1).
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const {cerros, suelo, estrellas} = window.MIRADOR_ARTE_H;
  Object.assign(window.MIRADOR_MOTIVOS = window.MIRADOR_MOTIVOS || {}, {
    // Montañas andinas con terrazas de cultivo y un muro de piedra ajustada
    'andes-inca': P => {
      let p = `<circle cx="650" cy="80" r="38" fill="${P.sol}"/>`;
      p += `<path d="M0 230L110 130 200 190 300 70 420 200 520 110 640 190 800 140V450H0Z" fill="#8a7765"/><path d="M265 112L300 70 338 114 318 104 300 118 282 106Z" fill="#f4f1ea"/>`;
      p += `<path d="M380 450C420 330 480 220 560 150C620 200 700 230 800 240V450Z" fill="#6c8a45"/>`;
      for (let i = 0; i < 8; i++) { const y = 190 + i * 22; p += `<path d="M${470 - i * 14} ${y + 26}C${560} ${y - 6} ${680} ${y + 8} 800 ${y + 22}" stroke="#8b7a62" stroke-width="5" fill="none"/><path d="M${470 - i * 14} ${y + 31}C${560} ${y - 1} ${680} ${y + 13} 800 ${y + 27}" stroke="${i % 2 ? '#7fa24f' : '#5f8236'}" stroke-width="6" fill="none"/>`; }
      p += `<path d="M0 300C120 292 260 296 380 304V450H0Z" fill="#7a6650"/>`;
      let x; const y0 = 214;
      for (let r = 0; r < 4; r++) { x = 40 + (r % 2) * 18; while (x < 330) { const w = 36 + ((x * 7 + r * 13) % 22); p += `<rect x="${x}" y="${y0 + r * 22}" width="${w - 3}" height="19" rx="5" fill="#b8a78e" stroke="#7a6c58" stroke-width="2"/>`; x += w; } }
      p += `<path d="M160 302l14-74h36l14 74z" fill="#3a2f26"/><path d="M262 262l6-30h20l6 30z" fill="#3a2f26"/><path d="M84 262l6-30h20l6 30z" fill="#3a2f26"/>`;
      p += `<path d="M30 214L180 170 345 214Z" fill="#a98a4e"/>`;
      return p;
    },
    // Barco fenicio con proa de caballo, vela cuadrada y las primeras letras del alfabeto griego, heredero del fenicio
    'nave-fenicia': P => {
      let p = `<circle cx="140" cy="100" r="40" fill="${P.sol}"/>`;
      p += `<path d="M0 320C200 300 600 340 800 316V450H0Z" fill="#2f6f8f"/><path d="M0 350C220 336 560 372 800 344V450H0Z" fill="#24597a"/>`;
      p += `<path d="M230 300H590L560 344H270Z" fill="#6b3f24"/><path d="M590 300c22-12 30-40 18-62-8 10-10 26-26 36z" fill="#6b3f24"/><circle cx="604" cy="246" r="4" fill="#f1e3c8"/>`;
      p += `<path d="M230 300c-18-8-24-30-12-46 4 16 10 26 22 30z" fill="#6b3f24"/>`;
      for (let i = 0; i < 9; i++) p += `<path d="M${282 + i * 32} 318l-22 40" stroke="#4a2a16" stroke-width="4"/>`;
      p += `<rect x="406" y="120" width="8" height="182" fill="#4a2a16"/><path d="M330 136H490V266H330Z" fill="#e9dcc0"/>`;
      for (let i = 0; i < 4; i++) p += `<rect x="${330 + i * 40}" y="136" width="20" height="130" fill="#7a2047" opacity=".75"/>`;
      ['Α', 'Β', 'Γ', 'Δ'].forEach((c, i) => { p += `<text x="${560 + i * 50}" y="${80 + (i % 2) * 34}" font-size="40" fill="${P.luz}" opacity=".9" font-family="serif">${c}</text>`; });
      p += `<path d="M560 150L640 128M600 170L700 150" stroke="${P.luz}" stroke-width="3" opacity=".5"/>`;
      return p;
    },
    // Capilla palatina de Aquisgrán: octógono con cúpula y torre
    'aquisgran': P => {
      let p = `<circle cx="660" cy="92" r="38" fill="${P.sol}"/>` + cerros(P) + suelo(P, 356);
      p += `<rect x="250" y="190" width="300" height="166" fill="#d8c8a8"/><rect x="400" y="190" width="150" height="166" fill="#c3b18e"/>`;
      p += `<path d="M250 190L300 150H500L550 190Z" fill="#7d5a3c"/><rect x="320" y="110" width="160" height="44" fill="#e4d6b8"/><path d="M310 112Q400 30 490 112Z" fill="#6f7f7a"/>`;
      for (let i = 0; i < 5; i++) { const x = 272 + i * 56; p += `<path d="M${x} 356v-58a18 18 0 0 1 36 0v58z" fill="#3e2c1c"/><path d="M${x + 4} 260v-28a14 14 0 0 1 28 0v28z" fill="#4b3a28"/>`; }
      for (let i = 0; i < 3; i++) p += `<path d="M${346 + i * 42} 150v-26a8 8 0 0 1 16 0v26z" fill="#3e2c1c"/>`;
      p += `<rect x="170" y="140" width="64" height="216" fill="#cbb994"/><path d="M162 140L202 70 242 140Z" fill="#5d6b68"/><path d="M190 230v-30a12 12 0 0 1 24 0v30z" fill="#3e2c1c"/>`;
      p += `<path d="M400 20v20M392 28h16" stroke="#e2b23a" stroke-width="4"/>`;
      return p;
    },
    // El disco de Atón con rayos terminados en manos sobre los acantilados de Amarna
    'aton': P => {
      let p = `<path d="M0 300C140 270 260 286 400 276S640 260 800 280V450H0Z" fill="#d9a46a"/>` + suelo(P, 352);
      p += `<path d="M0 352C200 336 600 368 800 344V372C600 392 200 362 0 380Z" fill="#3f86a8" opacity=".8"/>`;
      p += `<circle cx="400" cy="120" r="58" fill="#f6c443"/><circle cx="400" cy="120" r="44" fill="#ffd866"/>`;
      for (let i = 0; i < 11; i++) { const a = (200 + i * 14) * Math.PI / 180, x1 = 400 + Math.cos(a) * -62, y1 = 120 + Math.sin(a) * -62; const ang = (20 + i * 14) * Math.PI / 180; const x2 = 400 + Math.cos(ang) * 210, y2 = 120 + Math.sin(ang) * 210; p += `<path d="M${(400 + Math.cos(ang) * 62).toFixed(1)} ${(120 + Math.sin(ang) * 62).toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="#f2b632" stroke-width="5"/><circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="8" fill="#f2b632"/>`; }
      p += `<path d="M320 300h160v-12h-160z" fill="#efe2c4"/>`;
      for (let i = 0; i < 6; i++) p += `<rect x="${330 + i * 26}" y="236" width="12" height="52" fill="#efe2c4"/>`;
      return p;
    },
    // La Puerta de los Leones de Micenas, con muros ciclópeos
    'puerta-leones': P => {
      let p = `<circle cx="130" cy="96" r="38" fill="${P.sol}"/>` + cerros(P) + suelo(P, 360);
      const piedra = (x, y, w, h, i) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${i % 3 ? '#b9a88c' : '#a8977b'}" stroke="#76664f" stroke-width="2"/>`;
      let i = 0; for (let y = 150; y < 360; y += 42) for (let x = 120 + ((y / 42) % 2) * 30; x < 690; x += 90) { if (x > 330 && x < 470 && y > 180) { i++; continue; } p += piedra(x, y, 86, 40, i++); }
      p += `<rect x="338" y="230" width="30" height="130" fill="#9c8a6c"/><rect x="432" y="230" width="30" height="130" fill="#9c8a6c"/><rect x="330" y="214" width="140" height="22" fill="#a8977b"/>`;
      p += `<rect x="368" y="236" width="64" height="124" fill="#2e241b"/>`;
      p += `<path d="M330 214L400 150 470 214Z" fill="#c7b796" stroke="#76664f" stroke-width="2"/><rect x="394" y="166" width="12" height="46" fill="#8b7a5c"/>`;
      p += `<path d="M360 212c4-20 10-34 26-40l2 40z M440 212c-4-20-10-34-26-40l-2 40z" fill="#8b7a5c"/>`;
      return p;
    }
  });
}
