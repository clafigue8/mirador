/* Mirador · ilustraciones originales en SVG: temas nuevos del inventario (tanda 15).
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const f = n => n.toFixed(1);
  Object.assign(window.MIRADOR_MOTIVOS = window.MIRADOR_MOTIVOS || {}, {
    // Teléfono con barras de ecualizador y ondas que salen hacia una nube
    'ondas-streaming': P => {
      let p = `<rect x="300" y="70" width="200" height="340" rx="26" fill="${P.g}"/><rect x="316" y="100" width="168" height="270" rx="8" fill="#101a30"/>`;
      for (let i = 0; i < 12; i++) { const h = 30 + 110 * Math.abs(Math.sin(i * 1.7 + 0.6)); p += `<rect x="${326 + i * 13}" y="${f(330 - h)}" width="9" height="${f(h)}" rx="3" fill="${i % 3 ? '#5fd1c4' : '#f2b84b'}"/>`; }
      p += `<circle cx="400" cy="390" r="9" fill="#101a30"/>`;
      for (let r = 1; r <= 3; r++) p += `<path d="M${520 + r * 26} ${f(240 - r * 30)}a${r * 40} ${r * 40} 0 0 1 0 ${r * 60}" fill="none" stroke="${P.g}" stroke-width="7" stroke-linecap="round" opacity="${1 - r * .2}"/><path d="M${280 - r * 26} ${f(240 - r * 30)}a${r * 40} ${r * 40} 0 0 0 0 ${r * 60}" fill="none" stroke="${P.g}" stroke-width="7" stroke-linecap="round" opacity="${1 - r * .2}"/>`;
      p += `<path d="M560 110a40 40 0 0 1 76-14a30 30 0 0 1 44 36h-120z" fill="#fff" stroke="${P.g}" stroke-width="5"/>`;
      return p;
    },
    // Hoja de partitura con un sello de lacre y una pluma
    'sello-partitura': P => {
      let p = `<path d="M210 60h330l50 50v300h-380z" fill="#fbf4e2" stroke="#8a6a32" stroke-width="4"/><path d="M540 60v50h50" fill="#efe2c2" stroke="#8a6a32" stroke-width="4"/>`;
      for (let s = 0; s < 4; s++) for (let l = 0; l < 5; l++) p += `<path d="M240 ${120 + s * 64 + l * 8}H560" stroke="#7a5a2a" stroke-width="1.5"/>`;
      for (let s = 0; s < 4; s++) for (let n = 0; n < 7; n++) { const x = 270 + n * 40, y = 120 + s * 64 + ((n * 3 + s) % 5) * 8; p += `<ellipse cx="${x}" cy="${y}" rx="6" ry="4.5" fill="#2a1d08" transform="rotate(-20 ${x} ${y})"/><path d="M${x + 5} ${y}v-26" stroke="#2a1d08" stroke-width="2"/>`; }
      p += `<circle cx="520" cy="360" r="46" fill="#a8222a"/><circle cx="520" cy="360" r="34" fill="none" stroke="#7a1218" stroke-width="4"/><text x="520" y="374" text-anchor="middle" font-family="Georgia,serif" font-size="38" font-weight="700" fill="#7a1218">©</text>`;
      p += `<path d="M630 90L470 300" stroke="#5c370c" stroke-width="5"/><path d="M630 90c40-10 60 20 50 40c-20 30-60 30-90 20z" fill="#fff4dc" stroke="#8a6a32" stroke-width="3"/>`;
      return p;
    },
    // Butacas vacías frente a un escenario convertido en pantalla con un actor
    'butacas-pantalla': P => {
      let p = `<rect width="800" height="450" fill="#2e1a12"/><rect x="190" y="50" width="420" height="230" rx="10" fill="#1a1d2b" stroke="#c9952e" stroke-width="6"/>`;
      p += `<rect x="200" y="60" width="400" height="210" fill="#304a7a"/><path d="M400 80L330 260H470Z" fill="#fff4c8" opacity=".3"/><circle cx="400" cy="160" r="16" fill="#f2d5b0"/><path d="M380 180h40l12 80h-64z" fill="#c8302a"/>`;
      p += `<circle cx="580" cy="80" r="7" fill="#e8413a"/><path d="M200 60l-6 -8M600 60l6 -8" stroke="#c9952e"/>`;
      for (let r = 0; r < 3; r++) for (let i = 0; i < 9 + r; i++) { const w = 66 - r * 4, x = 400 - (9 + r) * w / 2 + i * w, y = 320 + r * 44; p += `<path d="M${f(x + 6)} ${y + 30}v-26q0-14 14-14h${f(w - 40)}q14 0 14 14v26z" fill="${(i + r) % 4 === 1 ? '#7a2a2a' : '#a8222a'}" opacity="${.75 + r * .1}"/>`; }
      return p;
    },
    // Canasta de compras con flechas de precios y un índice que sube
    'canasta-indice': P => {
      let p = `<path d="M110 360H690M110 360V90" stroke="${P.g}" stroke-width="4"/>`;
      const pts = [[130, 330], [210, 320], [290, 300], [370, 296], [450, 260], [530, 230], [610, 180], [680, 140]];
      p += `<path d="M${pts.map(q => q.join(' ')).join('L')}" fill="none" stroke="#c8302a" stroke-width="6" stroke-linejoin="round"/>`;
      pts.forEach(q => p += `<circle cx="${q[0]}" cy="${q[1]}" r="6" fill="#fff" stroke="#c8302a" stroke-width="3"/>`);
      p += `<path d="M130 210H690" stroke="${P.g}" stroke-dasharray="8 8" opacity=".5"/><text x="120" y="204" font-family="Georgia,serif" font-size="22" fill="${P.g}">100</text>`;
      p += `<path d="M200 130h150l-20 90h-110z" fill="#d9a35a" stroke="#7a4a12" stroke-width="4"/><path d="M230 130q45-60 90 0" fill="none" stroke="#7a4a12" stroke-width="6"/>`;
      p += `<circle cx="240" cy="122" r="16" fill="#e2463b"/><rect x="262" y="96" width="22" height="34" rx="4" fill="#f6f3ee" stroke="#7a4a12" stroke-width="2"/><path d="M294 128c0-30 30-30 30 0z" fill="#f0c22e"/>`;
      return p;
    },
    // Serie con estacionalidad, su tendencia y una banda de pronóstico
    'serie-temporal': P => {
      let p = `<path d="M90 380H720M90 380V70" stroke="${P.g}" stroke-width="4"/>`;
      let d = '', up = '', lo = '', mid = '';
      for (let i = 0; i <= 64; i++) { const x = 100 + i * 7.2, y = 320 - i * 2.3 - 34 * Math.sin(i * Math.PI / 6) - 8 * Math.sin(i * 2.1); if (i <= 48) d += (i ? 'L' : 'M') + f(x) + ' ' + f(y); else { const w = (i - 48) * 3.2, yy = 320 - i * 2.3 - 34 * Math.sin(i * Math.PI / 6); up += (i > 49 ? 'L' : 'M') + f(x) + ' ' + f(yy - w); mid += (i > 49 ? 'L' : 'M') + f(x) + ' ' + f(yy); lo = 'L' + f(x) + ' ' + f(yy + w) + lo; } }
      p += `<path d="${up}${lo}Z" fill="#5fa8c4" opacity=".3"/>`;
      p += `<path d="${mid}" fill="none" stroke="#2a6f97" stroke-width="4" stroke-dasharray="6 6"/>`;
      p += `<path d="M100 320L561 210L660 186" stroke="#c8302a" stroke-width="4" stroke-dasharray="12 8"/>`;
      p += `<path d="${d}" fill="none" stroke="${P.g}" stroke-width="5" stroke-linejoin="round"/>`;
      p += `<path d="M445.6 70V380" stroke="${P.g}" stroke-width="2" stroke-dasharray="4 6" opacity=".6"/>`;
      return p;
    },
    // Dos grupos de barras ordenadas por rango, con sus números de orden
    'rangos-orden': P => {
      const v = [3, 6, 9, 11, 14, 4, 8, 12, 15, 17].map((h, i) => ({ h, g: i < 5 ? 0 : 1 })).sort((a, b) => a.h - b.h);
      let p = `<path d="M110 370H690" stroke="${P.g}" stroke-width="4"/>`;
      v.forEach((o, i) => { const x = 130 + i * 56, h = o.h * 16; p += `<rect x="${x}" y="${370 - h}" width="40" height="${h}" rx="4" fill="${o.g ? '#2a6f97' : '#e0913a'}"/><circle cx="${x + 20}" cy="398" r="16" fill="#fff" stroke="${P.g}" stroke-width="3"/><text x="${x + 20}" y="405" text-anchor="middle" font-family="Georgia,serif" font-size="18" fill="${P.g}">${i + 1}</text>`; });
      return p;
    },
    // Carta de control: línea central, límites y un punto fuera de control
    'grafico-control': P => {
      let p = `<rect x="90" y="60" width="620" height="320" fill="#fff" stroke="${P.g}" stroke-width="3"/>`;
      p += `<path d="M90 120H710M90 320H710" stroke="#c8302a" stroke-width="3" stroke-dasharray="14 8"/><path d="M90 220H710" stroke="#2b8a4a" stroke-width="3"/>`;
      p += `<path d="M90 170H710M90 270H710" stroke="${P.g}" stroke-width="1" stroke-dasharray="3 6" opacity=".5"/>`;
      const ys = [230, 205, 250, 215, 190, 240, 260, 210, 225, 200, 95, 235, 215, 245, 225];
      p += `<path d="M${ys.map((y, i) => f(120 + i * 40.7) + ' ' + y).join('L')}" fill="none" stroke="${P.g}" stroke-width="3"/>`;
      ys.forEach((y, i) => p += `<circle cx="${f(120 + i * 40.7)}" cy="${y}" r="${y < 120 ? 10 : 6}" fill="${y < 120 ? '#c8302a' : P.g}"/>`);
      p += `<text x="716" y="126" font-family="Georgia,serif" font-size="20" fill="#c8302a">LCS</text><text x="716" y="326" font-family="Georgia,serif" font-size="20" fill="#c8302a">LCI</text>`;
      return p;
    },
    // Árbol de decisión: nodo cuadrado, nodos de azar y resultados
    'arbol-decision': P => {
      let p = '';
      const ln = (a, b, c, d) => p += `<path d="M${a} ${b}C${(a + c) / 2} ${b} ${(a + c) / 2} ${d} ${c} ${d}" fill="none" stroke="${P.g}" stroke-width="4"/>`;
      [[120, 225, 330, 120], [120, 225, 330, 330]].forEach(q => ln(...q));
      [[330, 120, 560, 70], [330, 120, 560, 170], [330, 330, 560, 280], [330, 330, 560, 380]].forEach(q => ln(...q));
      p += `<rect x="96" y="201" width="48" height="48" fill="#2a6f97"/>`;
      [[330, 120], [330, 330]].forEach(q => p += `<circle cx="${q[0]}" cy="${q[1]}" r="24" fill="#e0913a"/>`);
      [[560, 70, '#2b8a4a'], [560, 170, '#c8302a'], [560, 280, '#2b8a4a'], [560, 380, '#c8302a']].forEach(q => p += `<path d="M${q[0]} ${q[1]}l34 -20v40z" fill="${q[2]}"/><rect x="606" y="${q[1] - 14}" width="70" height="28" rx="6" fill="#fff" stroke="${P.g}" stroke-width="2"/>`);
      return p;
    }
  });
}
