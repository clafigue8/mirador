/* Mirador · Cuentos y leyendas
   Relatos tradicionales contados con palabras propias de Mirador. */
MIRADOR.agregar([
{
  id:'el-cadejo', t:'El Cadejo', cat:'cuentos', arte:{m:'cadejo'},
  res:'Leyenda centroamericana de un perro enorme de ojos rojos que aparece de noche a quienes caminan solos. Hay un cadejo blanco que protege y uno negro que asusta.',
  datos:[['Origen','Tradición oral de Centroamérica'],['Aspecto','Perro grande, de ojos encendidos'],['Versiones','Cadejo blanco y cadejo negro'],['Cuándo aparece','En caminos oscuros, de madrugada']],
  sec:[
    ['La leyenda','Dicen los abuelos que cuando alguien vuelve tarde a casa por un camino de tierra, a veces oye pasos detrás de los suyos. Si se voltea, ve un perro grande, más grande que cualquier perro del pueblo, con los ojos como brasas.'],
    ['El blanco y el negro','El cadejo blanco acompaña en silencio al caminante hasta la puerta de su casa para que nada malo le pase. El negro, en cambio, se divierte asustando y persigue a quienes andan en malos pasos. Por eso las abuelas aconsejan volver temprano.'],
    ['Qué nos enseña','Como muchas leyendas, el Cadejo servía para cuidar a los jóvenes: no andar solos de noche y respetar el camino. Cada país y cada pueblo cuenta su propia versión.']
  ],
  rel:['la-llorona'],
  q:['Según la leyenda, ¿qué hace el cadejo blanco?',['Protege al caminante','Lo hace perderse','Le roba la sombra'],0]
},
{
  id:'la-llorona', t:'La Llorona', cat:'cuentos', arte:{m:'luna-lamento'},
  res:'Una de las leyendas más conocidas de América Latina: el lamento de una mujer que, de noche, busca a sus hijos junto al agua.',
  datos:[['Origen','México y toda América Latina'],['Su grito','«¡Ay, mis hijos!»'],['Dónde aparece','Ríos, lagos y calles oscuras'],['Tipo de relato','Leyenda de espanto']],
  sec:[
    ['El lamento','En muchas ciudades y pueblos se dice que, a medianoche, se oye a una mujer llorar a lo lejos. Su llanto suena cerca cuando está lejos y lejos cuando está cerca.'],
    ['La historia','Las versiones cambian, pero casi todas hablan de una madre que perdió a sus hijos en el agua y quedó condenada a buscarlos para siempre, vestida de blanco.'],
    ['Una leyenda que viaja','Algunos estudiosos relacionan esta historia con relatos más antiguos de la época mexica. Hoy aparece en canciones, películas y obras de teatro.']
  ],
  rel:['el-cadejo','mexico'],
  q:['¿Qué grito se le atribuye a La Llorona?',['«¡Ay, mis hijos!»','«¡Ven conmigo!»','«¡Mi tesoro!»'],0]
},
{
  id:'la-liebre-y-la-tortuga', t:'La liebre y la tortuga', cat:'cuentos', arte:{m:'carrera'},
  res:'Fábula atribuida a Esopo, narrador de la antigua Grecia, sobre una liebre presumida y una tortuga constante.',
  datos:[['Autor tradicional','Esopo'],['Época','Grecia antigua, siglo VI a.C.'],['Tipo de relato','Fábula'],['Moraleja','La constancia vence a la prisa']],
  sec:[
    ['El reto','La liebre se burlaba siempre de lo lento que caminaba la tortuga. Cansada, la tortuga la retó a una carrera. Todos los animales del bosque se reunieron para verla.'],
    ['La siesta','La liebre salió disparada y, al ver que la tortuga quedaba muy atrás, se echó a dormir bajo un árbol. La tortuga siguió paso a paso, sin detenerse nunca.'],
    ['El final','Cuando la liebre despertó, corrió con todas sus fuerzas, pero la tortuga ya cruzaba la meta. Moraleja: quien avanza con constancia llega más lejos que quien confía solo en su talento.']
  ],
  ev:[[-600,'Época en que se sitúa a Esopo (aproximada)']],
  rel:['la-cigarra-y-la-hormiga'],
  q:['¿Por qué perdió la liebre la carrera?',['Se quedó dormida','Se perdió en el bosque','Se lastimó una pata'],0]
},
{
  id:'la-cigarra-y-la-hormiga', t:'La cigarra y la hormiga', cat:'cuentos', arte:{m:'hormiga'},
  res:'Fábula de Esopo, contada también por La Fontaine, sobre una cigarra que canta todo el verano y una hormiga que trabaja para el invierno.',
  datos:[['Autor tradicional','Esopo'],['Versión famosa','Jean de La Fontaine, 1668'],['Tipo de relato','Fábula'],['Moraleja','Prepararse a tiempo']],
  sec:[
    ['El verano','Mientras la cigarra cantaba feliz bajo el sol, la hormiga cargaba granos de un lado a otro. «¿Por qué trabajas tanto si hace buen tiempo?», le preguntaba la cigarra.'],
    ['El invierno','Llegó el frío y la cigarra no tenía nada que comer. Tocó a la puerta de la hormiga, que tenía su despensa llena.'],
    ['Dos finales','En la versión antigua la hormiga le niega la comida. En muchas versiones modernas la comparte y la cigarra promete cambiar. La enseñanza es la misma: hay que prepararse para los tiempos difíciles.']
  ],
  ev:[[1668,'La Fontaine publica sus Fábulas']],
  rel:['la-liebre-y-la-tortuga'],
  q:['¿Qué hacía la cigarra durante el verano?',['Cantar','Guardar comida','Construir su casa'],0]
}
]);
