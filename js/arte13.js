/* Mirador · ilustraciones originales en SVG: temas nuevos del inventario (tanda 7).
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const {cerros, suelo, estrellas} = window.MIRADOR_ARTE_H;
  Object.assign(window.MIRADOR_MOTIVOS = window.MIRADOR_MOTIVOS || {}, {
    // Torre de hierro con farolas y un cartel de época
    'torre-eiffel': P => {
      let p = `<circle cx="160" cy="100" r="34" fill="${P.sol}"/>`;
      p += `<path d="M0 300c120-14 240 4 360-6s300 10 440 0V450H0Z" fill="#c9a27a" opacity=".6"/>`;
      const t = '#5e3a28';
      p += `<path d="M400 70l-10 70h20z" fill="${t}"/><rect x="384" y="136" width="32" height="10" fill="${t}"/>`;
      p += `<path d="M388 146l-34 110h92l-34-110z" fill="none" stroke="${t}" stroke-width="7"/><rect x="346" y="250" width="108" height="12" fill="${t}"/>`;
      p += `<path d="M350 262l-80 98h40c20-50 70-60 90-60s70 10 90 60h40l-80-98z" fill="${t}"/>`;
      for (let y = 160; y < 250; y += 18) p += `<path d="M${388 - (y - 146) * .3} ${y}h${24 + (y - 146) * .6}" stroke="${t}" stroke-width="3"/>`;
      p += suelo(P, 360);
      [[180, 360], [620, 360]].forEach(([x, y]) => { p += `<rect x="${x - 3}" y="${y - 90}" width="6" height="90" fill="#2b2b2b"/><circle cx="${x}" cy="${y - 96}" r="10" fill="#ffe9a8"/>`; });
      p += `<g transform="translate(640 230) rotate(4)"><rect x="-50" y="-70" width="100" height="140" fill="#f1dfb8"/><circle cx="0" cy="-20" r="30" fill="#c9783a"/><path d="M-30 -20c10-30 50-30 60 0" fill="#8a3a28"/><rect x="-40" y="30" width="80" height="12" fill="#5e3a28"/><rect x="-30" y="48" width="60" height="6" fill="#5e3a28" opacity=".6"/></g>`;
      return p;
    },
    // Cruz de Lorena ante un paisaje francés de colinas y un pueblo
    'cruz-lorena': P => {
      let p = `<circle cx="640" cy="96" r="32" fill="${P.sol}"/>` + cerros(P);
      p += suelo(P, 320);
      [[120, 300], [170, 290], [220, 304]].forEach(([x, y]) => { p += `<rect x="${x}" y="${y}" width="40" height="${320 - y}" fill="#e3d2b4"/><path d="M${x - 4} ${y}l24-22 24 22z" fill="#a4503a"/>`; });
      p += `<rect x="250" y="250" width="16" height="70" fill="#e3d2b4"/><path d="M246 250l12-30 12 30z" fill="#7a5a40"/>`;
      p += `<g transform="translate(470 300)"><rect x="-14" y="-200" width="28" height="220" fill="#1f3b73"/><rect x="-50" y="-170" width="100" height="24" fill="#1f3b73"/><rect x="-72" y="-120" width="144" height="24" fill="#1f3b73"/></g>`;
      return p;
    },
    // Puerta monumental con tejado de aleros curvos ante una gran plaza
    'tiananmen': P => {
      let p = `<circle cx="150" cy="96" r="34" fill="${P.sol}"/>`;
      p += `<rect x="140" y="230" width="520" height="100" fill="#b5302a"/>`;
      for (let i = 0; i < 5; i++) { const x = 230 + i * 80; p += `<path d="M${x} 330v-50a20 20 0 0 1 40 0v50z" fill="#5e1c14"/>`; }
      p += `<rect x="120" y="218" width="560" height="14" fill="#7a4a30"/>`;
      p += `<rect x="220" y="160" width="360" height="58" fill="#c0392b"/>`;
      for (let x = 236; x < 580; x += 34) p += `<rect x="${x}" y="164" width="8" height="54" fill="#8a2a20"/>`;
      p += `<path d="M180 160c40-10 60-30 70-40h300c10 10 30 30 70 40z" fill="#d9a43a"/><path d="M240 120c30-6 40-20 50-30h220c10 10 20 24 50 30z" fill="#e0b24a"/><rect x="250" y="112" width="300" height="10" fill="#7a4a30"/>`;
      p += `<path d="M0 330h800v120H0z" fill="#d6c4a6"/>`;
      for (let x = -40; x < 840; x += 80) p += `<path d="M${x} 450L400 330" stroke="#bfa984" stroke-width="2"/>`;
      return p;
    },
    // Arrozales en terrazas con un búfalo y un helicóptero lejano
    'helicoptero-arrozal': P => {
      let p = `<circle cx="620" cy="100" r="34" fill="${P.sol}"/>`;
      p += `<path d="M0 220c120-60 240-80 360-40s260 20 440-40V450H0Z" fill="#6f8f4a"/>`;
      for (let i = 0; i < 6; i++) { const y = 250 + i * 34; p += `<path d="M0 ${y}c160 ${-20 + i * 4} 320 20 480 0s240 -14 320 6V${y + 34}H0Z" fill="${i % 2 ? '#8fae5a' : '#7da24e'}"/><path d="M0 ${y}c160 ${-20 + i * 4} 320 20 480 0s240 -14 320 6" stroke="#c9d98a" stroke-width="3" fill="none"/>`; }
      p += `<g transform="translate(240 330)"><ellipse cx="0" cy="0" rx="44" ry="22" fill="#4a4038"/><circle cx="46" cy="-8" r="14" fill="#4a4038"/><path d="M50 -20c10-10 24-6 30 4M44 -20c-6-12-20-12-26-4" stroke="#4a4038" stroke-width="4" fill="none"/><rect x="-30" y="16" width="8" height="18" fill="#4a4038"/><rect x="22" y="16" width="8" height="18" fill="#4a4038"/></g>`;
      p += `<g transform="translate(430 120)" fill="#3b4a3a"><ellipse cx="0" cy="0" rx="30" ry="12"/><path d="M26 -2h60l6 -8v14l-6 -2h-60z"/><path d="M-60 -16h120" stroke="#3b4a3a" stroke-width="4"/><rect x="-2" y="-16" width="4" height="6"/><path d="M-16 12v8h32v-8" stroke="#3b4a3a" stroke-width="3" fill="none"/></g>`;
      p += `<g transform="translate(560 300)"><path d="M-30 0l30 -26 30 26z" fill="#d9c49a"/><rect x="-4" y="0" width="8" height="30" fill="#7a5a40"/></g>`;
      return p;
    },
    // Homenaje abstracto: dos haces de luz sobre el horizonte nocturno de una ciudad
    'haces-de-luz': P => {
      let p = `<rect width="800" height="450" fill="#1b2440"/>` + estrellas(P);
      p += `<path d="M360 330L330 0h34l26 330zM440 330L436 0h34l-4 330z" fill="#cfe3ff" opacity=".45"/>`;
      p += `<path d="M366 330L346 0h12l16 330zM446 330L448 0h12l-6 330z" fill="#ffffff" opacity=".55"/>`;
      let x = 0; let i = 0;
      while (x < 800) { const w = 30 + (i * 37) % 40, h = 60 + (i * 53) % 120; p += `<rect x="${x}" y="${330 - h}" width="${w}" height="${h}" fill="#0f1528"/>`; for (let yy = 330 - h + 10; yy < 320; yy += 16) for (let xx = x + 6; xx < x + w - 6; xx += 12) if ((xx + yy + i) % 3 === 0) p += `<rect x="${xx}" y="${yy}" width="4" height="6" fill="#f1d28a" opacity=".7"/>`; x += w + 4; i++; }
      p += `<path d="M0 330h800v120H0z" fill="#20304f"/><path d="M0 360c200 -8 600 8 800 0" stroke="#4a6a9a" stroke-width="2" fill="none"/>`;
      return p;
    }
  });
}
