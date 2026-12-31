/* Mirador · Naturaleza */
MIRADOR.agregar([
{
  id:'selva-tropical', t:'La selva tropical', cat:'naturaleza', arte:{m:'selva'},
  res:'Bosque cálido y lluvioso cerca del ecuador que alberga una gran parte de las especies de plantas y animales del planeta. La Amazonía, compartida por nueve países, es la más extensa del mundo.',
  datos:[['Lluvia anual','Muy alta, a menudo más de 2000 mm'],['Selva más grande','La Amazonía'],['Países con la Amazonía','Nueve, sobre todo Brasil']],
  sec:[
    ['Pisos de vida','La selva se organiza en capas: el suelo oscuro, el sotobosque, el dosel formado por las copas de los árboles y los árboles gigantes que sobresalen. Cada capa tiene animales y plantas propios.'],
    ['Pulmón y regulador del clima','Las selvas absorben dióxido de carbono, producen oxígeno y generan buena parte de su propia lluvia. Talarlas afecta el clima de regiones enteras.'],
    ['La Amazonía','Ocupa unos 6 millones de km² y la recorre el río más caudaloso del planeta. Viven en ella cientos de pueblos indígenas, y su deforestación es uno de los grandes problemas ambientales del siglo XXI.']
  ],
  ev:[],
  lugar:[-3.4,-62.2,'Amazonía, Brasil'],
  rel:['civilizacion-maya','peru'],
  q:['¿Cuál es la selva tropical más grande del mundo?',['La Amazonía','La Mosquitia','La selva del Congo'],0]
},
{
  id:'arrecife-mesoamericano', t:'El Arrecife Mesoamericano', cat:'naturaleza', arte:{m:'arrecife'},
  res:'Sistema de arrecifes de coral que recorre unos mil kilómetros del Caribe, desde la península de Yucatán hasta las Islas de la Bahía de Honduras. Es el segundo más grande del mundo.',
  datos:[['Longitud','Cerca de 1000 km'],['Países','México, Belice, Guatemala y Honduras'],['Ranking','Segundo sistema de arrecifes más grande del mundo'],['Visitante famoso','El tiburón ballena, en Utila']],
  sec:[
    ['Construido por animales','Los corales son animales diminutos que forman colonias y fabrican un esqueleto de caliza. Con el paso de miles de años esos esqueletos forman los arrecifes.'],
    ['Una ciudad bajo el agua','Más de quinientas especies de peces viven allí, junto con tortugas marinas, mantarrayas y el tiburón ballena, el pez más grande del mundo, que se acerca a las aguas de Utila.'],
    ['Amenazas','El calentamiento del mar provoca el blanqueamiento de los corales. La contaminación y la pesca excesiva también los dañan, por eso hay áreas marinas protegidas en los cuatro países.']
  ],
  lugar:[17.3,-87.6,'Barrera de arrecifes de Belice'],
  rel:['selva-tropical'],
  q:['¿Qué son en realidad los corales?',['Animales','Plantas','Rocas'],0]
},
{
  id:'volcanes', t:'Los volcanes', cat:'naturaleza', arte:{m:'volcan'},
  res:'Aberturas en la corteza terrestre por donde sale roca fundida, gases y ceniza desde el interior del planeta. Forman montañas, islas y suelos muy fértiles.',
  datos:[['Roca fundida dentro','Magma'],['Roca fundida fuera','Lava'],['Zona con más volcanes','Cinturón de Fuego del Pacífico'],['Volcán que nació en un maizal','Paricutín, México, 1943']],
  sec:[
    ['Por qué existen','La capa exterior de la Tierra está dividida en placas que se mueven lentamente. Donde una placa se hunde bajo otra, o donde se separan, el magma encuentra camino hacia la superficie.'],
    ['Centroamérica volcánica','A lo largo de la costa del Pacífico de Centroamérica hay una cadena de volcanes. Guatemala, El Salvador, Nicaragua y Costa Rica tienen varios activos.'],
    ['Erupciones famosas','En el año 79 el Vesubio sepultó la ciudad romana de Pompeya. En 1943 un campesino de Michoacán vio nacer el Paricutín en su campo de maíz; en un año ya medía más de 300 metros.']
  ],
  ev:[[79,'El Vesubio sepulta Pompeya'],[1883,'Erupción del Krakatoa, en Indonesia']],
  lugar:[19.49,-102.25,'Volcán Paricutín, México'],
  rel:['japon','mexico','imperio-romano'],
  q:['¿Cómo se llama la roca fundida cuando sale a la superficie?',['Lava','Magma','Basalto'],0]
}
]);
