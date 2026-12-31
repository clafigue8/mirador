/* Mirador · ilustraciones originales dibujadas en SVG.
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const PAL = {
    historia:   {s1:'#f8d3a0', s2:'#e98d62', far:'#d9a07a', g:'#7a3b25', g2:'#5e2c1b', luz:'#fff1d8', sol:'#fff6e0'},
    personajes: {s1:'#ddd0ef', s2:'#9a7bc9', far:'#b9a3dc', g:'#3f2a63', g2:'#2e1f49', luz:'#f4ecff', sol:'#fff8e6'},
    paises:     {s1:'#d4ecfa', s2:'#7db8e0', far:'#a9d0ea', g:'#1f5f8f', g2:'#174a70', luz:'#ffffff', sol:'#fff8df'},
    ciencia:    {s1:'#0f2b38', s2:'#13605f', far:'#1b4a52', g:'#0a1f28', g2:'#06151c', luz:'#9ff0e0', sol:'#e9fffb'},
    naturaleza: {s1:'#dff3cf', s2:'#8fcb72', far:'#a9d690', g:'#2f6b23', g2:'#21501a', luz:'#f5ffe9', sol:'#fffbe0'},
    tecnologia: {s1:'#e2e8f6', s2:'#93a7d3', far:'#b5c3e3', g:'#2d3d63', g2:'#212e4c', luz:'#ffffff', sol:'#fff8e6'},
    cuentos:    {s1:'#16123a', s2:'#4a2a6b', far:'#2c2152', g:'#120d26', g2:'#0a0718', luz:'#f3e9ff', sol:'#fff6d8'},
    cultura:    {s1:'#ffe6b5', s2:'#f2a65a', far:'#e9b77a', g:'#7a4a12', g2:'#5c370c', luz:'#fff4dc', sol:'#fffbe9'},
    matematicas:{s1:'#f3f7f8', s2:'#d6e4e9', far:'#b9ccd4', g:'#2b4c58', g2:'#1f3a44', luz:'#ffffff', sol:'#fffbe9'},
    literatura: {s1:'#f7e4dc', s2:'#dc9a95', far:'#e6b5aa', g:'#6e2434', g2:'#511a27', luz:'#fff4ee', sol:'#fff8ea'},
    ia:         {s1:'#1c1640', s2:'#4b3a8c', far:'#2f2763', g:'#140f2e', g2:'#0c0920', luz:'#e6dcff', sol:'#f4efff'}
  };
  const NOCHE = {s1:'#0d1030', s2:'#2d2a6e', far:'#1f1f4a', g:'#0b0b22', g2:'#060614', luz:'#e8ecff', sol:'#fffbe8'};
  let n = 0;
  const estrellas = (k, semilla) => {
    let s = semilla || 7, out = '';
    for (let i = 0; i < k; i++) { s = (s * 9301 + 49297) % 233280; const x = s / 233280 * 800; s = (s * 9301 + 49297) % 233280; const y = s / 233280 * 230; out += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(i % 3) * .6 + .8}" fill="#fff" opacity="${.4 + (i % 4) * .15}"/>`; }
    return out;
  };
  const cerros = P => `<path d="M0 290C130 250 250 280 380 262S640 238 800 270V450H0Z" fill="${P.far}"/>`;
  const suelo = (P, y = 340) => `<path d="M0 ${y}C220 ${y - 22} 520 ${y + 14} 800 ${y - 10}V450H0Z" fill="${P.g}"/>`;
  const arbol = (x, y, s, c, t) => `<rect x="${x - 3 * s}" y="${y - 30 * s}" width="${6 * s}" height="${30 * s}" fill="${t}"/><circle cx="${x}" cy="${y - 42 * s}" r="${22 * s}" fill="${c}"/><circle cx="${x - 14 * s}" cy="${y - 30 * s}" r="${15 * s}" fill="${c}"/><circle cx="${x + 15 * s}" cy="${y - 31 * s}" r="${16 * s}" fill="${c}"/>`;

  window.MIRADOR_ARTE_H = {estrellas, cerros, suelo, arbol};
  const M = {
    'piramide-maya': P => {
      let p = '';
      const pasos = [[400, 34], [340, 34], [280, 34], [220, 34], [160, 34]];
      pasos.forEach(([w], i) => { const y = 340 - (i + 1) * 34; p += `<rect x="${400 - w / 2}" y="${y}" width="${w}" height="34" fill="#c98f5b"/><rect x="400" y="${y}" width="${w / 2}" height="34" fill="#a86e40"/><rect x="${400 - w / 2}" y="${y}" width="${w}" height="5" fill="#e8b787"/>`; });
      p += `<rect x="372" y="150" width="56" height="190" fill="#d9a575"/><rect x="400" y="150" width="28" height="190" fill="#b98052"/>`;
      for (let y = 156; y < 340; y += 12) p += `<rect x="372" y="${y}" width="56" height="3" fill="#8a5632" opacity=".5"/>`;
      p += `<rect x="350" y="96" width="100" height="58" fill="#c98f5b"/><rect x="400" y="96" width="50" height="58" fill="#a86e40"/><rect x="342" y="88" width="116" height="10" fill="#e8b787"/><rect x="386" y="118" width="28" height="36" fill="#3b2012"/>`;
      return p + arbol(110, 350, 1.6, '#3f7a2c', '#4a2c18') + arbol(190, 352, 1.1, '#4f8f36', '#4a2c18') + arbol(660, 350, 1.8, '#3f7a2c', '#4a2c18') + arbol(740, 356, 1.2, '#4f8f36', '#4a2c18');
    },
    'piramide': P => `<circle cx="640" cy="110" r="46" fill="${P.sol}"/>
      <path d="M470 345 560 230 650 345Z" fill="#e9b57c"/><path d="M560 230 650 345 590 345Z" fill="#c98f55"/>
      <path d="M180 345 390 120 600 345Z" fill="#f0c48a"/><path d="M390 120 600 345 440 345Z" fill="#cf9558"/>
      <path d="M390 120 400 131 380 131Z" fill="#fff4dc"/>
      <path d="M0 345C200 335 500 352 800 340V450H0Z" fill="#d8a96a"/><path d="M0 380C260 368 520 392 800 376V450H0Z" fill="#c5935a"/>
      <path d="M0 420C200 410 420 430 800 414" stroke="#3d7fb0" stroke-width="14" fill="none"/>`,
    'columnas': P => {
      let p = `<rect x="170" y="315" width="460" height="18" fill="#efe3cf"/><rect x="150" y="333" width="500" height="18" fill="#e2d2b8"/>`;
      for (let i = 0; i < 6; i++) { const x = 196 + i * 78; p += `<rect x="${x}" y="170" width="36" height="145" fill="#f4ead8"/><rect x="${x + 24}" y="170" width="12" height="145" fill="#d4c2a2"/><rect x="${x - 6}" y="160" width="48" height="12" fill="#e9dcc4"/>`; }
      p += `<rect x="176" y="136" width="448" height="26" fill="#efe3cf"/><rect x="176" y="156" width="448" height="6" fill="#cbb894"/><path d="M168 138 400 70 632 138Z" fill="#f4ead8"/><path d="M400 70 632 138 400 138Z" fill="#dccaa9"/>`;
      return `<circle cx="120" cy="110" r="40" fill="${P.sol}"/>` + cerros(P) + suelo(P, 352) + p + arbol(90, 360, 1.3, '#5d6b2e', '#4a2c18') + arbol(720, 362, 1.5, '#5d6b2e', '#4a2c18');
    },
    'acta': P => {
      let p = `<rect x="210" y="110" width="380" height="250" fill="#f6ead0"/><rect x="510" y="110" width="80" height="250" fill="#e6d4ae"/>`;
      p += `<ellipse cx="210" cy="235" rx="20" ry="128" fill="#e3cfa4"/><ellipse cx="590" cy="235" rx="20" ry="128" fill="#cdb585"/>`;
      for (let i = 0; i < 9; i++) p += `<rect x="250" y="${150 + i * 20}" width="${i % 3 === 2 ? 180 : 280}" height="6" rx="3" fill="#8b6a46" opacity=".55"/>`;
      p += `<circle cx="520" cy="318" r="22" fill="#b8352c"/><circle cx="520" cy="318" r="13" fill="none" stroke="#e98a7f" stroke-width="3"/>`;
      p += `<path d="M600 330C640 250 690 170 740 110C720 190 680 260 612 336Z" fill="#fff"/><path d="M600 330 740 110" stroke="#c9b48a" stroke-width="3"/>`;
      for (let i = 0; i < 5; i++) { const x = 300 + i * 50; p += `<path d="M${x} 62l5 12 13 1-10 8 4 13-12-7-12 7 4-13-10-8 13-1z" fill="#1f6fa8"/>`; }
      return p;
    },
    'fabrica': P => {
      let p = `<circle cx="150" cy="120" r="38" fill="${P.sol}" opacity=".8"/>` + cerros(P);
      for (let i = 0; i < 6; i++) p += `<circle cx="${560 + i * 30}" cy="${150 - i * 22}" r="${22 + i * 6}" fill="#cfc4ba" opacity="${.85 - i * .1}"/>`;
      p += `<rect x="540" y="150" width="40" height="190" fill="#7c3b28"/><rect x="566" y="150" width="14" height="190" fill="#5d2b1c"/><rect x="535" y="146" width="50" height="10" fill="#9c5038"/>`;
      p += `<path d="M180 340V240L250 200V240L320 200V240L390 200V240L460 200V240L530 200V340Z" fill="#9c5038"/>`;
      for (let i = 0; i < 5; i++) p += `<rect x="${200 + i * 66}" y="262" width="34" height="40" fill="#ffd98a"/>`;
      p += `<circle cx="690" cy="330" r="62" fill="none" stroke="#3b3b45" stroke-width="22" stroke-dasharray="18 14"/><circle cx="690" cy="330" r="48" fill="#4d4d58"/><circle cx="690" cy="330" r="16" fill="#e98d62"/>`;
      return p + suelo(P, 350);
    },
    'luna': () => {
      let p = `<circle cx="640" cy="90" r="34" fill="#3d86c6"/><path d="M620 78c10-8 26-6 32 6-8 10-24 10-32-6z" fill="#5fae6e"/><path d="M640 56a34 34 0 0 1 0 68a22 34 0 0 0 0-68z" fill="#0d1030" opacity=".55"/>`;
      p += `<path d="M0 300C200 270 560 300 800 280V450H0Z" fill="#c9c6d6"/><path d="M0 340C260 320 560 350 800 334V450H0Z" fill="#a9a5ba"/>`;
      [[130, 380, 40], [480, 400, 26], [700, 372, 34], [300, 318, 16]].forEach(([x, y, r]) => { p += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .35}" fill="#8b879e"/><ellipse cx="${x}" cy="${y - 3}" rx="${r * .8}" ry="${r * .25}" fill="#7a7690"/>`; });
      p += `<path d="M340 300h120l-14-40h-92z" fill="#e2b04a"/><path d="M400 300h60l-14-40h-46z" fill="#b8892c"/><rect x="364" y="220" width="72" height="40" fill="#d9d9e2"/><rect x="400" y="220" width="36" height="40" fill="#a8a8b8"/><path d="M350 300 320 344M450 300 480 344" stroke="#d9d9e2" stroke-width="6"/><circle cx="388" cy="238" r="8" fill="#2a2a44"/>`;
      p += `<rect x="530" y="250" width="4" height="80" fill="#ddd"/><rect x="534" y="252" width="46" height="28" fill="#fff"/><rect x="534" y="252" width="20" height="14" fill="#3a5283"/>`;
      return { noche: true, svg: p };
    },
    'retrato': (P, a) => {
      const ini = (a.arte.ini || a.t[0]).replace(/[<>&]/g, '');
      const tonos = [['#1f5f8f', '#9cc7e8'], ['#7a2f3b', '#f0a6a0'], ['#2f5d3a', '#a9d69a'], ['#5a3d7a', '#c9b2ea'], ['#7a4a12', '#f2c58a'], ['#1d4d52', '#8fd3cf']];
      const [fo, bu] = tonos[[...a.id].reduce((s, c) => s + c.charCodeAt(0), 0) % tonos.length];
      let p = `<circle cx="400" cy="210" r="168" fill="${P.luz}" opacity=".25"/><circle cx="400" cy="210" r="140" fill="#e9c46a"/><circle cx="400" cy="210" r="126" fill="${fo}"/>`;
      p += `<clipPath id="rc${n}"><circle cx="400" cy="210" r="124"/></clipPath><g clip-path="url(#rc${n})"><circle cx="400" cy="185" r="48" fill="${bu}"/><path d="M300 350C300 270 350 240 400 240S500 270 500 350Z" fill="${bu}"/><path d="M400 137a48 48 0 0 1 0 96z" fill="${P.g2}" opacity=".35"/><path d="M400 240c50 0 100 30 100 110H400z" fill="${P.g2}" opacity=".35"/></g>`;
      for (let i = 0; i < 9; i++) { const ang = (200 + i * 14) * Math.PI / 180; const x = 400 + Math.cos(ang) * 156, y = 210 + Math.sin(ang) * 156; p += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="13" ry="6" transform="rotate(${200 + i * 14 + 60} ${x.toFixed(1)} ${y.toFixed(1)})" fill="#6f9e4a"/>`; const x2 = 800 - x; p += `<ellipse cx="${x2.toFixed(1)}" cy="${y.toFixed(1)}" rx="13" ry="6" transform="rotate(${-(200 + i * 14 + 60)} ${x2.toFixed(1)} ${y.toFixed(1)})" fill="#6f9e4a"/>`; }
      p += `<path d="M270 380h260l-20 24 20 24H270l20-24z" fill="#b5472f"/><text x="400" y="413" text-anchor="middle" font-family="DM Serif Display,Georgia,serif" font-size="28" fill="#fff">${ini}</text>`;
      return p;
    },
    'planetas': () => {
      let p = `<circle cx="-40" cy="225" r="190" fill="#ffb347"/><circle cx="-40" cy="225" r="150" fill="#ffd27a"/>`;
      const orb = [[230, 60, '#c9c2b8', 8], [300, 100, '#e8b36a', 13], [380, 150, '#4c8fd6', 14], [460, 200, '#d0603e', 11], [590, 280, '#d9a46e', 34], [720, 360, '#e7cf94', 26]];
      orb.forEach(([rx, ry], i) => { p += `<ellipse cx="-40" cy="225" rx="${rx + 60}" ry="${ry + 60}" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="1.5"/>`; });
      [[210, 140, '#c9c2b8', 8], [290, 300, '#e8b36a', 13], [380, 110, '#4c8fd6', 15], [455, 330, '#d0603e', 11], [580, 160, '#d9a46e', 38], [720, 320, '#e7cf94', 28]].forEach(([x, y, c, r], i) => {
        p += `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x} ${y - r}a${r} ${r} 0 0 1 0 ${2 * r}a${r * .6} ${r} 0 0 0 0-${2 * r}z" fill="#000" opacity=".28"/>`;
        if (i === 4) p += `<path d="M${x - 46} ${y + 6}l92 -12" stroke="#a88552" stroke-width="2"/>`;
        if (i === 5) p += `<ellipse cx="${x}" cy="${y}" rx="${r * 1.9}" ry="${r * .5}" fill="none" stroke="#f3e2b6" stroke-width="6" transform="rotate(-14 ${x} ${y})"/>`;
      });
      return { noche: true, svg: p };
    },
    'rayo': P => {
      let p = '';
      [[200, 90, 70], [280, 70, 80], [370, 95, 70], [470, 80, 90], [560, 100, 70]].forEach(([x, y, r]) => p += `<circle cx="${x}" cy="${y}" r="${r}" fill="#2b3a4a"/>`);
      p += `<path d="M410 140 350 255h48l-38 110 110-150h-54l40-75z" fill="#ffe066"/><path d="M410 140 350 255h48l-38 110 110-150h-54l40-75z" fill="none" stroke="#fff6c2" stroke-width="4" opacity=".6"/>`;
      p += `<path d="M0 360V320h60v-40h50v60h40v-70h70v80h50v-30h60v40h300v-60h60v40h50v-30h60v70z" fill="${P.g2}"/>`;
      for (let i = 0; i < 18; i++) p += `<rect x="${20 + i * 44}" y="${300 + (i % 3) * 14}" width="10" height="10" fill="#ffd36b" opacity="${i % 2 ? .9 : .5}"/>`;
      return p + `<path d="M0 360h800v90H0z" fill="${P.g}"/>`;
    },
    'sol-panel': P => {
      let p = `<circle cx="640" cy="100" r="60" fill="#ffd34d"/>`;
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; p += `<path d="M${(640 + Math.cos(a) * 74).toFixed(1)} ${(100 + Math.sin(a) * 74).toFixed(1)}L${(640 + Math.cos(a) * 100).toFixed(1)} ${(100 + Math.sin(a) * 100).toFixed(1)}" stroke="#ffd34d" stroke-width="6" stroke-linecap="round"/>`; }
      p += cerros({far: '#9fc6e6'}) + `<path d="M0 330C220 310 520 344 800 320V450H0Z" fill="#6aa84f"/>`;
      [[90, 250], [330, 262]].forEach(([x, y]) => {
        p += `<path d="M${x} ${y + 90}l10 40M${x + 200} ${y + 70}l0 60" stroke="#55606e" stroke-width="7"/>`;
        p += `<path d="M${x} ${y + 90}L${x + 60} ${y}H${x + 260}L${x + 200} ${y + 90}Z" fill="#1d3f73"/>`;
        for (let i = 1; i < 6; i++) p += `<path d="M${x + i * 40} ${y + 90}L${x + 60 + i * 40} ${y}" stroke="#7fa6dd" stroke-width="1.5"/>`;
        for (let j = 1; j < 3; j++) p += `<path d="M${x + j * 20} ${y + 90 - j * 30}H${x + 200 + j * 20}" stroke="#7fa6dd" stroke-width="1.5"/>`;
        p += `<path d="M${x + 60} ${y}H${x + 260}l-6 9H${x + 54}z" fill="#bcd3f2" opacity=".6"/>`;
      });
      return p;
    },
    'corazon': P => {
      let p = `<path d="M400 360C300 290 220 230 220 160c0-50 40-86 88-86 40 0 70 24 92 56 22-32 52-56 92-56 48 0 88 36 88 86 0 70-80 130-180 200z" fill="#d6324a"/>`;
      p += `<path d="M400 360C460 318 580 240 580 160c0-50-40-86-88-86-40 0-70 24-92 56z" fill="#a8223a"/><path d="M262 130c10-30 40-42 66-36" stroke="#ff9aa8" stroke-width="12" fill="none" stroke-linecap="round"/>`;
      p += `<path d="M0 260H230l22-50 30 110 34-170 30 150 20-40h434" stroke="${P.luz}" stroke-width="5" fill="none" stroke-linejoin="round" opacity=".9"/>`;
      return p;
    },
    'adn': P => {
      let a = '', b = '', r = '';
      const col = ['#ff6a4d', '#ffd34d', '#4cc3a5', '#6fa8ff'];
      for (let x = 60; x <= 740; x += 6) { const y1 = 225 + Math.sin(x / 55) * 110, y2 = 225 - Math.sin(x / 55) * 110; a += (x === 60 ? 'M' : 'L') + x + ' ' + y1.toFixed(1); b += (x === 60 ? 'M' : 'L') + x + ' ' + y2.toFixed(1); if (x % 30 === 0) r += `<path d="M${x} ${y1.toFixed(1)}V${y2.toFixed(1)}" stroke="${col[(x / 30) % 4]}" stroke-width="7" stroke-linecap="round" opacity=".85"/>`; }
      return r + `<path d="${a}" stroke="${P.luz}" stroke-width="12" fill="none"/><path d="${b}" stroke="#4cc3a5" stroke-width="12" fill="none"/>`;
    },
    'selva': P => {
      let p = `<circle cx="660" cy="80" r="40" fill="${P.sol}"/>`;
      const capas = [[['#b9df9f', .9], 250], [['#7fbf5e', 1.3], 300], [['#3f8a2b', 1.8], 360], [['#2a6420', 2.4], 430]];
      capas.forEach(([[c, s], y], k) => { for (let i = -1; i < 9; i++) p += arbol(i * 100 + (k % 2) * 50, y, s, c, '#3c2a18'); });
      p += `<path d="M330 450C370 400 330 380 380 350S460 330 440 300" stroke="#6ec3e0" stroke-width="26" fill="none" opacity=".8"/>`;
      return p;
    },
    'arrecife': () => {
      let p = `<rect width="800" height="450" fill="url(#ag${n})"/>`;
      for (let i = 0; i < 4; i++) p += `<path d="M${120 + i * 170} 0h50l${-60 + i * 10} 450h-30z" fill="#fff" opacity=".07"/>`;
      p += `<path d="M0 380C200 360 480 395 800 370V450H0Z" fill="#e7d2a1"/>`;
      p += `<path d="M120 380c-20-60 10-90-10-140M120 320c30-20 40-50 36-80M110 300c-40-14-50-40-50-70" stroke="#ff7b6b" stroke-width="14" fill="none" stroke-linecap="round"/>`;
      p += `<path d="M620 385c0-70 30-90 20-150M640 300c30-10 50-40 50-70M630 330c-30-10-50-30-56-60" stroke="#f2a04c" stroke-width="14" fill="none" stroke-linecap="round"/>`;
      [[300, 375, 40, '#c76bd1'], [360, 385, 28, '#ff9fb1'], [500, 378, 36, '#6fd1b0'], [720, 380, 30, '#ffcf5a']].forEach(([x, y, r, c]) => p += `<path d="M${x - r} ${y}a${r} ${r} 0 0 1 ${2 * r} 0z" fill="${c}"/>`);
      [[260, 170, 1, '#ffcf5a'], [420, 120, -1, '#ff7b6b'], [520, 220, 1, '#ffffff'], [340, 260, -1, '#6fd1b0'], [600, 150, -1, '#ffcf5a']].forEach(([x, y, d, c]) => p += `<ellipse cx="${x}" cy="${y}" rx="28" ry="14" fill="${c}"/><path d="M${x - d * 26} ${y}l${-d * 22} -14v28z" fill="${c}"/><circle cx="${x + d * 14}" cy="${y - 3}" r="3" fill="#123"/>`);
      p += `<path d="M90 90c40-10 90-6 120 10-30 14-80 18-120 4z" fill="#3e6f8f" opacity=".7"/>`;
      return { defs: `<linearGradient id="ag${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#36b1d6"/><stop offset="1" stop-color="#0d4f78"/></linearGradient>`, svg: p, sinCielo: true };
    },
    'volcan': P => {
      let p = '';
      [[420, 90, 44], [470, 60, 54], [530, 80, 40], [380, 60, 34]].forEach(([x, y, r]) => p += `<circle cx="${x}" cy="${y}" r="${r}" fill="#6d6670" opacity=".85"/>`);
      p += cerros(P) + `<path d="M150 360 360 140h90l200 220z" fill="#5a4a46"/><path d="M405 140h45l200 220H470z" fill="#43363a"/><ellipse cx="405" cy="140" rx="45" ry="10" fill="#ff7a2e"/>`;
      p += `<path d="M380 142c-10 60-50 100-60 200M420 142c10 50 0 110 30 200" stroke="#ff7a2e" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M380 142c-10 60-50 100-60 200" stroke="#ffd166" stroke-width="4" fill="none"/>`;
      return p + suelo(P, 362);
    },
    'ave': P => {
      let p = `<path d="M60 330C240 300 420 320 760 300" stroke="#5a3a22" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M640 305c20-30 60-40 90-30" stroke="#5a3a22" stroke-width="10" fill="none"/>`;
      p += arbol(110, 420, 2.2, '#2f6b23', '#3c2a18').replace(/<rect[^>]*>/, '');
      p += `<path d="M380 320 300 450h40l70-120z" fill="#c22a28"/><path d="M400 320 360 450h30l40-120z" fill="#2d62c4"/>`;
      p += `<ellipse cx="420" cy="230" rx="62" ry="100" fill="#d8322f"/><path d="M380 180c-30 60-20 140 30 160 30-40 40-120 20-170z" fill="#ffcc2e"/><path d="M372 240c-10 50 0 90 40 100 10-30 14-60 6-96z" fill="#2d62c4"/>`;
      p += `<circle cx="440" cy="140" r="42" fill="#e23a34"/><path d="M452 120c22 0 34 16 34 30-18-6-30-4-38 6z" fill="#f4efe6"/><circle cx="462" cy="134" r="6" fill="#222"/><path d="M478 140c26 6 30 34 14 50-6-14-10-24-22-30z" fill="#f1ece0"/><path d="M478 162c10 14 8 26 0 34" stroke="#222" stroke-width="7" fill="none" stroke-linecap="round"/>`;
      p += `<path d="M400 320c-6 6-8 12-6 18M440 322c6 6 8 12 6 18" stroke="#444" stroke-width="7" stroke-linecap="round"/>`;
      return p;
    },
    'imprenta': P => {
      let p = `<path d="M150 160C250 130 330 140 400 170V380C330 350 250 345 150 370Z" fill="#fbf7ef"/><path d="M650 160C550 130 470 140 400 170V380C470 350 550 345 650 370Z" fill="#efe7d6"/><path d="M400 170V380" stroke="#c9bea6" stroke-width="3"/>`;
      for (let i = 0; i < 8; i++) { p += `<path d="M180 ${190 + i * 20}C250 ${178 + i * 20} 320 ${182 + i * 20} 380 ${198 + i * 20}" stroke="#6b5a48" stroke-width="5" opacity=".45" fill="none"/><path d="M420 ${198 + i * 20}C480 ${182 + i * 20} 550 ${178 + i * 20} 620 ${190 + i * 20}" stroke="#6b5a48" stroke-width="5" opacity=".45" fill="none"/>`; }
      'MIRADOR'.split('').forEach((l, i) => { const x = 150 + i * 72; p += `<rect x="${x}" y="60" width="54" height="64" rx="4" fill="#8a8f98"/><rect x="${x}" y="60" width="54" height="10" rx="3" fill="#b5bac3"/><text x="${x + 27}" y="110" text-anchor="middle" font-family="DM Serif Display,Georgia,serif" font-size="38" fill="#2d3d63">${l}</text>`; });
      return p + `<path d="M0 400H800V450H0Z" fill="${P.g}"/>`;
    },
    'red': P => {
      let p = `<circle cx="400" cy="225" r="150" fill="#1f4f8f"/><circle cx="400" cy="225" r="150" fill="none" stroke="#9fc1ff" stroke-width="2"/>`;
      [40, 85, 125].forEach(r => p += `<ellipse cx="400" cy="225" rx="${r}" ry="150" fill="none" stroke="#9fc1ff" stroke-opacity=".5"/>`);
      [-90, -45, 0, 45, 90].forEach(d => { const y = 225 + d * 1.5, w = Math.sqrt(150 ** 2 - (d * 1.5) ** 2); p += `<path d="M${(400 - w).toFixed(0)} ${y}H${(400 + w).toFixed(0)}" stroke="#9fc1ff" stroke-opacity=".5"/>`; });
      const nodos = [[120, 120], [190, 330], [640, 90], [700, 300], [560, 400], [260, 60], [90, 250], [730, 190]];
      nodos.forEach(([x, y], i) => { const [x2, y2] = nodos[(i + 3) % nodos.length]; p += `<path d="M${x} ${y}Q400 225 ${x2} ${y2}" stroke="#ff6a4d" stroke-width="2.5" fill="none" opacity=".75"/>`; });
      nodos.forEach(([x, y]) => p += `<circle cx="${x}" cy="${y}" r="13" fill="#ff6a4d"/><circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`);
      return p;
    },
    'telefono': P => `<path d="M0 360H800V450H0Z" fill="${P.g}"/>
      <ellipse cx="400" cy="362" rx="230" ry="20" fill="#000" opacity=".2"/>
      <path d="M220 360 270 200H530L580 360Z" fill="#1e2a40"/><path d="M400 200H530L580 360H400Z" fill="#141d2e"/>
      <path d="M210 170C210 110 590 110 590 170L560 200C540 180 260 180 240 200Z" fill="#2b3a57"/>
      <rect x="196" y="150" width="70" height="60" rx="20" fill="#2b3a57"/><rect x="534" y="150" width="70" height="60" rx="20" fill="#2b3a57"/>
      <circle cx="400" cy="285" r="62" fill="#e8e2d6"/><circle cx="400" cy="285" r="22" fill="#b5472f"/>
      ${Array.from({length: 10}, (_, i) => { const a = (i * 30 - 60) * Math.PI / 180; return `<circle cx="${(400 + Math.cos(a) * 44).toFixed(1)}" cy="${(285 + Math.sin(a) * 44).toFixed(1)}" r="9" fill="#1e2a40"/>`; }).join('')}
      <path d="M580 330C680 330 690 420 760 420" stroke="#1e2a40" stroke-width="6" fill="none"/>`,
    'cadejo': P => {
      let p = `<circle cx="620" cy="100" r="58" fill="#fdf3cf"/><circle cx="600" cy="86" r="9" fill="#e8dcae"/><circle cx="636" cy="118" r="12" fill="#e8dcae"/>` + estrellas(40, 3) + cerros(P);
      p += `<path d="M0 360C200 340 520 370 800 350V450H0Z" fill="${P.g}"/><path d="M330 450C380 400 430 380 470 356H520C500 380 470 410 470 450Z" fill="#3a3158"/>`;
      p += `<g fill="#05040d"><ellipse cx="300" cy="300" rx="110" ry="44"/><rect x="210" y="320" width="20" height="60" rx="8"/><rect x="250" y="320" width="20" height="62" rx="8"/><rect x="340" y="320" width="20" height="60" rx="8"/><rect x="376" y="318" width="20" height="62" rx="8"/><path d="M380 286c40-40 70-50 100-46 10 30-10 60-50 66z"/><path d="M430 246 448 206 460 250z"/><path d="M455 244 478 212 480 254z"/><path d="M196 288c-40-10-60-40-70-70 20 20 50 30 76 40z"/></g>`;
      p += `<circle cx="458" cy="262" r="8" fill="#ff3b2f"/><circle cx="458" cy="262" r="18" fill="#ff3b2f" opacity=".3"/><circle cx="474" cy="264" r="6" fill="#ff3b2f"/>`;
      p += `<g fill="#e9e6ff" opacity=".28"><ellipse cx="640" cy="320" rx="60" ry="22"/><path d="M690 306c20-20 36-24 50-22 4 16-6 30-26 32z"/><rect x="600" y="330" width="10" height="34"/><rect x="664" y="330" width="10" height="34"/></g>`;
      return p;
    },
    'rio-noche': P => {
      let p = `<circle cx="150" cy="90" r="40" fill="#fdf3cf"/>` + estrellas(36, 11) + cerros(P) + `<path d="M0 330C220 310 520 340 800 320V450H0Z" fill="${P.g}"/>`;
      p += `<path d="M800 340C600 350 520 380 420 380S180 420 0 430V450H800Z" fill="#2c4b7a"/><path d="M150 430C260 410 360 392 460 386" stroke="#fdf3cf" stroke-width="5" opacity=".5" stroke-dasharray="30 18"/>`;
      p += `<path d="M560 365 600 250 640 365Z" fill="#f3efff"/><path d="M600 250 640 365H612Z" fill="#cfc6ea"/><circle cx="600" cy="232" r="20" fill="#f3efff"/><path d="M582 228c-6 40 0 80 10 110 6-40 8-80 8-104z" fill="#1a1230"/><path d="M618 228c6 40 2 80-8 110-4-40-4-80-6-104z" fill="#1a1230"/>`;
      p += arbol(90, 340, 1.8, '#1e1838', '#0d0a1c') + arbol(720, 330, 2.2, '#1e1838', '#0d0a1c');
      return p;
    },
    'luna-lamento': P => {
      let p = `<circle cx="400" cy="170" r="120" fill="#e8ecff"/><circle cx="360" cy="140" r="16" fill="#d2d7f0"/><circle cx="440" cy="200" r="22" fill="#d2d7f0"/>` + estrellas(30, 21);
      p += `<path d="M0 300H800V450H0Z" fill="#1d2a55"/><path d="M330 310H470L450 330H350ZM350 350H450L440 362H360Z" fill="#e8ecff" opacity=".4"/>`;
      p += `<path d="M380 300 404 200 428 300Z" fill="#f5f2ff"/><circle cx="404" cy="190" r="15" fill="#f5f2ff"/><path d="M386 186c-4 30 4 70 18 110 14-40 22-80 18-110-8-18-28-18-36 0z" fill="#f5f2ff" opacity=".7"/>`;
      for (let i = 0; i < 14; i++) p += `<path d="M${30 + i * 18} 450C${34 + i * 18} 380 ${28 + i * 18} 340 ${36 + i * 18} ${300 + (i % 4) * 10}" stroke="#0b1026" stroke-width="6" fill="none"/><path d="M${560 + i * 18} 450C${564 + i * 18} 390 ${558 + i * 18} 350 ${566 + i * 18} ${310 + (i % 3) * 12}" stroke="#0b1026" stroke-width="6" fill="none"/>`;
      return p;
    },
    'lluvia-peces': P => {
      let p = '';
      for (let i = 0; i < 40; i++) p += `<path d="M${(i * 23) % 800} ${80 + (i * 37) % 200}l-12 30" stroke="#a9c4e6" stroke-width="3" opacity=".6"/>`;
      [[150, 70, 70], [240, 50, 80], [340, 70, 70], [450, 40, 90], [560, 70, 80], [670, 50, 80]].forEach(([x, y, r]) => p += `<circle cx="${x}" cy="${y}" r="${r}" fill="#4c4f6e"/>`);
      [[200, 200, 20], [330, 250, -30], [460, 180, 40], [590, 240, -20], [280, 310, 60], [520, 300, 10], [660, 170, -50]].forEach(([x, y, r]) => p += `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="22" ry="9" fill="#c9d8e8"/><path d="M${x - 20} ${y}l-14-9v18z" fill="#c9d8e8"/><circle cx="${x + 12}" cy="${y - 2}" r="2.5" fill="#123"/></g>`);
      p += cerros({far: '#6b7d9c'}) + `<path d="M0 350C220 330 520 360 800 340V450H0Z" fill="#4f7a3a"/>`;
      p += `<path d="M90 350v-40l40-30 40 30v40z" fill="#e8dcc6"/><path d="M80 312l50-40 50 40" stroke="#9c5038" stroke-width="10" fill="none"/><path d="M640 350v-36l34-26 34 26v36z" fill="#e8dcc6"/><path d="M632 316l42-34 42 34" stroke="#9c5038" stroke-width="10" fill="none"/>`;
      return {svg: p, cielo: ['#5d6a8a', '#9aabc6']};
    },
    'carrera': P => {
      let p = `<circle cx="680" cy="80" r="38" fill="#fff3c4"/>` + cerros({far: '#e3c7e6'}) + `<path d="M0 330C220 310 520 340 800 320V450H0Z" fill="#7fb35a"/><path d="M60 450C200 390 500 380 800 370" stroke="#e2c38a" stroke-width="40" fill="none"/>`;
      p += arbol(180, 340, 2.2, '#3f8a2b', '#5a3a22');
      p += `<ellipse cx="220" cy="350" rx="44" ry="20" fill="#b49a7e"/><ellipse cx="260" cy="340" rx="18" ry="14" fill="#b49a7e"/><path d="M262 330c-30-10-40-20-44-30 16 4 36 12 48 26z" fill="#a08566"/><path d="M270 330c-20-14-24-26-24-36 14 8 26 18 30 34z" fill="#c2aa8e"/><path d="M268 340h8" stroke="#333" stroke-width="3"/><text x="290" y="310" font-family="DM Serif Display,Georgia,serif" font-size="26" fill="#fff">z z</text>`;
      p += `<path d="M520 400a50 34 0 0 1 100 0z" fill="#4f6b3a"/><path d="M540 386h60M532 398h76M570 366v34" stroke="#6f8f52" stroke-width="4"/><ellipse cx="634" cy="396" rx="16" ry="10" fill="#8fae6a"/><circle cx="640" cy="393" r="2.5" fill="#222"/><rect x="530" y="398" width="12" height="12" fill="#8fae6a"/><rect x="598" y="398" width="12" height="12" fill="#8fae6a"/>`;
      p += `<rect x="700" y="260" width="6" height="130" fill="#eee"/><rect x="706" y="262" width="60" height="38" fill="#fff"/><rect x="706" y="262" width="15" height="13" fill="#222"/><rect x="736" y="262" width="15" height="13" fill="#222"/><rect x="721" y="275" width="15" height="13" fill="#222"/><rect x="751" y="275" width="15" height="13" fill="#222"/><rect x="706" y="288" width="15" height="12" fill="#222"/><rect x="736" y="288" width="15" height="12" fill="#222"/>`;
      return {svg: p, cielo: ['#cfe7f7', '#f6d6e6']};
    },
    'hormiga': P => {
      let p = `<path d="M0 360C220 340 520 370 800 350V450H0Z" fill="#a8783e"/><path d="M80 200C300 120 560 140 760 230C560 300 300 300 80 200Z" fill="#5fa645"/><path d="M80 200C300 200 560 210 760 230" stroke="#3f7a2c" stroke-width="5" fill="none"/>`;
      p += `<g fill="#2a1a12"><circle cx="300" cy="196" r="16"/><circle cx="330" cy="194" r="12"/><ellipse cx="266" cy="198" rx="24" ry="17"/><path d="M336 186l14-22M340 188l20-16" stroke="#2a1a12" stroke-width="3"/><path d="M290 206l-10 20M300 208l0 22M312 206l10 20M290 186l-10-18M300 184l0-20M312 186l10-18" stroke="#2a1a12" stroke-width="3"/></g><ellipse cx="352" cy="166" rx="12" ry="8" fill="#f0d27a"/>`;
      p += `<g><ellipse cx="560" cy="110" rx="40" ry="16" fill="#6b5a3a"/><ellipse cx="560" cy="96" rx="58" ry="20" fill="#d7f0ff" opacity=".7"/><circle cx="604" cy="110" r="12" fill="#6b5a3a"/></g>`;
      p += `<path d="M650 70v-30l20-6v30" stroke="#fff" stroke-width="4" fill="none"/><circle cx="646" cy="72" r="6" fill="#fff"/><circle cx="666" cy="66" r="6" fill="#fff"/><path d="M700 100v-24" stroke="#fff" stroke-width="4"/><circle cx="696" cy="102" r="6" fill="#fff"/>`;
      return {svg: p, cielo: ['#ffd98f', '#f29c5a']};
    },
    'tambor': P => {
      let p = `<circle cx="160" cy="120" r="54" fill="#fff1c1"/><path d="M0 250C200 240 600 260 800 246V330H0Z" fill="#2f9fb5"/><path d="M0 268C200 260 600 276 800 266" stroke="#bfeaf2" stroke-width="3" opacity=".7" fill="none"/><path d="M0 320C260 300 520 330 800 306V450H0Z" fill="#f1d9a6"/>`;
      p += `<path d="M640 330C630 240 650 160 690 100" stroke="#7a5230" stroke-width="16" fill="none"/>`;
      [[-60, '#3f8a2b'], [-20, '#4f9e36'], [20, '#3f8a2b'], [60, '#4f9e36'], [120, '#3f8a2b'], [170, '#4f9e36']].forEach(([a, c]) => p += `<path d="M690 100q${Math.cos(a * Math.PI / 180) * 60} ${Math.sin(a * Math.PI / 180) * 60 - 20} ${Math.cos(a * Math.PI / 180) * 110} ${Math.sin(a * Math.PI / 180) * 110 + 30}" stroke="${c}" stroke-width="14" fill="none" stroke-linecap="round"/>`);
      [[300, 290, 70, 120], [430, 310, 56, 100]].forEach(([x, y, r, h]) => { p += `<path d="M${x - r} ${y}v${h}a${r} ${r * .3} 0 0 0 ${2 * r} 0v-${h}z" fill="#9c5a2e"/><path d="M${x} ${y}v${h + r * .3}a${r} ${r * .3} 0 0 0 ${r}-${r * .3}v-${h}z" fill="#7a4220"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .3}" fill="#f3e1bf"/>`; for (let i = 0; i < 6; i++) p += `<path d="M${x - r + i * r / 3} ${y + 8}l${r / 6} ${h - 10}" stroke="#e8c27a" stroke-width="3"/>`; });
      return p;
    },
    'marco': P => {
      let p = `<rect x="200" y="40" width="400" height="370" fill="#b8860b"/><rect x="214" y="54" width="372" height="342" fill="#e0b44c"/><rect x="232" y="72" width="336" height="306" fill="#8c6a14"/>`;
      p += `<clipPath id="mc${n}"><rect x="240" y="80" width="320" height="290"/></clipPath><g clip-path="url(#mc${n})"><rect x="240" y="80" width="320" height="290" fill="#a9b9a4"/><path d="M240 210C300 170 360 200 400 180S500 150 560 200V370H240Z" fill="#7f8f6e"/><path d="M240 260C320 240 420 270 560 240V370H240Z" fill="#5d6b48"/><path d="M300 370C340 320 380 300 360 270S420 230 440 210" stroke="#c9b98a" stroke-width="8" fill="none"/><path d="M240 300C300 290 380 310 560 296V370H240Z" fill="#3f4a32" opacity=".7"/></g>`;
      [[200, 40], [600, 40], [200, 410], [600, 410]].forEach(([x, y]) => p += `<circle cx="${x}" cy="${y}" r="16" fill="#e0b44c"/>`);
      return p + `<rect x="0" y="420" width="800" height="30" fill="${P.g}"/>`;
    }
  };

  window.MIRADOR_ARTE = function (a, cls) {
    n++;
    const tema = a.cat;
    let P = PAL[tema] || PAL.historia;
    let cuerpo = '', defs = '', cielo = null, sinCielo = false, noche = false;
    if (a.arte && a.arte.pais) {
      const d = (window.MIRADOR_MAPA && MIRADOR_MAPA.siluetas[a.arte.pais]) || '';
      let red = '';
      for (let x = 0; x <= 800; x += 50) red += `<path d="M${x} 0V450" stroke="#fff" stroke-opacity=".18"/>`;
      for (let y = 25; y <= 450; y += 50) red += `<path d="M0 ${y}H800" stroke="#fff" stroke-opacity=".18"/>`;
      cuerpo = red + `<g transform="translate(330 25) scale(1)"><path d="${d}" fill="#0f3d61" opacity=".35" transform="translate(10 12)"/><path d="${d}" fill="${P.luz}" stroke="#0f3d61" stroke-width="2.5" stroke-linejoin="round"/></g><circle cx="140" cy="120" r="60" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/><path d="M140 70v100M90 120h100" stroke="#fff" stroke-width="2" opacity=".6"/><path d="M140 72l8 22h-16z" fill="#ff6a4d"/>`;
    } else {
      const m = a.arte && a.arte.m, f = M[m] || (window.MIRADOR_MOTIVOS || {})[m] || M.planetas;
      const r = f(P, a);
      if (typeof r === 'string') cuerpo = r; else { cuerpo = r.svg; defs = r.defs || ''; cielo = r.cielo; sinCielo = r.sinCielo; noche = r.noche; }
    }
    if (noche) P = NOCHE;
    const [c1, c2] = cielo || [P.s1, P.s2];
    const fondo = sinCielo ? '' : `<rect width="800" height="450" fill="url(#cg${n})"/>` + (noche ? estrellas(60, n) : '');
    return `<svg class="${cls || 'arte'}" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustración: ${a.t.replace(/[<>&"]/g, '')}"><defs><linearGradient id="cg${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>${defs}</defs>${fondo}${cuerpo}</svg>`;
  };
}
