/* Mirador · ilustraciones originales en SVG: temas nuevos del inventario (tanda 3).
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const {cerros, suelo, estrellas, arbol} = window.MIRADOR_ARTE_H;
  Object.assign(window.MIRADOR_MOTIVOS = window.MIRADOR_MOTIVOS || {}, {
    // Montañas de Haití con la Ciudadela en la cumbre y una cadena rota
    'haiti-revolucion': P => {
      let p = `<circle cx="140" cy="120" r="40" fill="${P.sol}"/>`;
      p += `<path d="M0 300L120 230 220 270 360 190 470 240 560 210 680 260 800 220V450H0Z" fill="#4f7d4a"/><path d="M0 300C160 260 300 290 420 270S660 250 800 280V450H0Z" fill="#3c6a37"/>`;
      p += `<g transform="translate(360 190)"><path d="M-70 4l20-40h96l24 40z" fill="#8a5a3c"/><path d="M-50 -36l6-26h80l10 26z" fill="#a46c48"/><rect x="-36" y="-80" width="64" height="20" fill="#8a5a3c"/>`;
      for (let i = -44; i < 40; i += 18) p += `<rect x="${i}" y="-24" width="6" height="10" fill="#4a2c1c"/>`;
      p += `</g>` + suelo(P, 350);
      const esl = (x, y, r, rot) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .55}" transform="rotate(${rot} ${x} ${y})" fill="none" stroke="#d9cbb2" stroke-width="9"/>`;
      p += esl(250, 310, 22, -10) + esl(290, 302, 22, 20) + esl(330, 296, 22, -14) + esl(372, 300, 18, 30);
      p += esl(470, 300, 18, -30) + esl(510, 294, 22, 12) + esl(552, 304, 22, -16);
      p += `<path d="M386 286l14-12M454 288l-12-12M398 304l12 6M456 306l-12 6" stroke="#fff1d8" stroke-width="5" stroke-linecap="round"/>`;
      return p;
    },
    // Ingenio azucarero: casa de calderas, chimenea humeante y caña en primer plano
    'ingenio-azucar': P => {
      let p = `<circle cx="660" cy="80" r="38" fill="${P.sol}"/>` + cerros(P);
      p += `<path d="M300 120c-30-20-10-60 30-56 10-30 60-30 74 0 40-8 60 30 34 52" fill="#efe2cf" opacity=".85"/>`;
      p += `<rect x="340" y="140" width="40" height="160" fill="#9c5a3a"/><rect x="334" y="132" width="52" height="14" fill="#7a3b25"/>`;
      p += `<path d="M200 300v-90l120-50 120 50v90z" fill="#c98f5b"/><path d="M186 214l134-60 134 60" stroke="#7a3b25" stroke-width="12" fill="none"/>`;
      for (let x = 226; x < 420; x += 50) p += `<rect x="${x}" y="236" width="24" height="34" rx="12" fill="#5e2c1b"/>`;
      p += `<rect x="470" y="250" width="150" height="50" fill="#b97a4d"/><path d="M462 254l83-36 83 36" fill="#a0603a"/>`;
      p += suelo(P, 320);
      for (let i = 0; i < 26; i++) { const x = 10 + i * 31, h = 120 + (i * 37 % 60);
        p += `<path d="M${x} 450V${450 - h}" stroke="#6f8f3a" stroke-width="7"/>`;
        for (let k = 1; k < 5; k++) p += `<rect x="${x - 5}" y="${450 - h * k / 5}" width="10" height="3" fill="#4f6b28"/>`;
        p += `<path d="M${x} ${450 - h}q-30 -10 -44 10M${x} ${450 - h}q28 -16 46 4M${x} ${460 - h}q-20 -30 -10 -50" stroke="#7fae45" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
      return p;
    },
    // Tratado con lacre y pluma ante las torres de una ciudad: la paz de Westfalia
    'westfalia': P => {
      let p = `<circle cx="140" cy="80" r="34" fill="${P.sol}"/>`;
      const torres = [[60, 150], [150, 110], [250, 160], [560, 120], [650, 90], [740, 150]];
      torres.forEach(([x, y]) => { p += `<rect x="${x - 22}" y="${y}" width="44" height="${330 - y}" fill="${P.far}"/><path d="M${x - 28} ${y}L${x} ${y - 60}L${x + 28} ${y}z" fill="#b97a58"/>`; });
      p += `<rect x="0" y="250" width="800" height="200" fill="#c9926a"/>`;
      p += `<rect x="0" y="300" width="800" height="150" fill="#6b3a24"/><rect x="0" y="296" width="800" height="10" fill="#8a5034"/>`;
      p += `<g transform="rotate(-4 400 220)"><path d="M250 120h300v210h-300z" fill="#fbf1dc"/><path d="M250 120c-20 0-20 26 0 26h300c20 0 20-26 0-26" fill="#efdcb8"/>`;
      for (let y = 166; y < 290; y += 18) p += `<rect x="280" y="${y}" width="${y % 36 ? 200 : 240}" height="5" rx="2" fill="#a88a68"/>`;
      p += `<circle cx="500" cy="296" r="26" fill="#a3262c"/><circle cx="500" cy="296" r="14" fill="#7c1b20"/><path d="M490 318l-8 30 18-12 18 12-8-30" fill="#a3262c"/></g>`;
      p += `<path d="M600 300C640 230 690 170 760 130c-30 40-70 100-150 176z" fill="#f4efe6"/><path d="M600 300l60-96" stroke="#b9ad98" stroke-width="3"/>`;
      return p;
    },
    // La Campana de la Libertad, con su grieta, ante la torre del Independence Hall
    'campana-libertad': P => {
      let p = `<circle cx="140" cy="80" r="36" fill="${P.sol}"/>`;
      p += `<rect x="540" y="130" width="120" height="220" fill="#b0583e"/><rect x="566" y="70" width="68" height="64" fill="#efe2cf"/><path d="M560 70l40-50 40 50z" fill="#efe2cf"/><rect x="596" y="4" width="8" height="20" fill="#efe2cf"/><circle cx="600" cy="100" r="16" fill="#fff6e0" stroke="#7a3b25" stroke-width="4"/>`;
      for (let y = 160; y < 340; y += 50) p += `<rect x="560" y="${y}" width="22" height="30" fill="#fff1d8"/><rect x="618" y="${y}" width="22" height="30" fill="#fff1d8"/>`;
      p += cerros(P) + suelo(P, 350);
      p += `<rect x="190" y="60" width="300" height="20" rx="4" fill="#6b3a24"/><rect x="330" y="80" width="20" height="24" fill="#5e2c1b"/>`;
      p += `<path d="M340 100c-50 0-72 40-76 100-3 50-14 80-34 94h220c-20-14-31-44-34-94-4-60-26-100-76-100z" fill="#8a6a3a"/>`;
      p += `<path d="M340 100c-30 0-46 40-50 100-3 50-10 80-22 94h20c8-20 14-50 16-94 2-56 16-90 36-100z" fill="#a8874d"/>`;
      p += `<rect x="226" y="286" width="228" height="16" rx="6" fill="#6f5430"/><path d="M262 232h156" stroke="#6f5430" stroke-width="5"/>`;
      p += `<path d="M352 150l-8 26 10 18-12 30 8 20-6 40" stroke="#3a2a14" stroke-width="5" fill="none" stroke-linejoin="round"/>`;
      p += `<circle cx="340" cy="312" r="12" fill="#5c4424"/>`;
      return p;
    },
    // Casa de reuniones puritana al anochecer, con luna, árboles desnudos y una escoba
    'proceso-brujas': P => {
      let p = `<rect width="800" height="450" fill="#3a2a4a"/><rect y="200" width="800" height="250" fill="#5a3d55" opacity=".6"/>` + estrellas(30, 11);
      p += `<circle cx="640" cy="90" r="40" fill="#fff1d8"/><circle cx="660" cy="80" r="38" fill="#3a2a4a"/>`;
      p += `<path d="M0 300C180 270 360 300 520 280S700 262 800 290V450H0Z" fill="#2b1f36"/>`;
      p += `<g transform="translate(400 300)"><rect x="-120" y="-90" width="240" height="90" fill="#6b4a3a"/><path d="M-136 -86L0 -150 136 -86z" fill="#4a3028"/>`;
      p += `<rect x="-24" y="-200" width="48" height="66" fill="#6b4a3a"/><path d="M-30 -200L0 -250 30 -200z" fill="#4a3028"/>`;
      for (let x = -96; x < 100; x += 48) p += `<rect x="${x}" y="-66" width="20" height="30" fill="#f2c46b" opacity=".85"/>`;
      p += `<rect x="-16" y="-44" width="32" height="44" fill="#3a2418"/><rect x="-8" y="-182" width="16" height="22" fill="#f2c46b" opacity=".85"/></g>`;
      const rama = (x, y, s) => `<g stroke="#1e1526" stroke-width="${6 * s}" fill="none" stroke-linecap="round"><path d="M${x} ${y}V${y - 120 * s}"/><path d="M${x} ${y - 70 * s}l-40 ${-40 * s}M${x} ${y - 90 * s}l36 ${-44 * s}M${x - 22 * s} ${y - 92 * s}l-18 ${-30 * s}M${x} ${y - 120 * s}l-14 ${-30 * s}"/></g>`;
      p += rama(110, 330, 1.4) + rama(690, 320, 1.2) + rama(200, 336, .8);
      p += `<path d="M590 340L640 220" stroke="#8a6a3a" stroke-width="7" stroke-linecap="round"/><path d="M572 344c4-20 24-36 30-30 8 6 0 28-12 40z" fill="#c9a25c"/>`;
      return p;
    }
  });
}
