/* Mirador · ilustraciones originales en SVG: temas nuevos del inventario (tanda 4).
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const {cerros, suelo, estrellas, arbol} = window.MIRADOR_ARTE_H;
  Object.assign(window.MIRADOR_MOTIVOS = window.MIRADOR_MOTIVOS || {}, {
    // Galeras con remos y velas latinas sobre el mar, humo de cañones
    'galeras-lepanto': P => {
      let p = `<circle cx="660" cy="80" r="36" fill="${P.sol}"/>`;
      p += `<path d="M0 230C150 220 260 236 400 226S650 214 800 228V450H0Z" fill="#4f7fa0"/><path d="M0 300C200 290 500 310 800 294V450H0Z" fill="#3c6a8a"/>`;
      p += `<path d="M560 150c-30-10-20-44 10-40 10-24 50-20 56 4 30 0 36 30 10 40z" fill="#efe6d8" opacity=".8"/>`;
      const galera = (x, y, s, c) => {
        let g = `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-130 0h250l30-24-20 34c-40 22-220 22-270 4z" fill="${c}"/><rect x="-110" y="-10" width="210" height="8" fill="#7a3b25"/>`;
        for (let i = -100; i < 100; i += 16) g += `<path d="M${i} 6l-14 34" stroke="#5e2c1b" stroke-width="3"/>`;
        g += `<path d="M-20 -6V-150M50 -6V-110" stroke="#5e2c1b" stroke-width="6"/><path d="M-20 -150L-90 -30h140z" fill="#f4ead6"/><path d="M50 -110L0 -30h96z" fill="#efe0c2"/><path d="M-20 -150l20 -10v14z" fill="#b5302a"/></g>`;
        return g; };
      p += galera(220, 250, 1, '#8a5034') + galera(560, 290, 0.75, '#6b3a24') + galera(380, 330, 1.15, '#9c5a3a');
      return p;
    },
    // El palacio de Westminster con su torre del reloj junto al Támesis
    'parlamento-ingles': P => {
      let p = `<circle cx="150" cy="84" r="34" fill="${P.sol}"/>`;
      p += `<rect x="120" y="200" width="520" height="110" fill="#c9a870"/>`;
      for (let x = 130; x < 640; x += 22) p += `<rect x="${x}" y="186" width="10" height="20" fill="#c9a870"/><rect x="${x + 2}" y="222" width="8" height="40" rx="4" fill="#8a6a3a"/>`;
      p += `<rect x="150" y="110" width="80" height="200" fill="#b9975c"/><path d="M146 110l44-40 44 40z" fill="#8a6a3a"/>`;
      p += `<rect x="610" y="90" width="56" height="220" fill="#b9975c"/><rect x="604" y="60" width="68" height="40" fill="#a88648"/><circle cx="638" cy="80" r="15" fill="#fff6e0" stroke="#5e2c1b" stroke-width="3"/><path d="M638 80v-10M638 80l7 4" stroke="#5e2c1b" stroke-width="2"/><path d="M604 60l34-54 34 54z" fill="#6f5430"/>`;
      p += `<path d="M0 310h800v140H0z" fill="#5f8aa8"/><path d="M0 330c100 6 200-6 300 0s200 6 300 0 150-4 200 0" stroke="#a9cbe0" stroke-width="4" fill="none" opacity=".7"/>`;
      return p;
    },
    // Fachada de Versalles con un gran sol radiante encima
    'versalles-sol': P => {
      let p = '';
      for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; p += `<path d="M400 100L${(400 + Math.cos(a - .1) * 150).toFixed(0)} ${(100 + Math.sin(a - .1) * 150).toFixed(0)}L${(400 + Math.cos(a + .1) * 150).toFixed(0)} ${(100 + Math.sin(a + .1) * 150).toFixed(0)}z" fill="#f2c14e" opacity=".55"/>`; }
      p += `<circle cx="400" cy="100" r="58" fill="#f2c14e"/><circle cx="400" cy="100" r="44" fill="#ffd970"/>`;
      p += `<rect x="60" y="200" width="680" height="110" fill="#f1e2c4"/><rect x="60" y="190" width="680" height="14" fill="#c9a870"/><rect x="300" y="170" width="200" height="30" fill="#f1e2c4"/><path d="M290 170l110-30 110 30z" fill="#c9a870"/>`;
      for (let x = 80; x < 730; x += 34) p += `<rect x="${x}" y="222" width="18" height="48" rx="9" fill="#7aa0b8"/><rect x="${x - 3}" y="276" width="24" height="5" fill="#c9a870"/>`;
      p += `<rect x="0" y="310" width="800" height="140" fill="#7a9a4a"/><rect x="330" y="310" width="140" height="140" fill="#d9c49a"/><ellipse cx="400" cy="380" rx="60" ry="16" fill="#7fb6d4"/>`;
      return p;
    },
    // Camisa roja de los Mil con la bandera tricolor, ante una muralla con brecha
    'camisas-rojas': P => {
      let p = `<circle cx="650" cy="80" r="36" fill="${P.sol}"/>` + cerros(P);
      p += `<rect x="0" y="200" width="800" height="120" fill="#c99a6a"/><rect x="0" y="194" width="800" height="12" fill="#a0744a"/>`;
      for (let x = 0; x < 800; x += 40) p += `<rect x="${x}" y="180" width="24" height="16" fill="#c99a6a"/>`;
      p += `<path d="M480 194l30 40-12 40 30 46h-110l26-56-8-30z" fill="${P.s1}"/>`;
      p += suelo(P, 330);
      p += `<g transform="translate(300 300)"><path d="M0 0V-230" stroke="#5e2c1b" stroke-width="7"/><rect x="0" y="-230" width="50" height="90" fill="#2f8a4a"/><rect x="50" y="-230" width="50" height="90" fill="#fff6e0"/><rect x="100" y="-230" width="50" height="90" fill="#c8302c"/></g>`;
      p += `<g transform="translate(220 250)"><path d="M-40 40c0-50 16-80 40-84 24 4 40 34 40 84z" fill="#c8302c"/><path d="M-40 0l-20 40M40 0l20 40" stroke="#c8302c" stroke-width="16" stroke-linecap="round"/><circle cx="0" cy="-58" r="16" fill="#d9a47a"/><path d="M-18 -62h36c0-14-8-22-18-22s-18 8-18 22z" fill="#5a3a24"/><path d="M-6 -30h12l-6 18z" fill="#fff6e0"/></g>`;
      return p;
    },
    // Casco prusiano de punta sobre un mapa de Estados alemanes que se unen
    'casco-prusiano': P => {
      let p = `<circle cx="140" cy="84" r="34" fill="${P.sol}"/>`;
      const piezas = [['M80 330l60-90 90 20 20 70z','#c98f5b'],['M250 330l-20-70 100-30 60 50-20 50z','#b97a4d'],['M410 330l20-50 90-20 70 70z','#d9a575'],['M590 330l-20-70 80-20 70 60 0 30z','#a86e40']];
      piezas.forEach(([d, c]) => { p += `<path d="${d}" fill="${c}" stroke="#7a3b25" stroke-width="3"/>`; });
      p += suelo(P, 340);
      p += `<g transform="translate(400 210)"><path d="M-110 20c0-70 50-110 110-110s110 40 110 110z" fill="#2b2b2b"/><path d="M-130 20h260c0 16-20 24-40 24h-180c-20 0-40-8-40-24z" fill="#1c1c1c"/>`;
      p += `<path d="M-10 -88l10 -70 10 70z" fill="#d8b04a"/><circle cx="0" cy="-90" r="12" fill="#d8b04a"/><path d="M-50 -20c20-20 80-20 100 0l-50 40z" fill="#d8b04a"/><path d="M-90 10c60 10 120 10 180 0" stroke="#d8b04a" stroke-width="4" fill="none"/></g>`;
      return p;
    }
  });
}
