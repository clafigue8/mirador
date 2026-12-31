/* Mirador · fuentes consultadas por artículo. © Claudia Isabel Figueroa. Todos los derechos reservados. */
{
  const B = 'J.-C. Barreau y G. Bigot, Toda la Historia del mundo', G = 'E. H. Gombrich, Breve historia del mundo', R = 'H. Reeves, J. de Rosnay, Y. Coppens y D. Simonnet, La más bella historia del mundo';
  const F = {
    'big-bang': [R, 'NASA, archivo LAMBDA: edad del universo según WMAP y Planck'],
    'estrellas-y-galaxias': [B, R],
    'formacion-de-la-tierra': [R],
    'origen-de-la-vida': [R],
    'explosion-cambrica': ['Universidad de California en Berkeley, Understanding Evolution: la explosión cámbrica'],
    'dinosaurios': [R, 'Fundación Nacional de Ciencias de EE.UU. (NSF): el impacto de Chicxulub'],
    'evolucion-humana': [B, G, R, 'Museo de Historia Natural de Londres: fósiles de Jebel Irhoud (2017)'],
    'arte-rupestre': [B, G, 'Revista Archaeology (2024): arte de Leang Karampuang, Sulawesi'],
    'revolucion-neolitica': [B, G, R], 'mesopotamia': [B, G, R], 'antigua-grecia': [B, G], 'imperio-persa': [B, G],
    'alejandro-magno': [B, G], 'cartago-y-anibal': [B, G, R], 'buda-y-la-india-antigua': [B, G], 'confucio-y-lao-tse': [B, G],
    'judaismo-y-cristianismo': [B, G], 'imperio-bizantino': [B, G], 'el-islam': [B, G],
    'vikingos': [B, G, 'NPR (2021): datación de L\'Anse aux Meadows en el año 1021'],
    'edad-media': [B, G], 'cruzadas': [B, G, R], 'imperio-mongol': [B, G], 'imperio-otomano': [B, G], 'juana-de-arco': [B, G],
    'grandes-descubrimientos': [B, R], 'mexicas': [B, G, R], 'renacimiento': [B, G], 'reforma-protestante': [B, G],
    'ilustracion': [B, G, R], 'napoleon-bonaparte': [B, G], 'simon-bolivar': [B], 'guerra-civil-eeuu': [B, G],
    'colonialismo-africa': [B, G, R], 'primera-guerra-mundial': [B, G], 'union-sovietica': [B, G, R],
    'segunda-guerra-mundial': [B, G, 'Museo Nacional de la Segunda Guerra Mundial (Nueva Orleans): muertes en el mundo'],
    'guerra-fria': [B], 'descolonizacion': [B], 'mahatma-gandhi': [B],
    'conflicto-israel-palestina': [B, G, 'AP, publicado en Anchorage Daily News (octubre de 2026): el alto el fuego en Gaza un año después']
  };
  MIRADOR.articulos.forEach(a => { if (F[a.id]) a.fu = F[a.id]; });
}
