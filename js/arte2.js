/* Mirador · más ilustraciones originales en SVG (orígenes, historia universal).
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const {estrellas, cerros, suelo, arbol} = window.MIRADOR_ARTE_H;
  let k = 0;
  const id = p => `${p}${++k}x${Math.floor(Math.random() * 1e6)}`;
  const anillo = (cx, cy, r, c, o) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c}" stroke-width="2" opacity="${o}"/>`;

  window.MIRADOR_MOTIVOS = {
    'big-bang': () => {
      const g = id('bb');
      let p = `<defs><radialGradient id="${g}"><stop offset="0" stop-color="#fffdf0"/><stop offset=".25" stop-color="#ffd36b"/><stop offset=".55" stop-color="#ff7a45" stop-opacity=".6"/><stop offset="1" stop-color="#2a0f4a" stop-opacity="0"/></radialGradient></defs>`;
      p += `<circle cx="400" cy="225" r="260" fill="url(#${g})"/>`;
      for (let i = 0; i < 6; i++) p += anillo(400, 225, 70 + i * 48, '#ffe7b0', .5 - i * .07);
      for (let i = 0; i < 48; i++) { const a = i * 7.5 * Math.PI / 180, r1 = 60 + (i % 5) * 14, r2 = 210 + (i % 7) * 22; p += `<path d="M${(400 + Math.cos(a) * r1).toFixed(1)} ${(225 + Math.sin(a) * r1).toFixed(1)}L${(400 + Math.cos(a) * r2).toFixed(1)} ${(225 + Math.sin(a) * r2).toFixed(1)}" stroke="#fff3d0" stroke-width="${1 + (i % 3)}" opacity=".45"/>`; }
      return {svg: estrellas(70, 5) + p, cielo: ['#120624', '#2a0f4a']};
    },
    'galaxia': () => {
      let p = estrellas(90, 9);
      for (let i = 0; i < 260; i++) { const t = i / 260 * 4 * Math.PI, br = i % 2 ? Math.PI : 0, r = 18 + t * 26, a = t + br; const x = 400 + Math.cos(a) * r * 1.35, y = 225 + Math.sin(a) * r * .55; p += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(3.6 - t * .22).toFixed(1)}" fill="${i % 9 ? '#cfd8ff' : '#ffd1a1'}" opacity="${(.85 - t * .05).toFixed(2)}"/>`; }
      p += `<ellipse cx="400" cy="225" rx="64" ry="30" fill="#fff4d6" opacity=".9"/><ellipse cx="400" cy="225" rx="110" ry="48" fill="#ffe2a8" opacity=".25"/>`;
      p += `<circle cx="660" cy="96" r="10" fill="#9fd6ff"/><circle cx="660" cy="96" r="26" fill="#9fd6ff" opacity=".25"/>`;
      return {svg: p, cielo: ['#060a22', '#1b1650']};
    },
    'tierra-joven': () => {
      let p = estrellas(50, 13);
      p += `<circle cx="620" cy="110" r="38" fill="#cfc8bd"/><circle cx="606" cy="100" r="8" fill="#b3ab9e"/><circle cx="634" cy="124" r="11" fill="#b3ab9e"/>`;
      p += `<path d="M0 300C160 270 300 300 420 280S660 250 800 290V450H0Z" fill="#3a2320"/><path d="M0 350C200 330 500 360 800 340V450H0Z" fill="#241514"/>`;
      p += `<path d="M260 300 330 180 400 300Z" fill="#4a2a24"/><path d="M318 186h24l-8-16h-8z" fill="#ff6a2a"/><path d="M330 186C320 230 300 260 292 300" stroke="#ff7a30" stroke-width="10" fill="none"/><path d="M336 186C350 240 372 270 380 300" stroke="#ffb347" stroke-width="7" fill="none"/>`;
      for (let i = 0; i < 6; i++) p += `<circle cx="${330 + (i % 3) * 14 - 10}" cy="${150 - i * 22}" r="${14 + i * 5}" fill="#6b5a57" opacity="${.6 - i * .08}"/>`;
      [[120, 60], [220, 40], [520, 70]].forEach(([x, y]) => p += `<path d="M${x} ${y}l40 60" stroke="#ffcf7a" stroke-width="4"/><circle cx="${x + 40}" cy="${y + 60}" r="6" fill="#fff2c0"/>`);
      p += `<path d="M0 380C200 370 420 400 800 380" stroke="#ff5a1f" stroke-width="6" opacity=".7" fill="none"/>`;
      return {svg: p, cielo: ['#140d1e', '#5a2a2a']};
    },
    'estromatolito': () => {
      let p = `<circle cx="640" cy="90" r="44" fill="#fff1c9"/>`;
      p += `<rect y="230" width="800" height="220" fill="#2f8f9a" opacity=".85"/><path d="M0 230C150 222 300 238 450 228S700 222 800 232" stroke="#bfeef2" stroke-width="4" fill="none"/>`;
      [[120, 70], [250, 54], [380, 80], [520, 60], [660, 76]].forEach(([x, r]) => { for (let j = 0; j < 6; j++) p += `<path d="M${x - r + j * 4} 400a${r - j * 4} ${r * .9 - j * 4} 0 0 1 ${2 * (r - j * 4)} 0" fill="${j % 2 ? '#a67b4f' : '#c79a64'}"/>`; });
      p += `<path d="M0 395C200 388 500 405 800 392V450H0Z" fill="#8a6a45"/>`;
      for (let i = 0; i < 18; i++) p += `<circle cx="${40 + i * 44}" cy="${250 + (i * 37) % 120}" r="3" fill="#e9fff7" opacity=".7"/>`;
      return {svg: p, cielo: ['#e8b48a', '#f6dfb5']};
    },
    'cambrico': () => {
      let p = '';
      for (let i = 0; i < 12; i++) p += `<path d="M${i * 70} 0l40 450" stroke="#bfeaf2" stroke-width="18" opacity=".06"/>`;
      p += `<path d="M0 360C200 340 520 372 800 350V450H0Z" fill="#c9b27c"/>`;
      [[90, 360], [150, 356], [700, 352], [740, 358]].forEach(([x, y]) => p += `<path d="M${x} ${y}C${x - 10} ${y - 60} ${x + 14} ${y - 110} ${x} ${y - 160}" stroke="#4f8f6a" stroke-width="8" fill="none"/><circle cx="${x}" cy="${y - 160}" r="10" fill="#7fc49a"/>`);
      p += `<g transform="translate(330 300)"><ellipse rx="70" ry="30" fill="#8a5a3c"/>${Array.from({length: 9}, (_, i) => `<path d="M${-56 + i * 14} -26v52" stroke="#5e3a24" stroke-width="3"/>`).join('')}<ellipse cx="-70" rx="16" ry="20" fill="#9c6a48"/><path d="M-82 -10l-30 -22M-82 10l-30 22" stroke="#5e3a24" stroke-width="3"/></g>`;
      p += `<g transform="translate(560 190)"><ellipse rx="64" ry="18" fill="#d06a5a"/><path d="M-64 0c-20-20-30-10-40 0 10 10 20 20 40 0z" fill="#e48a78"/><circle cx="50" cy="-4" r="5" fill="#2a1a1a"/><path d="M60 6c20 10 30 26 26 40M56 10c10 18 8 30 0 40" stroke="#d06a5a" stroke-width="5" fill="none"/></g>`;
      p += `<g transform="translate(220 150)"><path d="M0 0c30-30 60-30 90 0-30 30-60 30-90 0z" fill="#e9c46a" opacity=".9"/><circle cx="76" cy="-2" r="4" fill="#3b2a12"/></g>`;
      for (let i = 0; i < 20; i++) p += `<circle cx="${(i * 97) % 800}" cy="${40 + (i * 53) % 260}" r="${2 + i % 3}" fill="#e9fff7" opacity=".35"/>`;
      return {svg: p, cielo: ['#0f4c5c', '#2a8a8a']};
    },
    'dinosaurio': P => {
      let p = `<circle cx="640" cy="90" r="30" fill="#fff2c4"/><path d="M560 40l-90 140" stroke="#ffb347" stroke-width="10"/><circle cx="470" cy="180" r="14" fill="#fff2c4"/>` + cerros({far: '#8c6b5a'});
      p += `<path d="M0 340C220 320 520 350 800 330V450H0Z" fill="#5a7a3a"/>`;
      p += `<g fill="#3f6b4a"><path d="M140 300C200 240 300 230 360 250C400 220 430 200 470 196C500 194 520 206 520 222C510 232 490 232 470 236C450 250 430 280 400 300C360 320 300 324 240 316C200 312 170 312 140 300Z"/><path d="M140 300C100 296 60 300 20 312C70 290 110 284 150 286Z"/><rect x="250" y="300" width="22" height="58" rx="8"/><rect x="320" y="300" width="22" height="56" rx="8"/><path d="M420 260l18 30-8 4-18-26z"/></g>`;
      p += `<circle cx="496" cy="212" r="4" fill="#111"/><path d="M500 226h16" stroke="#2a3f2e" stroke-width="3"/>`;
      p += arbol(640, 345, 2, '#3f7a2c', '#4a2c18') + `<path d="M720 340c-4-60 10-110 30-150M720 340c10-50 40-90 70-110" stroke="#3a5a2a" stroke-width="6" fill="none"/>`;
      return {svg: p, cielo: ['#f2a65a', '#ffd9a1']};
    },
    'huellas': () => {
      let p = `<circle cx="160" cy="110" r="48" fill="#fff1c4"/>` + cerros({far: '#d9b98a'});
      p += `<path d="M0 300C200 280 520 310 800 290V450H0Z" fill="#c9a26a"/><path d="M480 300 560 190 640 300Z" fill="#a98256"/><path d="M548 200h24l-12-14z" fill="#8a6a45"/>`;
      const pie = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="11" ry="22" fill="#8a6440"/>${[-8, -3, 2, 7, 11].map((d, i) => `<circle cx="${d}" cy="${-26 + Math.abs(i - 1)}" r="${i ? 3 : 4.5}" fill="#8a6440"/>`).join('')}</g>`;
      for (let i = 0; i < 6; i++) { p += pie(120 + i * 100, 420 - i * 20, -8 + (i % 2) * 6); p += pie(150 + i * 100, 400 - i * 20, 4); }
      return {svg: p, cielo: ['#f6c98a', '#fbe6c0']};
    },
    'cueva': () => {
      let p = `<rect width="800" height="450" fill="#3a2416"/><path d="M0 0H800V90C700 60 600 110 480 80S260 40 140 90 20 60 0 80Z" fill="#24160d"/><path d="M0 450V380C120 400 260 360 400 390S680 380 800 400V450Z" fill="#24160d"/>`;
      p += `<path d="M40 120C200 100 600 110 760 130V360C600 350 200 362 40 350Z" fill="#c98f5b" opacity=".35"/>`;
      p += `<g fill="#7a2c18"><path d="M170 240c20-36 70-46 120-40 30 4 50 16 56 30 10-4 20 0 22 8-8 4-14 10-18 18-20 18-70 24-120 20-30-2-56-14-60-36z"/><path d="M200 270l-8 36M236 276l-4 34M300 272l4 34M330 266l10 30"/><path d="M168 232c-6-20 4-40 16-46"/></g>`;
      p += `<g fill="#2a1a12"><path d="M450 210c16-30 60-40 104-34 30 4 44 18 46 30-16 20-70 30-110 26-24-2-38-10-40-22z"/><path d="M600 206c6-20 20-30 30-30" stroke="#2a1a12" stroke-width="5" fill="none"/></g>`;
      [[600, 300], [640, 290], [680, 304]].forEach(([x, y]) => p += `<path d="M${x} ${y}c-4-24-2-40 2-48 4 8 6 16 4 22 4-10 8-16 12-18 0 10-2 20-6 26 6-6 12-8 16-8-2 10-10 20-16 26z" fill="#e8d2b0" opacity=".9"/>`);
      p += `<path d="M60 330c20-10 40-6 50 4" stroke="#e8d2b0" stroke-width="4" fill="none" opacity=".6"/><circle cx="740" cy="340" r="16" fill="#ff9a3c" opacity=".7"/><circle cx="740" cy="340" r="40" fill="#ff9a3c" opacity=".15"/>`;
      return {svg: p, sinCielo: true};
    },
    'trigo': P => {
      let p = `<circle cx="640" cy="100" r="48" fill="${P.sol}"/>` + cerros(P) + `<path d="M0 300C220 284 520 310 800 296V450H0Z" fill="#d9a441"/>`;
      for (let i = 0; i < 34; i++) { const x = 20 + i * 24, h = 110 + (i * 37) % 60; p += `<path d="M${x} 450C${x + 4} 400 ${x - 4} 340 ${x + 6} ${450 - h}" stroke="#b07d22" stroke-width="3" fill="none"/>`; for (let j = 0; j < 5; j++) p += `<ellipse cx="${x + 6 + (j % 2 ? 5 : -5)}" cy="${450 - h + 8 + j * 9}" rx="4" ry="8" fill="#f0c24a" transform="rotate(${j % 2 ? 25 : -25} ${x + 6} ${450 - h + 8 + j * 9})"/>`; }
      p += `<path d="M150 300v-46l40-30 40 30v46z" fill="#c98f5b"/><path d="M140 258l50-40 50 40" stroke="#7a3b25" stroke-width="8" fill="none"/><rect x="178" y="270" width="22" height="30" fill="#5e2c1b"/>`;
      return p;
    },
    'zigurat': P => {
      let p = `<circle cx="660" cy="100" r="44" fill="${P.sol}"/><path d="M0 330C200 320 520 340 800 326V450H0Z" fill="#d9b07a"/>`;
      [[460, 280, 46], [360, 234, 46], [260, 188, 46]].forEach(([w, y, h]) => p += `<rect x="${400 - w / 2}" y="${y}" width="${w}" height="${h}" fill="#c48a52"/><rect x="400" y="${y}" width="${w / 2}" height="${h}" fill="#a86e40"/><rect x="${400 - w / 2}" y="${y}" width="${w}" height="5" fill="#e3b07a"/>`);
      p += `<rect x="360" y="150" width="80" height="38" fill="#d39a5e"/><rect x="400" y="150" width="40" height="38" fill="#b07444"/><path d="M386 326 400 150 414 326Z" fill="#8a5632"/>`;
      p += `<path d="M0 400C200 390 520 410 800 396" stroke="#3d7fb0" stroke-width="16" fill="none"/>`;
      p += `<path d="M100 330c-4-50 6-90 20-120M100 330c10-40 34-70 60-84M100 330c-14-30-36-50-60-56" stroke="#3f6b2a" stroke-width="7" fill="none"/>`;
      return p;
    },
    'teatro-griego': P => {
      let p = `<circle cx="140" cy="100" r="40" fill="${P.sol}"/><path d="M0 230C200 220 600 240 800 226V300H0Z" fill="#3d86c6"/>`;
      for (let i = 0; i < 8; i++) p += `<path d="M${120 - i * 14} ${420 - i * 22}A${280 + i * 28} ${90 + i * 12} 0 0 0 ${680 + i * 14} ${420 - i * 22}" stroke="${i % 2 ? '#e2d2b8' : '#efe3cf'}" stroke-width="20" fill="none"/>`;
      p += `<ellipse cx="400" cy="420" rx="150" ry="34" fill="#d8c8a8"/><rect x="300" y="380" width="200" height="16" fill="#cbb894"/>`;
      p += `<g transform="translate(400 300)"><path d="M-30 -30c0 40 10 56 30 56s30-16 30-56z" fill="#fff6e0"/><circle cx="-12" cy="-12" r="5" fill="#3b2a12"/><circle cx="12" cy="-12" r="5" fill="#3b2a12"/><path d="M-12 10c6 8 18 8 24 0" stroke="#3b2a12" stroke-width="3" fill="none"/></g>`;
      return p;
    },
    'persepolis': P => {
      let p = `<circle cx="650" cy="100" r="42" fill="${P.sol}"/>` + cerros(P) + `<rect x="120" y="330" width="560" height="26" fill="#cfb08a"/><rect x="100" y="356" width="600" height="20" fill="#b8966c"/>`;
      [160, 250, 340, 460, 550, 640].forEach((x, i) => { const h = i === 2 ? 120 : 200; p += `<rect x="${x - 12}" y="${330 - h}" width="24" height="${h}" fill="#e0c79f"/><rect x="${x + 2}" y="${330 - h}" width="10" height="${h}" fill="#c4a67a"/>${i === 2 ? '' : `<path d="M${x - 30} ${130}c10-20 20-20 30-6 10-14 20-14 30 6v14h-60z" fill="#c4a67a"/>`}`; });
      p += `<rect x="380" y="250" width="40" height="80" fill="#5e3a24"/>`;
      return p + suelo(P, 378);
    },
    'elefante': P => {
      let p = `<circle cx="660" cy="96" r="40" fill="${P.sol}"/>`;
      p += `<path d="M0 260 140 110 260 230 380 80 520 240 640 130 800 260V450H0Z" fill="#f4f7fb"/><path d="M140 110 260 230 200 200ZM380 80 520 240 430 170ZM640 130 800 260 700 200Z" fill="#c6d3e2"/>`;
      p += `<path d="M0 300C200 280 520 310 800 290V450H0Z" fill="#8a9a6a"/>`;
      p += `<g fill="#6b6460"><ellipse cx="380" cy="300" rx="90" ry="58"/><circle cx="470" cy="270" r="40"/><path d="M500 280c20 20 24 60 10 90l-14-4c10-28 6-54-10-72z"/><rect x="310" y="330" width="28" height="60" rx="8"/><rect x="350" y="336" width="28" height="56" rx="8"/><rect x="410" y="334" width="28" height="58" rx="8"/><path d="M290 290c-14 10-20 30-18 50" stroke="#6b6460" stroke-width="6" fill="none"/></g>`;
      p += `<path d="M450 254c-20-10-34 10-24 34 14 6 28 0 30-14z" fill="#857c77"/><circle cx="484" cy="262" r="4" fill="#111"/><path d="M490 292c14 0 24-6 28-14" stroke="#f3ecd9" stroke-width="7" fill="none"/>`;
      return p;
    },
    'estupa': P => {
      let p = `<circle cx="140" cy="100" r="44" fill="${P.sol}"/>` + cerros(P) + suelo(P, 352);
      p += `<rect x="250" y="320" width="300" height="34" fill="#efe3cf"/><path d="M280 320a120 110 0 0 1 240 0z" fill="#f4ead8"/><path d="M400 210a120 110 0 0 1 120 110H400z" fill="#dccaa9"/>`;
      p += `<rect x="380" y="186" width="40" height="26" fill="#e9dcc4"/><rect x="396" y="120" width="8" height="66" fill="#b8860b"/>${[0, 1, 2].map(i => `<rect x="${378 + i * 4}" y="${132 + i * 16}" width="${44 - i * 8}" height="6" fill="#e0b44c"/>`).join('')}`;
      p += `<path d="M396 120c-30 6-50 20-60 30M404 120c30 6 50 20 60 30" stroke="#b5472f" stroke-width="3" fill="none"/>${[350, 368, 432, 450].map((x, i) => `<path d="M${x} ${142 + (i === 0 || i === 3 ? 6 : 0)}l6 12h-12z" fill="${['#e9c46a', '#3d86c6', '#3f8a2b', '#b5472f'][i]}"/>`).join('')}`;
      p += arbol(110, 360, 1.7, '#3f7a2c', '#4a2c18') + arbol(700, 360, 2, '#4f8f36', '#4a2c18');
      return p;
    },
    'pergamino': () => {
      let p = `<rect x="140" y="40" width="520" height="370" fill="#f4ead2"/><rect x="120" y="30" width="560" height="16" rx="8" fill="#7a3b25"/><rect x="120" y="404" width="560" height="16" rx="8" fill="#7a3b25"/>`;
      p += `<path d="M160 300 240 180 300 250 380 140 460 260 520 200 640 300Z" fill="#9aa6a0" opacity=".7"/><path d="M160 340 260 250 340 320 420 240 520 320 640 340Z" fill="#5f6d66" opacity=".8"/>`;
      p += `<circle cx="580" cy="110" r="28" fill="#b5472f"/>`;
      p += `<path d="M200 390c60-10 120-10 180 0" stroke="#5f6d66" stroke-width="3" fill="none"/><path d="M220 360l40-20 40 20" stroke="#3b3b3b" stroke-width="3" fill="none"/>`;
      for (let i = 0; i < 4; i++) p += `<rect x="${600 - i * 0}" y="${170 + i * 26}" width="18" height="18" fill="#3b3b3b" opacity=".75"/>`;
      return {svg: p, cielo: ['#e9dcc4', '#d4c2a2']};
    },
    'lampara': () => {
      let p = `<rect y="300" width="800" height="150" fill="#6b4a2e"/><rect y="300" width="800" height="8" fill="#8a6440"/>`;
      p += `<rect x="120" y="230" width="300" height="76" rx="10" fill="#efe0bd"/><ellipse cx="120" cy="268" rx="22" ry="40" fill="#d9c399"/><ellipse cx="420" cy="268" rx="22" ry="40" fill="#d9c399"/>`;
      for (let i = 0; i < 4; i++) p += `<rect x="160" y="${248 + i * 12}" width="${200 - (i % 2) * 40}" height="4" rx="2" fill="#8b6a46" opacity=".6"/>`;
      p += `<path d="M500 300c0-30 40-46 100-46s90 14 110 30c-20 2-40 10-56 16z" fill="#b8735a"/><path d="M710 284c20-4 34-2 40 6-10 4-24 6-40 4z" fill="#9c5a42"/>`;
      p += `<path d="M752 286c-10-30 4-60 18-70 0 26 12 44 2 70z" fill="#ffcf5a"/><path d="M756 284c-4-16 2-30 10-36 0 14 6 24 0 36z" fill="#fff4c4"/><circle cx="756" cy="256" r="70" fill="#ffcf5a" opacity=".12"/>`;
      return {svg: p, cielo: ['#2a1a12', '#5a3a22']};
    },
    'cupula': P => {
      let p = `<circle cx="140" cy="96" r="40" fill="${P.sol}"/><path d="M0 330C200 320 600 340 800 326V450H0Z" fill="#3d86c6"/>`;
      p += `<rect x="220" y="230" width="360" height="110" fill="#e6c9a0"/><rect x="400" y="230" width="180" height="110" fill="#cfae80"/>`;
      p += `<path d="M280 230a120 100 0 0 1 240 0z" fill="#9fb3c8"/><path d="M400 130a120 100 0 0 1 120 100H400z" fill="#7f93a8"/><rect x="396" y="104" width="8" height="28" fill="#e0b44c"/>`;
      p += `<path d="M220 230a50 40 0 0 1 100 0zM480 230a50 40 0 0 1 100 0z" fill="#9fb3c8"/>`;
      for (let i = 0; i < 9; i++) p += `<rect x="${300 + i * 22}" y="210" width="8" height="14" fill="#ffe7a8"/>`;
      for (let i = 0; i < 6; i++) p += `<path d="M${250 + i * 56} 340v-50a14 14 0 0 1 28 0v50z" fill="#8a5a36"/>`;
      return p;
    },
    'caravana': () => {
      let p = `<circle cx="620" cy="90" r="32" fill="#fff6d8"/><circle cx="634" cy="84" r="28" fill="#1e2a5a"/>` + estrellas(40, 17);
      p += `<path d="M0 300C180 250 300 290 440 270S680 230 800 270V450H0Z" fill="#c98f5b"/><path d="M0 350C220 320 500 360 800 330V450H0Z" fill="#b07444"/>`;
      const cam = x => `<g transform="translate(${x} 300)" fill="#3a2212"><ellipse cx="0" cy="0" rx="40" ry="18"/><path d="M-10 -14c6-20 20-20 26 0zM-26 -12c4-14 14-14 18 0z"/><path d="M34 -6c14-20 16-40 30-44 8 0 10 8 6 12-10 4-12 20-24 40z"/><path d="M-30 14v34M-16 14v34M16 14v34M30 14v34" stroke="#3a2212" stroke-width="5"/></g>`;
      p += cam(220) + cam(360) + cam(500);
      return {svg: p, noche: true};
    },
    'drakkar': () => {
      let p = `<circle cx="160" cy="100" r="34" fill="#f2f4ff"/>`;
      p += `<path d="M0 250 120 130 230 250ZM560 250 690 110 800 230V250Z" fill="#5c6f86"/><path d="M90 160 120 130 150 160ZM660 140 690 110 720 140Z" fill="#eef3fa"/>`;
      p += `<rect y="250" width="800" height="200" fill="#2b4c6e"/>`;
      p += `<path d="M230 300h340c-20 40-60 56-170 56S250 340 230 300z" fill="#6b4226"/><path d="M570 300c20-10 30-40 20-70-8 6-12 16-10 30M230 300c-20-10-30-40-20-70 8 6 12 16 10 30" stroke="#6b4226" stroke-width="10" fill="none"/>`;
      for (let i = 0; i < 7; i++) p += `<circle cx="${270 + i * 44}" cy="310" r="12" fill="${['#b5472f', '#e9c46a', '#3d86c6'][i % 3]}" stroke="#3b2412" stroke-width="3"/>`;
      p += `<rect x="396" y="150" width="8" height="150" fill="#3b2412"/><path d="M330 160h140v110H330z" fill="#efe3cf"/>${[0, 1, 2, 3].map(i => `<rect x="${330 + i * 35}" y="160" width="17" height="110" fill="#b5472f"/>`).join('')}`;
      for (let i = 0; i < 6; i++) p += `<path d="M${i * 140} ${380 + (i % 2) * 20}q35-14 70 0t70 0" stroke="#9fc4e6" stroke-width="3" fill="none" opacity=".6"/>`;
      return {svg: p, cielo: ['#9fb6cf', '#dfe8f2']};
    },
    'castillo': P => {
      let p = `<circle cx="650" cy="96" r="38" fill="${P.sol}"/>` + cerros(P) + suelo(P, 360);
      p += `<path d="M260 230 400 140 540 230Z" fill="#8a9aa8"/>`;
      p += `<rect x="250" y="230" width="300" height="130" fill="#b9b2a6"/><rect x="400" y="230" width="150" height="130" fill="#9e968a"/>`;
      [[210, 180], [550, 180]].forEach(([x, y]) => { p += `<rect x="${x}" y="${y}" width="60" height="180" fill="#b9b2a6"/><rect x="${x + 30}" y="${y}" width="30" height="180" fill="#9e968a"/><path d="M${x - 6} ${y}l36-50 36 50z" fill="#b5472f"/>`; });
      for (let i = 0; i < 8; i++) p += `<rect x="${254 + i * 38}" y="218" width="20" height="14" fill="#b9b2a6"/>`;
      p += `<path d="M370 360v-60a30 30 0 0 1 60 0v60z" fill="#4a3a2a"/><rect x="236" y="220" width="8" height="20" fill="#3b2a12"/><rect x="576" y="220" width="8" height="20" fill="#3b2a12"/>`;
      p += `<rect x="238" y="96" width="3" height="40" fill="#3b2a12"/><path d="M241 98h30l-8 8 8 8h-30z" fill="#1f6fa8"/>`;
      return p;
    },
    'murallas': P => {
      let p = `<circle cx="140" cy="96" r="44" fill="${P.sol}"/><path d="M0 330C200 320 600 340 800 326V450H0Z" fill="#d9b07a"/>`;
      p += `<rect x="60" y="200" width="680" height="130" fill="#d6b98a"/><rect x="60" y="200" width="680" height="8" fill="#ead2a6"/>`;
      for (let i = 0; i < 17; i++) p += `<rect x="${60 + i * 40}" y="186" width="22" height="16" fill="#d6b98a"/>`;
      [[100], [360], [640]].forEach(([x]) => p += `<rect x="${x}" y="150" width="70" height="180" fill="#c7a676"/><rect x="${x + 35}" y="150" width="35" height="180" fill="#b08f60"/>`);
      p += `<path d="M380 330v-70a24 24 0 0 1 48 0v70z" fill="#5e3a24"/>`;
      p += `<path d="M520 200a40 32 0 0 1 80 0z" fill="#e0b44c"/><rect x="556" y="150" width="6" height="20" fill="#e0b44c"/>`;
      [[220, 380], [600, 390]].forEach(([x, y]) => p += `<path d="M${x - 40} ${y}l40-50 40 50z" fill="#efe3cf"/><path d="M${x} ${y - 50}l40 50h-20z" fill="#d8c8a8"/>`);
      return p;
    },
    'yurta': P => {
      let p = `<circle cx="640" cy="96" r="40" fill="${P.sol}"/><path d="M0 260C200 230 420 270 600 240S760 230 800 250V450H0Z" fill="#a8b870"/><path d="M0 320C200 300 520 330 800 310V450H0Z" fill="#8fa35a"/>`;
      [[260, 330, 1], [520, 340, .8]].forEach(([x, y, s]) => p += `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-110 0v-70h220v70z" fill="#f2ece0"/><path d="M-120 -70c40-50 200-50 240 0z" fill="#e6ddc9"/><path d="M-110 -40h220" stroke="#b5472f" stroke-width="8"/><rect x="-22" y="-56" width="44" height="56" fill="#b5472f"/><circle cx="0" cy="-104" r="8" fill="#7a3b25"/></g>`);
      p += `<g transform="translate(660 330)" fill="#5e3a24"><ellipse rx="44" ry="20"/><path d="M36 -10c10-30 20-40 34-40l6 14c-14 4-20 16-24 30z"/><path d="M-30 14v34M-14 14v34M14 14v34M30 14v34" stroke="#5e3a24" stroke-width="6"/><path d="M-44 -4c-14 10-16 24-12 34" stroke="#3a2212" stroke-width="5" fill="none"/></g>`;
      return p;
    },
    'carabela': () => {
      let p = `<circle cx="640" cy="96" r="40" fill="#fff6d8"/><rect y="290" width="800" height="160" fill="#2f6f9a"/>`;
      for (let i = 0; i < 8; i++) p += `<path d="M${i * 110 - 20} ${330 + (i % 3) * 30}q30-12 60 0t60 0" stroke="#bfe3f5" stroke-width="3" fill="none" opacity=".6"/>`;
      p += `<path d="M220 300h360l-40 60H270z" fill="#7a4a22"/><path d="M580 300l30-30h-60zM220 300l-20-24h50z" fill="#7a4a22"/>`;
      [[320, 120, 90], [430, 100, 110], [530, 150, 70]].forEach(([x, top, w]) => p += `<rect x="${x - 3}" y="${top}" width="6" height="${300 - top}" fill="#3b2412"/><path d="M${x - w / 2} ${top + 20}c10 40 10 90 0 130h${w}c-10-40-10-90 0-130z" fill="#f4ead8"/>`);
      p += `<path d="M418 170h24M430 158v24" stroke="#b5472f" stroke-width="10"/><path d="M432 100h26l-8 8 8 8h-26z" fill="#b5472f"/>`;
      return {svg: p, cielo: ['#9fd0ef', '#e6f3fb']};
    },
    'chinampa': P => {
      let p = `<circle cx="140" cy="96" r="40" fill="${P.sol}"/><path d="M0 220 120 150 230 210 360 120 500 200 640 110 800 190V260H0Z" fill="#7d9bb4"/><path d="M640 110l20 16-20-4-20 4z" fill="#fff"/>`;
      p += `<rect y="250" width="800" height="200" fill="#4a8fb0"/>`;
      for (let i = 0; i < 4; i++) p += `<path d="M${40 + i * 180} ${340 + (i % 2) * 40}h140v26H${40 + i * 180}z" fill="#4f8f36"/>${[0, 1, 2, 3, 4].map(j => `<path d="M${56 + i * 180 + j * 26} ${340 + (i % 2) * 40}v-18" stroke="#2f6b23" stroke-width="5"/>`).join('')}`;
      p += `<rect x="330" y="230" width="140" height="40" fill="#d9c3a0"/><rect x="350" y="200" width="100" height="30" fill="#e4cfac"/><rect x="368" y="176" width="64" height="24" fill="#d9c3a0"/><rect x="374" y="156" width="22" height="20" fill="#b5472f"/><rect x="404" y="156" width="22" height="20" fill="#3d86c6"/>`;
      p += `<path d="M380 270v-40M420 270v-40" stroke="#b9a17c" stroke-width="3"/><path d="M200 300c40-10 100-10 130-4" stroke="#d9c3a0" stroke-width="10" fill="none"/><path d="M470 296c60-8 120-4 160 4" stroke="#d9c3a0" stroke-width="10" fill="none"/>`;
      return p;
    },
    'duomo': P => {
      let p = `<circle cx="660" cy="96" r="40" fill="${P.sol}"/>` + cerros(P);
      p += `<rect x="180" y="250" width="440" height="110" fill="#efe3cf"/>${Array.from({length: 10}, (_, i) => `<rect x="${200 + i * 42}" y="270" width="14" height="60" fill="#3f7a5a" opacity=".55"/>`).join('')}`;
      p += `<rect x="330" y="200" width="140" height="52" fill="#efe3cf"/><path d="M320 200c0-90 40-120 80-120s80 30 80 120z" fill="#c4643f"/><path d="M400 80c40 0 80 30 80 120h-80z" fill="#a24e2e"/>${[-50, -24, 0, 24, 50].map(d => `<path d="M${400 + d} ${84 + Math.abs(d) * .3}C${400 + d * 1.4} 140 ${400 + d * 1.6} 170 ${400 + d * 1.6} 200" stroke="#f4ead8" stroke-width="3" fill="none"/>`).join('')}`;
      p += `<rect x="388" y="58" width="24" height="26" fill="#efe3cf"/><path d="M386 58l14-18 14 18z" fill="#e0b44c"/>`;
      p += `<rect x="560" y="140" width="40" height="220" fill="#efe3cf"/><rect x="560" y="140" width="40" height="12" fill="#c4643f"/>`;
      return p + suelo(P, 362);
    },
    'puerta': P => {
      let p = `<rect x="200" y="40" width="400" height="380" fill="#b9a98e"/><path d="M260 420V170a140 130 0 0 1 280 0v250z" fill="#6b4226"/><path d="M400 40v380" stroke="#4a2c18" stroke-width="0"/>`;
      p += `<path d="M260 420V170a140 130 0 0 1 140-130v380z" fill="#7a4e2e"/>`;
      for (let i = 0; i < 6; i++) p += `<path d="M270 ${200 + i * 36}h260" stroke="#4a2c18" stroke-width="3" opacity=".5"/>`;
      p += `<g transform="rotate(-3 420 250)"><rect x="350" y="180" width="140" height="180" fill="#f6ead0"/>${Array.from({length: 11}, (_, i) => `<rect x="364" y="${196 + i * 14}" width="${i % 4 === 3 ? 70 : 110}" height="4" fill="#5a4630" opacity=".6"/>`).join('')}</g>`;
      p += `<circle cx="420" cy="184" r="5" fill="#3b3b45"/><rect x="0" y="420" width="800" height="30" fill="${P.g}"/>`;
      return p;
    },
    'libros': P => {
      let p = `<rect y="340" width="800" height="110" fill="#6b4226"/><rect y="340" width="800" height="8" fill="#8a5a36"/>`;
      const cols = ['#b5472f', '#1f6fa8', '#3f8a2b', '#6a4c93', '#b8710c', '#13806f', '#8c3a72'];
      let x = 120;
      for (let i = 0; i < 14; i++) { const w = 26 + (i * 7) % 16, h = 150 + (i * 31) % 70; p += `<rect x="${x}" y="${340 - h}" width="${w}" height="${h}" fill="${cols[i % 7]}"/><rect x="${x + 4}" y="${352 - h}" width="${w - 8}" height="4" fill="#f4e3b0"/><rect x="${x + 4}" y="${330 - 20}" width="${w - 8}" height="4" fill="#f4e3b0"/>`; x += w + 4; }
      p += `<g transform="translate(620 300)"><path d="M-80 30c30-14 60-14 80 0 20-14 50-14 80 0v-90c-30-14-60-14-80 0-20-14-50-14-80 0z" fill="#fbf3dc"/><path d="M0 30v-90" stroke="#c9b48a" stroke-width="2"/></g>`;
      p += `<circle cx="680" cy="110" r="50" fill="${P.sol}"/>${Array.from({length: 10}, (_, i) => { const a = i * 36 * Math.PI / 180; return `<path d="M${(680 + Math.cos(a) * 62).toFixed(0)} ${(110 + Math.sin(a) * 62).toFixed(0)}L${(680 + Math.cos(a) * 86).toFixed(0)} ${(110 + Math.sin(a) * 86).toFixed(0)}" stroke="${P.sol}" stroke-width="5"/>`; }).join('')}`;
      return p;
    },
    'baobab': P => {
      let p = `<circle cx="400" cy="270" r="140" fill="#ffb347"/>`;
      p += `<path d="M0 330C200 320 600 340 800 326V450H0Z" fill="#a8743e"/>`;
      p += `<path d="M360 340c10-60 4-140 10-180h60c6 40 0 120 10 180z" fill="#6b4a36"/>`;
      [[-1, 1], [1, 1], [-1, .6], [1, .6]].forEach(([d, s]) => p += `<path d="M${400 + d * 20} 170c${d * 40 * s} -30 ${d * 80 * s} -40 ${d * 120 * s} -40" stroke="#6b4a36" stroke-width="${12 * s}" fill="none"/><ellipse cx="${400 + d * 130 * s}" cy="${126 - (1 - s) * 30}" rx="${50 * s}" ry="${18 * s}" fill="#3f6b2a"/>`);
      p += `<ellipse cx="400" cy="140" rx="40" ry="16" fill="#3f6b2a"/>`;
      p += `<g fill="#3a2a1a">${[120, 160, 640, 690].map((x, i) => `<path d="M${x} 330c4-40 8-60 ${i % 2 ? 18 : 10}-80 4 20 6 50 8 80z"/>`).join('')}</g>`;
      return {svg: p, cielo: ['#ff8a4a', '#ffd38a']};
    },
    'trinchera': () => {
      let p = `<rect y="0" width="800" height="450" fill="#8a8578" opacity=".2"/>`;
      p += `<path d="M0 230C200 220 600 240 800 226V450H0Z" fill="#6b5a44"/>`;
      for (let i = 0; i < 12; i++) p += `<path d="M${30 + i * 66} 232l10-20 10 20M${36 + i * 66} 222l14 0" stroke="#3a3228" stroke-width="3" fill="none"/>`;
      p += `<path d="M0 300h800v60H0z" fill="#4a3d2e"/>`;
      for (let i = 0; i < 20; i++) p += `<rect x="${i * 42}" y="292" width="38" height="14" rx="4" fill="#c9b48a"/>`;
      p += `<path d="M560 230V140" stroke="#3a3228" stroke-width="5"/><path d="M560 160c-20-20-20-40 0-50M560 180c24-20 30-40 14-54" stroke="#3a3228" stroke-width="4" fill="none"/>`;
      p += `<g transform="translate(220 260)"><circle cx="0" cy="0" r="16" fill="#b5472f"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="${(Math.cos(a * Math.PI / 180) * 14).toFixed(1)}" cy="${(Math.sin(a * Math.PI / 180) * 14).toFixed(1)}" rx="12" ry="8" transform="rotate(${a} ${(Math.cos(a * Math.PI / 180) * 14).toFixed(1)} ${(Math.sin(a * Math.PI / 180) * 14).toFixed(1)})" fill="#d43b2a"/>`).join('')}<circle r="6" fill="#1b1b1b"/><path d="M0 16v60" stroke="#3f6b2a" stroke-width="4"/></g>`;
      return {svg: p, cielo: ['#a8a291', '#d8d2c0']};
    },
    'kremlin': () => {
      let p = estrellas(40, 23) + `<path d="M0 340C200 330 600 350 800 336V450H0Z" fill="#e8ecf2"/>`;
      p += `<rect x="100" y="270" width="600" height="80" fill="#a8322a"/>${Array.from({length: 20}, (_, i) => `<path d="M${100 + i * 30} 270v-14l8 -8 8 8v14z" fill="#a8322a"/>`).join('')}`;
      const cebolla = (x, y, w, c) => `<path d="M${x - w} ${y}c0-${w * 1.2} ${w} -${w * 1.4} ${w}-${w * 2.4}c0 ${w} ${w} ${w * 1.2} ${w} ${w * 2.4}z" fill="${c}"/><rect x="${x - w * .8}" y="${y}" width="${w * 1.6}" height="${330 - y}" fill="#f4ead8"/>`;
      p += cebolla(300, 200, 30, '#3d86c6') + cebolla(400, 160, 40, '#e0b44c') + cebolla(500, 210, 28, '#3f8a2b') + cebolla(600, 230, 22, '#b5472f');
      return {svg: p, noche: true};
    },
    'ruinas': () => {
      let p = `<circle cx="640" cy="110" r="40" fill="#e9e2d0" opacity=".7"/>`;
      p += `<path d="M0 340C200 330 600 350 800 336V450H0Z" fill="#5c5548"/>`;
      p += `<path d="M120 340V200l40-30 30 40 20-50 30 60V340z" fill="#7a7266"/><path d="M330 340V150h120v40l-30 30 20 30-20 90z" fill="#8a8274"/><path d="M520 340V230l50-20 60 40V340z" fill="#7a7266"/>`;
      for (let i = 0; i < 6; i++) p += `<rect x="${350 + (i % 2) * 50}" y="${170 + Math.floor(i / 2) * 50}" width="24" height="30" fill="#2a2620"/>`;
      for (let i = 0; i < 6; i++) p += `<circle cx="${200 + i * 90}" cy="${120 - i * 6}" r="${30 + i * 6}" fill="#9c958a" opacity=".35"/>`;
      p += `<path d="M640 300c10-30 30-40 50-36" stroke="#3f6b2a" stroke-width="5" fill="none"/><circle cx="692" cy="262" r="10" fill="#e9c46a"/>`;
      return {svg: p, cielo: ['#7d7a72', '#c9c2b0']};
    },
    'muro': () => {
      let p = `<path d="M0 360H800V450H0Z" fill="#6b6b70"/>`;
      for (let i = 0; i < 10; i++) p += `<rect x="${i * 82}" y="170" width="80" height="190" fill="#d8d6d0"/><rect x="${i * 82}" y="160" width="80" height="16" rx="8" fill="#e6e4de"/>`;
      p += `<g opacity=".9"><path d="M60 300c40-60 80-40 110-90" stroke="#b5472f" stroke-width="10" fill="none"/><circle cx="260" cy="260" r="34" fill="#e9c46a"/><path d="M330 220h90v60h-90z" fill="#1f6fa8"/><path d="M470 300c20-50 60-80 100-60" stroke="#3f8a2b" stroke-width="12" fill="none"/><path d="M640 220l30 70 30-70" stroke="#6a4c93" stroke-width="10" fill="none"/></g>`;
      p += `<path d="M574 170l20 60-10 60 16 70" stroke="#4a4a4f" stroke-width="4" fill="none"/><path d="M560 360l14-20 18 6 10 14z" fill="#bdbab2"/>`;
      return {svg: p, cielo: ['#5a6c8a', '#b7c3d6']};
    },
    'rueca': P => {
      let p = `<circle cx="140" cy="96" r="44" fill="${P.sol}"/><rect y="340" width="800" height="110" fill="#c9a26a"/>`;
      p += `<circle cx="360" cy="230" r="110" fill="none" stroke="#7a4a22" stroke-width="10"/>${Array.from({length: 12}, (_, i) => { const a = i * 30 * Math.PI / 180; return `<path d="M360 230L${(360 + Math.cos(a) * 108).toFixed(0)} ${(230 + Math.sin(a) * 108).toFixed(0)}" stroke="#7a4a22" stroke-width="4"/>`; }).join('')}<circle cx="360" cy="230" r="14" fill="#5e3a24"/>`;
      p += `<path d="M300 340l60-110 60 110" stroke="#5e3a24" stroke-width="12" fill="none"/><rect x="220" y="330" width="380" height="18" fill="#5e3a24"/>`;
      p += `<path d="M470 230l110-10" stroke="#f4ead8" stroke-width="3"/><ellipse cx="590" cy="220" rx="20" ry="12" fill="#f4ead8"/><path d="M360 120c60-10 100 40 110 110" stroke="#f4ead8" stroke-width="2" fill="none"/>`;
      return p;
    },
    'olivo': P => {
      let p = `<circle cx="640" cy="96" r="44" fill="${P.sol}"/>` + cerros(P) + `<path d="M0 340C200 326 600 352 800 336V450H0Z" fill="#c9a26a"/>`;
      p += `<path d="M380 350c10-40-20-70 0-110 14-30 40-40 30-70" stroke="#6b5a44" stroke-width="22" fill="none"/><path d="M400 250c30-10 60-30 70-60M388 270c-40-10-70-30-80-60" stroke="#6b5a44" stroke-width="10" fill="none"/>`;
      for (let i = 0; i < 40; i++) { const a = i * 9 * Math.PI / 180, r = 70 + (i * 13) % 60; p += `<ellipse cx="${(400 + Math.cos(a) * r * 1.4).toFixed(0)}" cy="${(170 + Math.sin(a) * r * .6).toFixed(0)}" rx="16" ry="6" transform="rotate(${i * 23} ${(400 + Math.cos(a) * r * 1.4).toFixed(0)} ${(170 + Math.sin(a) * r * .6).toFixed(0)})" fill="${i % 3 ? '#7f9a5a' : '#9db57a'}"/>`; }
      for (let i = 0; i < 8; i++) p += `<circle cx="${330 + i * 20}" cy="${150 + (i % 3) * 30}" r="5" fill="#3b3a2a"/>`;
      p += `<path d="M560 110c14-10 30-10 40 0-10 4-20 8-26 16z" fill="#fff"/><path d="M590 112c10-4 18 0 22 4" stroke="#7f9a5a" stroke-width="3" fill="none"/>`;
      return p;
    }
  };
}
