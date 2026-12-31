/* Mirador · ilustraciones originales en SVG: temas nuevos del inventario (tanda 5).
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const {cerros, suelo} = window.MIRADOR_ARTE_H;
  Object.assign(window.MIRADOR_MOTIVOS = window.MIRADOR_MOTIVOS || {}, {
    // Águila de dos cabezas sobre un escudo, con las columnas de Hércules a los lados
    'aguila-bicefala': P => {
      let p = `<circle cx="660" cy="96" r="34" fill="${P.sol}"/>` + cerros(P) + suelo(P, 340);
      const col = x => `<rect x="${x}" y="150" width="34" height="180" fill="#e9d6b0"/><rect x="${x - 8}" y="138" width="50" height="14" fill="#c9a870"/><rect x="${x - 8}" y="326" width="50" height="14" fill="#c9a870"/><path d="M${x - 4} 200c20 10 30 30 42 20" stroke="#b5302a" stroke-width="5" fill="none"/>`;
      p += col(150) + col(616);
      p += `<g transform="translate(400 220)"><path d="M0 -30c-40 -40 -120 -60 -170 -20 40 0 70 20 90 40 -40 0 -70 20 -80 50 40-20 90-20 120 0z" fill="#2b2b2b"/><path d="M0 -30c40 -40 120 -60 170 -20 -40 0 -70 20 -90 40 40 0 70 20 80 50 -40-20 -90-20 -120 0z" fill="#2b2b2b"/>`;
      p += `<circle cx="-34" cy="-90" r="18" fill="#2b2b2b"/><circle cx="34" cy="-90" r="18" fill="#2b2b2b"/><path d="M-52 -92l-16 6 16 4zM52 -92l16 6-16 4z" fill="#d8b04a"/><path d="M-30 -74c10 20 50 20 60 0l-10 40h-40z" fill="#2b2b2b"/>`;
      p += `<path d="M-44 -40h88v60c0 34-20 50-44 60-24-10-44-26-44-60z" fill="#b5302a" stroke="#d8b04a" stroke-width="5"/><path d="M0 -40v120M-44 10h88" stroke="#d8b04a" stroke-width="4"/>`;
      p += `<path d="M-24 -126l8 -18 8 12 8 -14 8 14 8 -12 8 18z" fill="#d8b04a" transform="translate(-10 0) scale(1)"/></g>`;
      return p;
    },
    // Columnas salomónicas retorcidas y una cúpula, con rayos de luz dorada
    'columnas-salomonicas': P => {
      let p = '';
      for (let i = 0; i < 9; i++) p += `<path d="M400 40L${180 + i * 55} 450" stroke="#fff4dc" stroke-width="18" opacity=".18"/>`;
      p += `<path d="M260 150a140 120 0 0 1 280 0z" fill="#c98f45"/><rect x="250" y="146" width="300" height="16" fill="#a8722f"/><rect x="392" y="10" width="16" height="30" fill="#a8722f"/><circle cx="400" cy="34" r="12" fill="#e7c06a"/>`;
      const sal = x => { let s = `<rect x="${x - 30}" y="160" width="60" height="14" fill="#7a4a12"/><rect x="${x - 30}" y="372" width="60" height="16" fill="#7a4a12"/>`;
        for (let y = 174; y < 372; y += 33) s += `<path d="M${x - 18} ${y}c24 6 36 14 36 33M${x + 18} ${y}c-24 6 -36 14 -36 33" stroke="#5c370c" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M${x - 18} ${y}c24 6 36 14 36 33" stroke="#e7c06a" stroke-width="6" fill="none"/>`;
        return s; };
      p += sal(200) + sal(600);
      p += `<rect x="0" y="388" width="800" height="62" fill="#7a4a12"/><rect x="0" y="388" width="800" height="6" fill="#e7c06a"/>`;
      for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; p += `<path d="M400 270L${(400 + Math.cos(a - .09) * 90).toFixed(0)} ${(270 + Math.sin(a - .09) * 90).toFixed(0)}L${(400 + Math.cos(a + .09) * 90).toFixed(0)} ${(270 + Math.sin(a + .09) * 90).toFixed(0)}z" fill="#e7c06a" opacity=".8"/>`; }
      p += `<circle cx="400" cy="270" r="34" fill="#fff4dc"/><path d="M386 270c4-14 24-14 28 0-4 10-24 10-28 0z" fill="#e7c06a"/>`;
      return p;
    },
    // San Petersburgo: aguja dorada del Almirantazgo, el río Nevá y un velero
    'san-petersburgo': P => {
      let p = `<circle cx="160" cy="110" r="32" fill="${P.sol}"/>`;
      p += `<rect x="120" y="230" width="560" height="80" fill="#e8c86a"/>`;
      for (let x = 136; x < 680; x += 24) p += `<rect x="${x}" y="248" width="10" height="40" fill="#fff1d8"/>`;
      p += `<rect x="360" y="170" width="80" height="60" fill="#e8c86a"/><path d="M372 170l28 -30 28 30z" fill="#d8b04a"/><path d="M396 140l4 -110 4 110z" fill="#d8b04a"/><path d="M400 30l14 8-14 4z" fill="#d8b04a"/>`;
      p += `<rect x="560" y="170" width="44" height="60" fill="#d9c49a"/><path d="M560 170c0-30 44-30 44 0z" fill="#4f8a6a"/>`;
      p += `<rect x="0" y="310" width="800" height="140" fill="#5f8aa8"/><path d="M0 334c120 6 240-6 400 0s280 6 400 0" stroke="#a9cbe0" stroke-width="4" fill="none" opacity=".7"/>`;
      p += `<g transform="translate(560 380)"><path d="M-70 0h140l-20 24h-100z" fill="#5e2c1b"/><path d="M-6 0V-110" stroke="#5e2c1b" stroke-width="5"/><path d="M-6 -104l60 90h-60z" fill="#fff1d8"/><path d="M-10 -96l-46 80h46z" fill="#f4ead6"/><path d="M-6 -110l20 6-20 6z" fill="#ffffff" stroke="#1f4f8f" stroke-width="2"/></g>`;
      return p;
    },
    // Flauta travesera sobre una partitura ante las terrazas de Sanssouci
    'flauta-sanssouci': P => {
      let p = `<circle cx="660" cy="90" r="34" fill="${P.sol}"/>`;
      for (let i = 0; i < 4; i++) p += `<rect x="${170 + i * 30}" y="${300 - i * 30}" width="${460 - i * 60}" height="30" fill="${i % 2 ? '#8fae5a' : '#7a9a4a'}"/>`;
      p += `<rect x="280" y="150" width="240" height="60" fill="#f1e2c4"/><path d="M370 150c0-40 60-40 60 0z" fill="#7aa0b8"/>`;
      for (let x = 296; x < 520; x += 26) p += `<rect x="${x}" y="164" width="12" height="34" rx="6" fill="#7aa0b8"/>`;
      p += suelo(P, 330);
      p += `<g transform="translate(400 380) rotate(-8)"><rect x="-220" y="-40" width="440" height="70" fill="#fff6e0" stroke="#c9a870" stroke-width="2"/>`;
      for (let y = -30; y <= 20; y += 12) p += `<path d="M-210 ${y}H210" stroke="#7a3b25" stroke-width="1.5" opacity=".6"/>`;
      [-160, -110, -40, 30, 90, 150].forEach((x, i) => { p += `<ellipse cx="${x}" cy="${-18 + (i % 3) * 12}" rx="7" ry="5" fill="#3a2418"/><path d="M${x + 6} ${-18 + (i % 3) * 12}v-26" stroke="#3a2418" stroke-width="2"/>`; });
      p += `</g><g transform="translate(400 330) rotate(-14)"><rect x="-200" y="-7" width="400" height="14" rx="7" fill="#5e2c1b"/><rect x="-200" y="-7" width="40" height="14" rx="7" fill="#d8b04a"/>`;
      for (let x = -80; x < 160; x += 36) p += `<circle cx="${x}" cy="0" r="4" fill="#d8b04a"/>`;
      p += `</g>`;
      return p;
    },
    // Barricada de adoquines, carro volcado y bandera tricolor al viento
    'barricada-1848': P => {
      let p = `<rect x="0" y="120" width="140" height="220" fill="#c9a07a"/><rect x="660" y="100" width="140" height="240" fill="#c9a07a"/>`;
      for (let y = 140; y < 320; y += 40) p += `<rect x="20" y="${y}" width="24" height="26" fill="#7a3b25"/><rect x="80" y="${y}" width="24" height="26" fill="#7a3b25"/><rect x="690" y="${y}" width="24" height="26" fill="#7a3b25"/><rect x="750" y="${y}" width="24" height="26" fill="#7a3b25"/>`;
      p += `<path d="M150 150c40-30 100-30 140 0" stroke="#d9cbb2" stroke-width="30" fill="none" opacity=".5" stroke-linecap="round"/>`;
      p += suelo(P, 340);
      let piedras = '';
      for (let r = 0; r < 4; r++) for (let x = 170 + r * 30; x < 630 - r * 30; x += 34) piedras += `<rect x="${x}" y="${330 - r * 22}" width="30" height="20" rx="4" fill="${(x + r) % 3 ? '#8b7d6b' : '#a29581'}"/>`;
      p += piedras;
      p += `<g transform="translate(520 262) rotate(18)"><rect x="-60" y="-14" width="120" height="28" fill="#6b3a24"/><circle cx="-40" cy="20" r="22" fill="none" stroke="#4a2c1c" stroke-width="7"/></g>`;
      p += `<g transform="translate(380 240)"><path d="M0 0V-200" stroke="#4a2c1c" stroke-width="7"/><path d="M0 -200c40 -10 80 10 120 0v80c-40 10 -80 -10 -120 0z" fill="#fff6e0"/><path d="M0 -200c14 -3 26 -2 40 0v80c-14 -2 -26 -3 -40 0z" fill="#1f4f8f"/><path d="M80 -198c14 2 26 1 40 -2v80c-14 3 -26 4 -40 2z" fill="#c8302c"/></g>`;
      return p;
    }
  });
}
