/* Mirador · Personajes */
MIRADOR.agregar([
{
  id:'marie-curie', t:'Marie Curie', cat:'personajes', arte:{m:'retrato',ini:'MC'},
  res:'Científica polaca, nacionalizada francesa, que estudió la radiactividad y descubrió dos elementos químicos. Fue la primera mujer en ganar un Premio Nobel y la única persona que lo ha ganado en dos ciencias distintas.',
  datos:[['Nacimiento','7 de noviembre de 1867, Varsovia'],['Muerte','4 de julio de 1934, Francia'],['Elementos descubiertos','Polonio y radio'],['Premios Nobel','Física 1903 y Química 1911']],
  sec:[
    ['Estudiar contra todo','En la Polonia de su juventud las mujeres no podían ir a la universidad. Marie estudió en secreto y luego se mudó a París, donde se graduó en física y matemáticas con las mejores notas.'],
    ['Radiactividad','Junto con su esposo Pierre Curie investigó por qué ciertos minerales emitían energía. En 1898 descubrieron el polonio, al que llamó así por su país natal, y el radio. Ella misma propuso la palabra radiactividad.'],
    ['Ciencia al servicio de la gente','Durante la Primera Guerra Mundial organizó unidades móviles de rayos X para atender a soldados heridos. Murió por una enfermedad causada por la exposición a la radiación, cuyos peligros todavía no se conocían bien.']
  ],
  ev:[[1867,'Nace Marie Curie en Varsovia'],[1898,'Descubrimiento del polonio y el radio'],[1903,'Premio Nobel de Física'],[1911,'Premio Nobel de Química']],
  lugar:[48.85,2.35,'París, Francia'],
  rel:['adn','electricidad','ada-lovelace'],
  q:['¿Qué elemento químico nombró Marie Curie en honor a su país?',['El polonio','El radio','El uranio'],0]
},
{
  id:'nikola-tesla', t:'Nikola Tesla', cat:'personajes', arte:{m:'retrato',ini:'NT'},
  res:'Inventor e ingeniero eléctrico que hizo práctica la corriente alterna, el sistema con el que hoy llega la electricidad a casi todas las casas del mundo.',
  datos:[['Nacimiento','10 de julio de 1856, Smiljan (actual Croacia)'],['Muerte','7 de enero de 1943, Nueva York'],['Gran aporte','Motor de inducción y sistema de corriente alterna'],['Unidad que lleva su nombre','El tesla, de densidad de flujo magnético']],
  sec:[
    ['La guerra de las corrientes','A finales del siglo XIX se discutía si las redes eléctricas debían usar corriente continua o alterna. Tesla diseñó motores y transformadores de corriente alterna, y junto con la empresa de George Westinghouse demostró que podía llevar energía a grandes distancias.'],
    ['Las cataratas del Niágara','En la década de 1890 se construyó en las cataratas del Niágara una central hidroeléctrica de corriente alterna basada en sus patentes. Fue una prueba de que ese sistema era el camino para electrificar ciudades enteras.'],
    ['Un inventor visionario','Experimentó con la transmisión inalámbrica de energía, la radio y el control remoto. Murió con pocos recursos, pero hoy es uno de los ingenieros más admirados.']
  ],
  ev:[[1856,'Nace Nikola Tesla'],[1888,'Tesla patenta el motor de inducción de corriente alterna'],[1896,'La central del Niágara envía electricidad a la ciudad de Búfalo']],
  lugar:[43.08,-79.07,'Cataratas del Niágara'],
  rel:['electricidad','energia-solar','revolucion-industrial'],
  q:['¿Qué sistema eléctrico impulsó Nikola Tesla?',['La corriente alterna','La corriente continua','Las baterías de litio'],0]
},
{
  id:'leonardo-da-vinci', t:'Leonardo da Vinci', cat:'personajes', arte:{m:'retrato',ini:'LV'},
  res:'Pintor, inventor y estudioso del Renacimiento italiano. Pintó La Gioconda y La última cena, y llenó miles de páginas con dibujos de máquinas, anatomía y naturaleza.',
  datos:[['Nacimiento','15 de abril de 1452, Vinci (Italia)'],['Muerte','2 de mayo de 1519, Amboise (Francia)'],['Obras famosas','La Gioconda y La última cena'],['Curiosidad','Escribía al revés, como en un espejo']],
  sec:[
    ['El artista','Aprendió en el taller del maestro Verrocchio en Florencia. Sus pinturas destacan por el sfumato, una forma de difuminar los contornos que da a las figuras un aire suave y vivo.'],
    ['El inventor','En sus cuadernos dibujó máquinas voladoras, puentes, engranajes y aparatos para respirar bajo el agua. La mayoría nunca se construyó en su tiempo, pero muestran una mente adelantada siglos.'],
    ['El científico','Estudió cómo fluye el agua, cómo vuelan las aves y cómo es el cuerpo humano por dentro. Sus dibujos del corazón y de los músculos fueron de los más precisos de su época.']
  ],
  ev:[[1452,'Nace Leonardo da Vinci'],[1498,'Termina La última cena en Milán (fecha aproximada)'],[1519,'Muere Leonardo en Amboise']],
  lugar:[43.79,10.92,'Vinci, Italia'],
  rel:['la-gioconda','corazon-humano','imperio-romano'],
  q:['¿Qué técnica de pintura, de contornos difuminados, usaba Leonardo?',['El sfumato','El puntillismo','El cubismo'],0]
},
{
  id:'ada-lovelace', t:'Ada Lovelace', cat:'personajes', arte:{m:'retrato',ini:'AL'},
  res:'Matemática inglesa del siglo XIX considerada la primera programadora de la historia, por escribir un algoritmo pensado para una máquina de calcular que aún no existía.',
  datos:[['Nacimiento','10 de diciembre de 1815, Londres'],['Muerte','27 de noviembre de 1852'],['Trabajó con','Charles Babbage'],['Aporte','Primer algoritmo publicado para una máquina']],
  sec:[
    ['La máquina analítica','Charles Babbage diseñó la máquina analítica, una calculadora mecánica que podía seguir instrucciones en tarjetas perforadas. Nunca se terminó, pero Ada la estudió a fondo.'],
    ['Las notas de 1843','Al traducir un artículo sobre la máquina, Ada añadió notas más largas que el texto original. Allí explicó paso a paso cómo calcular los números de Bernoulli, lo que hoy se considera el primer programa.'],
    ['Más allá de los números','Ada imaginó que una máquina así podría trabajar con música o símbolos, no solo con cifras. En su honor, en 1980 se nombró Ada a un lenguaje de programación.']
  ],
  ev:[[1815,'Nace Ada Lovelace'],[1843,'Publica sus notas sobre la máquina analítica'],[1980,'Se presenta el lenguaje de programación Ada']],
  lugar:[51.51,-0.13,'Londres, Inglaterra'],
  rel:['internet','marie-curie'],
  q:['¿Con qué inventor trabajó Ada Lovelace?',['Charles Babbage','Thomas Edison','Alexander Graham Bell'],0]
}
]);
