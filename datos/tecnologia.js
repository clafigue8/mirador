/* Mirador · Tecnología */
MIRADOR.agregar([
{
  id:'imprenta', t:'La imprenta', cat:'tecnologia', arte:{m:'imprenta'},
  res:'Máquina que permite reproducir textos e imágenes en muchas copias. La imprenta de tipos móviles de Gutenberg, hacia 1440, hizo que los libros dejaran de ser un lujo.',
  datos:[['Inventor en Europa','Johannes Gutenberg'],['Fecha','Hacia 1440, en Maguncia (Alemania)'],['Primer gran libro','Biblia de Gutenberg, hacia 1455'],['Primera imprenta en América','Ciudad de México, 1539']],
  sec:[
    ['Antes de Gutenberg','En China, hacia el año 1040, Bi Sheng ya había creado tipos móviles de arcilla. En Europa, los libros se copiaban a mano, lo que tomaba meses por ejemplar.'],
    ['Letras que se mueven','Gutenberg fabricó letras de metal fundido que se podían combinar, entintar y volver a usar, y adaptó una prensa como las que se usaban para el vino. Así podía imprimir cientos de páginas iguales.'],
    ['Consecuencias','Los libros se abarataron, más gente aprendió a leer y las ideas científicas y religiosas se difundieron rápidamente. Muchos historiadores la consideran uno de los inventos más importantes de la historia.']
  ],
  ev:[[1040,'Bi Sheng crea tipos móviles en China'],[1440,'Gutenberg desarrolla su imprenta (fecha aproximada)'],[1539,'Llega la primera imprenta de América, a Ciudad de México']],
  lugar:[50.0,8.27,'Maguncia, Alemania'],
  rel:['china','internet','revolucion-industrial'],
  q:['¿En qué ciudad desarrolló Gutenberg su imprenta?',['Maguncia','París','Venecia'],0]
},
{
  id:'internet', t:'Internet', cat:'tecnologia', arte:{m:'red'},
  res:'Red mundial que conecta millones de redes de computadoras mediante protocolos comunes. Sobre ella funcionan la web, el correo, las videollamadas y las aplicaciones.',
  datos:[['Antecesor','ARPANET, 1969'],['Protocolos base','TCP/IP, adoptados en 1983'],['Creador de la web','Tim Berners-Lee'],['Lugar donde nació la web','CERN, Suiza']],
  sec:[
    ['El primer mensaje','El 29 de octubre de 1969 dos computadoras de universidades de California intercambiaron el primer mensaje de ARPANET. Iban a escribir «LOGIN», pero el sistema falló tras las dos primeras letras.'],
    ['Un idioma común','Los protocolos TCP/IP dividen la información en paquetes, les ponen dirección y los reensamblan al llegar. El 1 de enero de 1983 ARPANET los adoptó, y desde entonces cualquier red que los use puede unirse a internet.'],
    ['La web','En 1989 Tim Berners-Lee propuso en el CERN un sistema de documentos enlazados. Así nacieron las páginas web, los enlaces y los navegadores que hoy usamos todos los días.']
  ],
  ev:[[1969,'Primer mensaje enviado por ARPANET'],[1983,'ARPANET adopta TCP/IP'],[1989,'Tim Berners-Lee propone la World Wide Web'],[1991,'La web se abre al público']],
  lugar:[46.23,6.05,'CERN, Ginebra'],
  rel:['ada-lovelace','telefono','imprenta'],
  q:['¿Qué protocolos son la base de internet?',['TCP/IP','HTML y CSS','USB'],0]
},
{
  id:'telefono', t:'El teléfono', cat:'tecnologia', arte:{m:'telefono'},
  res:'Aparato que transmite la voz a distancia convirtiéndola en señales eléctricas. Del primer modelo de 1876 se llegó al teléfono móvil que llevamos en el bolsillo.',
  datos:[['Patente','1876, Alexander Graham Bell'],['Precursor reconocido','Antonio Meucci'],['Primera llamada desde un móvil','1973'],['Principio','Convertir el sonido en señales eléctricas']],
  sec:[
    ['¿Quién lo inventó?','Alexander Graham Bell obtuvo la patente en 1876, pero otros inventores trabajaban en ideas parecidas. El italiano Antonio Meucci había desarrollado antes un aparato similar y en 2002 la Cámara de Representantes de Estados Unidos reconoció su trabajo.'],
    ['Las centrales','Al principio, operadoras conectaban las llamadas a mano en grandes tableros. Luego llegaron las centrales automáticas y, más tarde, las digitales.'],
    ['Del cable al bolsillo','En 1973 Martin Cooper hizo la primera llamada desde un teléfono móvil por las calles de Nueva York. Hoy los teléfonos inteligentes son computadoras completas conectadas a internet.']
  ],
  ev:[[1876,'Bell patenta el teléfono'],[1973,'Primera llamada desde un teléfono móvil portátil']],
  lugar:[42.36,-71.06,'Boston, Estados Unidos'],
  rel:['internet','electricidad'],
  q:['¿En qué año se hizo la primera llamada desde un teléfono móvil?',['1973','1876','1995'],0]
}
]);
