/* Mirador · ilustraciones originales en SVG: temas nuevos del inventario (tanda 2).
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const {cerros, suelo, estrellas} = window.MIRADOR_ARTE_H;
  Object.assign(window.MIRADOR_MOTIVOS = window.MIRADOR_MOTIVOS || {}, {
    // Filas de guerreros de barro en su fosa, con la muralla al fondo
    'guerreros-terracota': P => {
      let p = `<circle cx="660" cy="80" r="36" fill="${P.sol}"/>` + cerros(P);
      p += `<path d="M0 150L90 140 90 120 110 120 110 136 260 120 260 98 282 98 282 116 430 104 430 84 452 84 452 102 600 94 600 76 622 76 622 92 800 84V180H0Z" fill="#a88c6a" opacity=".85"/>`;
      p += `<rect x="0" y="180" width="800" height="270" fill="#b5835a"/><rect x="0" y="180" width="800" height="14" fill="#8a5e3b"/>`;
      for (let r = 0; r < 3; r++) { const y = 206 + r * 44, s = 0.8 + r * 0.12; for (let i = 0; i < 9; i++) { const x = 40 + i * 88 + (r % 2) * 30; if (x > 780) continue;
        p += `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-13" y="20" width="26" height="40" rx="4" fill="#c39a72"/><rect x="-16" y="18" width="32" height="12" rx="3" fill="#a77b55"/><circle cx="0" cy="8" r="10" fill="#d1aa82"/><path d="M-9 2h18l-3-7h-12z" fill="#8f6544"/><rect x="-11" y="60" width="8" height="18" fill="#a77b55"/><rect x="3" y="60" width="8" height="18" fill="#a77b55"/></g>`; } }
      for (let i = 0; i < 5; i++) p += `<rect x="${i * 180 - 20}" y="194" width="22" height="256" fill="#8a5e3b" opacity=".35"/>`;
      return p;
    },
    // Jinete de la estepa con arco compuesto, al galope
    'jinete-huno': P => {
      let p = `<circle cx="150" cy="90" r="38" fill="${P.sol}"/>` + cerros(P) + suelo(P, 330);
      p += `<path d="M0 300C200 290 600 310 800 296V330H0Z" fill="${P.far}" opacity=".6"/>`;
      p += `<g transform="translate(400 250)"><path d="M-110 10c20-30 90-40 150-26 20-24 44-36 58-28-6 8-14 14-16 24 10 6 12 18 4 22l-24-6c-10 30-40 44-80 46-40 2-70-8-92-32z" fill="#5a3a24"/>`;
      p += `<path d="M-80 40l-24 64M-40 46l6 60M30 44l22 58M60 36l40 52" stroke="#5a3a24" stroke-width="12" stroke-linecap="round"/><path d="M-110 10c-24-6-40 10-56 34" stroke="#3a2416" stroke-width="8" fill="none" stroke-linecap="round"/>`;
      p += `<path d="M-30 -10c-4-30 0-54 14-66 14 10 16 34 12 62z" fill="#7a2f22"/><circle cx="-10" cy="-86" r="14" fill="#c9926a"/><path d="M-26 -92q16-22 34-2l-4 6h-28z" fill="#4a3b2a"/>`;
      p += `<path d="M30 -120q34 46 0 100" stroke="#3b2a1a" stroke-width="5" fill="none"/><path d="M30 -120q-8 4-4 10M30 -20q-8-4-4-10" stroke="#3b2a1a" stroke-width="5" fill="none"/><path d="M30 -118L30 -22" stroke="#e8dcc0" stroke-width="1.5"/>`;
      p += `<path d="M-6 -60L36 -70M-6 -60L30 -52" stroke="#c9926a" stroke-width="7" stroke-linecap="round"/><path d="M30 -70h70" stroke="#3b2a1a" stroke-width="3"/><path d="M100 -70l-10-5v10z" fill="#3b2a1a"/></g>`;
      for (let i = 0; i < 6; i++) p += `<path d="M${160 + i * 22} ${316 + (i % 2) * 6}q-12 -4 -24 0" stroke="#e4c9a0" stroke-width="4" opacity=".6" fill="none"/>`;
      return p;
    },
    // Disco de bronce con sol, luna, estrellas y arcos de oro sobre un cielo nocturno
    'disco-nebra': P => {
      let p = `<rect width="800" height="450" fill="#1d2433"/>` + estrellas(60, 800, 300) + `<path d="M0 340C200 320 600 350 800 330V450H0Z" fill="#3b3222"/>`;
      p += `<circle cx="400" cy="185" r="140" fill="#2f6b5c"/><circle cx="400" cy="185" r="140" fill="none" stroke="#4d8c78" stroke-width="6"/>`;
      p += `<circle cx="340" cy="150" r="34" fill="#e2b23a"/><path d="M455 110a40 40 0 1 0 22 70a32 32 0 1 1 -22 -70z" fill="#e2b23a"/>`;
      [[300,250],[350,270],[470,250],[520,170],[430,90],[330,90],[280,200],[480,300],[380,300],[420,230],[300,120],[505,120]].forEach(([x,y]) => { p += `<circle cx="${x}" cy="${y}" r="5" fill="#e2b23a"/>`; });
      [[410,180],[422,172],[430,186],[418,194],[404,196],[428,200],[414,166]].forEach(([x,y]) => { p += `<circle cx="${x}" cy="${y}" r="4" fill="#e2b23a"/>`; });
      p += `<path d="M268 110A140 140 0 0 0 268 260" stroke="#e2b23a" stroke-width="10" fill="none"/><path d="M532 110A140 140 0 0 1 532 260" stroke="#e2b23a" stroke-width="10" fill="none" opacity=".35"/>`;
      p += `<path d="M350 300q50 24 100 0" stroke="#e2b23a" stroke-width="8" fill="none"/>`;
      return p;
    },
    // Capa de hielo continental con lengua de glaciar y bloques flotantes bajo un cielo polar
    'glaciar': P => {
      let p = estrellas(50, 800, 160);
      p += `<path d="M0 120C120 80 260 140 400 100S640 70 800 110" stroke="#7ff0c8" stroke-width="18" opacity=".25" fill="none"/><path d="M0 150C160 110 300 170 460 130S700 110 800 140" stroke="#9ad9ff" stroke-width="10" opacity=".2" fill="none"/>`;
      p += `<path d="M0 230L120 150 210 200 320 130 430 210 540 150 650 200 800 160V320H0Z" fill="#dfeef5"/><path d="M120 150L160 176 140 178 180 200 210 200M320 130L360 166 340 170 390 196M540 150L590 184 570 186 610 200" stroke="#a9c8d8" stroke-width="4" fill="none"/>`;
      p += `<path d="M260 320C300 260 360 230 420 236C480 242 520 280 560 320Z" fill="#bcdbe8"/><path d="M290 320L330 270M350 320L380 262M420 320L430 252M490 320L470 262" stroke="#8fb6c8" stroke-width="4"/>`;
      p += `<rect x="0" y="320" width="800" height="130" fill="#123f52"/><path d="M0 330C200 322 600 338 800 326" stroke="#2c6d84" stroke-width="4" fill="none"/>`;
      p += `<path d="M120 340l30-24 40 10 18 22z" fill="#e9f5fa"/><path d="M600 344l24-30 46 6 14 26z" fill="#e9f5fa"/><path d="M430 346l14-12 22 4 8 10z" fill="#e9f5fa"/>`;
      return p;
    },
    // Hoguera en la entrada de una cueva, con lascas y manos de ocre en la pared
    'hoguera-paleolitica': P => {
      let p = `<rect width="800" height="450" fill="#2a1a12"/><circle cx="640" cy="120" r="30" fill="${P.sol}" opacity=".9"/>`;
      p += `<path d="M0 0H800V450H0Z M180 450C180 260 260 140 420 130C580 130 660 250 660 450Z" fill="#4a2e1f" fill-rule="evenodd"/>`;
      p += `<path d="M180 450C180 260 260 140 420 130C580 130 660 250 660 450Z" fill="#e8a066" opacity=".35"/>`;
      [[70,110],[120,190],[720,150]].forEach(([x,y]) => { p += `<g transform="translate(${x} ${y})" fill="#b5532e" opacity=".85"><rect x="-12" y="0" width="24" height="30" rx="8"/><rect x="-14" y="-24" width="6" height="28" rx="3"/><rect x="-6" y="-30" width="6" height="34" rx="3"/><rect x="2" y="-28" width="6" height="32" rx="3"/><rect x="10" y="-20" width="6" height="26" rx="3"/><rect x="12" y="8" width="14" height="6" rx="3" transform="rotate(-30 12 8)"/></g>`; });
      p += `<ellipse cx="420" cy="350" rx="90" ry="16" fill="#1a100a"/>`;
      p += `<path d="M360 350l120-20M370 330l110 22" stroke="#5a3a22" stroke-width="12" stroke-linecap="round"/>`;
      p += `<path d="M420 200c30 40 60 70 50 120-10 30-90 30-100 0-10-40 30-60 50-120z" fill="#f08a2b"/><path d="M420 240c18 30 34 50 26 84-8 18-46 18-52 0-6-28 14-44 26-84z" fill="#ffd24a"/>`;
      p += `<path d="M560 380l20-12 18 6-8 16z M600 392l14-8 12 4-6 10z" fill="#8c8478"/><path d="M250 390l26-14 22 10-12 14z" fill="#8c8478"/>`;
      return p;
    }
  });
}
