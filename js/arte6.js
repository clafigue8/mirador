/* Mirador · ilustraciones originales en SVG: literatura y poesía.
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const {suelo} = window.MIRADOR_ARTE_H;
  const palma = (x, y, h) => { let r = `<path d="M${x - 4} ${y}C${x - 6} ${y - h * .5} ${x + 2} ${y - h * .8} ${x} ${y - h}" stroke="#d8cdb6" stroke-width="${Math.max(5, h * .05)}" fill="none"/>`; for (let i = 0; i < 7; i++) { const a = -160 + i * 24, rad = a * Math.PI / 180, L = h * .32; r += `<path d="M${x} ${y - h}Q${x + Math.cos(rad) * L * .6} ${y - h + Math.sin(rad) * L * .6 - 10} ${x + Math.cos(rad) * L} ${y - h + Math.sin(rad) * L + 18}" stroke="#2f5d2a" stroke-width="${Math.max(3, h * .03)}" fill="none" stroke-linecap="round"/>`; } return r; };
  const chopo = (x, y, h, c) => `<rect x="${x - 3}" y="${y - h * .25}" width="6" height="${h * .25}" fill="#2b1d14"/><path d="M${x} ${y - h}C${x + h * .16} ${y - h * .7} ${x + h * .14} ${y - h * .35} ${x} ${y - h * .2}C${x - h * .14} ${y - h * .35} ${x - h * .16} ${y - h * .7} ${x} ${y - h}Z" fill="${c}"/>`;
  Object.assign(window.MIRADOR_MOTIVOS = window.MIRADOR_MOTIVOS || {}, {
    // La vega de Granada de noche: Sierra Nevada, chopos, una casa con veleta y la luna
    'vega-lorca': P => {
      let p = `<circle cx="600" cy="96" r="46" fill="#fbf3d4"/><circle cx="582" cy="86" r="46" fill="#1d1c4f" opacity=".0"/>`;
      p += `<path d="M0 250L90 196 160 220 250 150 330 196 420 128 520 188 610 150 700 200 800 170V300H0Z" fill="#3c3f7a"/>`;
      p += `<path d="M250 150l-26 22 14-2 12 10 10-12 16 4zM420 128l-30 26 16-2 14 12 12-14 18 6zM610 150l-24 20 13-1 11 9 10-11 14 4z" fill="#eef0ff"/>`;
      p += `<path d="M0 300C200 280 520 300 800 286V450H0Z" fill="#1f3326"/><path d="M0 352C240 338 560 360 800 344V450H0Z" fill="#142219"/>`;
      for (let i = 0; i < 11; i++) { const x = 30 + i * 32, h = 120 + (i * 37) % 50; p += chopo(x, 312, h, i % 2 ? '#2f5a3b' : '#264c32'); }
      p += `<rect x="480" y="270" width="150" height="80" fill="#e9e1d0"/><path d="M468 272l87-48 87 48z" fill="#8a3b2a"/><rect x="540" y="300" width="28" height="50" fill="#3a2a1c"/><rect x="498" y="292" width="22" height="20" fill="#f6cf6b"/><rect x="592" y="292" width="22" height="20" fill="#f6cf6b"/>`;
      p += `<path d="M555 224V180" stroke="#2a2a2a" stroke-width="3"/><path d="M555 184l30 8-30 8z" fill="#2a2a2a"/><path d="M540 196h30" stroke="#2a2a2a" stroke-width="2"/><circle cx="555" cy="180" r="4" fill="#2a2a2a"/>`;
      p += `<path d="M0 410C180 396 300 420 460 404S700 392 800 402" stroke="#8fb3d9" stroke-width="5" fill="none" opacity=".7"/>`;
      return {svg: p, noche: true};
    },
    // Libro abierto con una granada partida y la luna en la ventana
    'libro-poemas': P => {
      let p = `<rect x="560" y="40" width="170" height="200" rx="85" fill="#2a2550"/><circle cx="645" cy="120" r="34" fill="#fbf3d4"/><path d="M560 140h170M645 40v200" stroke="#7a4a2a" stroke-width="8"/><rect x="552" y="234" width="186" height="14" fill="#7a4a2a"/>`;
      p += `<rect x="0" y="330" width="800" height="120" fill="${P.g}"/><rect x="0" y="322" width="800" height="12" fill="${P.g2}"/>`;
      p += `<path d="M110 330C190 300 300 296 400 318C500 296 610 300 690 330L690 352C610 324 500 322 400 344C300 322 190 324 110 352Z" fill="#c9b79a"/>`;
      p += `<path d="M130 318C200 290 300 282 398 304V336C300 314 200 314 130 342Z" fill="#fbf6ea"/><path d="M402 304C500 282 600 290 670 318V342C600 314 500 314 402 336Z" fill="#f3ecdc"/>`;
      for (let i = 0; i < 6; i++) { p += `<path d="M${160 + i * 4} ${314 - i * 2 + 4 + i * 0}C${230} ${296 - i * 0} ${300} ${292 + i * 4} ${370} ${304 + i * 4}" stroke="#9a8a72" stroke-width="2" fill="none" opacity=".55"/>`; }
      for (let i = 0; i < 6; i++) { p += `<path d="M${430} ${304 + i * 4 - 2}C${500} ${290 + i * 4} ${570} ${292 + i * 4} ${640 - i * 4} ${314 + i * 2}" stroke="#9a8a72" stroke-width="2" fill="none" opacity=".55"/>`; }
      p += `<circle cx="170" cy="270" r="44" fill="#b3263b"/><path d="M170 226l-6-12h12z" fill="#7d1a2a"/><path d="M188 238a44 44 0 0 1 22 48l-30-10z" fill="#f2c9a8"/>`;
      for (let i = 0; i < 14; i++) p += `<circle cx="${190 + (i % 4) * 5}" cy="${250 + Math.floor(i / 4) * 7}" r="3" fill="#d4213d"/>`;
      p += `<path d="M720 330c-4-40 6-80 20-110" stroke="#4b6b2e" stroke-width="4" fill="none"/><ellipse cx="730" cy="250" rx="10" ry="22" fill="#5d8a36" transform="rotate(-20 730 250)"/><ellipse cx="748" cy="282" rx="9" ry="20" fill="#5d8a36" transform="rotate(25 748 282)"/>`;
      return p;
    },
    // Homenaje de 1927: la Giralda al atardecer y una corona de laurel
    'generacion-27': P => {
      let p = `<circle cx="160" cy="150" r="58" fill="#ffe8b8" opacity=".9"/>` + suelo(P, 370);
      p += `<g fill="#7a3a34"><rect x="560" y="150" width="90" height="220"/><rect x="572" y="110" width="66" height="44"/><rect x="584" y="80" width="42" height="34"/><rect x="594" y="56" width="22" height="26"/><path d="M605 24l8 32h-16z"/></g>`;
      for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) p += `<path d="M${578 + c * 36} ${190 + r * 44}v20a8 8 0 0 1 16 0v-20z" fill="#4c201d"/>`;
      p += `<rect x="440" y="300" width="300" height="70" fill="#8e4a3c"/><rect x="452" y="312" width="22" height="58" fill="#4c201d"/><rect x="498" y="312" width="22" height="58" fill="#4c201d"/><rect x="680" y="312" width="22" height="58" fill="#4c201d"/>`;
      let w = '';
      for (let i = 0; i < 9; i++) [[100 + i * 17, 1], [80 - i * 17, -1]].forEach(([g, lado]) => {
        const t = g * Math.PI / 180, x = 300 + Math.cos(t) * 112, y = 236 + Math.sin(t) * 112;
        w += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="9" ry="22" fill="${i % 2 ? '#4f7a2c' : '#3f6a22'}" transform="rotate(${(g + (lado > 0 ? 60 : 120)).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
      });
      p += w + `<text x="300" y="262" text-anchor="middle" font-family="DM Serif Display,Georgia,serif" font-size="64" fill="#5a1f2a">1927</text><path d="M276 352l24-14 24 14" stroke="#9c2f4b" stroke-width="5" fill="none"/>`;
      return p;
    },
    // El valle del Yumurí, en Matanzas: lomas, el río y palmas reales al amanecer
    'placido-yumuri': P => {
      let p = `<circle cx="600" cy="120" r="52" fill="#ffd98a" opacity=".95"/><circle cx="600" cy="120" r="80" fill="#ffd98a" opacity=".18"/>`;
      p += `<path d="M0 250C120 170 220 160 320 220C400 150 520 140 640 210C700 180 760 175 800 190V450H0Z" fill="#3f6b3a"/><path d="M0 290C160 240 300 250 420 280C540 240 680 240 800 270V450H0Z" fill="#5a8a45"/>`;
      p += `<path d="M330 450C350 400 300 360 360 330C420 300 470 310 520 290" stroke="#8fc3d6" stroke-width="16" fill="none" stroke-linecap="round"/>`;
      p += suelo(P, 380) + palma(130, 380, 190) + palma(210, 386, 150) + palma(690, 378, 210) + palma(620, 390, 140) + palma(470, 300, 70) + palma(250, 286, 60);
      return p;
    },
    // Un libro abierto con una lira y una flor de caña
    'poesias-placido': P => {
      let p = suelo(P, 372) + palma(90, 372, 170) + palma(720, 372, 190);
      p += `<path d="M190 330C270 300 340 300 400 322C460 300 530 300 610 330V356C530 328 460 328 400 350C340 328 270 328 190 356Z" fill="#b99b72"/><path d="M206 318C280 290 340 290 398 312V340C340 318 280 318 206 346Z" fill="#fbf6ea"/><path d="M402 312C460 290 520 290 594 318V346C520 318 460 318 402 340Z" fill="#f3ecdc"/>`;
      for (let i = 0; i < 5; i++) p += `<path d="M228 ${318 + i * 4}C280 ${300 + i * 4} 330 ${300 + i * 4} 380 ${312 + i * 4}" stroke="#9a8a72" stroke-width="2" fill="none" opacity=".5"/><path d="M420 ${312 + i * 4}C470 ${300 + i * 4} 520 ${300 + i * 4} 572 ${318 + i * 4}" stroke="#9a8a72" stroke-width="2" fill="none" opacity=".5"/>`;
      p += `<path d="M340 270C320 190 350 120 400 112C450 120 480 190 460 270" stroke="#c9962b" stroke-width="12" fill="none" stroke-linecap="round"/><rect x="332" y="262" width="136" height="16" rx="6" fill="#a8771c"/><rect x="350" y="118" width="100" height="12" rx="6" fill="#a8771c"/>`;
      for (let i = 0; i < 5; i++) p += `<line x1="${372 + i * 14}" y1="130" x2="${372 + i * 14}" y2="262" stroke="#f3e4b8" stroke-width="2"/>`;
      p += `<path d="M520 300C540 240 560 180 590 120" stroke="#6b8f3a" stroke-width="5" fill="none"/>`;
      for (let i = 0; i < 9; i++) p += `<path d="M590 ${120 + i * 6}c${-14 - i} ${-6} ${-18 - i} ${-20} ${-12} ${-30}" stroke="#e8dcc6" stroke-width="3" fill="none"/><path d="M590 ${120 + i * 6}c${14 + i} ${-6} ${18 + i} ${-20} ${12} ${-30}" stroke="#e8dcc6" stroke-width="3" fill="none"/>`;
      return p;
    },
    // 1844: un ingenio de azúcar al anochecer y una escalera de madera vacía
    'escalera-1844': P => {
      let p = `<rect width="800" height="450" fill="#2a2236" opacity=".55"/><circle cx="150" cy="110" r="36" fill="#e9dcc0" opacity=".85"/>`;
      p += suelo(P, 360);
      p += `<rect x="520" y="200" width="200" height="150" fill="#5b4636"/><path d="M510 204L620 150L730 204Z" fill="#3e2f25"/><rect x="660" y="80" width="26" height="140" fill="#4a3a2e"/><path d="M672 78c-10-20 10-30 0-50 14 14 8 30 4 50" fill="#9aa0a6" opacity=".6"/>`;
      for (let i = 0; i < 3; i++) p += `<rect x="${545 + i * 52}" y="250" width="26" height="40" fill="#e8b45a" opacity=".75"/>`;
      p += `<g transform="rotate(-12 330 260)"><rect x="290" y="120" width="12" height="250" fill="#7a5a3a"/><rect x="368" y="120" width="12" height="250" fill="#7a5a3a"/>`;
      for (let y = 145; y < 370; y += 32) p += `<rect x="290" y="${y}" width="90" height="9" fill="#93704a"/>`;
      return p + `</g>`;
    }
  });
}
