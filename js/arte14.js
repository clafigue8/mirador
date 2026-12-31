/* Mirador · ilustraciones originales en SVG: temas nuevos del inventario (tanda 8).
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const {cerros, suelo, estrellas, arbol} = window.MIRADOR_ARTE_H;
  Object.assign(window.MIRADOR_MOTIVOS = window.MIRADOR_MOTIVOS || {}, {
    // Pupitre de copista con un códice abierto, tintero y ventana de arco
    'scriptorium': P => {
      let p = `<rect width="800" height="450" fill="#5e4636"/>`;
      p += `<path d="M330 330V150a70 70 0 0 1 140 0v180z" fill="#f6d9a0"/><path d="M400 80v250M330 210h140" stroke="#5e4636" stroke-width="8"/>`;
      p += `<path d="M330 330l-200 120h540l-200-120z" fill="#f6d9a0" opacity=".25"/>`;
      p += `<path d="M120 330h560v20H120z" fill="#3a2a20"/><path d="M180 350l-20 100M620 350l20 100" stroke="#3a2a20" stroke-width="14"/>`;
      p += `<g transform="translate(400 300)"><path d="M-170 20l20-70h150v70z" fill="#f4ead6"/><path d="M170 20l-20-70H0v70z" fill="#efe2c8"/><path d="M0 -50v70" stroke="#c9b48c" stroke-width="3"/>`;
      for (let y = -30; y < 10; y += 8) p += `<path d="M${-140 + (y + 30) * .25} ${y}h110M20 ${y}h${110 - (y + 30) * .25}" stroke="#5e3a28" stroke-width="2" opacity=".7"/>`;
      p += `<rect x="-140" y="-44" width="22" height="22" fill="#b5302a"/><rect x="-138" y="-42" width="18" height="18" fill="none" stroke="#d9a43a" stroke-width="2"/><circle cx="60" cy="-36" r="6" fill="#1f3b73"/></g>`;
      p += `<g transform="translate(600 320)"><rect x="-14" y="-24" width="28" height="24" fill="#2b2b2b"/><path d="M4 -24l40 -70" stroke="#f4ead6" stroke-width="4"/><path d="M44 -94c10 -6 20 -4 24 4l-24 6z" fill="#f4ead6"/></g>`;
      p += `<g transform="translate(200 320)"><rect x="-8" y="-40" width="16" height="40" fill="#f1e5c8"/><path d="M0 -56c-8 8-6 14 0 16 6-2 8-8 0-16z" fill="#ffd36a"/></g>`;
      return p;
    },
    // Castillo en lo alto de una peña nevada, en invierno
    'canossa': P => {
      let p = `<rect width="800" height="450" fill="#cdd8e3"/><circle cx="620" cy="90" r="30" fill="#f6f2e6"/>`;
      p += `<path d="M0 300c120-40 220-30 300-60s160-30 240 10 180 30 260 20V450H0Z" fill="#a7b6c6"/>`;
      p += `<path d="M300 330l60-150 50-30 50 30 50 150z" fill="#8b8f96"/><path d="M360 180l50-30 50 30-12 18-38-20-38 20z" fill="#fff"/>`;
      p += `<rect x="370" y="110" width="80" height="50" fill="#6f6a66"/>`;
      for (let x = 370; x < 450; x += 16) p += `<rect x="${x}" y="100" width="10" height="12" fill="#6f6a66"/>`;
      p += `<rect x="430" y="80" width="26" height="80" fill="#5c5753"/><rect x="430" y="72" width="8" height="10" fill="#5c5753"/><rect x="448" y="72" width="8" height="10" fill="#5c5753"/>`;
      p += `<path d="M0 340c200-14 600 14 800 0V450H0Z" fill="#f4f6f9"/>`;
      p += `<path d="M380 340c-10-40 10-90 30-120" stroke="#9aa5b0" stroke-width="3" fill="none" stroke-dasharray="6 6"/>`;
      p += `<g transform="translate(330 360)" fill="#4a3a30"><path d="M-10 0c0-30 4-50 10-56 6 6 10 26 10 56z"/><circle cx="0" cy="-62" r="7"/></g>`;
      for (let i = 0; i < 40; i++) p += `<circle cx="${(i * 97) % 800}" cy="${(i * 53) % 330}" r="2" fill="#fff" opacity=".8"/>`;
      return p;
    },
    // Castillo octogonal con torres octogonales sobre una colina de Apulia
    'castillo-staufen': P => {
      let p = `<circle cx="150" cy="96" r="34" fill="${P.sol}"/>`;
      p += `<path d="M0 320c160-50 300-70 400-70s240 20 400 70V450H0Z" fill="#b9a46a"/>`;
      p += suelo(P, 360);
      const c = '#d9c7a4', d = '#bba984';
      p += `<rect x="250" y="160" width="300" height="110" fill="${c}"/><rect x="250" y="160" width="300" height="12" fill="${d}"/>`;
      [[250, 'a'], [350, 'b'], [450, 'c'], [550, 'd']].forEach(([x]) => { p += `<path d="M${x - 26} 270V150h52v120z" fill="${d}"/><path d="M${x - 26} 150h52v10h-52z" fill="#a8946c"/><rect x="${x - 6}" y="190" width="12" height="22" fill="#5e4636"/>`; });
      p += `<path d="M385 270v-48a15 15 0 0 1 30 0v48z" fill="#5e4636"/><path d="M372 236l28-24 28 24z" fill="#c9b080"/>`;
      for (let x = 300; x < 520; x += 100) p += `<path d="M${x} 210h18v-10a9 9 0 0 1 18 0v10" fill="none" stroke="#5e4636" stroke-width="3"/>`;
      p += `<g transform="translate(640 200)"><path d="M0 0c20 -10 40 -6 50 6 -16 -4 -32 0 -40 8z" fill="#5e3a28"/><path d="M0 0c-20 -10 -40 -6 -50 6 16 -4 32 0 40 8z" fill="#5e3a28"/><circle cx="0" cy="2" r="5" fill="#5e3a28"/></g>`;
      return p;
    },
    // Olivar con una trinchera de sacos terreros bajo un cielo nublado
    'trinchera-olivos': P => {
      let p = `<rect width="800" height="250" fill="#d9c2a0" opacity=".35"/>`;
      p += `<path d="M120 80c40-30 100-20 120 6 40-10 80 10 80 34H80c0-20 20-40 40-40z" fill="#ece0cc" opacity=".8"/><path d="M520 110c30-24 90-20 110 6 30 0 50 14 50 30H480c0-20 20-36 40-36z" fill="#ece0cc" opacity=".8"/>`;
      p += `<path d="M0 270c200-20 600 10 800-10V450H0Z" fill="#a98a5c"/>`;
      const olivo = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 0c-4-30 4-50-4-70M6 0c6-30 0-50 10-70" stroke="#5e4636" stroke-width="8" fill="none"/><ellipse cx="-20" cy="-84" rx="40" ry="22" fill="#7d8c5a"/><ellipse cx="22" cy="-90" rx="38" ry="24" fill="#8a9a64"/><ellipse cx="0" cy="-108" rx="30" ry="18" fill="#7d8c5a"/></g>`;
      [[100, 280, .8], [250, 270, .7], [560, 272, .75], [700, 282, .85]].forEach(([x, y, s]) => p += olivo(x, y, s));
      p += `<path d="M0 360h800v90H0z" fill="#7a5a3c"/>`;
      for (let r = 0; r < 2; r++) for (let x = -20 + r * 30; x < 820; x += 60) p += `<rect x="${x}" y="${330 + r * 20}" width="56" height="24" rx="10" fill="${r ? '#c2a878' : '#b09868'}" stroke="#8a744c" stroke-width="2"/>`;
      return p;
    },
    // Acantilado sobre el mar con una gran figura de pastor gigante y una barca de concha
    'polifemo-galatea': P => {
      let p = `<circle cx="600" cy="100" r="36" fill="${P.sol}"/>`;
      p += `<path d="M0 270C200 260 500 280 800 266V450H0Z" fill="#4f86a6"/><path d="M0 320c240-10 520 12 800-4" stroke="#8fc0d8" stroke-width="3" fill="none"/><path d="M0 370c240-10 520 12 800-4" stroke="#8fc0d8" stroke-width="3" fill="none"/>`;
      p += `<path d="M0 450V200c40-20 80-10 120 0s80 30 100 70l40 80 20 100z" fill="#8a6a4a"/><path d="M0 200c40-20 80-10 120 0" stroke="#7d8c5a" stroke-width="16" fill="none"/>`;
      p += `<g transform="translate(130 200)" fill="#4a3a30"><path d="M-30 0c-6-60 6-110 30-130 24 20 36 70 30 130z"/><circle cx="0" cy="-150" r="26"/><circle cx="0" cy="-154" r="9" fill="#f4ead6"/><circle cx="2" cy="-154" r="4" fill="#2b2b2b"/><path d="M30 -100l60 -60" stroke="#4a3a30" stroke-width="8"/><path d="M80 -160c10 4 16 14 12 24" stroke="#4a3a30" stroke-width="5" fill="none"/></g>`;
      p += `<g transform="translate(520 300)"><path d="M-60 0c0-40 30-60 60-60s60 20 60 60z" fill="#f0c9b0"/>`;
      for (let a = -60; a <= 60; a += 20) p += `<path d="M0 0L${a} -56" stroke="#d9a088" stroke-width="3"/>`;
      p += `<path d="M-70 0h140" stroke="#d9a088" stroke-width="6"/><circle cx="0" cy="-74" r="10" fill="#7a3b25"/></g>`;
      p += `<g transform="translate(680 330)"><path d="M0 0c10-20 30-20 34 0" stroke="#fff" stroke-width="3" fill="none"/></g>`;
      return p;
    }
  });
}
