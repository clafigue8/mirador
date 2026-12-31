/* Mirador · ilustraciones originales en SVG: temas nuevos del inventario (tanda 9).
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const {cerros, suelo, estrellas, arbol} = window.MIRADOR_ARTE_H;
  const palma = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0c-4-50 6-100 2-150" stroke="#6b4a32" stroke-width="10" fill="none"/>` + [-70, -30, 10, 50, 90, 130].map(a => `<path d="M2 -150c30 -10 60 0 80 30-30-14-56-16-80-30z" fill="#4f7a3a" transform="rotate(${a} 2 -150)"/>`).join('') + `</g>`;
  Object.assign(window.MIRADOR_MOTIVOS = window.MIRADOR_MOTIVOS || {}, {
    // Gran catarata con bruma y arcoíris
    'cataratas-niagara': P => {
      let p = `<circle cx="660" cy="96" r="30" fill="${P.sol}"/>`;
      p += `<path d="M0 220c120-20 260-10 360 0v40H0z" fill="#5f8a4a"/><path d="M800 210c-100-10-220 0-300 10v40h300z" fill="#5f8a4a"/>`;
      p += `<path d="M0 240h360l40 10h100l300-20v20H0z" fill="#6fa0c0"/>`;
      p += `<path d="M120 250h580v120H120z" fill="#8fc0dc"/>`;
      for (let x = 130; x < 700; x += 14) p += `<path d="M${x} 252v${110 + (x % 3) * 6}" stroke="#e6f3fa" stroke-width="3" opacity=".75"/>`;
      p += `<path d="M0 360c200-30 600-30 800 0V450H0Z" fill="#4f86a6"/>`;
      for (let i = 0; i < 9; i++) p += `<ellipse cx="${150 + i * 65}" cy="${362 + (i % 2) * 6}" rx="70" ry="24" fill="#fff" opacity=".55"/>`;
      ['#e0584a', '#f0a040', '#f2dc5a', '#6fb05a', '#4f86c6'].forEach((c, i) => p += `<path d="M200 ${380} a${220 - i * 10} ${170 - i * 10} 0 0 1 ${440 - i * 20} 0" stroke="${c}" stroke-width="7" fill="none" opacity=".45" transform="translate(${i * 10} 0)"/>`);
      return p;
    },
    // Bahía de Matanzas con puente, palmas y un velero
    'matanzas-bahia': P => {
      let p = `<circle cx="140" cy="100" r="32" fill="${P.sol}"/>` + cerros(P);
      p += `<path d="M0 280C200 270 500 286 800 276V450H0Z" fill="#4f86a6"/>`;
      p += `<path d="M380 300h300v-14H380z" fill="#d9c49a"/>`;
      for (let x = 400; x < 680; x += 56) p += `<path d="M${x} 300v-14a24 24 0 0 1 48 0v14" fill="none" stroke="#b89e72" stroke-width="5"/>`;
      [[420, 284], [460, 276], [520, 284], [580, 278], [640, 286]].forEach(([x, y], i) => p += `<rect x="${x}" y="${y - 30}" width="34" height="30" fill="${i % 2 ? '#e8b4a0' : '#a8c8d8'}"/><path d="M${x - 4} ${y - 30}h42l-6-10h-30z" fill="#a4503a"/>`);
      p += `<g transform="translate(250 330)"><path d="M-50 0h100l-14 16h-72z" fill="#7a3b25"/><path d="M0 0v-90l40 80z" fill="#f4ead6"/><path d="M-4 -80v76l-34-6z" fill="#efe2c8"/></g>`;
      p += suelo(P, 380) + palma(80, 400, .9) + palma(720, 410, 1);
      return p;
    },
    // Pluma de escribir sobre un papel, ante un velero que parte al horizonte
    'pluma-velero': P => {
      let p = `<circle cx="560" cy="120" r="40" fill="${P.sol}"/>`;
      p += `<path d="M0 250C200 244 500 256 800 246V450H0Z" fill="#5f8aa8"/><path d="M0 300c240-8 520 8 800-4" stroke="#9cc4da" stroke-width="2" fill="none"/>`;
      p += `<g transform="translate(680 244) scale(.8)"><path d="M-40 0h80l-10 12h-60z" fill="#4a3a30"/><path d="M0 0v-70l34 62z" fill="#f4ead6"/><path d="M-4 -64v60l-26-4z" fill="#efe2c8"/></g>`;
      p += `<path d="M120 450l40-150h300l-20 150z" fill="#f4ead6"/>`;
      for (let y = 320; y < 440; y += 18) p += `<path d="M${165 - (y - 300) * .25} ${y}h${240}" stroke="#7a5a40" stroke-width="2" opacity=".55"/>`;
      p += `<g transform="translate(430 300) rotate(30)"><path d="M0 0c20-60 50-120 90-170-10 60-40 120-80 170z" fill="#fff"/><path d="M0 0l60-110" stroke="#c9b48c" stroke-width="2"/><path d="M0 0l-8 24" stroke="#2b2b2b" stroke-width="4"/></g>`;
      return p;
    },
    // Grillete roto y una pluma sobre un cuaderno
    'cadena-rota-pluma': P => {
      let p = `<circle cx="640" cy="96" r="32" fill="${P.sol}"/>` + cerros(P);
      p += suelo(P, 300);
      for (let x = 470; x < 800; x += 22) p += `<path d="M${x} 300c-4-60 6-110 0-160" stroke="#6f9a4a" stroke-width="6" fill="none"/><path d="M${x} ${180 + (x % 3) * 10}c20-14 34-10 40 0M${x} ${220 + (x % 2) * 10}c-20-14-34-10-40 0" stroke="#7fae58" stroke-width="5" fill="none"/>`;
      p += `<g transform="translate(200 380)" fill="none" stroke="#5c5753" stroke-width="12"><ellipse cx="0" cy="0" rx="30" ry="20"/><ellipse cx="50" cy="0" rx="26" ry="18" transform="rotate(30 50 0)"/><path d="M90 6c14 4 26-6 24-18"/><path d="M130 -10c10 -10 24 -10 30 0"/></g>`;
      p += `<g transform="translate(400 390)"><path d="M-110 20l10-60h210l-10 60z" fill="#f4ead6"/>`;
      for (let y = -30; y < 14; y += 9) p += `<path d="M-94 ${y}h180" stroke="#7a5a40" stroke-width="2" opacity=".5"/>`;
      p += `<g transform="translate(70 -10) rotate(-30)"><path d="M0 0c10-50 30-90 60-120-6 46-26 86-54 120z" fill="#fff"/><path d="M0 0l-6 18" stroke="#2b2b2b" stroke-width="4"/></g></g>`;
      return p;
    },
    // Cisne blanco en un estanque azul con lirios
    'cisne-modernista': P => {
      let p = `<rect width="800" height="450" fill="#e7dff0" opacity=".4"/><circle cx="620" cy="100" r="40" fill="${P.sol}"/>`;
      p += `<path d="M0 240c200-20 600-20 800 0V450H0Z" fill="#6a8fb8"/>`;
      for (let y = 270; y < 440; y += 30) p += `<path d="M0 ${y}c200-10 600 10 800 0" stroke="#9ab6d6" stroke-width="2" fill="none"/>`;
      p += `<g transform="translate(400 330)"><path d="M-110 0c20 40 160 50 220 0-30 -40-80-60-140-50z" fill="#fff"/><path d="M-30 -60c-20-10-30 10-20 30" fill="#f2f2f2"/><path d="M70 -10c10-60 0-110-30-130-20-10-40 4-34 22" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M6 -118l-22 8 22 4z" fill="#e08a3a"/><circle cx="14" cy="-120" r="3" fill="#2b2b2b"/><path d="M-60 -10c30-30 80-30 110 -10" stroke="#e6e6e6" stroke-width="4" fill="none"/></g>`;
      p += `<path d="M260 450c-160-30-200-30-300 0" fill="#fff" opacity=".2"/>`;
      [[120, 300], [660, 360], [200, 410]].forEach(([x, y]) => p += `<ellipse cx="${x}" cy="${y}" rx="34" ry="10" fill="#4f7a3a"/><path d="M${x - 10} ${y - 4}l10-20 10 20z" fill="#e8a0c0"/>`);
      return p;
    }
  });
}
