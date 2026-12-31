/* Mirador · ilustraciones originales en SVG: el cosmos y la exploración espacial.
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const {estrellas} = window.MIRADOR_ARTE_H;
  let k = 0;
  const id = p => `${p}${++k}x${Math.floor(Math.random() * 1e6)}`;
  const f = n => n.toFixed(1);
  Object.assign(window.MIRADOR_MOTIVOS = window.MIRADOR_MOTIVOS || {}, {
    'biblioteca': () => {
      let p = `<rect y="330" width="800" height="120" fill="#c9a774"/><path d="M0 330H800" stroke="#8a6a3e" stroke-width="4"/>`;
      p += `<path d="M120 150L400 70 680 150Z" fill="#e9dcc0" stroke="#8a6a3e" stroke-width="4"/><rect x="120" y="150" width="560" height="22" fill="#d9c9a5"/>`;
      for (let i = 0; i < 7; i++) { const x = 150 + i * 80; p += `<rect x="${x}" y="172" width="34" height="150" fill="#f1e6cc"/><rect x="${x - 6}" y="318" width="46" height="12" fill="#d9c9a5"/><path d="M${x + 9} 176V318M${x + 17} 176V318M${x + 25} 176V318" stroke="#d6c39b" stroke-width="2"/>`; }
      for (let i = 0; i < 9; i++) { const x = 60 + i * 84, y = 372 + (i % 2) * 22; p += `<g transform="rotate(${-8 + i * 3} ${x} ${y})"><rect x="${x - 22}" y="${y - 8}" width="44" height="16" rx="8" fill="#f6edd6" stroke="#a88a5a" stroke-width="2"/><circle cx="${x - 22}" cy="${y}" r="8" fill="#e2d1aa" stroke="#a88a5a" stroke-width="2"/></g>`; }
      p += `<circle cx="660" cy="80" r="30" fill="#fff4cf"/><path d="M60 250l20-60 20 60z" fill="#e9dcc0"/><rect x="74" y="250" width="12" height="80" fill="#e9dcc0"/><circle cx="80" cy="186" r="9" fill="#ffcf5a"/>`;
      return {svg: p, cielo: ['#3d6c9e', '#f0c98c']};
    },
    'orbitas': () => {
      let p = estrellas(80, 21);
      p += `<circle cx="250" cy="225" r="34" fill="#ffd36b"/><circle cx="250" cy="225" r="58" fill="#ffd36b" opacity=".2"/>`;
      const el = [[150, 80], [230, 120], [330, 170]];
      el.forEach(([a, b], i) => { const c = Math.sqrt(a * a - b * b) * .6; p += `<ellipse cx="${f(250 + c)}" cy="225" rx="${a}" ry="${b}" fill="none" stroke="#b9c6ff" stroke-width="2" opacity="${.8 - i * .15}"/>`; });
      const a = 330, b = 170, c = Math.sqrt(a * a - b * b) * .6, cx = 250 + c;
      for (let s = 0; s < 2; s++) { const t0 = s ? 2.6 : -.35, t1 = s ? 3.3 : .35; let d = `M250 225`; for (let t = t0; t <= t1 + 1e-6; t += .05) d += `L${f(cx + Math.cos(t) * a)} ${f(225 + Math.sin(t) * b)}`; p += `<path d="${d}Z" fill="#7f8cff" opacity=".35"/>`; }
      p += `<circle cx="${f(cx + a)}" cy="225" r="12" fill="#e2643c"/><circle cx="${f(250 + Math.sqrt(150 * 150 - 80 * 80) * .6)}" cy="145" r="8" fill="#8fd0ff"/>`;
      return {svg: p, cielo: ['#0b1030', '#1f2a66']};
    },
    'marte': () => {
      let p = `<circle cx="640" cy="90" r="18" fill="#fff1d6" opacity=".9"/><circle cx="560" cy="60" r="5" fill="#d8c3a8"/><circle cx="700" cy="150" r="3" fill="#d8c3a8"/>`;
      p += `<path d="M0 250C140 220 260 260 400 236S640 200 800 240V450H0Z" fill="#a9532e"/><path d="M0 300C200 280 420 320 800 286V450H0Z" fill="#c4683b"/><path d="M0 360C220 340 560 380 800 350V450H0Z" fill="#d98a52"/>`;
      p += `<path d="M120 250L200 150 280 250Z" fill="#8f4325" opacity=".9"/>`;
      p += `<g transform="translate(420 300)"><rect x="0" y="0" width="120" height="40" rx="6" fill="#e9e4da" stroke="#6d6a64" stroke-width="3"/><rect x="88" y="-40" width="8" height="40" fill="#6d6a64"/><rect x="78" y="-56" width="30" height="18" rx="3" fill="#e9e4da" stroke="#6d6a64" stroke-width="3"/>`;
      for (let i = 0; i < 3; i++) p += `<circle cx="${18 + i * 42}" cy="52" r="15" fill="#3b3a37"/><circle cx="${18 + i * 42}" cy="52" r="6" fill="#9a958c"/>`;
      p += `</g>`;
      for (let i = 0; i < 14; i++) p += `<ellipse cx="${640 + (i % 5) * 18}" cy="${352 + Math.floor(i / 5) * 14}" rx="6" ry="4" fill="#3a2a22" opacity=".7"/>`;
      return {svg: p, cielo: ['#b07a5c', '#e7b98d']};
    },
    'venus': () => {
      const g = id('vn');
      let p = `<defs><radialGradient id="${g}" cx=".4" cy=".35"><stop offset="0" stop-color="#fff1c2"/><stop offset=".6" stop-color="#e6b65f"/><stop offset="1" stop-color="#a9712c"/></radialGradient></defs>`;
      p += estrellas(60, 33) + `<circle cx="400" cy="225" r="170" fill="url(#${g})"/>`;
      for (let i = 0; i < 7; i++) p += `<path d="M${245 + i * 4} ${130 + i * 32}C${330} ${110 + i * 34} ${470} ${150 + i * 30} ${556 - i * 4} ${122 + i * 34}" stroke="#fff6dc" stroke-width="${6 - (i % 3)}" fill="none" opacity=".35"/>`;
      p += `<circle cx="690" cy="90" r="40" fill="#fff6d8"/><circle cx="690" cy="90" r="70" fill="#fff6d8" opacity=".15"/>`;
      return {svg: p, cielo: ['#120a1e', '#2b1830']};
    },
    'exoplanetas': () => {
      let p = estrellas(110, 41);
      p += `<circle cx="180" cy="200" r="70" fill="#ffd9a0"/><circle cx="180" cy="200" r="110" fill="#ffb86b" opacity=".18"/>`;
      p += `<ellipse cx="180" cy="200" rx="320" ry="90" fill="none" stroke="#9fb4ff" stroke-width="1.6" opacity=".5"/><circle cx="470" cy="236" r="26" fill="#3f78c9"/><path d="M450 232c10-6 26-4 34 4" stroke="#8fd18f" stroke-width="6" fill="none"/>`;
      p += `<path d="M560 330h200" stroke="#b9c6ff" stroke-width="2"/><path d="M560 300h60v0l18 22h44l18-22h60" stroke="#ffe08a" stroke-width="3" fill="none"/>`;
      p += `<g transform="translate(640 120)"><path d="M-40 40a40 40 0 0 1 80 0" fill="none" stroke="#e8ecff" stroke-width="5"/><path d="M0 40v40M-20 80h40" stroke="#e8ecff" stroke-width="5"/><path d="M0 0v-30" stroke="#e8ecff" stroke-width="3"/><path d="M10 -40c12 8 12 24 0 32M18 -48c20 14 20 40 0 52" stroke="#ffe08a" stroke-width="2" fill="none"/></g>`;
      return {svg: p, cielo: ['#060a22', '#14204f']};
    },
    'agujero-negro': () => {
      const g = id('ag');
      let p = `<defs><radialGradient id="${g}"><stop offset=".42" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#ffb347"/><stop offset=".62" stop-color="#ff6a2a" stop-opacity=".7"/><stop offset="1" stop-color="#2a0a00" stop-opacity="0"/></radialGradient></defs>`;
      p += estrellas(90, 57) + `<ellipse cx="400" cy="235" rx="300" ry="62" fill="none" stroke="#ffcf7a" stroke-width="10" opacity=".55"/>`;
      p += `<circle cx="400" cy="225" r="150" fill="url(#${g})"/><circle cx="400" cy="225" r="70" fill="#000"/>`;
      p += `<path d="M100 235C200 300 600 300 700 235" stroke="#ffe2a0" stroke-width="5" fill="none" opacity=".75"/>`;
      return {svg: p, cielo: ['#05030c', '#15091f']};
    },
    'sonda': () => {
      let p = estrellas(120, 63);
      p += `<circle cx="680" cy="330" r="90" fill="#c9a36a"/><path d="M590 330a90 18 0 0 0 180 0" stroke="#e8d3a6" stroke-width="10" fill="none" opacity=".6"/><circle cx="120" cy="90" r="6" fill="#9fd6ff"/>`;
      p += `<g transform="translate(330 190) rotate(-12)"><path d="M0 0a70 70 0 0 0 140 0z" fill="#eef0f4" stroke="#7d8594" stroke-width="3"/><path d="M70 0v-26" stroke="#7d8594" stroke-width="4"/><rect x="45" y="6" width="50" height="34" fill="#c9cdd6" stroke="#7d8594" stroke-width="3"/><circle cx="70" cy="23" r="9" fill="#e3b85a" stroke="#9a7a2e" stroke-width="2"/>`;
      p += `<path d="M95 30L230 70M45 30L-90 70M70 40v110" stroke="#9aa2b0" stroke-width="3"/><rect x="225" y="62" width="26" height="18" fill="#9aa2b0"/><circle cx="-92" cy="72" r="10" fill="#9aa2b0"/><circle cx="70" cy="152" r="6" fill="#9aa2b0"/></g>`;
      return {svg: p, cielo: ['#02030c', '#0d1430']};
    }
  });
}
