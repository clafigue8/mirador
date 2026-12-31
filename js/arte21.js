/* Mirador · ilustraciones originales en SVG: temas nuevos del inventario (tanda 14).
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const f = n => n.toFixed(1);
  Object.assign(window.MIRADOR_MOTIVOS = window.MIRADOR_MOTIVOS || {}, {
    // Composición de formas planas: círculo, cuadrícula, cuña y líneas negras
    'formas-vanguardia': P => {
      let p = `<rect x="80" y="40" width="640" height="370" fill="#fbf6ea"/>`;
      p += `<rect x="80" y="40" width="190" height="200" fill="#c8302a"/><rect x="560" y="280" width="160" height="130" fill="#2a4fa0"/><rect x="470" y="40" width="90" height="110" fill="#f0c22e"/>`;
      p += `<path d="M80 240H720M270 40V410M560 40V410M470 40V240M560 150H720" stroke="#111" stroke-width="10"/>`;
      p += `<circle cx="390" cy="320" r="60" fill="#111" opacity=".9"/><path d="M300 110L440 180L320 220Z" fill="#c8302a"/>`;
      p += `<path d="M600 190q30 -40 70 0" fill="none" stroke="#111" stroke-width="6"/>`;
      return p;
    },
    // Rascacielos de retícula de vidrio y una casa de pilotes a su lado
    'rascacielos-vidrio': P => {
      let p = `<path d="M0 400H800V450H0Z" fill="${P.g}" opacity=".5"/>`;
      p += `<rect x="430" y="40" width="190" height="360" fill="#7fa6bf"/>`;
      for (let x = 430; x <= 620; x += 19) p += `<path d="M${x} 40V400" stroke="#2c3e4c" stroke-width="2"/>`;
      for (let y = 40; y <= 400; y += 20) p += `<path d="M430 ${y}H620" stroke="#2c3e4c" stroke-width="1.5"/>`;
      p += `<rect x="430" y="40" width="190" height="360" fill="none" stroke="#2c3e4c" stroke-width="5"/>`;
      p += `<path d="M450 60l60 0l-40 120l-20 0z" fill="#fff" opacity=".25"/>`;
      // casa blanca sobre pilotes con ventana corrida
      p += `<rect x="120" y="230" width="230" height="80" fill="#f6f3ee" stroke="#9a9488" stroke-width="3"/><rect x="130" y="256" width="210" height="22" fill="#3c4a55"/>`;
      [140, 190, 240, 290, 330].forEach(x => p += `<rect x="${x}" y="310" width="8" height="90" fill="#f6f3ee" stroke="#9a9488" stroke-width="2"/>`);
      p += `<path d="M300 230q20-40 40 0" fill="#f6f3ee" stroke="#9a9488" stroke-width="3"/>`;
      return p;
    },
    // Lira de concha y aulós doble cruzado, con el perfil de un teatro al fondo
    'lira-aulos': P => {
      const oro = '#c99a3c', mad = '#8a5a2a';
      let p = '';
      for (let i = 0; i < 6; i++) p += `<path d="M${120 + i * 10} ${400 - i * 22}Q400 ${290 - i * 22} ${680 - i * 10} ${400 - i * 22}" fill="none" stroke="#e7d3ad" stroke-width="12" opacity=".6"/>`;
      p += `<ellipse cx="330" cy="330" rx="70" ry="46" fill="${mad}"/><path d="M280 320C250 220 260 130 300 90M380 320C410 220 400 130 360 90" fill="none" stroke="${mad}" stroke-width="12" stroke-linecap="round"/>`;
      p += `<path d="M286 110H374" stroke="${oro}" stroke-width="10"/>`;
      for (let i = 0; i < 7; i++) p += `<path d="M${300 + i * 10} 112L${306 + i * 8} 320" stroke="#fff6dc" stroke-width="2"/>`;
      p += `<path d="M470 360L640 90M500 370L600 100" stroke="${mad}" stroke-width="10" stroke-linecap="round"/><path d="M640 90l12-16M600 100l6-18" stroke="${oro}" stroke-width="12" stroke-linecap="round"/>`;
      [0, 1, 2].forEach(i => p += `<circle cx="${f(560 - i * 30)}" cy="${f(155 + i * 48)}" r="4" fill="#2a1d08"/><circle cx="${f(540 - i * 18)}" cy="${f(165 + i * 50)}" r="4" fill="#2a1d08"/>`);
      return p;
    },
    // Tubos de órgano escalonados con pentagrama y una fuga en imitación
    'organo-tubos': P => {
      let p = `<rect x="140" y="320" width="520" height="90" fill="#7a4a12"/><rect x="140" y="320" width="520" height="14" fill="#a8652a"/>`;
      for (let i = 0; i < 21; i++) { const x = 160 + i * 23, h = 70 + 180 * Math.sin(Math.PI * i / 20) ** 1.3 + (i % 2) * 14; p += `<rect x="${x}" y="${320 - h}" width="17" height="${h}" fill="#d9c08a" stroke="#8a6a32" stroke-width="2"/><path d="M${x} ${330 - h + 22}h17" stroke="#8a6a32" stroke-width="3"/>`; }
      p += `<path d="M140 320L170 290H630L660 320" fill="none" stroke="#7a4a12" stroke-width="6"/>`;
      for (let i = 0; i < 5; i++) p += `<path d="M180 ${370 + i * 0}" />`;
      p += `<rect x="250" y="356" width="300" height="30" fill="#f6ead0"/>`;
      for (let i = 0; i < 25; i++) p += `<rect x="${252 + i * 12}" y="358" width="10" height="26" fill="${i % 7 === 1 || i % 7 === 4 ? '#2a1d08' : '#fffaf0'}"/>`;
      return p;
    },
    // Escenario con telón rojo, palcos en herradura y una cantante iluminada
    'teatro-opera': P => {
      let p = `<rect width="800" height="450" fill="#3a1d12"/>`;
      for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const a = Math.PI * (0.15 + i * 0.0875), R = 380 - r * 40; p += `<rect x="${f(400 + R * Math.cos(a) - 22)}" y="${f(470 - R * Math.sin(a) * .9 - 18)}" width="44" height="30" rx="4" fill="#c9952e" opacity="${.5 + r * .15}"/>`; }
      p += `<rect x="230" y="90" width="340" height="230" fill="#160b06"/>`;
      p += `<path d="M230 90h340v24c-60 30-110-10-170 10s-110-20-170-10z" fill="#a8222a"/>`;
      p += `<path d="M230 90v230h60c-20-80-10-170 20-230zM570 90v230h-60c20-80 10-170-20-230z" fill="#b82a2f"/>`;
      p += `<path d="M400 120L340 320H460Z" fill="#fff4c8" opacity=".25"/>`;
      p += `<circle cx="400" cy="232" r="12" fill="#f2d5b0"/><path d="M386 248h28l14 70h-56z" fill="#e8c070"/>`;
      p += `<rect x="210" y="320" width="380" height="16" fill="#6b3a1d"/>`;
      return p;
    }
  });
}
