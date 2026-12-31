/* Mirador · núcleo de datos. © Claudia Isabel Figueroa. Todos los derechos reservados. */
window.MIRADOR = {
  articulos: [],
  sucesos: [],
  temas: [
    {id:'historia', n:'Historia', c:'#b5472f', d:'Civilizaciones, imperios y momentos que cambiaron el mundo'},
    {id:'personajes', n:'Personajes', c:'#6a4c93', d:'Vidas de heroínas, héroes, artistas y científicos'},
    {id:'paises', n:'Países y lugares', c:'#1f6fa8', d:'Geografía, culturas y maravillas del planeta'},
    {id:'ciencia', n:'Ciencia', c:'#13806f', d:'Del átomo al universo, explicado paso a paso'},
    {id:'naturaleza', n:'Naturaleza', c:'#3f8a2b', d:'Selvas, mares, volcanes y los seres que los habitan'},
    {id:'tecnologia', n:'Tecnología', c:'#3a5283', d:'Inventos que transformaron la vida diaria'},
    {id:'cuentos', n:'Cuentos y leyendas', c:'#8c3a72', d:'Relatos de espanto, fábulas y misterios'},
    {id:'cultura', n:'Arte y cultura', c:'#b8710c', d:'Música, pintura, tradiciones y pueblos'},
    {id:'matematicas', n:'Matemáticas y estadística', c:'#37606e', d:'Probabilidad, datos e inferencia, con fórmulas y gráficas para mover'},
    {id:'literatura', n:'Literatura y poesía', c:'#9c2f4b', d:'Poetas, obras y movimientos, con poemas completos para leer'},
    {id:'ia', n:'Inteligencia artificial', c:'#5b3fa0', d:'Del perceptrón a los modelos de lenguaje, con fórmulas y gráficas animadas'}
  ],
  agregar(lista){ for (const a of lista) this.articulos.push(a); },
  profundizar(mapa){ for (const a of this.articulos) { const p = mapa[a.id]; if (!p) continue; if (p.res) a.res = p.res; if (p.sec) a.sec = p.sec; if (p.datos) a.datos = p.datos; if (p.fu) a.fu = p.fu; if (p.q) a.q = p.q; a.hondo = true; } },
  agregarSucesos(lista){ for (const s of lista) this.sucesos.push(s); }
};
