/* Mirador · ilustraciones originales en SVG: revoluciones, epidemias y física moderna.
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const {cerros, suelo} = window.MIRADOR_ARTE_H;
  const f = n => n.toFixed(1);
  Object.assign(window.MIRADOR_MOTIVOS = window.MIRADOR_MOTIVOS || {}, {
    'bastilla': P => {
      let p = `<circle cx="640" cy="92" r="40" fill="${P.sol}"/>` + suelo(P, 360);
      [[150, 150], [300, 130], [450, 130], [600, 150]].forEach(([x, y], i) => {
        p += `<rect x="${x - 50}" y="${y}" width="100" height="${360 - y}" fill="${i % 2 ? '#a89c8a' : '#b8ad9b'}"/>`;
        for (let j = 0; j < 5; j++) p += `<rect x="${x - 50 + j * 22}" y="${y - 16}" width="14" height="16" fill="${i % 2 ? '#a89c8a' : '#b8ad9b'}"/>`;
        p += `<rect x="${x - 8}" y="${y + 40}" width="16" height="26" fill="#3a2f26"/>`;
      });
      p += `<path d="M360 360v-70a40 40 0 0 1 80 0v70z" fill="#3a2f26"/>`;
      p += `<rect x="296" y="40" width="5" height="96" fill="#3b2a12"/><rect x="301" y="44" width="30" height="54" fill="#22408f"/><rect x="331" y="44" width="30" height="54" fill="#fff"/><rect x="361" y="44" width="30" height="54" fill="#c4262e"/>`;
      for (let i = 0; i < 26; i++) { const x = 30 + i * 29 + (i * 13) % 11, h = 30 + (i * 7) % 14; p += `<path d="M${x} 450v-${h + 40}" stroke="#2c2018" stroke-width="2"/><circle cx="${x}" cy="${450 - h - 48}" r="9" fill="#2c2018"/><rect x="${x - 9}" y="${450 - h - 40}" width="18" height="${h + 40}" rx="6" fill="#2c2018"/>`; if (i % 4 === 1) p += `<path d="M${x + 6} ${450 - h - 44}l22-60" stroke="#2c2018" stroke-width="3"/>`; }
      return p;
    },
    'peste': P => {
      let p = `<circle cx="140" cy="90" r="36" fill="#f6e7c8" opacity=".85"/>` + suelo(P, 340);
      [[60, 210, 120], [200, 170, 140], [360, 190, 110], [490, 150, 150], [660, 200, 120]].forEach(([x, y, w], i) => {
        p += `<rect x="${x}" y="${y}" width="${w}" height="${340 - y}" fill="${i % 2 ? '#c9b48f' : '#b59e78'}"/><path d="M${x - 10} ${y}l${w / 2 + 10}-${50 + i * 6} ${w / 2 + 10} ${50 + i * 6}z" fill="#7a3b25"/>`;
        for (let j = 0; j < 2; j++) p += `<rect x="${x + 20 + j * (w - 60)}" y="${y + 40}" width="20" height="28" fill="#3a2a1c"/>`;
      });
      p += `<rect x="430" y="70" width="10" height="90" fill="#5e2c1b"/><rect x="415" y="90" width="40" height="10" fill="#5e2c1b"/>`;
      p += `<g transform="translate(560 250)"><path d="M-36 200 0 20 36 200Z" fill="#1d1a18"/><circle cx="0" cy="0" r="24" fill="#e9dcc0"/><path d="M14 -4 74 22 14 14Z" fill="#e9dcc0" stroke="#1d1a18" stroke-width="2"/><circle cx="6" cy="-4" r="6" fill="#1d1a18"/><path d="M-30 -18h60l-8-26h-44z" fill="#1d1a18"/><path d="M-50 -18h100" stroke="#1d1a18" stroke-width="6"/><path d="M30 60l50 120" stroke="#5e2c1b" stroke-width="5"/></g>`;
      for (let i = 0; i < 8; i++) p += `<circle cx="${80 + i * 50}" cy="${388 + (i % 3) * 14}" r="5" fill="#3a2a1c" opacity=".5"/>`;
      return {svg: p, cielo: ['#cbbfa5', '#8e7f68']};
    },
    'pinzones': P => {
      let p = `<circle cx="660" cy="96" r="40" fill="${P.sol}"/><path d="M0 300C140 220 260 250 340 300S560 250 800 300V450H0Z" fill="#6f8a5a"/><path d="M0 360C200 330 600 350 800 340V450H0Z" fill="#3f7f9c"/>`;
      p += `<path d="M120 240c40-70 80-60 110-20" fill="none" stroke="#4d3a24" stroke-width="10" stroke-linecap="round"/>`;
      const ave = (x, y, s, pico) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="34" ry="24" fill="#3d3a34"/><circle cx="26" cy="-16" r="16" fill="#3d3a34"/><path d="M38 -22 ${38 + pico} -14 38 -6Z" fill="#d1a35c"/><circle cx="30" cy="-20" r="3" fill="#fff"/><path d="M-30 0-62 14-30 12Z" fill="#2b2925"/><path d="M-6 22v20M8 22v20" stroke="#d1a35c" stroke-width="3"/></g>`;
      p += ave(170, 196, 1.2, 14) + ave(380, 250, 1, 26) + ave(560, 200, 1.1, 8);
      p += `<g fill="none" stroke="#2c2018" stroke-width="3"><path d="M380 120v-40M380 80l-60-30M380 80l60-30M320 50l-30-20M320 50l10-30M440 50l-10-30M440 50l40-16"/></g>`;
      return p;
    },
    'telescopio': () => {
      let p = `<circle cx="620" cy="110" r="70" fill="#f1ead2"/><circle cx="600" cy="96" r="10" fill="#d6ccb0"/><circle cx="640" cy="130" r="14" fill="#d6ccb0"/><circle cx="604" cy="150" r="6" fill="#d6ccb0"/>`;
      [[720, 70], [740, 120], [760, 150], [785, 110]].forEach(([x, y]) => p += `<circle cx="${x}" cy="${y}" r="4" fill="#fff8df"/>`);
      p += `<path d="M0 360C200 330 400 350 800 330V450H0Z" fill="#1b1838"/>`;
      p += `<g transform="translate(260 330) rotate(-28)"><rect x="0" y="-16" width="300" height="32" rx="4" fill="#8a5a2b"/><rect x="0" y="-16" width="300" height="8" fill="#a8743f"/><rect x="290" y="-20" width="24" height="40" rx="4" fill="#5e3a18"/><rect x="-24" y="-10" width="26" height="20" fill="#5e3a18"/></g>`;
      p += `<path d="M300 332 250 440M300 332 350 440M300 332 300 440" stroke="#3b2a12" stroke-width="6"/>`;
      p += `<g fill="none" stroke="#e8ecff" stroke-opacity=".5" stroke-width="2"><ellipse cx="160" cy="150" rx="110" ry="40"/><ellipse cx="160" cy="150" rx="60" ry="22"/></g><circle cx="160" cy="150" r="12" fill="#ffd36b"/><circle cx="270" cy="150" r="6" fill="#9ff0e0"/><circle cx="100" cy="150" r="5" fill="#f2a65a"/>`;
      return {svg: p, noche: true};
    },
    'espaciotiempo': () => {
      let p = '';
      const pozo = (x, y) => { const r = Math.hypot(x - 400, y - 250); return 130 * Math.exp(-r * r / 22000); };
      for (let j = 0; j <= 14; j++) { let d = ''; for (let i = 0; i <= 40; i++) { const x = i * 20, y = 120 + j * 22; d += `${i ? 'L' : 'M'}${x} ${f(y + pozo(x, y) * (0.4 + j / 20))}`; } p += `<path d="${d}" fill="none" stroke="#9ff0e0" stroke-opacity=".55" stroke-width="1.6"/>`; }
      for (let i = 0; i <= 40; i++) { let d = ''; for (let j = 0; j <= 14; j++) { const x = i * 20, y = 120 + j * 22; d += `${j ? 'L' : 'M'}${x} ${f(y + pozo(x, y) * (0.4 + j / 20))}`; } p += `<path d="${d}" fill="none" stroke="#9ff0e0" stroke-opacity=".35" stroke-width="1.2"/>`; }
      p += `<circle cx="400" cy="330" r="46" fill="#ffd36b"/><circle cx="400" cy="330" r="62" fill="#ffd36b" opacity=".18"/>`;
      p += `<path d="M40 90C260 90 360 250 400 250S560 110 780 70" fill="none" stroke="#fff6e0" stroke-width="3" stroke-dasharray="10 8"/><circle cx="660" cy="270" r="14" fill="#7db8e0"/>`;
      return {svg: p, noche: true};
    }
  });
}
