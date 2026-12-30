/* Mirador · Ciencia */
MIRADOR.agregar([
{
  id:'sistema-solar', t:'El sistema solar', cat:'ciencia', arte:{m:'planetas'},
  res:'El Sol y todo lo que gira a su alrededor: ocho planetas, sus lunas, planetas enanos, asteroides y cometas. Se formó hace unos 4600 millones de años.',
  datos:[['Edad','Unos 4600 millones de años'],['Planetas','8'],['Planeta más grande','Júpiter'],['La luz del Sol tarda en llegar a la Tierra','Unos 8 minutos']],
  sec:[
    ['Los ocho planetas','Mercurio, Venus, la Tierra y Marte son rocosos. Júpiter y Saturno son gigantes de gas, y Urano y Neptuno, gigantes helados. En 2006 Plutón pasó a llamarse planeta enano.'],
    ['El Sol','Es una estrella mediana que concentra casi toda la masa del sistema solar. En su centro, el hidrógeno se transforma en helio y libera la energía que nos llega como luz y calor.'],
    ['Cómo lo descubrimos','En 1543 Copérnico propuso que la Tierra gira alrededor del Sol. En 1610 Galileo vio con su telescopio cuatro lunas de Júpiter. Hoy las sondas espaciales han visitado todos los planetas.']
  ],
  ev:[[1543,'Copérnico publica su modelo con el Sol en el centro'],[1610,'Galileo observa las lunas de Júpiter'],[1977,'Despegan las sondas Voyager'],[2006,'Plutón es reclasificado como planeta enano']],
  rel:['llegada-a-la-luna','energia-solar'],
  q:['¿Cuál es el planeta más grande del sistema solar?',['Júpiter','Saturno','Neptuno'],0]
},
{
  id:'electricidad', t:'La electricidad', cat:'ciencia', arte:{m:'rayo'},
  res:'Forma de energía producida por el movimiento de cargas eléctricas. Está en los rayos, en nuestras neuronas y en cada aparato que conectamos a un tomacorriente.',
  datos:[['Unidad de tensión','Voltio (V)'],['Unidad de corriente','Amperio (A)'],['Unidad de resistencia','Ohmio (Ω)'],['Relación básica','Ley de Ohm: V = I × R']],
  sec:[
    ['De la chispa al enchufe','Hace más de 2500 años, en Grecia, se notó que el ámbar frotado atraía objetos pequeños. En 1752 Benjamin Franklin mostró con una cometa que los rayos son electricidad. En 1800 Alessandro Volta creó la primera pila.'],
    ['Inducción','En 1831 Michael Faraday descubrió que un imán en movimiento produce corriente en un cable. Ese principio es la base de los generadores de las centrales eléctricas y de los transformadores.'],
    ['Corriente continua y alterna','En la corriente continua las cargas fluyen en un solo sentido, como en una batería. En la alterna cambian de sentido muchas veces por segundo, lo que facilita elevar y bajar la tensión con transformadores para llevarla lejos.']
  ],
  ev:[[1752,'Experimento de la cometa de Franklin'],[1800,'Volta inventa la pila'],[1831,'Faraday descubre la inducción electromagnética'],[1882,'Abre en Nueva York una de las primeras centrales eléctricas públicas']],
  rel:['nikola-tesla','energia-solar','revolucion-industrial'],
  q:['¿Quién inventó la primera pila eléctrica?',['Alessandro Volta','Benjamin Franklin','Michael Faraday'],0]
},
{
  id:'energia-solar', t:'La energía solar fotovoltaica', cat:'ciencia', arte:{m:'sol-panel'},
  res:'Tecnología que convierte la luz del Sol directamente en electricidad mediante celdas de materiales semiconductores, casi siempre de silicio.',
  datos:[['Efecto descubierto','1839, por Edmond Becquerel'],['Primera celda de silicio práctica','1954'],['Material más usado','Silicio'],['Equipo que la adapta a la red','Inversor']],
  sec:[
    ['Cómo funciona una celda','Cuando la luz llega a la celda, sus fotones dan energía a electrones del semiconductor. La unión entre dos capas de silicio distintas los empuja en una dirección y así aparece una corriente continua.'],
    ['De la celda al sistema','Las celdas se conectan en serie para formar módulos o paneles, y los paneles se agrupan en arreglos. Un inversor convierte la corriente continua en alterna para usarla en casa o inyectarla a la red.'],
    ['Cómo se modela','Para simular un panel, los ingenieros usan circuitos equivalentes como el modelo de un diodo, que representa la celda con una fuente de corriente, un diodo y dos resistencias.']
  ],
  ev:[[1839,'Becquerel observa el efecto fotovoltaico'],[1954,'Laboratorios Bell presentan la primera celda solar de silicio práctica'],[1958,'El satélite Vanguard 1 usa celdas solares en el espacio']],
  rel:['electricidad','sistema-solar','nikola-tesla'],
  q:['¿Qué equipo convierte la corriente continua de los paneles en corriente alterna?',['El inversor','El transformador','El diodo'],0]
},
{
  id:'corazon-humano', t:'El corazón humano', cat:'ciencia', arte:{m:'corazon'},
  res:'Músculo del tamaño de un puño que bombea la sangre por todo el cuerpo. Late unas 100 000 veces al día sin descansar.',
  datos:[['Cavidades','4: dos aurículas y dos ventrículos'],['Latidos por día','Unos 100 000'],['Sangre bombeada en reposo','Unos 5 litros por minuto'],['Primer trasplante','1967']],
  sec:[
    ['Dos bombas en una','El lado derecho recibe la sangre que ya usó el cuerpo y la envía a los pulmones. El lado izquierdo recibe la sangre con oxígeno de los pulmones y la impulsa por la aorta hacia todo el organismo.'],
    ['El latido','Un grupo de células especiales, el nódulo sinusal, produce pequeños impulsos eléctricos que hacen contraer el músculo. Ese ritmo es el que se ve en un electrocardiograma.'],
    ['Cómo se descubrió la circulación','En 1628 el médico inglés William Harvey demostró que la sangre circula en un circuito cerrado impulsada por el corazón. En 1967 Christiaan Barnard hizo en Ciudad del Cabo el primer trasplante de corazón entre personas.']
  ],
  ev:[[1628,'William Harvey describe la circulación de la sangre'],[1967,'Primer trasplante de corazón humano']],
  lugar:[-33.94,18.46,'Ciudad del Cabo, Sudáfrica'],
  rel:['adn','leonardo-da-vinci','electricidad'],
  q:['¿Cuántas cavidades tiene el corazón humano?',['Cuatro','Dos','Seis'],0]
},
{
  id:'adn', t:'El ADN', cat:'ciencia', arte:{m:'adn'},
  res:'Molécula con forma de doble hélice que guarda las instrucciones para formar y hacer funcionar a todos los seres vivos.',
  datos:[['Nombre completo','Ácido desoxirribonucleico'],['Forma','Doble hélice'],['Bases','Adenina, timina, citosina y guanina'],['Genoma humano completo','2003']],
  sec:[
    ['Un código de cuatro letras','La información del ADN está escrita con cuatro bases: A, T, C y G. La A siempre se empareja con la T y la C con la G. El orden de esas letras forma los genes.'],
    ['La doble hélice','En 1953 James Watson y Francis Crick propusieron su forma de escalera retorcida. Fue clave la imagen de rayos X conocida como Fotografía 51, obtenida en el laboratorio de Rosalind Franklin.'],
    ['Leer el genoma','El Proyecto Genoma Humano terminó en 2003 de leer casi todo el ADN de nuestra especie. Hoy esa información ayuda a diagnosticar enfermedades y a entender nuestra historia.']
  ],
  ev:[[1869,'Friedrich Miescher aísla por primera vez el ADN'],[1953,'Se describe la doble hélice del ADN'],[2003,'Se completa el Proyecto Genoma Humano']],
  lugar:[52.2,0.12,'Cambridge, Inglaterra'],
  rel:['corazon-humano','marie-curie'],
  q:['¿Con qué base se empareja siempre la adenina?',['Timina','Guanina','Citosina'],0]
}
]);
