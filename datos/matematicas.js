/* Mirador · tema Matemáticas y estadística. Textos originales, con fuentes consultadas en cada artículo; ejemplos con datos inventados para Mirador.
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
MIRADOR.agregar([
 {
  "id": "estadistica-descriptiva",
  "t": "La estadística descriptiva",
  "cat": "matematicas",
  "arte": {
   "m": "mat-caja"
  },
  "lugar": [
   51.51,
   -0.13,
   "Londres, Inglaterra"
  ],
  "res": "La estadística descriptiva resume un conjunto de datos con pocas cifras y gráficas honestas: dónde está su centro, cuánto se dispersan, qué forma tienen y qué valores se salen de lo normal. Este artículo presenta cada medida con su fórmula y sus supuestos, explica por qué la varianza de una muestra se divide entre n − 1, resuelve un ejemplo paso a paso y repasa los errores más comunes al leer promedios y gráficas.",
  "datos": [
   [
    "Medida de centro robusta",
    "Mediana"
   ],
   [
    "Divisor de la varianza muestral",
    "n − 1"
   ],
   [
    "Atípicos según Tukey",
    "Fuera de Q1 − 1,5·RIC o Q3 + 1,5·RIC"
   ],
   [
    "Chebyshev con k = 2",
    "Al menos 75 % de los datos"
   ],
   [
    "Escalas de medición",
    "Nominal, ordinal, de intervalo y de razón"
   ]
  ],
  "sec": [
   [
    "Qué es y qué no es",
    "La estadística es el arte y la ciencia de reunir, analizar, presentar e interpretar datos. Se divide en dos ramas. La descriptiva resume los datos que se tienen; la inferencial usa una muestra para sacar conclusiones sobre algo más grande, y tiene su propio artículo en Mirador.\n\n### Población, muestra, parámetro y estadístico\nLa población es el conjunto completo de elementos que interesa estudiar; la muestra es la parte que de verdad se observa. Un censo mide a toda la población; una encuesta, a una muestra. Una cifra que describe a la población, como su media μ, se llama parámetro y casi nunca se conoce. La cifra equivalente calculada con la muestra, como x̄, se llama estadístico y sirve para estimar el parámetro.\n\n### Qué tipo de dato es\nAntes de calcular cualquier cosa hay que saber en qué escala está medido el dato, porque eso decide qué operaciones tienen sentido:\n\n• Nominal: solo etiquetas, como el color de un auto o la carrera de un estudiante. Se pueden contar, no ordenar.\n• Ordinal: etiquetas con orden, como «malo, regular, bueno». El orden importa, pero la distancia entre niveles no es fija.\n• De intervalo: números con distancias iguales pero sin un cero real, como la temperatura en grados Celsius. 20 °C no es «el doble de calor» que 10 °C.\n• De razón: números con un cero que significa ausencia, como el peso o el ingreso. Aquí sí tiene sentido decir «el doble».\n\nLas dos primeras dan datos cualitativos y las dos últimas, cuantitativos. También importa cuándo se tomaron: los datos de sección transversal se recogen en un mismo momento, y las series de tiempo siguen una variable a lo largo de varios periodos. Y cómo: en un estudio experimental el investigador controla una variable; en uno observacional, como una encuesta, solo mira."
   ],
   [
    "Medidas de centro",
    "La media aritmética es la suma de los datos dividida entre cuántos son:\n\nƒ x̄ = (x₁ + x₂ + … + xₙ) / n = Σxᵢ / n\nx̄: media de la muestra. xᵢ: cada dato. n: número de datos. En la población se escribe μ y se divide entre N.\n\nLa media es el punto de equilibrio de los datos: la suma de las distancias por encima es igual a la suma de las distancias por debajo. Por eso un solo valor extremo la arrastra.\n\nLa mediana es el valor del medio cuando los datos se ordenan; si n es par, el promedio de los dos centrales. Deja la mitad de los datos a cada lado y no le importa cuán lejos esté el valor más grande, así que es robusta frente a extremos. La moda es el valor que más se repite y es la única medida de centro que sirve para datos nominales.\n\n### Media ponderada y media recortada\nCuando los datos no pesan igual, como las notas de cursos con distinto número de créditos, se usa la media ponderada:\n\nƒ x̄_w = Σwᵢxᵢ / Σwᵢ\nwᵢ: peso de cada dato, por ejemplo los créditos de cada curso.\n\nLa media recortada descarta un porcentaje fijo de los valores más altos y más bajos antes de promediar. Es un punto intermedio entre la sensibilidad de la media y la robustez de la mediana.\n\n### Cuál usar\nEn datos simétricos, media y mediana casi coinciden. En datos con cola larga a la derecha, como los ingresos o el precio de las casas, la media queda por encima de la mediana, y la mediana describe mejor al caso típico. Si la media de los ingresos de un barrio sube porque llegó una sola persona muy rica, la mayoría de sus vecinos no ganó nada."
   ],
   [
    "Medidas de dispersión",
    "Dos grupos pueden tener la misma media y ser muy distintos. La dispersión mide cuánto se separan los datos de su centro.\n\nEl rango, máximo menos mínimo, es fácil pero depende solo de dos valores. La varianza promedia los cuadrados de las distancias a la media, y la desviación estándar es su raíz, que vuelve a las unidades originales:\n\nƒ s² = Σ(xᵢ − x̄)² / (n − 1)\ns² = varianza de la muestra; s = √s², desviación estándar. En la población: σ² = Σ(xᵢ − μ)² / N.\n\n### Por qué n − 1\nLas distancias a la media de la muestra siempre suman cero, así que, conocidas n − 1 de ellas, la última queda determinada: solo hay n − 1 datos libres, o grados de libertad. Además, la media muestral es, por construcción, el punto que hace mínima la suma de cuadrados, así que esa suma sale un poco menor que si se midiera desde la media verdadera μ. Dividir entre n − 1 en lugar de n corrige ese sesgo y hace que s², en promedio sobre muchas muestras, sea igual a σ². La corrección importa en muestras pequeñas y es casi irrelevante en muestras grandes.\n\n### Rango intercuartílico y coeficiente de variación\nEl rango intercuartílico (RIC) es la distancia entre el primer y el tercer cuartil, Q3 − Q1: el ancho del 50 % central de los datos. Como la mediana, no se deja arrastrar por los extremos.\n\nPara comparar la dispersión de variables con unidades o tamaños distintos se usa el coeficiente de variación:\n\nƒ CV = (s / x̄) · 100 %\nSolo tiene sentido en escalas de razón con media positiva."
   ],
   [
    "Posición, forma y valores atípicos",
    "Un percentil p es el valor que deja por debajo al p % de los datos; los cuartiles son los percentiles 25, 50 y 75. Hay varias reglas para calcularlos con pocos datos, y distintos programas dan resultados ligeramente diferentes: conviene saber cuál usa el que uno tiene a mano.\n\nLa puntuación z dice a cuántas desviaciones estándar está un dato de la media:\n\nƒ z = (x − x̄) / s\nUn z de 2 significa dos desviaciones estándar por encima de la media.\n\n### Qué tan lejos está «lejos»\nDos resultados responden esa pregunta, y conviene no confundirlos:\n\n• El teorema de Chebyshev vale para cualquier conjunto de datos: al menos 1 − 1/k² de ellos están a menos de k desviaciones estándar de la media. Con k = 2, al menos el 75 %; con k = 3, al menos el 88,9 %.\n• La regla empírica vale solo para datos con forma de campana: alrededor del 68 % queda a menos de una desviación estándar, el 95 % a menos de dos y el 99,7 % a menos de tres.\n\n### Asimetría y atípicos\nSi la cola larga está a la derecha, la distribución es asimétrica positiva y la media suele quedar a la derecha de la mediana; al revés si la cola está a la izquierda. Un valor atípico es uno inusualmente grande o pequeño: puede ser un error de captura o el dato más interesante del estudio. La regla de John Tukey marca como atípico todo lo que quede más de 1,5 RIC por debajo de Q1 o por encima de Q3, y el diagrama de caja dibuja precisamente eso: la caja va de Q1 a Q3, una raya marca la mediana y los bigotes llegan hasta los datos más extremos que no son atípicos."
   ],
   [
    "Un ejemplo paso a paso",
    "Ejemplo hecho para Mirador, con datos inventados. Nueve estudiantes anotan cuántos minutos tardan en llegar a la universidad: 8, 10, 10, 12, 13, 15, 18, 22 y 47.\n\n• Media: la suma es 155, así que x̄ = 155 / 9 ≈ 17,2 minutos.\n• Mediana: el dato del medio, el quinto, es 13 minutos.\n• Moda: 10 minutos, que aparece dos veces.\n• Varianza: la suma de los cuadrados de las distancias a 17,2 es ≈ 1149,6; dividida entre 8 da s² ≈ 143,7 minutos².\n• Desviación estándar: s ≈ 12,0 minutos, y el coeficiente de variación es ≈ 70 %.\n• Cuartiles, con la regla de tomar la mediana de cada mitad: Q1 = 10 y Q3 = 20, así que el RIC es 10.\n\n### Qué enseñan estos números\nEl límite superior de Tukey es 20 + 1,5 · 10 = 35, así que el 47 es atípico. Si se quita, la media baja de 17,2 a 13,5 y la desviación estándar de 12,0 a 4,7, mientras que la mediana apenas pasa de 13 a 12,5. La media describía a un estudiante que no existe; la mediana, al típico.\n\nHay una lección más sutil. La puntuación z del 47 es (47 − 17,2) / 12,0 ≈ 2,5, por debajo del umbral habitual de 3, así que la regla de z no lo habría detectado. El propio atípico infla la desviación estándar y se esconde detrás de ella. Por eso las reglas basadas en la mediana y los cuartiles son más fiables para encontrar valores raros."
   ],
   [
    "Relación entre dos variables",
    "Cuando se miden dos variables en los mismos elementos, la pregunta es si se mueven juntas. Para datos cualitativos se usa una tabla cruzada, que cuenta cuántos casos caen en cada combinación. Para datos cuantitativos se dibuja un diagrama de dispersión y se calcula la covarianza:\n\nƒ s_xy = Σ(xᵢ − x̄)(yᵢ − ȳ) / (n − 1)\nPositiva si las dos suben juntas; negativa si una sube cuando la otra baja.\n\nLa covarianza depende de las unidades, así que se estandariza dividiéndola entre las dos desviaciones estándar. El resultado es el coeficiente de correlación r, que va de −1 a 1 y se estudia a fondo en el artículo de regresión y correlación."
   ],
   [
    "Gráficas honestas",
    "Una gráfica bien hecha deja ver la forma de los datos de un vistazo; una mal hecha engaña aunque cada número sea correcto.\n\n• Histograma: muestra la forma de una variable cuantitativa. El ancho de las barras cambia lo que se ve: muy anchas esconden detalles, muy angostas muestran ruido.\n• Barras: comparan categorías. El eje debe empezar en cero, porque la longitud de la barra es lo que el ojo compara.\n• Pastel: solo funciona con pocas categorías que suman un todo; el ojo compara mal ángulos y áreas.\n• Diagrama de caja: resume centro, dispersión y atípicos, y permite comparar varios grupos lado a lado.\n• Diagrama de dispersión: el primer paso antes de calcular cualquier correlación.\n\n### El cuarteto de Anscombe\nEn 1973 el estadístico Francis Anscombe publicó cuatro conjuntos de datos con estadísticos casi idénticos: en los cuatro la media de x es 9, su varianza 11, la media de y 7,50, su varianza alrededor de 4,125, la correlación 0,816 y la recta de regresión y = 3,00 + 0,500x, con R² de 0,67. Dibujados, son completamente distintos: uno es una nube lineal, otro una curva, otro una recta perfecta con un solo punto fuera, y otro una columna vertical con un punto lejano que decide todo. En 2017 Justin Matejka y George Fitzmaurice llevaron la idea al extremo con la «docena del datasaurio», doce nubes de puntos, una con forma de dinosaurio, con los mismos resúmenes. La moraleja es siempre la misma: hay que mirar los datos antes de resumirlos."
   ],
   [
    "Errores comunes",
    "• Promediar porcentajes de grupos de distinto tamaño. Si un curso de 10 alumnos aprueba al 90 % y otro de 100 al 50 %, la tasa conjunta no es 70 %, sino 53,6 %: hay que ponderar.\n• Usar la media con datos muy asimétricos, como ingresos, y presentarla como el valor típico.\n• Comparar desviaciones estándar de variables con unidades o escalas distintas en lugar de usar el coeficiente de variación.\n• Aplicar la regla del 68-95-99,7 a datos que no tienen forma de campana; para eso existe Chebyshev.\n• Olvidar que la varianza está en unidades al cuadrado y compararla directamente con los datos.\n• Calcular la media de una escala ordinal, como «1 = malo, 5 = excelente», como si las distancias entre niveles fueran iguales.\n• Borrar un atípico solo porque estorba, sin investigar si es un error o un hallazgo.\n• Cortar el eje de una gráfica de barras para que una diferencia pequeña parezca enorme."
   ],
   [
    "Breve historia",
    "Se suele fechar el nacimiento de la estadística en 1662, cuando el comerciante londinense John Graunt analizó las listas semanales de muertes de Londres. Construyó la primera tabla de vida, con las probabilidades de sobrevivir a cada edad, y estimó la población de la ciudad en unas 384 000 personas con un cociente entre muertes y habitantes, el primer uso conocido de un estimador de razón.\n\nLa palabra vino después: Gottfried Achenwall usó en 1749 el alemán Statistik, «ciencia del Estado», y John Sinclair la llevó al inglés en 1791 con su Statistical Account of Scotland. En el siglo XIX el belga Adolphe Quetelet propuso la idea del «hombre promedio» para estudiar fenómenos sociales como el crimen o el matrimonio, y en 1834 se fundó en Londres la sociedad que hoy es la Royal Statistical Society; Florence Nightingale fue su primera mujer miembro.\n\nA Karl Pearson se le atribuye el término «desviación estándar», y en 1911 fundó en el University College de Londres el primer departamento universitario de estadística del mundo. Ronald Fisher usó por primera vez el término «varianza» en un artículo de 1918."
   ]
  ],
  "ev": [
   [
    1662,
    "John Graunt analiza las listas de mortalidad de Londres: nace la estadística"
   ],
   [
    1834,
    "Se funda en Londres la actual Royal Statistical Society"
   ],
   [
    1911,
    "Karl Pearson funda el primer departamento universitario de estadística"
   ],
   [
    1973,
    "Anscombe publica su cuarteto de datos engañosos"
   ]
  ],
  "rel": [
   "probabilidad-y-bayes",
   "regresion-y-correlacion",
   "muestreo-e-intervalos",
   "aprendizaje-no-supervisado"
  ],
  "q": [
   "En los datos 8, 10, 10, 12, 13, 15, 18, 22 y 47, ¿qué medida cambia menos si se quita el 47?",
   [
    "La mediana",
    "La media",
    "La desviación estándar"
   ],
   0
  ],
  "fu": [
   "Anderson, Sweeney y Williams, Estadística para administración y economía, 10.ª ed. (Cengage, 2008): índice completo y capítulo 1",
   "Wikipedia (inglés): «History of statistics»",
   "Wikipedia (inglés): «Anscombe’s quartet»",
   "Wikipedia (inglés): «Normal distribution» (regla del 68-95-99,7)"
  ]
 },
 {
  "id": "probabilidad-y-bayes",
  "t": "La probabilidad y el teorema de Bayes",
  "cat": "matematicas",
  "arte": {
   "m": "mat-bayes"
  },
  "lugar": [
   51.13,
   0.26,
   "Tunbridge Wells, Inglaterra"
  ],
  "res": "La probabilidad mide la incertidumbre con números entre 0 y 1. Este artículo explica qué significa esa cifra según tres escuelas distintas, deduce las reglas básicas a partir de los axiomas de Kolmogórov y llega al teorema de Bayes, la fórmula que dice cómo cambiar de opinión ante una evidencia nueva. Con una gráfica para mover se ve por qué una prueba médica muy buena puede equivocarse en la mayoría de sus positivos.",
  "datos": [
   [
    "Axiomas",
    "Kolmogórov, 1933"
   ],
   [
    "Teorema de Bayes",
    "Publicado en 1764, tras la muerte de Bayes"
   ],
   [
    "Thomas Bayes",
    "1702–1761, ministro presbiteriano"
   ],
   [
    "Valores posibles",
    "De 0 (imposible) a 1 (seguro)"
   ]
  ],
  "sec": [
   [
    "Qué significa una probabilidad",
    "Decir que la probabilidad de lluvia es 0,3 parece claro hasta que se pregunta qué quiere decir. Hay tres respuestas clásicas:\n\n• Clásica: si todos los resultados son igual de posibles, la probabilidad es el número de casos favorables entre el número de casos posibles. Sirve para dados y barajas, y falla cuando los casos no son simétricos.\n• Frecuentista: la probabilidad es la proporción a la que tiende un resultado cuando el experimento se repite muchísimas veces. Es objetiva, pero no se aplica bien a sucesos únicos, como «que gane este candidato».\n• Subjetiva o bayesiana: la probabilidad es el grado de creencia de una persona, con la condición de que sus creencias sean coherentes entre sí. Se aplica a cualquier cosa, pero dos personas razonables pueden empezar con números distintos.\n\nLas tres escuelas usan las mismas reglas de cálculo; discuten qué representan los números.\n\n### Los axiomas\nEn 1933 el matemático ruso Andréi Kolmogórov fundó la teoría moderna con tres axiomas. Si Ω es el conjunto de todos los resultados posibles y A, B son sucesos:\n\nƒ P(A) ≥ 0\nƒ P(Ω) = 1\nƒ P(A ∪ B) = P(A) + P(B), si A y B no pueden ocurrir a la vez\nEl tercero se extiende a cualquier sucesión de sucesos que no se traslapen."
   ],
   [
    "Las reglas básicas",
    "Todo lo demás se deduce de los axiomas. La probabilidad de que algo no ocurra es uno menos la de que ocurra:\n\nƒ P(no A) = 1 − P(A)\n\nCuando dos sucesos sí pueden ocurrir juntos, al sumarlos se cuenta dos veces la parte común, y hay que restarla:\n\nƒ P(A ∪ B) = P(A) + P(B) − P(A ∩ B)\nA ∪ B: ocurre A, B o ambos. A ∩ B: ocurren los dos.\n\n### Probabilidad condicional\nSaber que algo pasó cambia las probabilidades. La probabilidad de A sabiendo que ocurrió B restringe el universo a los casos de B:\n\nƒ P(A | B) = P(A ∩ B) / P(B), con P(B) > 0\nDe ahí sale la regla de la multiplicación: P(A ∩ B) = P(A | B) · P(B).\n\nDos sucesos son independientes si saber uno no cambia la probabilidad del otro, es decir, si P(A | B) = P(A). En ese caso, y solo en ese, P(A ∩ B) = P(A) · P(B). Independiente no es lo mismo que excluyente: dos sucesos excluyentes con probabilidad positiva son muy dependientes, porque si ocurre uno, el otro queda descartado.\n\n### Contar\nCuando los casos son igual de probables, calcular probabilidades es contar. El número de formas de escoger k objetos de n sin importar el orden es\n\nƒ C(n, k) = n! / (k! · (n − k)!)\nn! = n · (n − 1) · … · 1. Por ejemplo, C(5, 2) = 10."
   ],
   [
    "El teorema de Bayes",
    "Casi siempre se conoce una probabilidad condicional en un sentido y se necesita en el otro. Un laboratorio sabe con qué frecuencia su prueba da positivo en una persona enferma, P(positivo | enfermo); el paciente quiere saber P(enfermo | positivo). El teorema de Bayes hace el cambio:\n\nƒ P(H | D) = P(D | H) · P(H) / P(D)\nH: hipótesis. D: datos o evidencia.\n\nCada pieza tiene nombre. P(H) es la probabilidad previa, lo que se creía antes de ver los datos. P(D | H) es la verosimilitud, qué tan esperables son los datos si la hipótesis es cierta. P(H | D) es la probabilidad posterior, la creencia actualizada. El denominador se calcula con la ley de la probabilidad total, sumando todas las maneras de obtener los datos:\n\nƒ P(D) = P(D | H) · P(H) + P(D | no H) · P(no H)\n\nLa idea de fondo es sencilla: una evidencia apoya una hipótesis en la medida en que es más probable si la hipótesis es cierta que si es falsa. Y la conclusión depende siempre de dónde se partía."
   ],
   [
    "Un ejemplo paso a paso",
    "Ejemplo hecho para Mirador, con datos inventados. Una enfermedad afecta al 1 % de la población. Una prueba detecta al 90 % de los enfermos (sensibilidad) y da negativo al 95 % de los sanos (especificidad). Una persona da positivo. ¿Qué probabilidad tiene de estar enferma?\n\nLa forma más clara es pensar en 10 000 personas, lo que el psicólogo Gerd Gigerenzer llama frecuencias naturales:\n\n• Enfermas: 1 % de 10 000 = 100. La prueba detecta a 90.\n• Sanas: 9900. El 5 % da un falso positivo: 495.\n• Positivos en total: 90 + 495 = 585.\n• Enfermos entre los positivos: 90 / 585 ≈ 15,4 %.\n\nCon la fórmula se llega a lo mismo: P(enfermo | +) = 0,90 · 0,01 / (0,90 · 0,01 + 0,05 · 0,99) ≈ 0,154. Una prueba que acierta en más del 90 % de los casos se equivoca en cinco de cada seis positivos, porque los sanos son tantos que sus pocos errores superan a los aciertos entre los enfermos.\n\nSi la misma persona se repite la prueba y vuelve a dar positivo, el 15,4 % se convierte en la nueva probabilidad previa, y la posterior sube a cerca del 77 %, siempre que los errores de las dos pruebas sean independientes. Así funciona el aprendizaje bayesiano: cada resultado actualiza el anterior."
   ],
   [
    "La falacia de la tasa base",
    "Lo que muestra el ejemplo tiene nombre: la falacia de la tasa base. Las personas tienden a fijarse en la información del caso, como la precisión de la prueba, y a olvidar qué tan común es la condición.\n\nUn caso clásico es el del alcoholímetro. Si 1 de cada 1000 conductores va ebrio y el aparato da falso positivo al 5 % de los sobrios, en 1000 controles habrá 1 positivo verdadero y unos 50 falsos. Un positivo indica ebriedad apenas un 2 % de las veces, aunque mucha gente responde que el 95 %.\n\nLa misma prueba, con la misma calidad, es muy fiable donde la condición es común y casi inútil donde es rara. Por eso los programas de detección masiva se diseñan con pruebas en dos pasos, y por eso un resultado positivo aislado en una población de bajo riesgo pide confirmación. Gigerenzer y otros han mostrado que presentar los datos como conteos, «90 de 585», ayuda mucho más que dar porcentajes condicionales, y organizaciones de salud recomiendan ese formato."
   ],
   [
    "Bayesianos y frecuentistas",
    "La estadística moderna se divide en dos tradiciones que usan la probabilidad de forma distinta.\n\nPara los frecuentistas, un parámetro como la media de una población es un número fijo, aunque desconocido, y no tiene probabilidad; lo aleatorio son los datos. De ahí salen los intervalos de confianza y los valores p. Para los bayesianos, el parámetro desconocido sí puede tener una distribución de probabilidad que expresa la incertidumbre sobre él, y el teorema de Bayes la actualiza con los datos.\n\nLa crítica habitual al enfoque bayesiano es que la conclusión depende de la probabilidad previa, que puede parecer arbitraria. Sus defensores responden que hacer explícitos los supuestos es mejor que esconderlos, y que con muchos datos la previa pesa cada vez menos. La crítica habitual al enfoque frecuentista es que sus resultados se malinterpretan casi siempre en clave bayesiana, como cuando se lee un valor p como la probabilidad de que la hipótesis sea falsa. En la práctica, muchos estadísticos usan las dos herramientas según el problema."
   ],
   [
    "Errores comunes",
    "• Confundir P(A | B) con P(B | A). La probabilidad de que un enfermo dé positivo no es la de que un positivo esté enfermo.\n• La falacia del jugador: creer que después de cinco caras seguidas es más probable que salga cruz. Una moneda no tiene memoria; los lanzamientos son independientes.\n• Multiplicar probabilidades de sucesos que no son independientes, como el riesgo de que fallen dos equipos que comparten la misma fuente de energía.\n• Sumar probabilidades de sucesos que pueden ocurrir juntos, sin restar la parte común.\n• Olvidar la tasa base al interpretar una prueba, un perfil o una alarma.\n• Creer que probabilidad cero significa imposible: en una variable continua, cada valor exacto tiene probabilidad cero y aun así alguno ocurre."
   ],
   [
    "Breve historia",
    "El cálculo de probabilidades nació en las mesas de juego. Hacia 1654 Blaise Pascal y Pierre de Fermat resolvieron por carta el problema de los puntos: cómo repartir con justicia lo apostado cuando una partida se interrumpe antes de terminar. Luca Pacioli había propuesto en 1494 un reparto según las rondas ganadas, y Niccolò Tartaglia mostró que daba resultados absurdos. En 1657 Christiaan Huygens publicó el primer tratado sistemático de probabilidad.\n\nThomas Bayes (1702–1761) fue un ministro presbiteriano inglés que vivió en Tunbridge Wells. Fue elegido miembro de la Royal Society en 1742 sin haber publicado nada de matemáticas con su nombre. Su ensayo sobre un problema de la doctrina de las probabilidades, que trataba de estimar la probabilidad de un suceso a partir de cuántas veces había ocurrido y fallado, apareció en 1764 en las Philosophical Transactions, después de su muerte, gracias a su amigo Richard Price, que lo envió a la Royal Society. Pierre-Simon Laplace aceptó sus conclusiones en una memoria de 1781 y desarrolló el método hasta convertirlo en herramienta de trabajo.\n\nLa teoría quedó sobre bases firmes en 1933, cuando Kolmogórov publicó sus Fundamentos de la teoría de la probabilidad."
   ]
  ],
  "graf": [
   3,
   "bayes",
   "Pruébalo tú: ¿qué tan confiable es un positivo?"
  ],
  "ev": [
   [
    1654,
    "Pascal y Fermat resuelven por carta el problema de los puntos"
   ],
   [
    1764,
    "Se publica el ensayo póstumo de Thomas Bayes sobre probabilidades"
   ],
   [
    1933,
    "Kolmogórov publica los axiomas de la probabilidad"
   ]
  ],
  "rel": [
   "estadistica-descriptiva",
   "distribuciones-de-probabilidad",
   "pruebas-de-hipotesis",
   "modelos-de-lenguaje"
  ],
  "q": [
   "Una prueba detecta al 90 % de los enfermos y da falso positivo al 5 % de los sanos. Si la enfermedad afecta al 1 %, ¿qué parte de los positivos está enferma?",
   [
    "Alrededor del 15 %",
    "Alrededor del 90 %",
    "Alrededor del 95 %"
   ],
   0
  ],
  "fu": [
   "MacTutor History of Mathematics (Universidad de St Andrews): biografía de Thomas Bayes",
   "Wikipedia (inglés): «Probability axioms»",
   "Wikipedia (inglés): «Problem of points»",
   "Wikipedia (inglés): «Base rate fallacy»"
  ]
 },
 {
  "id": "distribuciones-de-probabilidad",
  "t": "Las distribuciones de probabilidad",
  "cat": "matematicas",
  "arte": {
   "m": "mat-campana"
  },
  "lugar": [
   51.54,
   9.93,
   "Gotinga, Alemania"
  ],
  "res": "Una distribución de probabilidad dice qué valores puede tomar una cantidad incierta y con qué probabilidad. Unas pocas distribuciones describen una cantidad enorme de fenómenos: la binomial cuenta éxitos, la de Poisson cuenta sucesos raros, la exponencial mide esperas y la normal aparece cada vez que se suman muchas pequeñas causas. Este artículo da sus fórmulas, sus supuestos y cuándo fallan, y trae una campana para mover.",
  "datos": [
   [
    "Regla empírica",
    "68 %, 95 % y 99,7 % a 1, 2 y 3 desviaciones"
   ],
   [
    "Poisson",
    "Media igual a la varianza: λ"
   ],
   [
    "Primera curva normal",
    "Abraham de Moivre, 1733"
   ],
   [
    "Teorema central del límite",
    "Laplace, 1810"
   ],
   [
    "Caballería prusiana",
    "Bortkiewicz, 1898"
   ]
  ],
  "sec": [
   [
    "Variables aleatorias",
    "Una variable aleatoria asigna un número a cada resultado de un experimento: cuántas llamadas llegan en una hora, cuánto mide una persona elegida al azar. Es discreta si sus valores se pueden contar, como 0, 1, 2…, y continua si puede tomar cualquier valor de un intervalo.\n\nUna variable discreta se describe con su función de probabilidad, que da P(X = x) para cada valor. Una continua se describe con una función de densidad f(x): la probabilidad ya no está en los puntos sino en las áreas bajo la curva, y por eso P(X = x) vale cero para cualquier valor exacto.\n\n### Valor esperado y varianza\nEl valor esperado es el promedio a largo plazo, cada valor pesado por su probabilidad:\n\nƒ E(X) = μ = Σ x · P(X = x)\nƒ Var(X) = σ² = Σ (x − μ)² · P(X = x)\nEn el caso continuo, las sumas se vuelven integrales.\n\nEl valor esperado de una lotería puede ser negativo aunque alguien gane cada semana: describe lo que pasa en promedio, no en un caso. Dos propiedades se usan constantemente. Las esperanzas siempre se suman, E(X + Y) = E(X) + E(Y). Las varianzas solo se suman si las variables son independientes, y nunca se restan: Var(X − Y) también es Var(X) + Var(Y)."
   ],
   [
    "La binomial",
    "Se repite n veces un ensayo con dos resultados, éxito o fracaso, con la misma probabilidad de éxito p en cada uno y sin que un ensayo influya en otro. El número de éxitos X sigue una distribución binomial:\n\nƒ P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ\nn: número de ensayos. p: probabilidad de éxito. k: número de éxitos, de 0 a n. C(n, k): formas de escoger qué ensayos son éxitos.\nƒ E(X) = n·p    Var(X) = n·p·(1 − p)\n\nLos supuestos importan. Si se extraen piezas de un lote pequeño sin devolverlas, p cambia de una extracción a la siguiente y la distribución correcta es la hipergeométrica. La binomial sirve como aproximación cuando la muestra es menos del 5 % del lote.\n\n### Ejemplo con datos inventados\nUn examen tiene 10 preguntas con cuatro opciones cada una, y alguien responde todo al azar: n = 10 y p = 0,25. Espera acertar 2,5 preguntas, con una desviación estándar de 1,37. La probabilidad de acertar seis o más, sumando los casos de 6 a 10, es de apenas 1,97 %, menos de una vez en cincuenta."
   ],
   [
    "La de Poisson",
    "Cuando se cuentan sucesos que ocurren al azar en un intervalo de tiempo o de espacio, con una tasa media constante, independientes entre sí y sin que dos ocurran en el mismo instante, el número de sucesos sigue una distribución de Poisson:\n\nƒ P(X = k) = λᵏ · e^(−λ) / k!\nλ: número medio de sucesos en el intervalo. e ≈ 2,718. k: 0, 1, 2… sin límite.\nƒ E(X) = Var(X) = λ\n\nQue la media sea igual a la varianza es una prueba rápida. Si unos conteos tienen una varianza mucho mayor que su media, hay sobredispersión: los sucesos llegan en racimos y la Poisson subestimará los días malos.\n\nLa Poisson también aproxima a la binomial cuando hay muchos ensayos y una probabilidad pequeña, con λ = n·p. Una regla habitual pide n ≥ 20 y p ≤ 0,05; con n ≥ 100 y n·p ≤ 10 la aproximación es excelente.\n\n### Ejemplo con datos inventados\nUna línea de atención recibe en promedio 3 llamadas cada cinco minutos. La probabilidad de que en cinco minutos no llegue ninguna es e⁻³ ≈ 4,98 %. La de que lleguen seis o más, el doble de lo normal, es de 8,39 %: más de una vez en doce intervalos. Quien dimensiona un servicio solo con el promedio se queda corto con frecuencia."
   ],
   [
    "La normal",
    "La distribución normal tiene forma de campana simétrica y queda definida por dos números, su media μ y su desviación estándar σ:\n\nƒ f(x) = (1 / (σ√(2π))) · e^(−(x − μ)² / (2σ²))\nμ: centro de la campana. σ: su ancho. El área total bajo la curva vale 1.\n\nPara calcular probabilidades se estandariza: z = (x − μ) / σ convierte cualquier normal en la normal estándar, con media 0 y desviación 1, cuyas áreas están tabuladas o en cualquier programa. Alrededor del 68 % del área queda a menos de una desviación de la media, el 95 % a menos de dos y el 99,7 % a menos de tres.\n\n### Por qué aparece en todas partes\nEl teorema central del límite dice que la suma, o el promedio, de muchas variables independientes con varianza finita se parece cada vez más a una normal, sin importar la forma de cada una. La estatura depende de muchos genes y factores pequeños; el error de una medición, de muchas perturbaciones. Por eso tantas cosas tienen forma de campana, y por eso la media de una muestra grande sigue una normal aunque los datos no la sigan, lo que sostiene buena parte de la estadística inferencial.\n\nMuchas cosas no son normales. Los ingresos, el tamaño de las ciudades o las pérdidas de un mercado tienen colas mucho más largas, y usar la normal allí hace que los sucesos extremos parezcan casi imposibles cuando no lo son.\n\n### Ejemplo con datos inventados\nUn reparto tarda en promedio 30 minutos con una desviación de 5, y sus tiempos son aproximadamente normales. ¿Qué parte de los pedidos tarda más de 40 minutos? z = (40 − 30) / 5 = 2, y el área a la derecha de 2 es 2,28 %."
   ],
   [
    "La exponencial y otras",
    "Si los sucesos llegan según un proceso de Poisson con tasa λ, el tiempo de espera hasta el siguiente sigue una distribución exponencial:\n\nƒ f(t) = λ · e^(−λt), t ≥ 0    P(T > t) = e^(−λt)    E(T) = 1/λ\n\nLa exponencial no tiene memoria: si ya se esperó diez minutos, la probabilidad de esperar diez más es la misma que al principio. Eso es exacto para la desintegración de un átomo y falso para un foco que se desgasta, donde se usan otras distribuciones, como la de Weibull.\n\nOtras que aparecen a menudo:\n\n• Uniforme: todos los valores de un intervalo son igual de probables. Es la base de los generadores de números al azar.\n• Lognormal: el logaritmo de la variable es normal. Describe cantidades que crecen por multiplicación, como ingresos o tamaños de partículas.\n• t de Student, ji cuadrado y F: no describen datos, sino estadísticos calculados con muestras. Son las que se usan en los intervalos y las pruebas de hipótesis."
   ],
   [
    "Errores comunes",
    "• Suponer que todo es normal sin mirar los datos, sobre todo cuando hay colas largas o valores que no pueden ser negativos.\n• Usar la binomial cuando los ensayos no son independientes o la probabilidad cambia, como al extraer de un lote pequeño sin devolver.\n• Aplicar la Poisson a sucesos que llegan en racimos, como reclamos después de una falla o contagios.\n• Leer la altura de una densidad como una probabilidad; en una variable continua, la probabilidad es un área.\n• Creer que el teorema central del límite hace normales a los datos. Lo que se vuelve normal es el promedio de una muestra grande, no cada dato.\n• Sumar desviaciones estándar en lugar de varianzas al combinar variables independientes."
   ],
   [
    "Breve historia",
    "En 1711 Abraham de Moivre ya trabajaba con la distribución que hoy lleva el nombre de Poisson. En 1733 el mismo de Moivre, un hugonote francés refugiado en Londres, mostró en un folleto en latín que la binomial con muchos ensayos se aproxima a una curva en forma de campana, y lo incluyó en la segunda edición de su Doctrine of Chances, de 1738. Pierre-Simon Laplace calculó en 1782 la integral que hace que el área bajo la curva valga 1 y en 1810 demostró una versión del teorema central del límite.\n\nCarl Friedrich Gauss, profesor en Gotinga, usó la curva en 1809 para justificar el método de mínimos cuadrados, al mostrar que conduce al valor más probable si los errores de medición siguen esa forma; ese mismo año el estadounidense Robert Adrain llegó a la curva por su cuenta. Por eso se la llama gaussiana, aunque Gauss no fue el primero. Karl Pearson popularizó a fines del siglo XIX el nombre de distribución normal.\n\nSiméon Denis Poisson publicó su distribución en 1837, en un estudio sobre la probabilidad de los juicios en los tribunales. Su ejemplo más famoso llegó después: en 1898 Ladislaus Bortkiewicz, en su libro La ley de los números pequeños, mostró que las muertes por coces de caballo en los cuerpos de la caballería prusiana seguían esa distribución casi a la perfección."
   ]
  ],
  "graf": [
   3,
   "normal",
   "Pruébalo tú: el área bajo la campana"
  ],
  "ev": [
   [
    1733,
    "De Moivre describe por primera vez la curva normal"
   ],
   [
    1809,
    "Gauss liga la curva normal a los errores de medición"
   ],
   [
    1837,
    "Poisson publica la distribución que lleva su nombre"
   ],
   [
    1898,
    "Bortkiewicz estudia las muertes por coces de caballo en Prusia"
   ]
  ],
  "rel": [
   "probabilidad-y-bayes",
   "muestreo-e-intervalos",
   "estadistica-descriptiva"
  ],
  "q": [
   "¿Qué distribución describe el número de llamadas que llegan a una central en cinco minutos?",
   [
    "La de Poisson",
    "La binomial",
    "La uniforme"
   ],
   0
  ],
  "fu": [
   "Wikipedia (inglés): «Normal distribution»",
   "Wikipedia (inglés): «Poisson distribution»",
   "Anderson, Sweeney y Williams, Estadística para administración y economía, 10.ª ed. (Cengage, 2008): índice completo"
  ]
 },
 {
  "id": "muestreo-e-intervalos",
  "t": "El muestreo y los intervalos de confianza",
  "cat": "matematicas",
  "arte": {
   "m": "mat-intervalos"
  },
  "lugar": [
   53.343,
   -6.287,
   "Dublín, Irlanda"
  ],
  "res": "Casi nunca se puede medir a toda una población, así que se mide una muestra y se calcula cuánto podría equivocarse esa estimación. Este artículo explica cómo se elige una muestra sin sesgo, qué es el error estándar, cómo se construye un intervalo de confianza con la normal y con la t de Student, cómo se calcula el tamaño de muestra necesario y qué significa de verdad «95 % de confianza», una frase que la mayoría lee mal.",
  "datos": [
   [
    "Margen de una encuesta de 1000",
    "Unos ±3,1 puntos al 95 %"
   ],
   [
    "Distribución t",
    "«Student», 1908"
   ],
   [
    "Intervalos de confianza",
    "Jerzy Neyman, 1937"
   ],
   [
    "Literary Digest, 1936",
    "2,38 millones de respuestas y error de casi 40 puntos"
   ],
   [
    "Error estándar de la media",
    "σ / √n"
   ]
  ],
  "sec": [
   [
    "Muestras buenas y malas",
    "Una muestra sirve si se parece a la población, y la única manera de garantizarlo sin conocer la población es elegirla al azar. En un muestreo aleatorio simple, cada grupo posible de n elementos tiene la misma probabilidad de ser elegido. Hay variantes útiles:\n\n• Estratificado: se divide la población en grupos homogéneos, como regiones o edades, y se sortea dentro de cada uno. Da estimaciones más precisas con el mismo tamaño.\n• Por conglomerados: se sortean grupos completos, como escuelas o manzanas, y se mide a todos dentro. Es más barato y algo menos preciso.\n• Sistemático: se toma uno de cada k elementos de una lista, empezando en un punto al azar. Funciona salvo que la lista tenga un patrón que coincida con k.\n\n### Sesgos\nUna muestra de conveniencia, como quienes contestan una encuesta en línea, no permite calcular errores, porque nadie sabe cómo se diferencian de los que no contestan. El sesgo de selección aparece cuando el método deja fuera a una parte de la población; el sesgo de no respuesta, cuando quienes no responden son distintos de quienes sí. Un error de este tipo no se corrige aumentando el tamaño: una muestra enorme y sesgada da una respuesta equivocada con mucha seguridad.\n\n### El caso del Literary Digest\nEn 1936 la revista estadounidense Literary Digest envió unos 10 millones de papeletas para predecir la elección presidencial y recibió unos 2,38 millones de respuestas. Pronosticó que Alf Landon ganaría con el 57 % del voto. Franklin Roosevelt ganó en todos los estados menos Maine y Vermont, con una ventaja de casi 25 puntos: el error en la diferencia entre ambos fue de unos 39 puntos. La lista salió de lectores de la revista, dueños de autos y abonados al teléfono, gente más acomodada que el promedio en plena Gran Depresión, y los estudios posteriores apuntan sobre todo al sesgo de no respuesta: los partidarios de Landon tenían más ganas de contestar. George Gallup, con una muestra de unas 50 000 personas elegidas para representar a los distintos grupos, acertó el ganador."
   ],
   [
    "La distribución de la media",
    "Si se sacaran muchas muestras de tamaño n y se calculara la media de cada una, esas medias formarían su propia distribución, llamada distribución muestral. Tiene tres propiedades clave:\n\n• Su centro es la media de la población: x̄ no tiene sesgo.\n• Su dispersión es menor que la de los datos, y baja con el tamaño de la muestra.\n• Por el teorema central del límite, se parece a una normal cuando n es grande, aunque los datos no lo sean.\n\nLa desviación estándar de esa distribución se llama error estándar:\n\nƒ EE(x̄) = σ / √n\nσ: desviación estándar de la población. n: tamaño de la muestra.\n\nLa raíz cuadrada tiene una consecuencia práctica muy dura: para reducir el error a la mitad hay que cuadruplicar la muestra. Y lo que importa es el tamaño de la muestra, no qué fracción de la población representa. Una encuesta de 1000 personas tiene casi la misma precisión en un país de diez millones que en uno de trescientos millones, siempre que la población sea mucho mayor que la muestra."
   ],
   [
    "El intervalo de confianza",
    "Un intervalo de confianza da un rango de valores plausibles para un parámetro, junto con un nivel de confianza. Su forma general es estimación ± margen de error, y el margen es un número de errores estándar.\n\n### Cuando se conoce σ, o la muestra es grande\nƒ x̄ ± z · σ / √n\nz = 1,645 para 90 % de confianza, 1,96 para 95 % y 2,576 para 99 %.\n\n### Cuando σ es desconocida: la t de Student\nEn la práctica casi nunca se conoce σ y se usa s, la desviación de la muestra. Eso añade incertidumbre, y el número que multiplica ya no es z sino t, que depende de los grados de libertad, n − 1:\n\nƒ x̄ ± t · s / √n\nSupuestos: muestra aleatoria; datos aproximadamente normales o, si no, n de al menos 30 sin atípicos fuertes.\n\nLa distribución t se parece a la normal pero tiene colas más gruesas, sobre todo con pocos datos. Con 15 grados de libertad, t vale 2,131 al 95 %; con 100, ya casi 1,98, muy cerca de 1,96.\n\n### Para una proporción\nƒ p̂ ± z · √(p̂(1 − p̂) / n)\np̂: proporción observada en la muestra. Sirve si n·p̂ y n·(1 − p̂) son ambos al menos 10."
   ],
   [
    "Ejemplos paso a paso",
    "Ejemplos hechos para Mirador, con datos inventados.\n\n### Una media\nUn fabricante prueba 16 baterías y obtiene una duración media de 41,2 horas, con s = 3,6. El error estándar es 3,6 / √16 = 0,9. Con 15 grados de libertad, t = 2,131, así que el margen es 2,131 · 0,9 ≈ 1,92 horas y el intervalo al 95 % va de 39,3 a 43,1 horas. Si se hubiera usado 1,96 en lugar de t, el intervalo habría salido demasiado angosto.\n\n### Una proporción\nEn una encuesta aleatoria de 1000 personas, el 52 % apoya una propuesta. El margen al 95 % es 1,96 · √(0,52 · 0,48 / 1000) ≈ 0,031, unos 3,1 puntos: el intervalo va de 48,9 % a 55,1 %. Como incluye valores por debajo del 50 %, la encuesta no permite afirmar que la mayoría la apoya.\n\n### Cuántas personas encuestar\nDespejando n de la fórmula del margen E:\n\nƒ n = z² · p(1 − p) / E²\nSi no se sabe nada de p, se usa 0,5, que da el n más grande posible.\n\nPara un margen de 3 puntos al 95 %: n = 1,96² · 0,25 / 0,03² ≈ 1067,1, que se redondea hacia arriba a 1068 personas. Para un margen de 1,5 puntos harían falta cuatro veces más."
   ],
   [
    "Qué significa «95 % de confianza»",
    "Es la frase más malinterpretada de la estadística. El 95 % describe el método, no un intervalo concreto: si se repitiera el muestreo muchas veces y se construyera un intervalo con cada muestra, alrededor del 95 % de esos intervalos contendría el valor verdadero. Una vez calculado un intervalo, como el de 39,3 a 43,1 horas, el parámetro está dentro o no lo está; no hay una probabilidad del 95 % en juego.\n\nTampoco significa que el 95 % de los datos caiga en el intervalo, que es una pregunta distinta y tiene una respuesta mucho más ancha, ni que una nueva muestra vaya a dar una media dentro de él con esa probabilidad. Un estudio de Rink Hoekstra y colegas publicado en 2014 encontró que estudiantes y también investigadores aceptaban con frecuencia este tipo de lecturas falsas.\n\nEl margen de error de una encuesta, además, solo cubre la variación debida al azar del muestreo. No cubre una pregunta mal redactada, una lista incompleta o la gente que no contesta, que en las encuestas reales suelen ser errores más grandes. La gráfica de abajo muestra la idea: cada raya es un intervalo de una muestra distinta, y cerca de uno de cada veinte falla."
   ],
   [
    "Errores comunes",
    "• Leer un intervalo de 95 % como «hay 95 % de probabilidad de que el valor esté aquí».\n• Creer que una muestra más grande corrige un sesgo de selección o de no respuesta.\n• Usar z en lugar de t con muestras pequeñas y σ desconocida.\n• Comparar dos encuestas diciendo que una diferencia es real solo porque los dos valores son distintos; el margen de una diferencia es mayor que el de cada encuesta.\n• Aplicar el margen de la encuesta completa a un subgrupo pequeño, como «los jóvenes de una región», que tiene un margen mucho mayor.\n• Pensar que hace falta encuestar a un porcentaje fijo de la población."
   ],
   [
    "Breve historia",
    "William Sealy Gosset (1876–1937) estudió matemáticas y química en Oxford y en 1899 entró a trabajar en la cervecería Guinness de Dublín. Allí tenía que sacar conclusiones con muy pocas muestras de cebada o de cerveza, y los métodos de la época solo servían para muestras grandes. Pasó un año en el laboratorio de Karl Pearson en Londres, entre 1906 y 1907, y en 1908 publicó en la revista Biometrika «The probable error of a mean», donde presentó la distribución que hoy se llama t. Firmó como «Student» porque Guinness prefería que sus empleados publicaran con seudónimo y no revelaran nada útil a la competencia. Parte de su trabajo consistió en simular muestras al azar con datos reales, uno de los primeros experimentos de tipo Montecarlo. Friedrich Helmert y Jacob Lüroth ya habían obtenido esa distribución en 1876 en otro contexto. Ronald Fisher la llamó distribución de Student, introdujo la letra t y en 1925 publicó la demostración completa.\n\nLos intervalos de confianza como se usan hoy se deben al polaco Jerzy Neyman, que los presentó en un artículo de 1937 en las Philosophical Transactions de la Royal Society; la idea había surgido hacia 1930 en el trabajo de su alumno Wacław Pytkowski."
   ]
  ],
  "graf": [
   4,
   "intervalos",
   "Pruébalo tú: cincuenta muestras, cincuenta intervalos"
  ],
  "ev": [
   [
    1908,
    "Gosset publica como «Student» la distribución t"
   ],
   [
    1936,
    "La encuesta del Literary Digest falla por casi 40 puntos"
   ],
   [
    1937,
    "Neyman formaliza los intervalos de confianza"
   ]
  ],
  "rel": [
   "distribuciones-de-probabilidad",
   "pruebas-de-hipotesis",
   "estadistica-descriptiva"
  ],
  "q": [
   "¿Por qué la encuesta del Literary Digest de 1936 falló pese a tener millones de respuestas?",
   [
    "Porque su muestra estaba sesgada",
    "Porque la muestra era demasiado pequeña",
    "Porque usó la distribución t"
   ],
   0
  ],
  "fu": [
   "MacTutor History of Mathematics (Universidad de St Andrews): biografía de William Sealy Gosset",
   "Wikipedia (inglés): «Student’s t-distribution»",
   "Wikipedia (inglés): «Confidence interval»",
   "Wikipedia (inglés): «The Literary Digest»",
   "Penn State, STAT 500: lección 5, intervalos de confianza",
   "Anderson, Sweeney y Williams, Estadística para administración y economía, 10.ª ed. (Cengage, 2008): índice completo"
  ]
 },
 {
  "id": "pruebas-de-hipotesis",
  "t": "Las pruebas de hipótesis y el valor p",
  "cat": "matematicas",
  "arte": {
   "m": "mat-colas"
  },
  "lugar": [
   51.81,
   -0.356,
   "Rothamsted, Harpenden, Inglaterra"
  ],
  "res": "Una prueba de hipótesis decide si unos datos son compatibles con una afirmación o si la contradicen demasiado para atribuirlo al azar. Este artículo explica la lógica de la prueba, los dos tipos de error, qué es y qué no es un valor p, cómo se hacen las pruebas más usadas (t, ji cuadrado y análisis de varianza) y por qué el umbral de 0,05 está en el centro de un debate que llevó en 2016 a la Asociación Estadounidense de Estadística a publicar una advertencia formal.",
  "datos": [
   [
    "Umbral más usado",
    "α = 0,05, propuesto por Fisher en 1925"
   ],
   [
    "Lema de Neyman–Pearson",
    "1933"
   ],
   [
    "Prueba ji cuadrado",
    "Karl Pearson, 1900"
   ],
   [
    "Declaración de la ASA",
    "2016, seis principios sobre el valor p"
   ],
   [
    "Propuesta de 2018",
    "Bajar el umbral a 0,005"
   ]
  ],
  "sec": [
   [
    "La lógica de una prueba",
    "Una prueba de hipótesis funciona como un juicio con presunción de inocencia. Se parte de una hipótesis nula, H₀, que representa «no pasa nada»: el fármaco no funciona, la máquina está bien calibrada, las dos tiendas venden igual. La hipótesis alternativa, H₁, es lo que se querría demostrar. Luego se pregunta: si H₀ fuera cierta, ¿qué tan raros serían estos datos? Si serían muy raros, se rechaza H₀; si no, se dice que no hay pruebas suficientes para rechazarla.\n\nNo rechazar H₀ no es demostrarla. Un acusado declarado no culpable no queda probado inocente; solo faltaron pruebas. Con una muestra pequeña, casi nada sale significativo, y eso no significa que no haya efecto.\n\n### Los pasos\n• Plantear H₀ y H₁, y decidir si la prueba es de una cola (H₁: μ < 250) o de dos (H₁: μ ≠ 250), antes de ver los datos.\n• Fijar el nivel de significancia α, la probabilidad de error que se acepta al rechazar.\n• Calcular un estadístico de prueba, que mide qué tan lejos están los datos de lo que predice H₀, en errores estándar.\n• Calcular el valor p, o comparar el estadístico con un valor crítico.\n• Decidir y, sobre todo, interpretar en el lenguaje del problema."
   ],
   [
    "Dos tipos de error",
    "Toda decisión con datos incompletos puede fallar de dos maneras:\n\n• Error de tipo I: rechazar H₀ cuando es cierta, un falso positivo. Su probabilidad es α.\n• Error de tipo II: no rechazar H₀ cuando es falsa, un falso negativo. Su probabilidad se llama β.\n\nLa potencia de una prueba, 1 − β, es la probabilidad de detectar un efecto que sí existe. Depende de cuatro cosas: el tamaño real del efecto, la variabilidad de los datos, el tamaño de la muestra y α. Bajar α para evitar falsos positivos aumenta los falsos negativos si no se aumenta la muestra. Por eso un buen estudio calcula de antemano cuántos datos necesita para tener, por ejemplo, un 80 % de potencia ante el efecto más pequeño que le importaría.\n\nQué error es peor depende del caso. En un control de calidad, un falso positivo detiene una línea que funcionaba; en una prueba de detección de una enfermedad grave, un falso negativo puede costar una vida."
   ],
   [
    "El valor p",
    "El valor p es la probabilidad, suponiendo que H₀ es cierta, de obtener un resultado al menos tan extremo como el observado. Un valor p pequeño dice que los datos serían sorprendentes si no pasara nada.\n\nCasi todo lo que se dice de él en la prensa, y bastante de lo que se dice en artículos científicos, es incorrecto. En 2016 la Asociación Estadounidense de Estadística publicó una declaración, firmada por Ronald Wasserstein y Nicole Lazar, con seis principios. Resumidos:\n\n• El valor p indica qué tan incompatibles son los datos con un modelo estadístico concreto.\n• No mide la probabilidad de que la hipótesis sea cierta, ni la de que los datos se deban solo al azar.\n• Las conclusiones científicas y las decisiones no deberían depender solo de si p pasa un umbral.\n• Hace falta informar de todo lo que se hizo, con transparencia: probar muchas cosas y publicar solo las significativas invalida los valores p.\n• Un valor p no mide el tamaño ni la importancia de un efecto.\n• Por sí solo, un valor p no es una buena medida de la evidencia.\n\nCon una muestra enorme, una diferencia insignificante en la práctica da un p minúsculo. Por eso conviene informar siempre del tamaño del efecto y de su intervalo de confianza, no solo de si «es significativo»."
   ],
   [
    "Un ejemplo paso a paso",
    "Ejemplo hecho para Mirador, con datos inventados. Unas bolsas de café dicen contener 250 gramos. Una asociación de consumidores pesa 36 bolsas al azar y obtiene una media de 247,6 g con s = 6 g. ¿Hay pruebas de que las bolsas traen menos?\n\n• H₀: μ = 250. H₁: μ < 250, una sola cola, porque la queja es por falta de café. α = 0,05.\n• Error estándar: 6 / √36 = 1.\n• Estadístico: t = (247,6 − 250) / 1 = −2,4, con 35 grados de libertad.\n\nƒ t = (x̄ − μ₀) / (s / √n)\nμ₀: valor que afirma la hipótesis nula. Supuestos: muestra aleatoria; con n = 36, el teorema central del límite cubre datos no normales sin atípicos fuertes.\n\n• Valor p: la probabilidad de un t de −2,4 o menor es de alrededor de 0,011.\n• Decisión: como 0,011 es menor que 0,05, se rechaza H₀.\n\nLa interpretación correcta es: si las bolsas trajeran de verdad 250 g en promedio, una muestra tan baja como esta aparecería alrededor de una vez en noventa. No significa que haya un 98,9 % de probabilidad de que el fabricante engañe. Y el tamaño del efecto, 2,4 gramos, un 1 % del peso, es lo que decide si vale la pena reclamar. Si la prueba hubiera sido de dos colas, el valor p sería el doble, unos 0,022."
   ],
   [
    "Otras pruebas muy usadas",
    "### Comparar dos grupos\nPara comparar las medias de dos grupos independientes se usa la t de dos muestras, que divide la diferencia de medias entre su error estándar. Si los datos están emparejados, como la presión de las mismas personas antes y después de un tratamiento, se trabaja con las diferencias de cada par, lo que elimina la variación entre personas y da mucha más potencia.\n\n### Ji cuadrado\nPara datos de conteo se compara lo observado con lo que se esperaría si H₀ fuera cierta:\n\nƒ χ² = Σ (O − E)² / E\nO: frecuencia observada en cada casilla. E: frecuencia esperada. En una tabla de r filas y c columnas, los grados de libertad son (r − 1)(c − 1).\n\nSirve para la bondad de ajuste, como comprobar si un dado está cargado, y para la independencia, como saber si la preferencia por un producto depende de la región. Requiere que las frecuencias esperadas no sean muy pequeñas; la regla habitual pide al menos 5 en cada casilla.\n\n### Análisis de varianza\nPara comparar tres o más medias no se hacen muchas pruebas t, porque cada una añade su propio riesgo de falso positivo: con diez comparaciones al 5 %, la probabilidad de al menos un falso positivo pasa del 40 %. El análisis de varianza, o ANOVA, compara de una sola vez la variación entre los grupos con la variación dentro de ellos:\n\nƒ F = (variación entre grupos / (k − 1)) / (variación dentro de los grupos / (n − k))\nk: número de grupos. n: total de datos. Un F grande indica que al menos una media es distinta.\n\nSi F sale significativo, otras pruebas, llamadas comparaciones múltiples, dicen cuáles grupos difieren."
   ],
   [
    "Fisher contra Neyman y Pearson",
    "Lo que hoy se enseña como un solo método es en realidad la mezcla de dos escuelas que se detestaban.\n\nRonald Fisher entendía el valor p como una medida continua de evidencia contra H₀, que el investigador interpreta junto con todo lo que sabe. En 1925 propuso 0,05 como un límite cómodo, pero en 1956 escribió que ningún científico usa un nivel fijo para rechazar hipótesis en todos los casos. Jerzy Neyman y Egon Pearson, hijo de Karl, plantearon en 1933 otra cosa: un procedimiento de decisión con α y β fijados de antemano, diseñado para controlar la frecuencia de errores a largo plazo, sin pretender medir la evidencia de un estudio concreto. Su lema de 1933 dice cuál es la prueba más potente posible para un α dado.\n\nLa práctica habitual, que calcula un valor p y luego lo compara con 0,05 como si fuera un sí o un no, toma piezas de ambos. Muchos estadísticos sostienen que esa mezcla explica parte del mal uso.\n\n### La crisis de la replicación\nEn la década de 2010, proyectos que intentaron repetir estudios publicados, sobre todo en psicología y medicina, encontraron que una parte importante no se reproducía. Entre las causas señaladas están las muestras pequeñas, la publicación selectiva de resultados positivos y la flexibilidad para analizar datos hasta encontrar un p menor que 0,05. Las propuestas para corregirlo están en debate: en 2018 un grupo de 72 autores encabezado por Daniel Benjamin propuso bajar el umbral a 0,005 para afirmar un descubrimiento; en 2019 más de 800 investigadores firmaron un llamado a abandonar el concepto de «significancia estadística»; otros defienden registrar los análisis antes de recoger los datos o pasar a métodos bayesianos."
   ],
   [
    "Errores comunes",
    "• Decir que p es la probabilidad de que H₀ sea cierta, o de que el resultado se deba al azar.\n• Concluir que «no hay efecto» porque p salió mayor que 0,05.\n• Confundir significancia estadística con importancia práctica.\n• Elegir una prueba de una cola después de ver hacia dónde apuntan los datos.\n• Hacer muchas comparaciones y presentar solo las significativas.\n• Tratar p = 0,049 y p = 0,051 como resultados opuestos.\n• Usar la ji cuadrado con frecuencias esperadas muy pequeñas."
   ],
   [
    "Breve historia",
    "La idea de calcular qué tan improbable es un resultado bajo el puro azar es antigua: en 1710 John Arbuthnot notó que en Londres nacían más niños que niñas cada año desde hacía 82 años, algo muy improbable si la probabilidad fuera de una mitad, y Laplace hizo cálculos parecidos un siglo después.\n\nEn 1900 Karl Pearson publicó en la Philosophical Magazine la prueba ji cuadrado, la primera prueba de bondad de ajuste de uso general. Ronald Fisher (1890–1962) trabajó desde 1919 en la estación agrícola de Rothamsted, donde analizó décadas de datos de cosechas y desarrolló la aleatorización de los experimentos, el análisis de varianza y el diseño experimental. Sus libros Statistical Methods for Research Workers, de 1925, y The Design of Experiments, de 1935, fijaron la práctica de la estadística en las ciencias durante décadas. Fisher también defendió la eugenesia, como muchos científicos de su época; por eso el Gonville and Caius College de Cambridge, donde estudió, retiró en 2020 un vitral en su honor. Neyman y Egon Pearson publicaron su lema en 1933; Fisher, con quien luego chocarían duramente, emitió un dictamen favorable sobre ese artículo."
   ]
  ],
  "ev": [
   [
    1900,
    "Karl Pearson publica la prueba ji cuadrado"
   ],
   [
    1925,
    "Fisher propone el umbral de 0,05 en su libro para investigadores"
   ],
   [
    1933,
    "Neyman y Egon Pearson publican su lema sobre las pruebas más potentes"
   ],
   [
    2016,
    "La Asociación Estadounidense de Estadística advierte sobre el mal uso del valor p"
   ]
  ],
  "rel": [
   "muestreo-e-intervalos",
   "probabilidad-y-bayes",
   "regresion-y-correlacion"
  ],
  "q": [
   "Un estudio obtiene p = 0,03. ¿Qué significa?",
   [
    "Que datos así de extremos serían poco frecuentes si no hubiera efecto",
    "Que hay 97 % de probabilidad de que el efecto sea real",
    "Que el efecto es grande"
   ],
   0
  ],
  "fu": [
   "Wasserstein y Lazar, «The ASA Statement on p-Values: Context, Process, and Purpose», The American Statistician, 70 (2), 2016",
   "Wikipedia (inglés): «Statistical significance»",
   "Wikipedia (inglés): «Neyman–Pearson lemma»",
   "Wikipedia (inglés): «Pearson’s chi-squared test»",
   "MacTutor History of Mathematics (Universidad de St Andrews): biografía de Ronald Fisher",
   "Anderson, Sweeney y Williams, Estadística para administración y economía, 10.ª ed. (Cengage, 2008): índice completo"
  ]
 },
 {
  "id": "regresion-y-correlacion",
  "t": "La regresión y la correlación",
  "cat": "matematicas",
  "arte": {
   "m": "mat-dispersion"
  },
  "lugar": [
   48.857,
   2.352,
   "París, Francia"
  ],
  "res": "La regresión busca la recta, o la curva, que mejor resume cómo cambia una variable cuando cambia otra, y la correlación mide qué tan estrecha es esa relación. Son las herramientas más usadas para predecir y, también, las más usadas para engañarse. Este artículo deduce la recta de mínimos cuadrados, explica r y R², resuelve un ejemplo, presenta la regresión múltiple y repasa tres trampas célebres: la regresión a la media, la paradoja de Simpson y confundir correlación con causa.",
  "datos": [
   [
    "Mínimos cuadrados",
    "Legendre, 1805; Gauss, 1809"
   ],
   [
    "Coeficiente r",
    "Entre −1 y 1"
   ],
   [
    "Regresión a la media",
    "Francis Galton, 1886"
   ],
   [
    "Paradoja de Simpson",
    "Descrita por Simpson en 1951"
   ],
   [
    "Ceres",
    "Redescubierto en 1801 gracias al cálculo de Gauss"
   ]
  ],
  "sec": [
   [
    "La recta de mínimos cuadrados",
    "Se tienen n pares de datos (x, y), por ejemplo horas de estudio y nota. El modelo de regresión lineal simple supone que\n\nƒ y = β₀ + β₁x + ε\nβ₀: intercepto, el valor medio de y cuando x = 0. β₁: pendiente, cuánto cambia y en promedio por cada unidad de x. ε: error aleatorio, lo que la recta no explica.\n\nHay infinitas rectas posibles. El método de mínimos cuadrados elige la que hace más pequeña la suma de los cuadrados de los residuos, las distancias verticales entre cada punto y la recta. Resolviendo ese problema de mínimo se obtiene:\n\nƒ b₁ = Σ(xᵢ − x̄)(yᵢ − ȳ) / Σ(xᵢ − x̄)²\nƒ b₀ = ȳ − b₁·x̄\nb₁ y b₀ son las estimaciones de β₁ y β₀ con la muestra. La recta siempre pasa por el punto (x̄, ȳ).\n\nElevar al cuadrado tiene dos ventajas: los residuos positivos y negativos no se cancelan, y la solución tiene una fórmula cerrada. Tiene un costo: un punto muy alejado pesa muchísimo y puede inclinar toda la recta.\n\n### Supuestos\nPara que las pruebas y los intervalos de la regresión sean válidos se suele suponer que la relación es lineal, que los errores son independientes, que tienen la misma varianza en todo el rango de x y que siguen una distribución normal. El teorema de Gauss–Markov dice que, aun sin normalidad, si los errores tienen media cero, varianza constante y no están correlacionados, los mínimos cuadrados dan los estimadores lineales sin sesgo con menor varianza posible."
   ],
   [
    "Correlación y R²",
    "El coeficiente de correlación de Pearson mide la fuerza de una relación lineal:\n\nƒ r = Σ(xᵢ − x̄)(yᵢ − ȳ) / √(Σ(xᵢ − x̄)² · Σ(yᵢ − ȳ)²)\nr = 1: recta perfecta hacia arriba. r = −1: recta perfecta hacia abajo. r = 0: ninguna relación lineal.\n\nr no tiene unidades, no cambia si se intercambian x e y, y solo mide relaciones lineales: unos puntos en forma de U perfecta pueden tener r = 0. Una sola observación extrema puede crear o destruir una correlación.\n\nEl coeficiente de determinación R² es la fracción de la variación de y que explica la recta:\n\nƒ R² = 1 − Σ(yᵢ − ŷᵢ)² / Σ(yᵢ − ȳ)²\nŷᵢ: valor que predice la recta. En la regresión simple, R² = r².\n\nUn R² de 0,64 significa que la recta explica el 64 % de la variación de y; el resto se debe a otras causas o al azar. Qué R² es «bueno» depende del campo: en física se esperan valores cercanos a 1, y en estudios sobre conducta humana un 0,2 puede ser valioso."
   ],
   [
    "Un ejemplo paso a paso",
    "Ejemplo hecho para Mirador, con datos inventados. Seis estudiantes anotan cuántas horas estudiaron para un examen y qué nota sacaron:\n\n• 1 hora: 55. 2 horas: 61. 3 horas: 64.\n• 4 horas: 70. 5 horas: 72. 6 horas: 80.\n\nLas medias son x̄ = 3,5 horas y ȳ = 67 puntos. La suma de productos cruzados es 82, la de cuadrados de x es 17,5 y la de cuadrados de y es 392. Entonces:\n\n• Pendiente: b₁ = 82 / 17,5 ≈ 4,69 puntos por hora.\n• Intercepto: b₀ = 67 − 4,69 · 3,5 ≈ 50,6 puntos.\n• Recta: nota ≈ 50,6 + 4,69 · horas.\n• Correlación: r = 82 / √(17,5 · 392) ≈ 0,990, y R² ≈ 0,98.\n\n### Lo que la recta no dice\nPredecir dentro del rango observado es razonable: con 3,5 horas, la recta da 67 puntos. Fuera del rango, la recta sigue sumando: con 12 horas predice 106,8 puntos en un examen que se califica sobre 100. Ese es el problema de la extrapolación. Además, la recta no prueba que estudiar cause la nota: quienes estudian más pueden ser también quienes ya sabían más o quienes durmieron mejor. Para decirlo haría falta un experimento."
   ],
   [
    "Correlación no es causa",
    "Que dos variables se muevan juntas puede deberse a que una causa la otra, a que la otra causa la una, a que una tercera variable causa a las dos o a la pura casualidad. Las ventas de helados y los ahogamientos suben juntos porque los dos dependen del calor. En países con más chocolate por habitante hay más premios Nobel, y nadie sugiere que el chocolate cree científicos.\n\nLa forma más sólida de establecer causa es un experimento aleatorizado: si un sorteo decide quién recibe el tratamiento, la única diferencia sistemática entre los grupos es el tratamiento. Cuando no se puede experimentar, como con el tabaco y el cáncer, la causa se establece acumulando pruebas: una relación fuerte, con un orden temporal claro, que crece con la dosis, que aparece en estudios distintos y que tiene un mecanismo plausible.\n\n### La paradoja de Simpson\nUna tendencia puede aparecer en cada grupo y desaparecer o invertirse al juntarlos. Un ejemplo médico clásico compara dos tratamientos para cálculos renales. El A funcionó en 81 de 87 pacientes con cálculos pequeños (93 %) y en 192 de 263 con cálculos grandes (73 %); el B, en 234 de 270 pequeños (87 %) y 55 de 80 grandes (69 %). A es mejor en los dos grupos. Pero en total, A funcionó en el 78 % y B en el 83 %, porque A se usó sobre todo en los casos difíciles.\n\nEn 1973 la Universidad de California en Berkeley admitió al 44 % de los 8442 hombres que solicitaron ingreso a posgrado y al 35 % de las 4321 mujeres. Al analizar departamento por departamento, Peter Bickel y sus colegas encontraron en 1975 un pequeño sesgo a favor de las mujeres: ellas solicitaban más a los departamentos más competitivos. Qué cifra es la correcta depende de la pregunta, y para decidirlo hace falta saber cómo se generaron los datos, no solo las tablas."
   ],
   [
    "La regresión a la media",
    "Cuando una medición tiene una parte de azar, los valores extremos tienden a ir seguidos de valores más cercanos al promedio. No hay ninguna fuerza que los empuje: el extremo fue en parte suerte, y la suerte no se repite.\n\nLa trampa es inventar causas para este efecto. Se dice que el atleta que sale en la portada de una revista deportiva tiene mala racha después, pero salió en la portada justo tras su mejor temporada. El psicólogo Daniel Kahneman cuenta que unos instructores de vuelo creían que regañar funcionaba mejor que elogiar: tras una gran maniobra elogiada, la siguiente salía peor; tras una mala regañada, la siguiente salía mejor. Ambas cosas habrían pasado sin decir nada. El mismo efecto hace que un tratamiento probado en quienes estaban peor parezca funcionar aunque no haga nada, y por eso los estudios necesitan un grupo de control."
   ],
   [
    "Regresión múltiple y más allá",
    "En la práctica, una variable depende de varias. La regresión múltiple añade términos:\n\nƒ y = β₀ + β₁x₁ + β₂x₂ + … + βₖxₖ + ε\nCada βⱼ es el cambio medio de y por una unidad de xⱼ, manteniendo fijas las demás variables.\n\nEsa frase final es la gran ventaja: permite separar efectos que en los datos crudos van juntos. Agregar variables siempre aumenta R², aunque no sirvan, así que se usa el R² ajustado, que penaliza cada variable nueva. Cuando dos variables explicativas están muy correlacionadas entre sí, un problema llamado multicolinealidad, los coeficientes se vuelven inestables y difíciles de interpretar.\n\nSi la respuesta es un sí o un no, como comprar o no comprar, se usa la regresión logística, que modela la probabilidad del sí. Y antes de confiar en cualquier modelo hay que mirar los residuos: si muestran una curva o un abanico, algún supuesto no se cumple."
   ],
   [
    "Errores comunes",
    "• Calcular r sin dibujar los puntos. El cuarteto de Anscombe muestra cuatro nubes muy distintas con el mismo r de 0,816.\n• Extrapolar la recta fuera del rango de los datos.\n• Leer una pendiente como efecto causal en datos observacionales.\n• Creer que r = 0 significa que no hay relación; puede haber una relación curva.\n• Juntar grupos distintos sin pensar en la paradoja de Simpson.\n• Atribuir a una intervención la mejora de quienes estaban peor, que es regresión a la media.\n• Añadir variables hasta inflar el R² sin mirar el R² ajustado."
   ],
   [
    "Breve historia",
    "Adrien-Marie Legendre publicó el método de mínimos cuadrados en París en 1805, en un trabajo sobre las órbitas de los cometas. Carl Friedrich Gauss lo publicó en 1809 y afirmó que lo usaba desde 1795, lo que abrió una amarga disputa de prioridad. Gauss tenía un argumento fuerte: en 1801 el astrónomo Giuseppe Piazzi había seguido durante unos 40 días al recién descubierto planeta enano Ceres antes de perderlo tras el resplandor del Sol, y el cálculo de Gauss permitió a Franz von Zach volver a encontrarlo a fin de ese año.\n\nLa palabra regresión viene de Francis Galton, que en 1886 publicó un estudio sobre la estatura de padres e hijos: los hijos de padres muy altos eran altos, pero menos que sus padres, y los de padres muy bajos, menos bajos. Lo llamó «regresión hacia la mediocridad». Su discípulo Karl Pearson dio la forma moderna al coeficiente de correlación. La paradoja de Simpson la observaron Pearson en 1899 y George Udny Yule en 1903; Edward Simpson la describió en 1951 y Colin Blyth le puso su nombre en 1972. En 1973 Francis Anscombe publicó su cuarteto de datos para mostrar que los números solos pueden engañar."
   ]
  ],
  "graf": [
   1,
   "regresion",
   "Pruébalo tú: cambia la correlación"
  ],
  "ev": [
   [
    1801,
    "El cálculo de Gauss permite recuperar a Ceres"
   ],
   [
    1805,
    "Legendre publica el método de mínimos cuadrados"
   ],
   [
    1886,
    "Galton describe la regresión a la media con la estatura"
   ],
   [
    1973,
    "Las admisiones de Berkeley se vuelven el ejemplo clásico de la paradoja de Simpson"
   ]
  ],
  "rel": [
   "estadistica-descriptiva",
   "pruebas-de-hipotesis",
   "distribuciones-de-probabilidad",
   "aprendizaje-supervisado"
  ],
  "q": [
   "Un tratamiento es mejor que otro en pacientes leves y en graves, pero peor en el total. ¿Cómo se llama esto?",
   [
    "Paradoja de Simpson",
    "Regresión a la media",
    "Multicolinealidad"
   ],
   0
  ],
  "fu": [
   "Wikipedia (inglés): «Least squares»",
   "Wikipedia (inglés): «Regression toward the mean»",
   "Wikipedia (inglés): «Simpson’s paradox»",
   "Wikipedia (inglés): «Anscombe’s quartet»",
   "Wikipedia (inglés): «History of statistics»",
   "Anderson, Sweeney y Williams, Estadística para administración y economía, 10.ª ed. (Cengage, 2008): índice completo"
  ]
 }
]);
