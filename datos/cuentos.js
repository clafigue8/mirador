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
  rel:['la-sucia','la-llorona'],
  q:['Según la leyenda, ¿qué hace el cadejo blanco?',['Protege al caminante','Lo hace perderse','Le roba la sombra'],0]
},
{
  id:'la-sucia', t:'La Sucia', cat:'cuentos', arte:{m:'rio-noche'},
  res:'Leyenda hondureña de una mujer que fue dejada plantada el día de su boda y que, según cuentan, aparece junto a los ríos para asustar a los hombres que andan de parranda.',
  datos:[['Origen','Honduras y países vecinos'],['Dónde aparece','Ríos, quebradas y pozas'],['Aspecto','Mujer de cabello largo y vestido blanco'],['A quién asusta','A los enamorados infieles y a los parranderos']],
  sec:[
    ['La novia abandonada','Se cuenta que hace mucho una muchacha muy bonita esperó en vano a su novio el día de la boda. De la tristeza se fue a vagar junto al río, todavía con su vestido de novia, y nunca más volvió.'],
    ['La aparición','Desde entonces, algunos hombres que regresan tarde y con tragos dicen haber visto a una mujer hermosa peinando su largo cabello a la orilla del agua. Cuando se acercan, ella voltea y su cara se vuelve espantosa.'],
    ['Por qué se cuenta','La historia advertía contra el engaño y la parranda. Todavía hoy se cuenta en las noches, sobre todo en los pueblos con ríos.']
  ],
  rel:['el-cadejo','la-llorona','honduras'],
  q:['¿Dónde se dice que aparece La Sucia?',['A la orilla de los ríos','En las cuevas','En los campanarios'],0]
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
  rel:['la-sucia','el-cadejo','mexico'],
  q:['¿Qué grito se le atribuye a La Llorona?',['«¡Ay, mis hijos!»','«¡Ven conmigo!»','«¡Mi tesoro!»'],0]
},
{
  id:'lluvia-de-peces', t:'La lluvia de peces de Yoro', cat:'cuentos', arte:{m:'lluvia-peces'},
  res:'En Yoro, Honduras, después de fuertes tormentas a mitad de año aparecen pequeños peces vivos sobre la tierra. La tradición lo relaciona con las oraciones de un sacerdote del siglo XIX.',
  datos:[['Lugar','Departamento de Yoro, Honduras'],['Época','Entre mayo y julio'],['Personaje de la leyenda','Padre Manuel de Jesús Subirana'],['Celebración','Festival de la Lluvia de Peces']],
  sec:[
    ['Lo que se ve','Tras una tormenta intensa, con rayos y viento fuerte, los vecinos encuentran cientos de peces pequeños en los potreros. Salen con baldes a recogerlos y muchas familias los cocinan ese mismo día.'],
    ['La leyenda','Se cuenta que el misionero Manuel de Jesús Subirana, que recorrió la región a mediados del siglo XIX, vio la pobreza de la gente y pidió al cielo que les enviara alimento. Desde entonces, dicen, llueven peces.'],
    ['Lo que dice la ciencia','No hay una explicación comprobada. Algunos proponen trombas que levantan peces de ríos o del mar; otros, que los peces salen de corrientes subterráneas cuando el agua sube. Sigue siendo un misterio.']
  ],
  lugar:[15.14,-87.13,'Yoro, Honduras'],
  rel:['honduras','la-sucia'],
  q:['¿En qué departamento de Honduras ocurre la lluvia de peces?',['Yoro','Olancho','Choluteca'],0]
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
