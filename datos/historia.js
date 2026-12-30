/* Mirador · Historia
   Para agregar un artículo, copia uno de estos bloques y cambia sus datos.
   ev: [año, suceso] (años antes de Cristo van en negativo). lugar: [latitud, longitud, nombre]. */
MIRADOR.agregar([
{
  id:'civilizacion-maya', t:'La civilización maya', cat:'historia', arte:{m:'piramide-maya'},
  res:'Pueblo mesoamericano que levantó ciudades de piedra, creó una escritura completa y llevó la astronomía y las matemáticas a un nivel asombroso. Copán, en Honduras, fue una de sus grandes capitales.',
  datos:[['Región','Sur de México, Guatemala, Belice, Honduras y El Salvador'],['Período clásico','Aprox. 250 a 900 d.C.'],['Gran ciudad en Honduras','Copán'],['Aporte famoso','Uso del cero']],
  sec:[
    ['Ciudades en la selva','Los mayas no formaron un solo imperio, sino muchas ciudades-estado con sus propios gobernantes. Tikal, Calakmul, Palenque y Copán competían y se aliaban entre sí. Cada una tenía templos en forma de pirámide escalonada, plazas, palacios y canchas para el juego de pelota.'],
    ['Escritura y números','Su escritura combinaba signos que representaban palabras con otros que representaban sílabas. Usaban un sistema de numeración en base veinte con puntos, barras y un símbolo para el cero, una idea que muy pocas culturas antiguas desarrollaron.'],
    ['Copán, la ciudad de las estelas','En el occidente de Honduras, Copán fue famosa por sus esculturas de gobernantes talladas en piedra y por la Escalinata de los Jeroglíficos, el texto maya tallado más largo que se conoce. Hoy es Patrimonio de la Humanidad.']
  ],
  ev:[[426,'Se funda la dinastía gobernante de Copán'],[738,'Muere Uaxaclajuun Ub\'aah K\'awiil, el gobernante conocido como 18 Conejo'],[1980,'Copán es declarada Patrimonio de la Humanidad']],
  lugar:[14.84,-89.14,'Copán Ruinas, Honduras'],
  rel:['guara-roja','honduras','selva-tropical'],
  q:['¿Qué idea matemática usaban los mayas que pocas culturas antiguas conocían?',['El cero','Los números negativos','Las fracciones decimales'],0]
},
{
  id:'antiguo-egipto', t:'El antiguo Egipto', cat:'historia', arte:{m:'piramide'},
  res:'Civilización que floreció durante unos tres mil años a orillas del río Nilo, gobernada por faraones y famosa por sus pirámides, sus momias y su escritura jeroglífica.',
  datos:[['Río que le dio vida','Nilo'],['Duración aproximada','Del 3100 a.C. al 30 a.C.'],['Monumento más famoso','Gran Pirámide de Guiza'],['Escritura','Jeroglíficos']],
  sec:[
    ['Un regalo del Nilo','Cada año el Nilo se desbordaba y dejaba sobre los campos un lodo fértil. Gracias a esa crecida, los egipcios cosechaban trigo y cebada en medio del desierto y pudieron sostener ciudades, templos y un gobierno muy organizado.'],
    ['Pirámides y faraones','Los faraones eran considerados reyes con poder divino. Para sus tumbas se construyeron pirámides; la Gran Pirámide de Guiza, del faraón Keops, medía unos 146 metros de altura y fue durante miles de años la construcción más alta hecha por el ser humano.'],
    ['Cómo se descifraron los jeroglíficos','En 1799 se encontró la Piedra de Rosetta, que tenía el mismo texto en tres escrituras. Comparándolas, el francés Jean-François Champollion logró descifrar los jeroglíficos en 1822.']
  ],
  ev:[[-3100,'Unificación del Alto y el Bajo Egipto'],[-2560,'Se termina la Gran Pirámide de Guiza (fecha aproximada)'],[-30,'Muere Cleopatra VII y Egipto pasa a ser provincia romana'],[1822,'Champollion descifra los jeroglíficos']],
  lugar:[29.98,31.13,'Guiza, Egipto'],
  rel:['imperio-romano','imprenta'],
  q:['¿Qué objeto permitió descifrar los jeroglíficos egipcios?',['La Piedra de Rosetta','El Papiro de Turín','La Máscara de Tutankamón'],0]
},
{
  id:'imperio-romano', t:'El Imperio romano', cat:'historia', arte:{m:'columnas'},
  res:'Estado que, desde la ciudad de Roma, llegó a dominar todo el Mediterráneo. Su idioma, el latín, dio origen al español, y su derecho y su ingeniería todavía influyen en el mundo.',
  datos:[['Capital','Roma'],['Primer emperador','Augusto (27 a.C.)'],['Mayor extensión','Hacia el año 117 d.C.'],['Lengua','Latín']],
  sec:[
    ['De aldea a imperio','Según la leyenda, Roma fue fundada en el 753 a.C. Primero fue un reino, luego una república gobernada por un senado y, desde el 27 a.C., un imperio. Bajo el emperador Trajano alcanzó su mayor tamaño, desde Britania hasta Mesopotamia.'],
    ['Ingenieros del mundo antiguo','Los romanos construyeron miles de kilómetros de calzadas, acueductos que llevaban agua a las ciudades, puentes, termas y anfiteatros como el Coliseo. Usaban un tipo de hormigón que ha resistido casi dos mil años.'],
    ['Su herencia en nuestra lengua','El español, el italiano, el francés, el portugués y el rumano vienen del latín. Muchas palabras técnicas que usamos en ciencia e ingeniería también tienen raíz latina.']
  ],
  ev:[[-753,'Fundación legendaria de Roma'],[-27,'Augusto se convierte en el primer emperador'],[80,'Se inaugura el Coliseo'],[476,'Cae el Imperio romano de Occidente'],[1453,'Cae Constantinopla, capital del Imperio romano de Oriente']],
  lugar:[41.89,12.49,'Roma, Italia'],
  rel:['antiguo-egipto','leonardo-da-vinci'],
  q:['¿Qué idioma moderno viene directamente del latín?',['El español','El alemán','El inglés'],0]
},
{
  id:'independencia-centroamerica', t:'La independencia de Centroamérica', cat:'historia', arte:{m:'acta'},
  res:'El 15 de septiembre de 1821 las provincias de Centroamérica se declararon independientes de España. Después formaron una federación que se disolvió hacia 1840.',
  datos:[['Fecha','15 de septiembre de 1821'],['Lugar de la firma','Ciudad de Guatemala'],['Federación','República Federal de Centro América'],['Países que la formaron','Guatemala, El Salvador, Honduras, Nicaragua y Costa Rica']],
  sec:[
    ['El Acta de Independencia','Durante casi tres siglos Centroamérica fue parte del Reino de Guatemala, bajo la corona española. En 1821, autoridades y vecinos reunidos en la Ciudad de Guatemala firmaron el Acta de Independencia. Por eso cada 15 de septiembre se celebran las fiestas patrias en Honduras y en sus vecinos.'],
    ['Una sola nación','En 1823 las provincias se declararon libres de todo poder extranjero y en 1824 se dieron una constitución como República Federal. Francisco Morazán, nacido en Tegucigalpa, fue su presidente y su gran defensor.'],
    ['La separación','Las diferencias entre liberales y conservadores y entre las provincias debilitaron la federación. Entre 1838 y 1840 cada estado siguió su propio camino como país independiente.']
  ],
  ev:[[1821,'Firma del Acta de Independencia de Centroamérica'],[1824,'Primera Constitución de la República Federal'],[1838,'Comienza la separación de los estados federados']],
  lugar:[14.64,-90.51,'Ciudad de Guatemala'],
  rel:['francisco-morazan','honduras'],
  q:['¿En qué fecha se firmó el Acta de Independencia de Centroamérica?',['15 de septiembre de 1821','20 de julio de 1810','3 de octubre de 1792'],0]
},
{
  id:'revolucion-industrial', t:'La Revolución Industrial', cat:'historia', arte:{m:'fabrica'},
  res:'Gran cambio que comenzó en Gran Bretaña a mediados del siglo XVIII, cuando las máquinas de vapor y las fábricas reemplazaron gran parte del trabajo hecho a mano.',
  datos:[['Inicio','Gran Bretaña, hacia 1760'],['Fuente de energía','Carbón y vapor'],['Invento clave','Máquina de vapor mejorada de James Watt'],['Primer tren público a vapor','1825']],
  sec:[
    ['Máquinas que no se cansan','La máquina de vapor convertía el calor del carbón en movimiento. James Watt la hizo mucho más eficiente y pronto movió telares, bombas de minas, barcos y locomotoras.'],
    ['Nace la fábrica','Los talleres familiares dieron paso a grandes fábricas con cientos de obreros. Las ciudades crecieron muy rápido, pero también aparecieron jornadas largas, trabajo infantil y contaminación, lo que impulsó las primeras leyes laborales.'],
    ['La segunda etapa','Desde finales del siglo XIX la electricidad, el acero y el petróleo abrieron una segunda revolución industrial, con motores eléctricos, teléfonos y centrales de energía.']
  ],
  ev:[[1764,'Hargreaves inventa la hiladora mecánica'],[1769,'James Watt patenta su máquina de vapor mejorada'],[1825,'Primer ferrocarril público a vapor, entre Stockton y Darlington']],
  lugar:[53.48,-2.24,'Mánchester, Inglaterra'],
  rel:['electricidad','nikola-tesla','imprenta'],
  q:['¿Qué combustible movía las primeras máquinas de vapor?',['El carbón','El gas natural','La gasolina'],0]
},
{
  id:'llegada-a-la-luna', t:'La llegada a la Luna', cat:'historia', arte:{m:'luna'},
  res:'El 20 de julio de 1969 la misión Apolo 11 llevó por primera vez a seres humanos a la superficie de la Luna.',
  datos:[['Misión','Apolo 11'],['Alunizaje','20 de julio de 1969'],['Tripulación','Neil Armstrong, Buzz Aldrin y Michael Collins'],['Personas que han caminado en la Luna','12']],
  sec:[
    ['La carrera espacial','En 1957 la Unión Soviética lanzó el Sputnik, el primer satélite artificial, y en 1961 Yuri Gagarin fue el primer ser humano en el espacio. Estados Unidos respondió con el programa Apolo, cuyo objetivo era llegar a la Luna antes de terminar la década.'],
    ['Un pequeño paso','El módulo lunar Eagle se posó en el Mar de la Tranquilidad. Armstrong bajó primero y dijo: «Es un pequeño paso para un hombre, pero un gran salto para la humanidad». Collins esperó en órbita en el módulo de mando.'],
    ['Después del Apolo 11','Hubo seis alunizajes hasta 1972. Los astronautas trajeron cientos de kilos de rocas lunares que todavía se estudian.']
  ],
  ev:[[1957,'Lanzamiento del Sputnik 1'],[1961,'Yuri Gagarin viaja al espacio'],[1969,'El Apolo 11 aluniza'],[1972,'Apolo 17, último viaje tripulado a la Luna']],
  lugar:[28.57,-80.65,'Centro Espacial Kennedy, Florida'],
  rel:['sistema-solar','internet'],
  q:['¿Quién fue el primer ser humano en pisar la Luna?',['Neil Armstrong','Yuri Gagarin','Buzz Aldrin'],0]
}
]);
