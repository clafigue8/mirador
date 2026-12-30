/* Mirador · Países y lugares
   arte.pais es el código numérico del país en el mapa (ver datos/mapa.js). */
MIRADOR.agregar([
{
  id:'honduras', t:'Honduras', cat:'paises', arte:{pais:'340'},
  res:'País del centro de Centroamérica, con costas en el mar Caribe y en el golfo de Fonseca, montañas de pinos, ruinas mayas y las Islas de la Bahía.',
  datos:[['Capital','Tegucigalpa'],['Superficie','Unos 112 000 km²'],['Moneda','Lempira'],['Idioma oficial','Español']],
  sec:[
    ['Geografía','Honduras es uno de los países más montañosos de Centroamérica. Su punto más alto está en el Parque Nacional Montaña de Celaque. Al norte tiene la costa caribe y las Islas de la Bahía (Roatán, Utila y Guanaja); al sur, una salida al océano Pacífico por el golfo de Fonseca.'],
    ['Pueblos y culturas','En su territorio conviven mestizos y pueblos como los lencas, los misquitos, los tolupanes, los pech, los tawahkas, los chortís y los garífunas. Cada uno aporta su lengua, su música y su comida.'],
    ['Símbolos','El ave nacional es la guara roja, el árbol nacional es el pino y la flor nacional es una orquídea. La bandera tiene tres franjas y cinco estrellas que recuerdan la antigua unión centroamericana.']
  ],
  ev:[[1821,'Independencia de España junto con Centroamérica']],
  lugar:[14.08,-87.21,'Tegucigalpa'],
  rel:['civilizacion-maya','lempira','francisco-morazan','arrecife-mesoamericano','cultura-garifuna'],
  q:['¿Cómo se llama la moneda de Honduras?',['Lempira','Colón','Quetzal'],0]
},
{
  id:'japon', t:'Japón', cat:'paises', arte:{pais:'392'},
  res:'País insular del este de Asia formado por miles de islas, donde conviven templos antiguos, trenes de alta velocidad y una cultura muy influyente en el mundo.',
  datos:[['Capital','Tokio'],['Islas principales','Honshu, Hokkaido, Kyushu y Shikoku'],['Montaña más alta','Monte Fuji, 3776 m'],['Escrituras','Hiragana, katakana y kanji']],
  sec:[
    ['Un archipiélago de volcanes','Japón está sobre el Cinturón de Fuego del Pacífico, por eso tiene volcanes activos y muchos sismos. Sus construcciones modernas se diseñan para resistir terremotos.'],
    ['Tres escrituras a la vez','El japonés se escribe combinando kanji, que son caracteres de origen chino, con dos silabarios propios, el hiragana y el katakana.'],
    ['Trenes bala','En 1964 se inauguró el Shinkansen, el primer tren de alta velocidad del mundo, entre Tokio y Osaka.']
  ],
  ev:[[1964,'Se inaugura el Shinkansen, primer tren de alta velocidad']],
  lugar:[35.68,139.69,'Tokio'],
  rel:['china','volcanes'],
  q:['¿Cuál es la montaña más alta de Japón?',['El monte Fuji','El monte Everest','El Kilimanjaro'],0]
},
{
  id:'mexico', t:'México', cat:'paises', arte:{pais:'484'},
  res:'País de Norteamérica con la mayor población hispanohablante del mundo, herencia de grandes culturas como la mexica y la maya, y tradiciones famosas como el Día de Muertos.',
  datos:[['Capital','Ciudad de México'],['Independencia','Inicia en 1810, se consuma en 1821'],['Ciudad antigua','Tenochtitlan, fundada en 1325'],['Tradición reconocida','Día de Muertos']],
  sec:[
    ['Tenochtitlan','Los mexicas fundaron Tenochtitlan en un islote del lago de Texcoco. Llegó a ser una de las ciudades más grandes del mundo, con canales, mercados y templos. Sobre sus ruinas se construyó la Ciudad de México.'],
    ['Independencia','El 16 de septiembre de 1810, el cura Miguel Hidalgo llamó al levantamiento en el pueblo de Dolores. Tras once años de guerra, México se independizó en 1821.'],
    ['Día de Muertos','El 1 y 2 de noviembre las familias arman altares con flores de cempasúchil, velas, fotografías y comida para recordar a sus seres queridos. La UNESCO lo reconoce como patrimonio cultural inmaterial.']
  ],
  ev:[[1325,'Fundación de Tenochtitlan'],[1810,'Grito de Dolores'],[1943,'Nace el volcán Paricutín en un campo de cultivo']],
  lugar:[19.43,-99.13,'Ciudad de México'],
  rel:['civilizacion-maya','la-llorona','volcanes'],
  q:['¿Qué ciudad antigua está bajo la actual Ciudad de México?',['Tenochtitlan','Teotihuacan','Chichén Itzá'],0]
},
{
  id:'china', t:'China', cat:'paises', arte:{pais:'156'},
  res:'Uno de los países más grandes y poblados del mundo, con una civilización de miles de años que inventó el papel, la brújula y la pólvora.',
  datos:[['Capital','Pekín'],['Población','Unos 1400 millones'],['Monumento','La Gran Muralla'],['Cuatro grandes inventos','Papel, imprenta, brújula y pólvora']],
  sec:[
    ['La Gran Muralla','No es una sola pared, sino muchas murallas construidas y reconstruidas durante siglos para proteger el norte del país. Sumando todos sus tramos, mide miles de kilómetros.'],
    ['Inventos que cambiaron el mundo','Hacia el año 105 se atribuye al funcionario Cai Lun la mejora del papel. Los chinos también desarrollaron la imprenta con tipos móviles, la brújula magnética y la pólvora.'],
    ['El idioma','El chino mandarín es la lengua con más hablantes nativos del mundo. Se escribe con caracteres que representan palabras o ideas, no letras.']
  ],
  ev:[[105,'Cai Lun mejora la fabricación del papel'],[1949,'Se proclama la República Popular China']],
  lugar:[39.9,116.4,'Pekín'],
  rel:['imprenta','japon'],
  q:['¿Cuál de estos inventos se originó en China?',['La brújula magnética','El teléfono','La máquina de vapor'],0]
},
{
  id:'peru', t:'Perú', cat:'paises', arte:{pais:'604'},
  res:'País sudamericano de costa desértica, cordillera de los Andes y selva amazónica. Fue el corazón del Imperio inca y guarda la ciudadela de Machu Picchu.',
  datos:[['Capital','Lima'],['Maravilla','Machu Picchu'],['Lenguas oficiales','Español, quechua, aimara y otras originarias'],['Lago','Titicaca, compartido con Bolivia']],
  sec:[
    ['El Imperio inca','Desde Cusco, los incas gobernaron un territorio que iba desde el actual Ecuador hasta Chile. Construyeron una red de caminos de miles de kilómetros y terrazas de cultivo en las montañas.'],
    ['Machu Picchu','Esta ciudadela fue construida hacia mediados del siglo XV sobre una montaña, entre picos cubiertos de niebla. Sus muros de piedra encajan tan bien que no necesitan mezcla. Es Patrimonio de la Humanidad desde 1983.'],
    ['Tres regiones','En pocos cientos de kilómetros Perú pasa del desierto costero a montañas de más de 6000 metros y a la selva del Amazonas.']
  ],
  ev:[[1450,'Construcción de Machu Picchu (fecha aproximada)'],[1983,'Machu Picchu es declarado Patrimonio de la Humanidad']],
  lugar:[-13.16,-72.55,'Machu Picchu'],
  rel:['selva-tropical','civilizacion-maya'],
  q:['¿Qué civilización construyó Machu Picchu?',['La inca','La maya','La mexica'],0]
}
]);
