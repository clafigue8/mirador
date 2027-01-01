/* Mirador · aplicación. © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const A = MIRADOR.articulos;
  const T = MIRADOR.temas;
  const MAPA = window.MIRADOR_MAPA;
  const porId = Object.fromEntries(A.map(a => [a.id, a]));
  const tema = id => T.find(t => t.id === id) || T[0];
  const vista = document.getElementById('vista');
  const q = document.getElementById('q');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const normC = c => (c.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()[0]) || c;
  const norm = s => [...String(s)].map(normC).join('');
  const miles = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
  const anio = (y, corto) => {
    if (y <= -1e6) { const m = Math.round(-y / 1e5) / 10; const t = miles(m).replace('.', ','); return corto ? `${t} M años` : `hace ${t} millones de años`; }
    if (y < -10000) return corto ? `${miles(-y)} años` : `hace ${miles(-y)} años`;
    return y < 0 ? `${-y} a.C.` : y < 1000 ? `${y} d.C.` : String(y);
  };
  const arte = (a, cls) => MIRADOR_ARTE(a, cls);
  const textoDe = a => [a.t, a.res, ...(a.sec || []).map(s => s.join(' ')), ...(a.datos || []).map(d => d.join(' '))].join(' ');
  const barajar = l => { const r = l.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const icono = {
    oir: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
    fav: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.3L12 17.5 6.5 20.4l1-6.3L3 9.7l6.2-.9z" fill="currentColor"/></svg>',
    mapa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-7.2 7-12.5A7 7 0 0 0 5 9.5C5 14.8 12 22 12 22z" fill="currentColor"/><circle cx="12" cy="9.5" r="2.6" fill="#fff"/></svg>'
  };

  /* Favoritos guardados en este navegador */
  let favs = [];
  try { favs = JSON.parse(localStorage.getItem('mirador.favoritos') || '[]').filter(id => porId[id]); } catch (e) { favs = []; }
  const guardarFavs = () => { try { localStorage.setItem('mirador.favoritos', JSON.stringify(favs)); } catch (e) {} };

  /* Idioma (español o inglés) y modo de lectura (completo o resumen), guardados en este navegador */
  const guardado = (k, def, ok) => { try { const v = localStorage.getItem(k); return ok.includes(v) ? v : def; } catch (e) { return def; } };
  const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  let idioma = guardado('mirador.idioma', 'es', ['es', 'en']);
  let modo = guardado('mirador.modo', 'todo', ['todo', 'resumen']);
  const EN = window.MIRADOR_EN || {};
  const enDe = a => (idioma === 'en' && EN[a.id]) || null;
  const tituloDe = a => (enDe(a) || a).t;
  const resumenCorto = r => { const c = String(r).replace(/\s*(Este artículo|This article covers)[^]*$/, '').trim(); return c.length >= 40 ? c : String(r); };

  /* Proyección Natural Earth, la misma con que se dibujó el mapa */
  const proyectar = (lat, lon) => {
    const r = Math.PI / 180, l = lon * r, p = lat * r, p2 = p * p, p4 = p2 * p2;
    const x = l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4)));
    const y = p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)));
    return [x * MAPA.k + MAPA.tx, MAPA.ty - y * MAPA.k];
  };
  const paisesDest = new Set(A.filter(a => a.arte && a.arte.pais).map(a => a.arte.pais));
  const paisesSVG = () => MAPA.paises.map(p => `<path class="pais${paisesDest.has(p.id) ? ' dest' : ''}" d="${p.d}"/>`).join('');

  const tarjeta = a => { const t = tema(a.cat), e = enDe(a); return `<a class="tarjeta" href="#${a.id}" style="--c:${t.c}"${e ? ' lang="en"' : ''}>${e ? arte(Object.assign({}, a, {t: e.t})).replace('aria-label="Ilustración:', 'aria-label="Illustration:') : arte(a)}<div><span class="chip">${esc(e && TEMA_EN[t.id] || t.n)}</span><h3>${esc((e || a).t)}</h3><p>${esc((e || a).res)}</p></div></a>`; };
  const TEMA_EN = {ia: 'Artificial intelligence'};

  /* Portada */
  const hoy = () => { const d = new Date(); return Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 864e5); };
  const datoAzar = () => { const a = A[Math.floor(Math.random() * A.length)]; const s = a.sec[Math.floor(Math.random() * a.sec.length)][1]; const f = (s.match(/^.*?[.!?»](\s|$)/) || [s])[0].trim(); return {a, f}; };
  const globo = () => { const g = MAPA.globo; return `<svg class="globo" viewBox="0 0 500 500" role="img" aria-label="Globo terráqueo"><circle class="halo" cx="250" cy="250" r="246"/><path class="mar" d="${g.esfera}"/><path class="ret" d="${g.reticula}"/><path class="tierra" d="${g.tierra}"/></svg>`; };

  function inicio() {
    const del = A[hoy() % A.length], td = tema(del.cat), s = datoAzar(), nT = new Set(A.map(a => a.cat)).size;
    const nEv = sucesos().length;
    vista.innerHTML = `
    <section class="hero band"><div class="in">
      <div><h1>Mirador</h1><p class="lema">Historias, ciencia, países, personajes y leyendas en una sola enciclopedia.</p>
        <label class="buscar" for="q2"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><input id="q2" type="search" placeholder="¿Qué quieres descubrir hoy?" autocomplete="off" enterkeyhint="search"></label>
        <a class="btn azar" href="#azar"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="8" cy="8" r="1.6" fill="currentColor"/><circle cx="16" cy="8" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="8" cy="16" r="1.6" fill="currentColor"/><circle cx="16" cy="16" r="1.6" fill="currentColor"/></svg> Elegir tema al azar</a>
        <div class="cifras"><div><b>${A.length}</b><span>artículos</span></div><div><b>${nT}</b><span>temas</span></div><div><b>${nEv}</b><span>fechas en la línea de tiempo</span></div></div>
      </div>${globo()}
    </div></section>
    <section class="band"><div class="in">
      <p class="eti">Artículo del día</p>
      <a class="destacado" href="#${del.id}" style="--c:${td.c}">${arte(del)}<div><span class="chip">${esc(td.n)}</span><h2>${esc(del.t)}</h2><p>${esc(del.res)}</p></div></a>
    </div></section>
    <section class="band" style="padding-top:0"><div class="in">
      <div class="titulo-sec"><h2>Explora por tema</h2><a href="#temas">Índice completo</a></div>
      <div class="temas">${T.map(t => `<a class="tema" href="#tema-${t.id}" style="--c:${t.c}"><div><h3>${esc(t.n)}</h3><p>${esc(t.d)}</p></div><b>${A.filter(a => a.cat === t.id).length}</b></a>`).join('')}</div>
    </div></section>
    <section class="sabias band"><div class="in"><h2>¿Sabías que…?</h2><p id="dato">${esc(s.f)} <a href="#${s.a.id}">${esc(s.a.t)}</a></p><button class="btn" id="otro" style="background:#1b0d08;color:#fff">Otro dato</button></div></section>
    <section class="band"><div class="in atajos">
      <a class="atajo" href="#linea-de-tiempo"><svg viewBox="0 0 54 54" aria-hidden="true"><path d="M6 27h42" stroke="#b5472f" stroke-width="4"/><circle cx="12" cy="27" r="6" fill="#b5472f"/><circle cx="27" cy="27" r="6" fill="#13806f"/><circle cx="42" cy="27" r="6" fill="#6a4c93"/></svg><div><h3>Línea de tiempo</h3><p>Del Big Bang a hoy, con debates</p></div></a>
      <a class="atajo" href="#mapa"><svg viewBox="0 0 54 54" aria-hidden="true"><circle cx="27" cy="27" r="22" fill="#1b6c80"/><path d="M14 20c6-6 14-4 16 2s-6 8-4 14-8 4-10-2 2-8-2-14zM34 14c6 2 10 8 8 14s-6 2-8-4-6-8 0-10z" fill="#e9dcb8"/><circle cx="24" cy="26" r="4" fill="#ff6a4d"/></svg><div><h3>Mapa del mundo</h3><p>Dónde ocurrió cada historia</p></div></a>
      <a class="atajo" href="#cuestionario"><svg viewBox="0 0 54 54" aria-hidden="true"><circle cx="27" cy="27" r="22" fill="#ff6a4d"/><text x="27" y="37" text-anchor="middle" font-family="DM Serif Display,Georgia,serif" font-size="30" fill="#1b0d08">?</text></svg><div><h3>Cuestionario</h3><p>Pon a prueba lo que sabes</p></div></a>
      <a class="atajo" href="#lecturas"><svg viewBox="0 0 54 54" aria-hidden="true"><path d="M6 14c8-3 15-2 21 3 6-5 13-6 21-3v28c-8-3-15-2-21 3-6-5-13-6-21-3z" fill="#9c2f4b"/><path d="M27 17v28" stroke="#fff" stroke-width="2"/></svg><div><h3>Lecturas</h3><p>Poemas completos de dominio público</p></div></a>
    </div></section>`;
    document.getElementById('otro').onclick = () => { const s = datoAzar(); document.getElementById('dato').innerHTML = `${esc(s.f)} <a href="#${s.a.id}">${esc(s.a.t)}</a>`; };
    const q2 = document.getElementById('q2');
    q2.addEventListener('input', () => { q.value = q2.value; buscar(q2.value, true); });
  }

  /* Índice de temas */
  function temas() {
    const orden = A.slice().sort((a, b) => a.t.localeCompare(b.t, 'es'));
    const grupos = {};
    orden.forEach(a => { const l = norm(a.t.replace(/^(el|la|los|las)\s+/i, ''))[0].toUpperCase(); (grupos[l] = grupos[l] || []).push(a); });
    vista.innerHTML = `<section class="band cabtema" style="--c:#0d3b46"><div class="in"><h1>Temas</h1><p>Todo Mirador, por tema o de la A a la Z.</p></div></section>
    <section class="band"><div class="in"><div class="temas">${T.map(t => `<a class="tema" href="#tema-${t.id}" style="--c:${t.c}"><div><h3>${esc(t.n)}</h3><p>${esc(t.d)}</p></div><b>${A.filter(a => a.cat === t.id).length}</b></a>`).join('')}</div></div></section>
    <section class="band" style="padding-top:0"><div class="in"><div class="titulo-sec"><h2>Índice de la A a la Z</h2></div>
    <ul class="lugares">${Object.keys(grupos).sort().map(l => grupos[l].map((a, i) => `<li>${i === 0 ? `<b style="font:26px var(--serif);display:block">${esc(l)}</b>` : ''}<a href="#${a.id}" style="font-weight:700;text-decoration:none">${esc(a.t)}</a><span>${esc(tema(a.cat).n)}</span></li>`).join('')).join('')}</ul></div></section>`;
  }

  function verTema(id) {
    const t = tema(id), lista = A.filter(a => a.cat === id);
    vista.innerHTML = `<section class="band cabtema" style="--c:${t.c}"><div class="in"><h1>${esc(t.n)}</h1><p>${esc(t.d)}. ${lista.length} artículos.</p>
      <nav class="scroll" aria-label="Otros temas">${T.map(o => `<a href="#tema-${o.id}"${o.id === id ? ' aria-current="page"' : ''}>${esc(o.n)}</a>`).join('')}</nav></div></section>
    <section class="band"><div class="in tarjetas">${lista.map(tarjeta).join('')}</div></section>`;
  }

  /* Artículo */
  let voz = null;
  /* Lectura en voz alta: texto partido en frases, en cola, con avisos si no arranca */
  const esIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let voces = [];
  const cargarVoces = () => { try { voces = speechSynthesis.getVoices() || []; } catch (e) { voces = []; } };
  if ('speechSynthesis' in window) { cargarVoces(); try { speechSynthesis.addEventListener('voiceschanged', cargarVoces); } catch (e) {} }
  const vozEs = () => { if (!voces.length) cargarVoces(); const es = voces.filter(v => /^es/i.test(v.lang)); return es.find(v => /es[-_](MX|US|419)/i.test(v.lang)) || es.find(v => /es[-_]ES/i.test(v.lang)) || es[0] || null; };
  const vozEn = () => { if (!voces.length) cargarVoces(); const en = voces.filter(v => /^en/i.test(v.lang)); return en.find(v => /en[-_]US/i.test(v.lang)) || en.find(v => /en[-_]GB/i.test(v.lang)) || en[0] || null; };
  const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': 'menos ' };
  function paraVoz(t, en) {
    if (en) return String(t)
      .replace(/^(### |• )/gm, '').replace(/^ƒ .*$/gm, '')
      .replace(/([0-9a-zA-Z)])([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/g, (m, b, e) => b + ' to the power of ' + e.split('').map(c => SUP[c].replace('menos ', 'minus ')).join('') + ' ')
      .replace(/²/g, ' squared').replace(/³/g, ' cubed')
      .replace(/\s*×\s*/g, ' times ').replace(/\s*≈\s*/g, ' approximately ').replace(/\s*±\s*/g, ' plus or minus ')
      .replace(/\s*≤\s*/g, ' less than or equal to ').replace(/\s*≥\s*/g, ' greater than or equal to ').replace(/\s*→\s*/g, ', ')
      .replace(/(\d)\s*%/g, '$1 percent').replace(/\s*\/\s*/g, ' over ').replace(/[«»"“”*_#|<>{}\[\]]/g, '')
      .replace(/\s+/g, ' ').trim();
    return String(t)
      .replace(/^(### |• )/gm, '').replace(/^ƒ .*$/gm, '')
      .replace(/([0-9a-zA-Z)])([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/g, (m, b, e) => b + ' elevado a ' + e.split('').map(c => SUP[c]).join('') + ' ')
      .replace(/²/g, ' al cuadrado').replace(/³/g, ' al cubo')
      .replace(/\s*×\s*/g, ' por ').replace(/\s*≈\s*/g, ' aproximadamente ').replace(/\s*±\s*/g, ' más o menos ')
      .replace(/\s*≤\s*/g, ' menor o igual que ').replace(/\s*≥\s*/g, ' mayor o igual que ').replace(/\s*→\s*/g, ', ')
      .replace(/(\d)\s*%/g, '$1 por ciento').replace(/\s*\/\s*/g, ' entre ').replace(/[«»"“”*_#|<>{}\[\]]/g, '')
      .replace(/\s+/g, ' ').trim();
  }
  function trozos(texto, en) {
    const frases = paraVoz(texto, en).match(/[^.!?;:]+[.!?;:]*\s*/g) || [];
    const out = []; let cur = '';
    for (const f of frases) { if ((cur + f).length > 220 && cur) { out.push(cur.trim()); cur = ''; } cur += f; }
    if (cur.trim()) out.push(cur.trim());
    return out.filter(x => /[a-záéíóúñü0-9]/i.test(x));
  }
  let lecturaId = 0, colaVoz = [];
  function leerEnVoz(btn, texto, aviso, en) {
    const span = btn.querySelector('span'), L = (es, ing) => en ? ing : es;
    const poner = (on, etiqueta) => { btn.setAttribute('aria-pressed', on ? 'true' : 'false'); span.textContent = etiqueta || (on ? L('Detener', 'Stop') : L('Escuchar', 'Listen')); };
    const decir = m => { if (aviso) { aviso.textContent = m; aviso.hidden = !m; } };
    if (btn.getAttribute('aria-pressed') === 'true') { lecturaId++; colaVoz = []; try { speechSynthesis.cancel(); } catch (e) {} poner(false); decir(''); return; }
    const id = ++lecturaId;
    try { speechSynthesis.cancel(); } catch (e) {}
    const partes = trozos(texto, en);
    if (!partes.length) { decir(L('No hay texto para leer.', 'There is no text to read.')); return; }
    const v = en ? vozEn() : vozEs(); let empezo = false;
    colaVoz = partes.map((t, i) => {
      const u = new SpeechSynthesisUtterance(t);
      u.lang = v ? v.lang : (en ? 'en-US' : 'es-MX'); if (v) u.voice = v; u.rate = 1;
      u.onstart = () => { if (id !== lecturaId) return; if (!empezo) { empezo = true; poner(true); decir(esIOS ? L('Si no oyes nada, revisa que el iPhone no esté en silencio y sube el volumen.', 'If you hear nothing, check that the iPhone is not on silent and turn up the volume.') : ''); } };
      u.onerror = e => { if (id !== lecturaId || (e && (e.error === 'interrupted' || e.error === 'canceled'))) return; lecturaId++; poner(false); decir(L('La voz del dispositivo falló (', 'The device voice failed (') + ((e && e.error) || 'error') + L('). Prueba de nuevo.', '). Try again.')); };
      if (i === partes.length - 1) u.onend = () => { if (id !== lecturaId) return; poner(false); decir(''); };
      return u;
    });
    poner(true, L('Preparando…', 'Preparing…')); decir('');
    try { colaVoz.forEach(u => speechSynthesis.speak(u)); if (speechSynthesis.paused) speechSynthesis.resume(); }
    catch (e) { poner(false); decir(L('Este navegador no permite leer en voz alta.', 'This browser cannot read aloud.')); return; }
    setTimeout(() => { if (id === lecturaId && !empezo) { if (speechSynthesis.speaking) { poner(true); decir(esIOS ? L('Está leyendo. Si no oyes nada, quita el modo silencio del iPhone y sube el volumen.', 'It is reading. If you hear nothing, turn off silent mode on the iPhone and turn up the volume.') : L('Está leyendo. Si no oyes nada, revisa el volumen.', 'It is reading. If you hear nothing, check the volume.')); } else { lecturaId++; poner(false); decir(L('La voz no arrancó. ', 'The voice did not start. ') + (esIOS ? L('Quita el modo silencio, sube el volumen y vuelve a tocar Escuchar.', 'Turn off silent mode, turn up the volume and tap Listen again.') : L('Revisa el volumen y vuelve a intentarlo.', 'Check the volume and try again.'))); } } }, 3500);
  }
  const avisoVoz = en => `<p class="aviso-voz" hidden></p>${esIOS ? `<p class="nota-voz">${en ? 'On iPhone, the voice cannot be heard while the phone is on silent.' : 'En iPhone, la voz no se oye si el teléfono está en silencio.'}</p>` : ''}`;
  // Texto de una sección: párrafos, subtítulos (### ), fórmulas (ƒ ) y listas (• )
  function cuerpo(txt) {
    return txt.split(/\n\n+/).map(b => {
      if (b.startsWith('### ')) { const [h, ...r] = b.slice(4).split('\n'); return `<h3>${esc(h)}</h3>` + (r.length ? cuerpo(r.join('\n')) : ''); }
      const k = b.indexOf('\n• ');
      if (k > 0 && !b.startsWith('• ') && !b.startsWith('ƒ ')) return cuerpo(b.slice(0, k)) + cuerpo(b.slice(k + 1));
      if (b.includes('\n') && /^(import |from \S+ import )/.test(b)) return `<pre class="codigo"><code>${esc(b)}</code></pre>`;
      if (b.startsWith('ƒ ')) return `<div class="formula" role="math" tabindex="0">${b.slice(2).split('\n').map(l => `<div>${esc(l.replace(/^ƒ /, ''))}</div>`).join('')}</div>`;
      if (b.startsWith('• ')) return `<ul class="puntos">${b.split('\n').map(l => `<li>${esc(l.replace(/^• /, ''))}</li>`).join('')}</ul>`;
      return `<p>${esc(b)}</p>`;
    }).join('');
  }
  const palabras = a => [a.res, ...a.sec.map(s => s[0] + ' ' + s[1])].join(' ').split(/\s+/).filter(Boolean).length;
  function articulo(a0) {
    const e = enDe(a0), ing = idioma === 'en';
    const a = e ? Object.assign({}, a0, e, {graf: a0.graf && [a0.graf[0], a0.graf[1], e.graf_t || a0.graf[2]], lugar: a0.lugar && e.lugar_t ? [a0.lugar[0], a0.lugar[1], e.lugar_t] : a0.lugar}) : a0;
    const L = (es, en) => ing ? en : es;
    const t = tema(a.cat), nomTema = (e && TEMA_EN[t.id]) || t.n, mismos = A.filter(x => x.cat === a.cat), i = mismos.indexOf(a0);
    const ant = mismos[(i - 1 + mismos.length) % mismos.length], sig = mismos[(i + 1) % mismos.length];
    const rel = (a.rel || []).map(id => porId[id]).filter(Boolean);
    let mini = '';
    if (a.lugar) {
      const [x, y] = proyectar(a.lugar[0], a.lugar[1]);
      mini = `<div class="minimapa"><svg viewBox="${(x - 110).toFixed(1)} ${(y - 62).toFixed(1)} 220 124" role="img" aria-label="${L('Ubicación', 'Location')}: ${esc(a.lugar[2])}">${paisesSVG()}<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="${t.c}" opacity=".3"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="${t.c}" stroke="#fff" stroke-width="1.5"/></svg><p>${icono.mapa.replace('<svg', '<svg style="width:16px;height:16px;vertical-align:-3px;color:' + t.c + '"')} ${esc(a.lugar[2])} · <a href="#mapa" data-ver="${a.id}">${L('Ver en el mapa', 'See on the map')}</a></p></div>`;
    }
    const opciones = a.q ? barajar(a.q[1].map((o, k) => ({o, ok: k === a.q[2]}))) : [];
    const puedeHablar = 'speechSynthesis' in window;
    const esFav = favs.includes(a.id);
    const corto = resumenCorto(a.res);
    const minTodo = Math.max(1, Math.round(palabras(a) / 200));
    const minRes = Math.max(1, Math.round([corto, ...a.datos.map(d => d.join(' ')), ...(a.ev || []).map(x => x[1])].join(' ').split(/\s+/).length / 200));
    const lectura = m => ing ? `About ${m} min read` : `Lectura de unos ${m} min`;
    vista.innerHTML = `<article style="--c:${t.c}" class="${modo === 'resumen' ? 'modo-resumen' : ''}"${e ? ' lang="en"' : ''}>
      <div class="art-hero">${e ? arte(a).replace('aria-label="Ilustración:', 'aria-label="Illustration:') : arte(a)}</div>
      <header class="band art-tit"><div class="in">${ing && !e ? `<p class="aviso-idioma" lang="en">This article is not yet available in English, so it is shown in Spanish.</p>` : ''}<a class="chip" href="#tema-${t.id}" style="background:#ffffff2e;text-decoration:none">${esc(nomTema)}</a><h1>${esc(a.t)}</h1><p class="res-todo">${esc(a.res)}</p><p class="res-corto">${esc(corto)}</p><p class="lectura"><span class="res-todo">${lectura(minTodo)}</span><span class="res-corto">${lectura(minRes)}</span></p>
        <div class="modo" role="group" aria-label="${L('Cómo leer este artículo', 'How to read this article')}"><button type="button" data-modo="todo" aria-pressed="${modo === 'todo'}">${L('Completo', 'Full article')}</button><button type="button" data-modo="resumen" aria-pressed="${modo === 'resumen'}">${L('Solo resumen', 'Summary only')}</button></div>
        <div class="acciones">${puedeHablar ? `<button class="btn" id="oir" aria-pressed="false">${icono.oir}<span>${L('Escuchar', 'Listen')}</span></button>` : ''}<button class="btn" id="fav" aria-pressed="${esFav}">${icono.fav}<span>${esFav ? L('En favoritos', 'Saved') : L('Guardar', 'Save')}</span></button>${a.lee ? `<a class="btn" href="#${a.lee}">Leer los poemas</a>` : ''}</div>${puedeHablar ? avisoVoz(ing) : ''}</div></header>
      <div class="band"><div class="in art">
        <div>
          <p class="res-corto ver-todo"><button type="button" class="btn" data-modo="todo" style="background:var(--c);color:#fff">${L('Leer el artículo completo', 'Read the full article')}</button></p>
          ${a.sec.length >= 3 ? `<nav class="indice-art res-todo" aria-label="${L('En este artículo', 'In this article')}"><h2>${L('En este artículo', 'In this article')}</h2><ol>${a.sec.map((s, k) => `<li><button type="button" data-s="${k}">${esc(s[0])}</button></li>`).join('')}${a.fu && a.fu.length ? `<li><button type="button" data-s="fu">${L('Fuentes consultadas', 'Sources consulted')}</button></li>` : ''}</ol></nav>` : ''}
          ${a.sec.map((s, k) => `<section id="s-${k}" class="res-todo"><h2>${esc(s[0])}</h2>${cuerpo(s[1])}${a.graf && a.graf[0] === k ? `<div class="grafica" data-graf="${esc(a.graf[1])}"><h3>${esc(a.graf[2] || L('Pruébalo tú', 'Try it'))}</h3><div class="g-cuerpo"></div></div>` : ''}</section>`).join('')}
          ${a.fu && a.fu.length ? `<section class="fuentes res-todo" id="s-fu"><h2>${L('Fuentes consultadas', 'Sources consulted')}</h2><ul>${a.fu.map(f => `<li>${esc(f)}</li>`).join('')}</ul></section>` : ''}
          ${a.ev && a.ev.length ? `<section><h2>${L('Fechas clave', 'Key dates')}</h2><ul class="eventos">${a.ev.map(x => `<li><b>${esc(anio(x[0]))}</b><span>${esc(x[1])}</span></li>`).join('')}</ul><p style="margin-top:8px"><a href="#linea-de-tiempo">${L('Ver en la línea de tiempo', 'See on the timeline')}</a></p></section>` : ''}
          ${a.q ? `<section class="prueba" id="prueba"><h2>${L('Pon a prueba', 'Test yourself')}</h2><p class="q">${esc(a.q[0])}</p><div class="opciones">${opciones.map(o => `<button data-ok="${o.ok ? 1 : 0}">${esc(o.o)}</button>`).join('')}</div><p class="resultado" aria-live="polite"></p></section>` : ''}
          <div class="vecinos"><a href="#${ant.id}">← ${esc(tituloDe(ant))}</a><a href="#${sig.id}">${esc(tituloDe(sig))} →</a></div><p class="otro-azar"><a class="btn" href="#azar" style="background:var(--c);color:#fff">${L('Elegir otro tema al azar', 'Pick another random topic')}</a></p>
        </div>
        <aside class="ficha"><h2>${L('Datos clave', 'Key facts')}</h2><dl>${a.datos.map(d => `<dt>${esc(d[0])}</dt><dd>${esc(d[1])}</dd>`).join('')}</dl>${mini}</aside>
      </div></div>
      ${rel.length ? `<section class="band" style="background:var(--panel)"><div class="in"><div class="titulo-sec"><h2>${L('Artículos relacionados', 'Related articles')}</h2></div><div class="tarjetas">${rel.map(tarjeta).join('').replace(/background:var\(--panel\)/g, '')}</div></div></section>` : ''}
    </article>`;
    const art = vista.querySelector('article');
    vista.querySelectorAll('.art-tit .chip').forEach(c => c.style.color = '#fff');
    const G = e ? Object.assign({}, window.MIRADOR_GRAFICAS || {}, window.MIRADOR_GRAFICAS_EN || {}) : (window.MIRADOR_GRAFICAS || {});
    vista.querySelectorAll('.grafica').forEach(g => { const fn = G[g.dataset.graf]; if (fn) fn(g.querySelector('.g-cuerpo'), t.c); else g.remove(); });
    const ind = vista.querySelector('.indice-art');
    if (ind) ind.addEventListener('click', ev => { const b = ev.target.closest('button[data-s]'); if (!b) return; const d = document.getElementById('s-' + b.dataset.s); if (d) d.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'}); });
    const pr = document.getElementById('prueba');
    if (pr) pr.querySelector('.opciones').addEventListener('click', ev => {
      const b = ev.target.closest('button'); if (!b) return;
      const ok = b.dataset.ok === '1';
      pr.querySelectorAll('button').forEach(x => { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('ok'); });
      if (!ok) b.classList.add('mal');
      pr.querySelector('.resultado').textContent = ok ? L('¡Correcto!', 'Correct.') : L('Casi. La respuesta correcta está marcada en verde.', 'Not quite. The correct answer is marked in green.');
    });
    const fb = document.getElementById('fav');
    fb.onclick = () => { const k = favs.indexOf(a.id); if (k < 0) favs.push(a.id); else favs.splice(k, 1); guardarFavs(); const on = k < 0; fb.setAttribute('aria-pressed', on); fb.querySelector('span').textContent = on ? L('En favoritos', 'Saved') : L('Guardar', 'Save'); };
    const ob = document.getElementById('oir');
    const parar = () => { if (ob && ob.getAttribute('aria-pressed') === 'true') ob.click(); };
    art.querySelectorAll('[data-modo]').forEach(b => b.addEventListener('click', () => {
      const m = b.dataset.modo; if (m === modo) return;
      parar(); modo = m; guardar('mirador.modo', m);
      art.classList.toggle('modo-resumen', m === 'resumen');
      art.querySelectorAll('.modo [data-modo]').forEach(x => x.setAttribute('aria-pressed', x.dataset.modo === m));
      if (b.closest('.ver-todo')) { const s0 = document.getElementById('s-0') || ind; if (s0) s0.scrollIntoView({block: 'start'}); }
    }));
    if (ob) ob.onclick = () => {
      const texto = modo === 'resumen'
        ? [a.t, corto, L('Datos clave', 'Key facts'), ...a.datos.map(d => d[0] + ': ' + d[1]), ...(a.ev && a.ev.length ? [L('Fechas clave', 'Key dates'), ...a.ev.map(x => anio(x[0]) + ': ' + x[1])] : [])].join('. \n')
        : [a.t, a.res, ...a.sec.map(x => x[0] + '. ' + x[1])].join('. \n');
      leerEnVoz(ob, texto, vista.querySelector('.aviso-voz'), !!e);
    };
    const vm = vista.querySelector('[data-ver]'); if (vm) vm.onclick = () => { elegido = a.id; };
  }

  /* Línea de tiempo: una sola línea, con fichas que se despliegan */
  let filtroT = 'todos';
  const ERAS = [['Orígenes', -1e11, -7000001], ['Prehistoria', -7000000, -3201], ['Antigüedad', -3200, 476], ['Edad Media', 477, 1491], ['Edad Moderna', 1492, 1788], ['Edad Contemporánea', 1789, 1e5]];
  function sucesos() {
    const S = (window.MIRADOR.sucesos || []).map(s => ({y: s.y, t: s.t, d: s.d || '', cat: s.cat, debate: s.debate || null, a: s.a ? A.find(x => x.id === s.a) : null}));
    A.forEach(a => (a.ev || []).forEach(e => {
      const pal = x => new Set(norm(x).split(/[^a-z0-9]+/).filter(w => w.length > 5));
      if (S.some(s => s.y === e[0] && ((s.a && s.a.id === a.id) || [...pal(e[1])].some(w => pal(s.t).has(w))))) return;
      S.push({y: e[0], t: e[1], d: '', cat: a.cat, debate: null, a});
    }));
    return S.sort((x, y) => x.y - y.y || (x.debate ? 0 : 1) - (y.debate ? 0 : 1));
  }
  function linea() {
    const ev = sucesos();
    ev.forEach((e, i) => e.i = i);
    const nDeb = ev.filter(e => e.debate).length;
    const usados = T.filter(t => ev.some(e => e.cat === t.id));
    const ficha = e => {
      const c = tema(e.cat).c;
      const era = ERAS.find(([, d, h]) => e.y >= d && e.y <= h)[0];
      return `<li id="s${e.i}" style="--c:${c}" data-era="${era}"><details${e.abierto ? ' open' : ''}><summary><span class="anio${e.y < -10000 ? ' hondo' : ''}">${e.y < -10000 ? `${esc(anio(e.y, true).replace(/( M)? años$/, ''))}<small>${e.y <= -1e6 ? 'millones de años' : 'años atrás'}</small>` : esc(anio(e.y))}</span><span class="punto"></span><span class="tit">${esc(e.t)}${e.debate ? '<span class="etq">Debate</span>' : ''}</span><svg class="flecha" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></summary>
        <div class="cuerpo"><p class="mini" style="color:${c}">${esc(tema(e.cat).n)} · ${esc(era)}</p>${e.d ? `<p>${esc(e.d)}</p>` : ''}
        ${e.debate ? `<div class="posturas"><h3>Las distintas posturas</h3>${e.debate.map(([h, t]) => `<div class="postura"><b>${esc(h)}</b><p>${esc(t)}</p></div>`).join('')}</div>` : ''}
        ${e.a ? `<a class="leer" href="#${e.a.id}">Leer el artículo: ${esc(e.a.t)}</a>` : ''}</div></details></li>`;
    };
    const pintar = () => {
      const lista = ev.filter(e => filtroT === 'todos' || (filtroT === 'debates' ? e.debate : e.cat === filtroT));
      let eraPrev = '';
      document.getElementById('lt').innerHTML = lista.map(e => {
        const era = ERAS.find(([, d, h]) => e.y >= d && e.y <= h)[0];
        const marca = era !== eraPrev ? `<li class="hito" id="era-${ERAS.findIndex(x => x[0] === era)}"><span>${esc(era)}</span></li>` : '';
        eraPrev = era; return marca + ficha(e);
      }).join('');
      document.getElementById('riel').innerHTML = lista.map(e => `<button data-i="${e.i}" style="--c:${tema(e.cat).c}" aria-label="${esc(anio(e.y) + ': ' + e.t)}"><span class="pt${e.debate ? ' deb' : ''}"></span><span class="a">${esc(anio(e.y, true))}</span></button>`).join('');
      document.getElementById('cuenta').textContent = `${lista.length} ${lista.length === 1 ? 'suceso' : 'sucesos'}`;
      document.querySelectorAll('#filtrosT button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === filtroT));
      document.querySelectorAll('#erasT button').forEach(b => b.hidden = !document.getElementById('era-' + b.dataset.e));
    };
    const ir = i => {
      const li = document.getElementById('s' + i); if (!li) return;
      li.querySelector('details').open = true;
      li.scrollIntoView({behavior: 'smooth', block: 'start'});
      const b = document.querySelector(`#riel button[data-i="${i}"]`); if (b) b.scrollIntoView({behavior: 'smooth', inline: 'center', block: 'nearest'});
    };
    vista.innerHTML = `<section class="band cabtema" style="--c:#b5472f"><div class="in"><h1>Línea de tiempo</h1><p>${ev.length} momentos en una sola línea, del Big Bang a hoy. Toca uno para desplegarlo. Los ${nDeb} marcados como debate muestran las distintas posturas.</p></div></section>
    <div class="riel-caja"><div class="in"><div class="riel scroll" id="riel"></div></div></div>
    <section class="band" style="padding-top:10px"><div class="in">
      <div class="filtros scroll" id="filtrosT"><button data-t="todos">Todos</button><button data-t="debates" style="--c:#c63d22">Debates</button>${usados.map(t => `<button data-t="${t.id}" style="--c:${t.c}">${esc(t.n)}</button>`).join('')}</div>
      <div class="barra-lt"><div class="filtros scroll" id="erasT">${ERAS.map((e, i) => `<button data-e="${i}">${esc(e[0])}</button>`).join('')}</div><button class="btn sol" id="todoLt" data-abrir="1">Abrir todo</button></div>
      <p class="mini" id="cuenta"></p>
      <ol class="linea" id="lt"></ol></div></section>`;
    document.getElementById('filtrosT').onclick = e => { const b = e.target.closest('button'); if (b) { filtroT = b.dataset.t; pintar(); const t = document.getElementById('todoLt'); t.dataset.abrir = '1'; t.textContent = 'Abrir todo'; } };
    document.getElementById('erasT').onclick = e => { const b = e.target.closest('button'); if (b) { const h = document.getElementById('era-' + b.dataset.e); if (h) h.scrollIntoView({behavior: 'smooth', block: 'start'}); } };
    document.getElementById('riel').onclick = e => { const b = e.target.closest('button'); if (b) ir(+b.dataset.i); };
    document.getElementById('todoLt').onclick = e => { const b = e.currentTarget, abrir = b.dataset.abrir === '1'; document.querySelectorAll('#lt details').forEach(d => d.open = abrir); b.dataset.abrir = abrir ? '0' : '1'; b.textContent = abrir ? 'Cerrar todo' : 'Abrir todo'; };
    pintar();
  }

  /* Mapa */
  let elegido = null;
  function mapa() {
    const con = A.filter(a => a.lugar);
    vista.innerHTML = `<section class="band cabtema" style="--c:#1f6fa8"><div class="in"><h1>Mapa del mundo</h1><p>Toca un punto para abrir su historia. Arrastra para moverte y usa + y − para acercarte.</p></div></section>
    <section class="band" style="padding-top:16px"><div class="in">
      <div class="mapa-caja" id="caja"><svg id="mundo" viewBox="0 0 ${MAPA.w} ${MAPA.h}" role="img" aria-label="Mapa mundial con los lugares de los artículos"><path class="esf" d="${MAPA.esfera}"/>${paisesSVG()}<g id="pines"></g></svg>
      <div class="zoom"><button id="zmas" aria-label="Acercar">+</button><button id="zmenos" aria-label="Alejar">−</button><button id="zcero" aria-label="Ver todo el mundo" style="font-size:15px">⤢</button></div></div>
      <div id="mficha"></div>
      <ul class="lugares">${con.map(a => `<li><button data-id="${a.id}" style="color:${tema(a.cat).c}">${esc(a.t)}</button><span>${esc(a.lugar[2])}</span></li>`).join('')}</ul>
    </div></section>`;
    const svg = document.getElementById('mundo'), pines = document.getElementById('pines');
    let vb = {x: 0, y: 0, w: MAPA.w, h: MAPA.h};
    const aplicar = () => {
      vb.w = Math.min(MAPA.w, Math.max(60, vb.w)); vb.h = vb.w * MAPA.h / MAPA.w;
      vb.x = Math.min(MAPA.w - vb.w, Math.max(0, vb.x)); vb.y = Math.min(MAPA.h - vb.h, Math.max(0, vb.y));
      svg.setAttribute('viewBox', `${vb.x.toFixed(1)} ${vb.y.toFixed(1)} ${vb.w.toFixed(1)} ${vb.h.toFixed(1)}`);
      const s = vb.w / MAPA.w;
      pines.innerHTML = con.map(a => { const [x, y] = proyectar(a.lugar[0], a.lugar[1]), c = tema(a.cat).c, sel = a.id === elegido; return `<g class="pin" data-id="${a.id}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(sel ? 22 : 15) * s}" fill="${c}" opacity="${sel ? .35 : 0}"/><circle class="p" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(sel ? 8 : 6) * s}" fill="${c}" style="stroke-width:${2 * s}"/></g>`; }).join('');
    };
    const zoom = (f, cx, cy) => { cx = cx ?? vb.x + vb.w / 2; cy = cy ?? vb.y + vb.h / 2; const nw = Math.min(MAPA.w, Math.max(60, vb.w * f)), k = nw / vb.w; vb.x = cx - (cx - vb.x) * k; vb.y = cy - (cy - vb.y) * k; vb.w = nw; aplicar(); };
    const ficha = id => {
      elegido = id; const a = porId[id], t = tema(a.cat);
      document.getElementById('mficha').innerHTML = `<div class="mapa-ficha" style="--c:${t.c}">${arte(a)}<div><span class="chip">${esc(t.n)}</span><h3>${esc(a.t)}</h3><p>${esc(a.lugar[2])}. ${esc(a.res)}</p><a class="btn sol" href="#${a.id}">Leer el artículo</a></div></div>`;
      aplicar();
    };
    const centrar = id => { const a = porId[id], [x, y] = proyectar(a.lugar[0], a.lugar[1]); vb.w = 240; vb.h = vb.w * MAPA.h / MAPA.w; vb.x = x - vb.w / 2; vb.y = y - vb.h / 2; ficha(id); };
    document.getElementById('zmas').onclick = () => zoom(.6);
    document.getElementById('zmenos').onclick = () => zoom(1.6);
    document.getElementById('zcero').onclick = () => { vb = {x: 0, y: 0, w: MAPA.w, h: MAPA.h}; aplicar(); };
    vista.querySelector('.lugares').onclick = e => { const b = e.target.closest('button'); if (b) { centrar(b.dataset.id); document.getElementById('caja').scrollIntoView({block: 'center'}); } };
    /* Arrastre y pellizco */
    const ptrs = new Map(); let movido = 0, dist0 = 0;
    svg.addEventListener('pointerdown', e => { svg.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, [e.clientX, e.clientY]); movido = 0; if (ptrs.size === 2) { const [p, r] = [...ptrs.values()]; dist0 = Math.hypot(p[0] - r[0], p[1] - r[1]); } });
    svg.addEventListener('pointermove', e => {
      if (!ptrs.has(e.pointerId)) return;
      const prev = ptrs.get(e.pointerId), esc2 = vb.w / svg.clientWidth;
      ptrs.set(e.pointerId, [e.clientX, e.clientY]);
      if (ptrs.size === 1) { const dx = e.clientX - prev[0], dy = e.clientY - prev[1]; movido += Math.abs(dx) + Math.abs(dy); vb.x -= dx * esc2; vb.y -= dy * esc2; aplicar(); }
      else if (ptrs.size === 2) { const [p, r] = [...ptrs.values()], d = Math.hypot(p[0] - r[0], p[1] - r[1]); if (dist0) { movido += 10; zoom(dist0 / d); } dist0 = d; }
    });
    const soltar = e => { ptrs.delete(e.pointerId); dist0 = 0; };
    svg.addEventListener('pointerup', soltar); svg.addEventListener('pointercancel', soltar);
    svg.addEventListener('click', e => { if (movido > 6) return; const g = e.target.closest('.pin'); if (g) ficha(g.dataset.id); });
    svg.addEventListener('wheel', e => { e.preventDefault(); const r = svg.getBoundingClientRect(); zoom(e.deltaY > 0 ? 1.2 : .8, vb.x + (e.clientX - r.left) / r.width * vb.w, vb.y + (e.clientY - r.top) / r.height * vb.h); }, {passive: false});
    if (elegido && porId[elegido] && porId[elegido].lugar) centrar(elegido); else aplicar();
  }

  /* Cuestionario */
  let ronda = null;
  function cuestionario() {
    if (!ronda || ronda.fin) ronda = {p: barajar(A.filter(a => a.q)).slice(0, 5).map(a => ({a, ops: barajar(a.q[1].map((o, k) => ({o, ok: k === a.q[2]})))})), i: 0, r: [], fin: false};
    const pintar = () => {
      const marc = `<div class="marcador">${ronda.p.map((_, k) => `<i class="${ronda.r[k] === true ? 'ok' : ronda.r[k] === false ? 'mal' : k === ronda.i ? 'ya' : ''}"></i>`).join('')}</div>`;
      const caja = document.getElementById('quiz');
      if (ronda.i >= ronda.p.length) {
        ronda.fin = true;
        const bien = ronda.r.filter(Boolean).length;
        caja.innerHTML = marc + `<div class="prueba final"><b>${bien}/${ronda.p.length}</b><p style="font-size:20px">${bien === 5 ? '¡Perfecto! Sabes muchísimo.' : bien >= 3 ? '¡Muy bien! Vas por buen camino.' : 'Cada pregunta es una historia nueva por leer.'}</p><button class="btn sol" id="otra">Otra ronda</button><p style="margin-top:18px">Repasa: ${ronda.p.map(x => `<a href="#${x.a.id}">${esc(x.a.t)}</a>`).join(' · ')}</p></div>`;
        document.getElementById('otra').onclick = () => { ronda = null; cuestionario(); };
        return;
      }
      const x = ronda.p[ronda.i], t = tema(x.a.cat);
      caja.innerHTML = marc + `<div class="prueba" style="--c:${t.c}"><span class="chip">${esc(t.n)} · pregunta ${ronda.i + 1} de ${ronda.p.length}</span><p class="q">${esc(x.a.q[0])}</p><div class="opciones">${x.ops.map(o => `<button data-ok="${o.ok ? 1 : 0}">${esc(o.o)}</button>`).join('')}</div><p class="resultado" aria-live="polite"></p><div class="vecinos"><a href="#${x.a.id}">Leer sobre ${esc(x.a.t)}</a><button class="btn sol" id="sig" hidden>Siguiente</button></div></div>`;
      caja.querySelector('.opciones').onclick = e => {
        const b = e.target.closest('button'); if (!b || b.disabled) return;
        const ok = b.dataset.ok === '1'; ronda.r[ronda.i] = ok;
        caja.querySelectorAll('.opciones button').forEach(z => { z.disabled = true; if (z.dataset.ok === '1') z.classList.add('ok'); });
        if (!ok) b.classList.add('mal');
        caja.querySelector('.resultado').textContent = ok ? '¡Correcto!' : 'Esta vez no. La correcta está en verde.';
        const s = document.getElementById('sig'); s.hidden = false; s.focus();
        s.onclick = () => { ronda.i++; pintar(); };
      };
    };
    vista.innerHTML = `<section class="band cabtema" style="--c:#c63d22"><div class="in"><h1>Cuestionario</h1><p>Cinco preguntas al azar sobre todos los temas de Mirador.</p></div></section><section class="band"><div class="in quiz" id="quiz"></div></section>`;
    pintar();
  }

  function favoritos() {
    const l = favs.map(id => porId[id]).filter(Boolean);
    vista.innerHTML = `<section class="band cabtema" style="--c:#b8710c"><div class="in"><h1>Favoritos</h1><p>Los artículos que guardas quedan aquí, en este dispositivo.</p></div></section><section class="band"><div class="in">${l.length ? `<div class="tarjetas">${l.map(tarjeta).join('')}</div>` : `<div class="vacio"><h2>Todavía no hay favoritos</h2><p>Abre cualquier artículo y toca Guardar para tenerlo a mano.</p><a class="btn sol" href="#${A[hoy() % A.length].id}">Leer el artículo del día</a></div>`}</div></section>`;
  }

  /* Lecturas: textos completos de dominio público */
  const LIBROS = window.MIRADOR_LECTURAS || [];
  const libroPor = id => LIBROS.find(l => l.id === id);
  const colLit = (T.find(t => t.id === 'literatura') || T[0]).c;
  const dp = '<span class="dp">Dominio público</span>';
  function lecturas() {
    vista.innerHTML = `<section class="band cabtema" style="--c:${colLit}"><div class="in"><h1>Lecturas</h1><p>Obras completas de dominio público para leer dentro de Mirador, con su artículo al lado.</p></div></section>
    <section class="band"><div class="in tarjetas">${LIBROS.map(l => { const a = porId[l.art]; return `<a class="tarjeta" href="#lecturas/${l.id}" style="--c:${colLit}">${a ? arte(a) : ''}<div><span class="chip">${l.poemas.length} poemas · ${l.anio}</span><h3>${esc(l.t)}</h3><p>${esc(l.autor)}. ${esc(l.pie)}. Texto de dominio público.</p></div></a>`; }).join('')}</div></section>`;
  }
  function libro(l) {
    const a = porId[l.art], au = porId[l.autorArt];
    vista.innerHTML = `<section class="band cabtema" style="--c:${colLit}"><div class="in"><p class="mini-lect"><a href="#lecturas">Lecturas</a></p><h1>${esc(l.t)}</h1><p>${esc(l.autor)} · ${esc(l.pie)}</p><p>${dp}</p></div></section>
    <section class="band"><div class="in libro">
      <p class="dedic">${esc(l.ded)}</p>
      <div class="acciones-lect">${a ? `<a class="btn" href="#${a.id}" style="background:${colLit};color:#fff">Leer el artículo sobre el libro</a>` : ''}${au ? `<a class="btn" href="#${au.id}">Sobre ${esc(au.t)}</a>` : ''}</div>
      <h2>Índice</h2>
      <ol class="indice-poemas">${l.poemas.map((p, k) => `<li><a href="#lecturas/${l.id}/${k + 1}">${esc(p.t)}</a>${p.fecha ? `<span>${esc(p.fecha)}</span>` : ''}</li>`).join('')}</ol>
      <details class="nota-ed"><summary>Sobre esta edición</summary>${l.nota.map(n => `<p>${esc(n)}</p>`).join('')}</details>
    </div></section>`;
  }
  function poema(l, k) {
    const p = l.poemas[k], n = l.poemas.length;
    const ant = k > 0 ? l.poemas[k - 1] : null, sig = k < n - 1 ? l.poemas[k + 1] : null;
    const pie = [p.fecha, p.lugar].filter(Boolean).join(' · ');
    vista.innerHTML = `<article class="band lect" style="--c:${colLit}"><div class="in">
      <p class="mini-lect"><a href="#lecturas">Lecturas</a> › <a href="#lecturas/${l.id}">${esc(l.t)}</a> · ${k + 1} de ${n}</p>
      <header><h1>${esc(p.t)}</h1>${p.sub ? `<p class="sub">${esc(p.sub)}</p>` : ''}${pie ? `<p class="fecha">${esc(pie)}</p>` : ''}${p.ded ? `<p class="ded">${esc(p.ded)}</p>` : ''}<p class="fecha">${dp}</p>${p.nota ? `<p class="nota-poema">${esc(p.nota)}</p>` : ''}${'speechSynthesis' in window ? `<div class="acciones-lect"><button class="btn" id="oir" aria-pressed="false">${icono.oir}<span>Escuchar</span></button></div>${avisoVoz()}` : ''}</header>
      <div class="poema">${p.e.map(e => `<p>${e.map(v => /^([IVX]+(\. .+)?|· · ·)$/.test(v) ? `<b class="num">${esc(v)}</b>` : esc(v)).join('<br>')}</p>`).join('')}</div>
      <p class="firma">${esc(l.autor)}, ${esc(l.t)} (${l.anio}). ${dp}</p>
      <nav class="vecinos">${ant ? `<a href="#lecturas/${l.id}/${k}">← ${esc(ant.t)}</a>` : `<a href="#lecturas/${l.id}">← Índice</a>`}${sig ? `<a href="#lecturas/${l.id}/${k + 2}">${esc(sig.t)} →</a>` : `<a href="#lecturas/${l.id}">Índice →</a>`}</nav>
    </div></article>`;
    const ob = document.getElementById('oir');
    if (ob) ob.onclick = () => leerEnVoz(ob, p.t + '.\n' + p.e.map(e => e.filter(v => !/^(· · ·)$/.test(v)).join(',\n')).join('.\n'), vista.querySelector('.aviso-voz'));
  }

  /* Búsqueda */
  function resaltar(txt, termino) {
    const n = norm(txt), i = n.indexOf(termino);
    if (i < 0) return esc(txt.slice(0, 160)) + (txt.length > 160 ? '…' : '');
    const ini = Math.max(0, i - 60), fin = Math.min(txt.length, i + termino.length + 90);
    return (ini ? '…' : '') + esc(txt.slice(ini, i)) + '<mark>' + esc(txt.slice(i, i + termino.length)) + '</mark>' + esc(txt.slice(i + termino.length, fin)) + (fin < txt.length ? '…' : '');
  }
  function buscar(valor, desdePortada) {
    const termino = norm(valor.trim());
    if (termino.length < 2) { if (!desdePortada) ruta(); return; }
    const res = A.map(a => { let p = 0; if (norm(a.t).includes(termino)) p += 5; if (norm(a.res).includes(termino)) p += 2; const todo = textoDe(a); if (norm(todo).includes(termino)) p += 1; if (norm(tema(a.cat).n).includes(termino)) p += 1; return {a, p, todo}; }).filter(r => r.p > 0).sort((x, y) => y.p - x.p);
    const html = `<section class="band"><div class="in"><div class="titulo-sec"><h2>${res.length ? `${res.length} resultado${res.length > 1 ? 's' : ''} para «${esc(valor.trim())}»` : `Nada sobre «${esc(valor.trim())}» todavía`}</h2></div>
      ${res.length ? `<div class="tarjetas">${res.map(r => { const t = tema(r.a.cat); const parrafo = [r.a.res, ...r.a.sec.map(s => s[1]), ...r.a.datos.map(d => d.join(': '))].find(x => norm(x).includes(termino)) || r.a.res; return `<a class="tarjeta" href="#${r.a.id}" style="--c:${t.c}">${arte(r.a)}<div><span class="chip">${esc(t.n)}</span><h3>${esc(r.a.t)}</h3><p style="-webkit-line-clamp:4">${resaltar(parrafo, termino)}</p></div></a>`; }).join('')}</div>` : `<div class="vacio"><p>Prueba con otra palabra, o explora los <a href="#temas">temas</a>.</p></div>`}
    </div></section>`;
    const termP = termino;
    const hitsP = [];
    LIBROS.forEach(l => l.poemas.forEach((p, k) => { const t = norm(p.t).includes(termP); const v = !t && p.e.some(e => e.some(x => norm(x).includes(termP))); if (t || v) hitsP.push({l, p, k, t}); }));
    hitsP.sort((x, y) => (y.t ? 1 : 0) - (x.t ? 1 : 0));
    const htmlP = hitsP.length ? `<section class="band" style="padding-top:0"><div class="in"><div class="titulo-sec"><h2>En Lecturas</h2></div><ul class="indice-poemas">${hitsP.slice(0, 12).map(h => { const verso = h.t ? '' : (h.p.e.flat().find(x => norm(x).includes(termP)) || ''); return `<li><a href="#lecturas/${h.l.id}/${h.k + 1}">${esc(h.p.t)}</a><span>${esc(h.l.t)}${verso ? ' · «' + esc(verso) + '»' : ''}</span></li>`; }).join('')}</ul>${hitsP.length > 12 ? `<p>Y ${hitsP.length - 12} poemas más.</p>` : ''}</div></section>` : '';
    if (desdePortada) {
      let caja = document.getElementById('resultados');
      if (!caja) { caja = document.createElement('div'); caja.id = 'resultados'; vista.querySelector('.hero').after(caja); }
      caja.innerHTML = html + htmlP;
    } else { vista.innerHTML = html + htmlP; marcarNav(''); }
  }
  q.addEventListener('input', () => buscar(q.value, false));
  q.addEventListener('keydown', e => { if (e.key === 'Enter') q.blur(); });

  /* Navegación */
  const marcarNav = h => document.querySelectorAll('#nav a').forEach(a => { if (a.getAttribute('href') === '#' + h) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  let ultimoArt = null;
  const azar = () => { const pool = A.filter(a => a.id !== ultimoArt && a.cat !== 'paises'); return (pool.length ? pool : A)[Math.floor(Math.random() * (pool.length || A.length))]; };
  function ruta() {
    lecturaId++; colaVoz = []; try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {}
    const h = decodeURIComponent(location.hash.slice(1)) || 'inicio';
    let nav = h, titulo = '';
    if (h === 'azar') { location.replace('#' + azar().id); return; }
    if (h === 'inicio') inicio();
    else if (h === 'temas') temas();
    else if (h === 'linea-de-tiempo') linea();
    else if (h === 'mapa') mapa();
    else if (h === 'cuestionario') cuestionario();
    else if (h === 'favoritos') favoritos();
    else if (h === 'lecturas') lecturas();
    else if (h.startsWith('lecturas/') && libroPor(h.split('/')[1])) {
      const [, id, num] = h.split('/'), l = libroPor(id), k = parseInt(num, 10) - 1;
      if (num && k >= 0 && k < l.poemas.length) { poema(l, k); titulo = l.poemas[k].t + ' · ' + l.t + ' · Mirador'; } else { libro(l); titulo = l.t + ' · Lecturas · Mirador'; }
      nav = 'lecturas';
    }
    else if (h.startsWith('tema-') && T.some(t => 'tema-' + t.id === h)) { verTema(h.slice(5)); nav = 'temas'; }
    else if (porId[h]) { articulo(porId[h]); ultimoArt = h; nav = 'temas'; }
    else { inicio(); nav = 'inicio'; }
    if (h !== 'mapa') elegido = elegido && h === 'mapa' ? elegido : (porId[h] ? h : null);
    marcarNav(nav);
    q.value = '';
    window.scrollTo(0, 0);
    document.title = titulo || (porId[h] ? tituloDe(porId[h]) + ' · Mirador' : h === 'lecturas' ? 'Lecturas · Mirador' : 'Mirador enciclopedia');
  }
  const medirCab = () => { const c = document.getElementById('cab'); if (c) document.documentElement.style.setProperty('--cab-h', c.offsetHeight + 'px'); };
  medirCab(); addEventListener('resize', medirCab);
  addEventListener('hashchange', ruta);
  /* Botón de idioma */
  const bi = document.getElementById('idioma');
  const pintarIdioma = () => { if (!bi) return; bi.dataset.idioma = idioma; bi.setAttribute('aria-label', idioma === 'en' ? 'Language: English. Switch to Spanish' : 'Idioma: español. Cambiar a inglés'); bi.title = idioma === 'en' ? 'Cambiar a español' : 'Switch to English'; };
  if (bi) bi.addEventListener('click', () => { idioma = idioma === 'en' ? 'es' : 'en'; guardar('mirador.idioma', idioma); pintarIdioma(); ruta(); });
  pintarIdioma();
  ruta();
}
