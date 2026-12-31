/* Mirador · línea de Inteligencia artificial: Historia de la inteligencia artificial, Qué es el aprendizaje automático, El aprendizaje supervisado: regresión y clasificación, El aprendizaje no supervisado: agrupar y reducir, Redes neuronales y su entrenamiento, Evaluar modelos: sobreajuste, validación y métricas, Los modelos de lenguaje y los transformers, El aprendizaje por refuerzo, Límites, sesgos y ética de la inteligencia artificial.
   Textos originales a nivel universitario, con fuentes consultadas en cada artículo.
   © Claudia Isabel Figueroa. Todos los derechos reservados. */
MIRADOR.agregar([
 {
  "id": "historia-inteligencia-artificial",
  "t": "Historia de la inteligencia artificial",
  "cat": "ia",
  "arte": {
   "m": "ia-historia"
  },
  "lugar": [
   43.70333,
   -72.28833,
   "Dartmouth College, Hanover, Nuevo Hampshire, Estados Unidos (sede del taller de 1956 que dio nombre al campo)"
  ],
  "res": "La inteligencia artificial es el campo que intenta construir máquinas capaces de tareas que asociamos con la inteligencia: razonar, aprender, ver, jugar o conversar. Sus raíces están en las ideas de Ada Lovelace en el siglo XIX y en el artículo de Alan Turing de 1950, pero el campo recibió su nombre en el taller de Dartmouth de 1956. Desde entonces ha avanzado por ciclos: épocas de promesas enormes y dinero abundante seguidas de decepciones y recortes, los llamados inviernos de la IA. Dos tradiciones han competido todo ese tiempo: la simbólica, que programa reglas y búsquedas, y la conexionista, que entrena redes de neuronas artificiales con datos. Esta segunda dominó desde 2012 y, con la arquitectura transformer de 2017, produjo los modelos de lenguaje y asistentes conversacionales que se difundieron desde noviembre de 2022. Este artículo explica los antecedentes, Dartmouth, la IA simbólica, el perceptrón, los dos inviernos, los sistemas expertos, la retropropagación, los hitos de Deep Blue a AlphaGo, los modelos de lenguaje y los debates abiertos.",
  "datos": [
   [
    "Nombre del campo",
    "Propuesto por John McCarthy para el taller de Dartmouth de 1956"
   ],
   [
    "Primera red neuronal formal",
    "Warren McCulloch y Walter Pitts, 1943"
   ],
   [
    "Inviernos de la IA",
    "Hacia 1974-1980 y 1987-2000, en la cronología habitual"
   ],
   [
    "Hitos en juegos",
    "Deep Blue vence a Kasparov (1997); AlphaGo a Lee Sedol (2016)"
   ],
   [
    "Arquitectura dominante",
    "Transformer, presentada en junio de 2017 por ocho autores de Google"
   ],
   [
    "Premio Turing 2018",
    "Bengio, Hinton y LeCun, por las redes neuronales profundas"
   ],
   [
    "Premio Nobel 2024",
    "John Hopfield y Geoffrey Hinton, por su trabajo en redes neuronales"
   ],
   [
    "Inversión privada en 2024",
    "EE. UU. 109 000 millones de dólares; China 9300 millones (AI Index 2025)"
   ]
  ],
  "sec": [
   [
    "Antecedentes: Lovelace, Turing y la neurona formal",
    "En el siglo XIX Ada Lovelace, al estudiar la máquina analítica de Charles Babbage, especuló que podría tratarse de una máquina que razonara, pero advirtió contra las ideas exageradas sobre sus poderes. Esa mezcla de entusiasmo y cautela reaparece en toda esta historia.\n\nEl paso decisivo lo dio Alan Turing. En 1936 describió la máquina de Turing, un modelo abstracto que manipula símbolos según reglas y que define qué es computable. En 1950 publicó «Computing Machinery and Intelligence», que abre con la pregunta de si las máquinas pueden pensar. Como pensar es difícil de definir, Turing la sustituyó por un juego de imitación: un interrogador conversa por escrito con un humano y con una máquina sin verlos y debe adivinar cuál es cuál. Predijo que en unos cincuenta años un interrogador medio no tendría más de un 70 % de probabilidad de acertar tras cinco minutos de preguntas.\n\nAntes, en 1943, Warren McCulloch y Walter Pitts habían analizado redes de neuronas idealizadas capaces de calcular funciones lógicas simples. Una red neuronal artificial es un conjunto de unidades sencillas conectadas: cada una recibe números de otras, los combina y produce una salida que pasa a las siguientes. McCulloch y Pitts fueron los primeros en describir algo así."
   ],
   [
    "Dartmouth, 1956: un nombre y un programa",
    "John McCarthy y Marvin Minsky organizaron, con el apoyo de Claude Shannon y de Nathaniel Rochester, de IBM, un seminario de verano en el Dartmouth College, en Hanover. La propuesta, redactada en 1955 y presentada a la Fundación Rockefeller, pedía un estudio de dos meses con unas diez personas. Su conjetura central era que todo aspecto del aprendizaje o de la inteligencia puede describirse con tanta precisión que una máquina pueda simularlo. McCarthy eligió el nombre «inteligencia artificial», en parte porque sonaba más neutral que «cibernética» o «teoría de autómatas».\n\nSegún las notas de Ray Solomonoff, el encuentro duró unas ocho semanas, aproximadamente del 18 de junio al 17 de agosto de 1956. Asistieron también Oliver Selfridge, Arthur Samuel, Allen Newell y Herbert Simon, entre otros.\n\nDartmouth se considera el acto fundacional del campo porque sus asistentes lo dirigieron durante décadas y porque fijó un tono optimista. En 1958 Simon y Newell predijeron que en diez años una computadora sería campeona mundial de ajedrez; en 1965 Simon afirmó que en veinte años las máquinas harían cualquier trabajo humano; y en 1967 Minsky aseguró que el problema de crear inteligencia artificial estaría sustancialmente resuelto en una generación. Ninguna de esas fechas se cumplió."
   ],
   [
    "La IA simbólica y la búsqueda heurística",
    "La primera gran corriente fue la IA simbólica: representar un problema con símbolos legibles por humanos (fórmulas, objetos, relaciones) y manipularlos con reglas. Muchos problemas se plantean como una búsqueda: desde un estado inicial, el programa prueba acciones posibles, cada una lleva a un nuevo estado, y así se forma un árbol de caminos hasta encontrar la meta, retrocediendo cuando llega a un callejón sin salida. El obstáculo es la explosión combinatoria: el número de caminos crece tan rápido que revisarlos todos es imposible.\n\nLa respuesta fue la búsqueda heurística. Una heurística es una regla práctica que estima qué caminos parecen prometedores y descarta los demás; es rápida, pero puede fallar o dar una solución que no es la mejor. Newell y Simon la defendieron como el núcleo de la inteligencia. Con J. C. Shaw escribieron el Logic Theorist (1955-1956), que demostró 38 de los primeros 52 teoremas de los Principia Mathematica de Russell y Whitehead, y después el General Problem Solver, que buscaba reducir la diferencia entre la situación actual y la meta (el análisis de medios y fines).\n\nSiguieron el demostrador geométrico de Herbert Gelernter (1958), SAINT de James Slagle (1961) y STRIPS, el planificador del robot Shakey en Stanford. En lenguaje, ELIZA de Joseph Weizenbaum (1966) imitaba a un psicoterapeuta reformulando frases, y SHRDLU de Terry Winograd conversaba sobre un micromundo de bloques."
   ],
   [
    "El perceptrón y la crítica de Minsky y Papert",
    "En 1957 Frank Rosenblatt, en el Laboratorio Aeronáutico de Cornell, simuló en una IBM 704 el perceptrón, que describió en 1958. Un perceptrón recibe un vector de entrada, es decir, una lista ordenada de números (por ejemplo, el brillo de cada punto de una imagen). Multiplica cada número por un peso, que mide cuánto importa esa entrada, suma los productos y añade un sesgo, un número que desplaza el umbral de decisión. Si el resultado es positivo responde 1; si no, 0. Aprender consiste en corregir los pesos: tras cada ejemplo, cada peso cambia en proporción al error (la respuesta deseada menos la obtenida) multiplicado por su entrada.\n\nLa versión física, el Mark I Perceptron, tenía 400 fotocélulas en una cuadrícula de 20 por 20, 512 unidades de asociación y 8 unidades de respuesta; los pesos ajustables eran potenciómetros movidos por motores eléctricos. Se mostró en público el 23 de junio de 1960, financiado por la Oficina de Investigación Naval. Tras una rueda de prensa de la Marina en 1958, The New York Times informó que el aparato llegaría a caminar, hablar, ver, escribir y ser consciente de su existencia, lo que causó polémica.\n\nEn 1969 Minsky y Papert publicaron Perceptrons, donde demostraron que un perceptrón de una sola capa no puede aprender la función XOR, que vale 1 cuando exactamente una de dos entradas es 1. A menudo se cree que también afirmaron que las redes de varias capas fracasarían, pero no fue así; el problema real era que nadie sabía entrenarlas. El libro contribuyó a que la investigación conexionista quedara casi sin fondos durante unos diez años."
   ],
   [
    "El primer invierno: promesas incumplidas, ALPAC y Lighthill",
    "A comienzos de los años setenta la distancia entre lo prometido y lo logrado se volvió evidente. En 1966 el comité ALPAC concluyó que la traducción automática era más cara, menos precisa y más lenta que la humana, y el Consejo Nacional de Investigación de Estados Unidos dejó de apoyarla tras gastar unos 20 millones de dólares. En 1974 DARPA canceló un contrato de 3 millones de dólares anuales con Carnegie Mellon para comprensión del habla.\n\nEn el Reino Unido, el informe de Sir James Lighthill (1973), encargado por el Parlamento, criticó que la IA no hubiera alcanzado sus objetivos grandiosos. Su argumento principal era la explosión combinatoria: los algoritmos que funcionaban con versiones de juguete de un problema se atascaban ante los problemas reales. El informe llevó casi al desmantelamiento de la investigación británica, que solo siguió en Edimburgo, Essex y Sussex. Ese año la BBC emitió un debate en la Royal Institution donde Lighthill se enfrentó a Donald Michie, John McCarthy y Richard Gregory; McCarthy replicó que la explosión combinatoria se conocía desde el principio.\n\nLa expresión «invierno de la IA» la acuñaron quienes sobrevivieron a los recortes de 1974. No todos aceptan el relato: el historiador Thomas Haigh sostiene que no hubo un primer invierno, porque la membresía del grupo SIGART pasó de 1241 personas en 1973 a unas 3500 a mediados de 1978."
   ],
   [
    "Sistemas expertos y el segundo invierno",
    "La recuperación llegó con los sistemas expertos, programas que reúnen el conocimiento de especialistas humanos en un dominio estrecho. Tienen una base de conocimiento, formada sobre todo por reglas de producción, y un motor de inferencia que las aplica. Una regla de producción tiene la forma «si se cumple esta condición, entonces concluye o haz esto». El motor puede encadenar hacia delante, partiendo de los hechos conocidos y disparando las reglas cuyas condiciones se cumplen, o hacia atrás, partiendo de una conclusión posible y buscando qué hechos la sostienen.\n\nEdward Feigenbaum, en Stanford, impulsó el enfoque desde 1965 con la idea de que el poder de un sistema inteligente está en el conocimiento que contiene. DENDRAL (desde 1965) identificaba compuestos a partir de datos de espectrómetro; MYCIN (1972) diagnosticaba infecciones de la sangre; y R1, también llamado XCON, terminado en 1980 en Carnegie Mellon para configurar computadoras de Digital Equipment Corporation, le ahorró unos 40 millones de dólares, aunque las fuentes difieren sobre si esa cifra era anual hacia 1986 o acumulada en seis años. Hacia 1985 las empresas gastaban más de 1000 millones de dólares en IA. En 1981 Japón destinó 850 millones de dólares a su proyecto de Quinta Generación.\n\nEn 1984 Roger Schank y John McDermott advirtieron que el entusiasmo se había descontrolado y anunciaron una reacción en cadena parecida a un invierno nuclear. Tres años después, en 1987, las computadoras de escritorio superaron a las máquinas Lisp especializadas y una industria de unos 500 millones de dólares se vino abajo en un año. Los sistemas expertos resultaron caros de mantener, incapaces de aprender y frágiles ante casos imprevistos; extraer el conocimiento de los expertos era un cuello de botella. DARPA recortó la IA en 1987, la Quinta Generación terminó en 1992 sin cumplir sus metas y a finales de 1993 más de 300 empresas de IA habían cerrado o sido absorbidas."
   ],
   [
    "El regreso de las redes: retropropagación y métodos estadísticos",
    "Para entrenar una red de varias capas hace falta saber cómo ajustar cada peso. Primero se define una función de pérdida, un número que mide cuánto se equivoca la red en los ejemplos de entrenamiento. Después se calcula el gradiente de esa pérdida: el conjunto de derivadas que indica cuánto cambia el error si se mueve un poco cada peso. El descenso de gradiente mueve todos los pesos en la dirección contraria, la que reduce el error, y repite el proceso miles de veces. La retropropagación es la forma eficiente de calcular ese gradiente: aplica la regla de la cadena del cálculo desde la capa de salida hacia la de entrada, capa por capa, sin repetir cuentas.\n\nLa idea tiene varios padres. Seppo Linnainmaa publicó en 1970 el modo inverso de la diferenciación automática, y Paul Werbos la aplicó en 1982 a perceptrones multicapa tal como se usa hoy. La popularizó en 1986 el artículo de David Rumelhart, Geoffrey Hinton y Williams en Nature, «Learning representations by back-propagating errors». Antes, en 1982, John Hopfield había mostrado una red capaz de aprender y converger, y Hinton obtuvo un resultado parecido con la máquina de Boltzmann; ambos compartirían el premio Nobel de 2024. En 1990 Yann LeCun, en los Laboratorios Bell, usó redes convolucionales para leer dígitos manuscritos, la primera aplicación realmente útil de una red neuronal.\n\nEn paralelo, la IA adoptó la probabilidad. El libro de Judea Pearl de 1988 introdujo las redes bayesianas y la teoría de la decisión. Richard Sutton y Andrew Barto desarrollaron en 1988 el aprendizaje por diferencias temporales, una forma de aprendizaje por refuerzo (aprender por recompensas y castigos) que Gerald Tesauro usó en 1992 en TD-Gammon, un programa de backgammon."
   ],
   [
    "De Deep Blue a AlphaGo: juegos, datos y aprendizaje profundo",
    "En 1996 Garry Kasparov venció a Deep Blue de IBM por 4 a 2. En la revancha, el 11 de mayo de 1997, la máquina ganó 3½ a 2½ y fue la primera en derrotar en un encuentro a un campeón mundial vigente. Desarrollado por Feng-hsiung Hsu y Murray Campbell, analizaba unos 200 millones de posiciones por segundo. Era IA simbólica: una búsqueda alfa-beta, que poda las ramas del árbol de jugadas que no pueden mejorar el resultado, guiada por una función de evaluación dividida en 8000 partes.\n\nEl salto siguiente vino de los datos. Fei-Fei Li creó ImageNet, una base de unos tres millones de imágenes etiquetadas por voluntarios mediante Amazon Mechanical Turk, publicada en 2009. En 2012 AlexNet, de Alex Krizhevsky, Ilya Sutskever y Hinton en la Universidad de Toronto, ganó el concurso ImageNet con la mitad de errores que el segundo. AlexNet era una red profunda, con muchas capas; en pocos años decenas de enfoques rivales de visión artificial se abandonaron.\n\nEl go se consideraba mucho más difícil que el ajedrez. AlphaGo, de DeepMind, venció 5 a 0 al campeón europeo Fan Hui en octubre de 2015 y, del 9 al 15 de marzo de 2016 en Seúl, ganó 4 a 1 a Lee Sedol. Combinaba redes neuronales que estimaban la probabilidad de ganar, una búsqueda en árbol de Monte Carlo, que explora secuencias de jugadas por muestreo, y aprendizaje por refuerzo: tras estudiar unos 30 millones de jugadas humanas, jugó un gran número de partidas contra sí mismo. Su jugada 37 de la segunda partida sorprendió a los profesionales."
   ],
   [
    "Transformers, modelos de lenguaje y asistentes (2017-2026)",
    "El 12 de junio de 2017 ocho investigadores de Google publicaron «Attention Is All You Need». Propusieron el transformer, una arquitectura basada solo en mecanismos de atención. Las redes recurrentes anteriores leían una frase palabra por palabra; la atención, en cambio, permite que cada elemento del texto calcule cuánto debe fijarse en cada uno de los demás, todos a la vez, lo que se paraleliza muy bien en tarjetas gráficas. En traducción de inglés a francés logró 41,8 puntos BLEU (una medida de parecido con traducciones humanas) tras 3,5 días de entrenamiento en ocho GPU.\n\nSobre esa base surgieron BERT y GPT-1 en 2018, GPT-2 en 2019 y GPT-3 en mayo de 2020, con 175 000 millones de parámetros. Un parámetro es cada peso ajustable de la red. Estos modelos de lenguaje masivos se preentrenan con enormes cantidades de texto para predecir el siguiente token, el fragmento de palabra en que se divide el texto. ChatGPT, lanzado por OpenAI el 30 de noviembre de 2022 sobre GPT-3.5, añadió ajuste con aprendizaje por refuerzo a partir de retroalimentación humana: personas ordenaban respuestas y esas preferencias guiaban el modelo. Alcanzó un millón de usuarios en cinco días y unos 100 millones en dos meses. GPT-4 llegó en marzo de 2023, OpenAI presentó en septiembre de 2024 o1, un modelo que razona en cadenas largas antes de responder, y en enero de 2025 DeepSeek publicó R1, un modelo de pesos abiertos de 671 000 millones de parámetros.\n\nSegún el AI Index 2025 de Stanford, con datos de 2024, instituciones de Estados Unidos produjeron 40 modelos notables, de China 15 y de Europa 3; la inversión privada fue de 109 000 millones de dólares en Estados Unidos y 9300 millones en China; el 78 % de las organizaciones encuestadas usaba IA; y el costo de consultar un modelo con el nivel de GPT-3.5 cayó unas 280 veces entre noviembre de 2022 y octubre de 2024."
   ],
   [
    "Debates: símbolos contra redes, euforia y qué es inteligencia",
    "El debate más largo enfrenta a la tradición simbólica con la conexionista. Gary Marcus sostiene que abandonar la manipulación de símbolos exige suspender la incredulidad y que la hostilidad hacia ellos es más sociológica que filosófica. Hinton, en cambio, hacia 2015 comparaba los símbolos con el éter, uno de los grandes errores de la ciencia, y LeCun, Bengio y Hinton pidieron en un manifiesto publicado en Nature sustituir la manipulación de símbolos. Entre ambos polos, Andy Clark defendió sistemas híbridos, y Kautz y otros autores proponen una IA neurosimbólica: redes para el pensamiento rápido de reconocer patrones y símbolos para el razonamiento lento y deliberado, siguiendo la distinción de Kahneman.\n\nUn segundo debate se refiere a los ciclos de euforia. Schank y McDermott describieron en 1984 un patrón repetido de promesas, inversión, decepción y recortes, y Hans Moravec culpó de los recortes de los años setenta a las exageraciones crecientes de los propios investigadores. Desde 2012 la inversión ha vuelto a dispararse, y queda abierto si este auge seguirá el mismo patrón.\n\nEl tercero pregunta qué cuenta como inteligencia. Para John Searle, con su argumento de la habitación china de 1980, un programa puede pasar la prueba de Turing manipulando símbolos sin entender nada. Otros critican que la prueba mide imitación y no inteligencia. El debate se reabrió con los modelos de lenguaje: en un estudio de Jones y Bergen, difundido en marzo de 2025 y publicado en PNAS en mayo de 2026, GPT-4.5 fue tomado por humano el 73 % de las veces. Emily Bender, Timnit Gebru y sus coautoras los llamaron en 2021 «loros estocásticos», que combinan formas lingüísticas por probabilidad sin referencia al significado; quienes discrepan citan experimentos como Othello-GPT, un pequeño transformer que formó por sí mismo una representación interna del tablero. La cuestión sigue abierta."
   ]
  ],
  "ev": [
   [
    1943,
    "McCulloch y Pitts describen redes de neuronas artificiales idealizadas"
   ],
   [
    1950,
    "Turing publica «Computing Machinery and Intelligence» y su juego de imitación"
   ],
   [
    1956,
    "Taller de Dartmouth: nace el campo con el nombre de inteligencia artificial"
   ],
   [
    1958,
    "Rosenblatt describe el perceptrón, entrenable con ejemplos"
   ],
   [
    1969,
    "Minsky y Papert publican Perceptrons: un perceptrón simple no aprende XOR"
   ],
   [
    1973,
    "El informe Lighthill provoca recortes a la IA en el Reino Unido"
   ],
   [
    1986,
    "Rumelhart, Hinton y Williams popularizan la retropropagación en Nature"
   ],
   [
    1997,
    "Deep Blue vence a Kasparov por 3½ a 2½"
   ],
   [
    2012,
    "AlexNet gana ImageNet con la mitad de errores que el segundo"
   ],
   [
    2016,
    "AlphaGo vence a Lee Sedol 4 a 1 en Seúl"
   ],
   [
    2017,
    "Ocho autores de Google presentan el transformer"
   ],
   [
    2022,
    "OpenAI lanza ChatGPT el 30 de noviembre"
   ]
  ],
  "rel": [
   "ada-lovelace",
   "redes-neuronales",
   "modelos-de-lenguaje"
  ],
  "q": [
   "¿Qué demostraron Minsky y Papert en 1969 sobre el perceptrón de una sola capa?",
   [
    "Que podía aprender cualquier función lógica",
    "Que no podía aprender la función XOR",
    "Que superaba a los sistemas expertos",
    "Que necesitaba atención para funcionar"
   ],
   1
  ],
  "fu": [
   "Wikipedia (inglés): «History of artificial intelligence» (Lovelace, Turing, McCulloch y Pitts, SNARC, Dartmouth, Logic Theorist y programas de búsqueda, perceptrón, Lighthill, sistemas expertos, Quinta Generación, máquinas Lisp, retropropagación, Hopfield, LeCun, TD-Gammon, Deep Blue, ImageNet, AlexNet, DeepMind)",
   "Wikipedia (español): «Historia de la inteligencia artificial» (Hobbes, Leibniz y Descartes, Strachey y Prinz, financiamiento de ARPA, predicciones de Simon y Minsky)",
   "Wikipedia (inglés): «Dartmouth workshop» (organizadores, fechas según Solomonoff, propuesta, asistentes, origen del nombre)",
   "Wikipedia (inglés): «Symbolic artificial intelligence» (heurísticas, A*, análisis de medios y fines, debate Marcus, Hinton, LeCun y Bengio, Clark, Kautz)",
   "Wikipedia (inglés): «Perceptron» (Rosenblatt, Mark I, financiamiento naval, nota del New York Times, regla de aprendizaje, XOR)",
   "Wikipedia (inglés): «AI winter» (ALPAC, enmienda Mansfield, DARPA, Lighthill y el debate de la BBC, Haigh, Schank y McDermott, máquinas Lisp, XCON)",
   "Wikipedia (inglés): «Expert system» (base de conocimiento, motor de inferencia, reglas de producción, encadenamiento, Feigenbaum, causas del declive)",
   "Wikipedia (inglés): «Backpropagation» (Linnainmaa, Werbos, artículo de 1986, gradiente y descenso de gradiente)",
   "Wikipedia (inglés): «Deep Blue (chess computer)» (encuentros de 1996 y 1997, hardware, búsqueda alfa-beta, acusaciones de Kasparov)",
   "Wikipedia (inglés): «AlphaGo versus Lee Sedol» (fechas, resultado, jugada 37, Fan Hui, métodos)",
   "Wikipedia (inglés): «Attention Is All You Need» (autores, fecha, atención, BERT y GPT)",
   "arXiv: «Attention Is All You Need» (resumen: resultados BLEU, 3,5 días en ocho GPU)",
   "Wikipedia (inglés): «Large language model» (tokens, parámetros, cronología de BERT a DeepSeek-R1, o1)",
   "Wikipedia (inglés): «GPT-3» (fecha y 175 000 millones de parámetros)",
   "Wikipedia (inglés): «ChatGPT» (lanzamiento, RLHF, crecimiento de usuarios, Bard y Bing Chat, GPT-4)",
   "Wikipedia (inglés): «Turing test» (juego de imitación, predicción de Turing, Searle, estudio de Jones y Bergen)",
   "Wikipedia (inglés): «Turing Award» (premios de 2018 y 2024)",
   "Wikipedia (inglés): «Stochastic parrot» (Bender, Gebru y coautoras, Othello-GPT)",
   "Stanford HAI: «AI Index 2025: State of AI in 10 Charts» (modelos por país, inversión privada, adopción, costo de inferencia, incidentes)",
   "Wikipedia (inglés): «Dartmouth College» (coordenadas)"
  ]
 },
 {
  "id": "aprendizaje-automatico",
  "t": "Qué es el aprendizaje automático",
  "cat": "ia",
  "arte": {
   "m": "ia-gradiente"
  },
  "lugar": [
   40.4425,
   -79.9433,
   "Universidad Carnegie Mellon, Pittsburgh, Estados Unidos (Tom Mitchell, autor de la definición de 1997, fue el primer director de su Departamento de Aprendizaje Automático en 2006)"
  ],
  "res": "El aprendizaje automático, o machine learning, es la rama de la inteligencia artificial que construye programas capaces de mejorar en una tarea a partir de datos, en lugar de seguir reglas escritas a mano para cada caso. Arthur Samuel acuñó el término en 1959, a partir de su programa de damas en IBM, y Tom Mitchell lo definió en 1997: un programa aprende si su rendimiento en una tarea, medido de cierta forma, mejora con la experiencia. Casi todos los sistemas actuales siguen la misma receta: un modelo con parámetros ajustables, una función de pérdida que mide cuánto se equivoca y el descenso del gradiente, una idea de Cauchy de 1847, para reducir esa pérdida paso a paso. Este artículo explica la definición, los datos, el modelo, los tipos de aprendizaje, la pérdida, el descenso del gradiente y sus variantes, un ejemplo resuelto, la relación con la estadística y con Python, y los debates abiertos.",
  "datos": [
   [
    "Término acuñado",
    "1959, por Arthur Samuel (IBM), con su programa de damas"
   ],
   [
    "Definición clásica",
    "Tom Mitchell, 1997: experiencia E, tareas T, medida de rendimiento P"
   ],
   [
    "Ingredientes",
    "Datos, modelo con parámetros, función de pérdida y optimizador"
   ],
   [
    "Tipos principales",
    "Supervisado, no supervisado, por refuerzo y autosupervisado"
   ],
   [
    "Pérdidas usuales",
    "Error cuadrático medio (regresión) y entropía cruzada (clasificación)"
   ],
   [
    "Regla de ajuste",
    "θ ← θ − η∇L: moverse en contra del gradiente"
   ],
   [
    "Origen del método",
    "Descenso del gradiente: Cauchy, 1847; versión estocástica: 1951"
   ],
   [
    "Herramientas en Python",
    "NumPy, scikit-learn, PyTorch, TensorFlow"
   ]
  ],
  "sec": [
   [
    "Aprender de la experiencia: dos definiciones",
    "Arthur Samuel llegó a IBM, en Poughkeepsie (Nueva York), en 1949, y allí escribió para la computadora IBM 701 un programa de damas que calculaba, para cada posición, la probabilidad de que ganara cada bando. Suele considerarse el primer programa de aprendizaje automático. En 1959 publicó sus resultados en el IBM Journal of Research and Development con el título «Some Studies in Machine Learning Using the Game of Checkers», y con él quedó acuñada la expresión.\n\nEn 1997 Tom Mitchell, profesor de la Universidad Carnegie Mellon, publicó Machine Learning, uno de los primeros libros de texto del campo, con una definición que todavía se cita: un programa aprende de la experiencia E respecto de una clase de tareas T y una medida de rendimiento P si su rendimiento en T, medido por P, mejora con E. Para Samuel, T sería jugar a las damas, P la proporción de partidas ganadas y E las partidas jugadas. Es una definición operativa: no dice qué ocurre dentro de la máquina, solo cómo comprobar desde fuera que aprendió.\n\nLa diferencia con la programación clásica está en quién escribe las reglas. En un programa tradicional la persona escribe las instrucciones y la computadora las aplica. En el aprendizaje automático la persona elige una familia de modelos y un criterio de error, y la computadora busca con ejemplos el modelo que mejor cumple ese criterio. La meta no es memorizar los ejemplos sino generalizar: acertar con casos nuevos."
   ],
   [
    "Datos, ejemplos, características y etiquetas",
    "La materia prima son los datos, organizados en ejemplos (o muestras). Cada ejemplo se describe con características (features): números que resumen lo que se sabe de él. Para predecir el consumo eléctrico de una vivienda, podrían ser el área, el número de personas y la temperatura media del mes. Se agrupan en un vector, que aquí es simplemente una lista ordenada de números, x = (x₁, x₂, …, xₙ), donde n es el número de características y el subíndice indica la posición.\n\nCuando se conoce la respuesta correcta de cada ejemplo, esa respuesta es la etiqueta, y. Si es un número (los kilovatios hora) el problema es de regresión; si es una categoría (correo deseado o no deseado), de clasificación. La biblioteca scikit-learn guarda los datos en una matriz X de forma (n_samples, n_features), con una fila por ejemplo y una columna por característica, y las etiquetas en un vector y, de modo que la fila i de X corresponde a la entrada i de y.\n\nUn modelo solo refleja lo que contienen sus ejemplos, y si estos arrastran decisiones injustas, las reproduce. En 1988 la Comisión para la Igualdad Racial del Reino Unido concluyó que un programa de la escuela de medicina de St. George, entrenado con admisiones anteriores, había rechazado a cerca de 60 aspirantes por ser mujeres o tener apellidos que no parecían europeos. Por eso decidir qué medir, la ingeniería de características, es parte central del trabajo."
   ],
   [
    "El modelo y sus parámetros",
    "Un modelo es una función que toma el vector x y devuelve una predicción, que se escribe ŷ («y gorro») para distinguirla de la etiqueta verdadera y. El caso más sencillo es el modelo lineal, el mismo de la regresión lineal:\n\nƒ ŷ = w₁·x₁ + w₂·x₂ + … + wₙ·xₙ + b\nƒ ŷ = w·x + b\n\nCada wᵢ es un peso, que dice cuánto influye la característica xᵢ, y b es el sesgo o intercepto, el valor de ŷ cuando todas las características valen cero. El punto de la segunda línea es el producto escalar: multiplicar posición por posición los vectores w y x y sumar, justo lo que escribe la primera línea. Pesos y sesgo son los parámetros del modelo, y se suelen reunir en un solo vector, θ (theta).\n\nAprender es encontrar valores de θ que den buenas predicciones. Los parámetros los ajusta el algoritmo con los datos; los hiperparámetros los fija la persona antes de entrenar, y el curso de aprendizaje automático de Google cita como tales la tasa de aprendizaje, el tamaño del lote y el número de épocas, que aparecen más abajo."
   ],
   [
    "Cuatro maneras de aprender",
    "En el aprendizaje supervisado cada ejemplo trae su etiqueta, como si un maestro diera la respuesta, y el sistema busca una regla que lleve de las entradas a las salidas: reconocer rostros o estimar precios. En el no supervisado no hay etiquetas; el algoritmo busca estructura por su cuenta, como grupos de clientes parecidos, y una persona interpreta luego lo que encontró. El semisupervisado combina pocos ejemplos etiquetados con muchos sin etiquetar.\n\nEn el aprendizaje por refuerzo un agente actúa en un entorno, recibe recompensas o castigos y aprende por ensayo y error a maximizar la recompensa. Un resultado célebre fue AlphaGo, de Google DeepMind, que en marzo de 2016 derrotó en el go a Lee Se-dol, jugador de noveno dan con 18 títulos mundiales.\n\nEl aprendizaje autosupervisado, que algunos tratan como un caso del no supervisado, fabrica la señal de entrenamiento con los propios datos: por ejemplo, se recorta o se gira una imagen y el modelo debe reconocer que ambas versiones vienen de la misma foto, o debe reconstruir su propia entrada. Así se aprovechan grandes cantidades de datos sin etiquetar. BERT, que Google liberó en noviembre de 2018, figura entre sus aplicaciones, y en 2022 Yann LeCun propuso en esta línea las arquitecturas JEPA."
   ],
   [
    "La función de pérdida: medir el error",
    "Para mejorar hace falta un número que diga cuánto se equivoca el modelo: la función de pérdida, L(θ), que recibe los parámetros y devuelve un costo, mayor cuanto peores son las predicciones. La idea es tan antigua como Laplace, y Abraham Wald la reintrodujo en la estadística en 1950. Entrenar es, en buena medida, buscar el θ que hace L mínima. Para regresión, la pérdida usual es el error cuadrático medio (ECM, o MSE en inglés):\n\nƒ L(θ) = (1/N) · Σᵢ (yᵢ − ŷᵢ)²\n\nN es el número de ejemplos, Σ (sigma mayúscula) indica sumar sobre todos ellos, i recorre los ejemplos, yᵢ es la etiqueta del ejemplo i e ŷᵢ su predicción, que depende de θ. Elevar al cuadrado evita que errores positivos y negativos se cancelen y castiga más los grandes. Con etiquetas 5, 4 y 1 y predicciones 3, 3 y 2, los errores son 2, 1 y −1, sus cuadrados 4, 1 y 1, y el ECM vale 6/3 = 2.\n\nPara clasificar en dos clases (y vale 1 o 0) se usa la entropía cruzada o pérdida logarítmica:\n\nƒ L(θ) = −(1/N) · Σᵢ [ yᵢ · ln(pᵢ) + (1 − yᵢ) · ln(1 − pᵢ) ]\nƒ pᵢ = σ(w·xᵢ + b),   con σ(z) = 1 / (1 + e⁻ᶻ)\n\npᵢ es la probabilidad que el modelo da a que el ejemplo i sea de clase 1, ln es el logaritmo natural y σ (sigma minúscula) es la función logística, que lleva cualquier número real z a un valor entre 0 y 1. Si un ejemplo es de clase 1 y el modelo le da p = 0,8, su pérdida es −ln(0,8) ≈ 0,22; con p = 0,2 sube a ≈ 1,61. Equivocarse con seguridad sale caro. Minimizar esta pérdida equivale a maximizar la verosimilitud de los datos, el criterio clásico de la estadística."
   ],
   [
    "Descenso del gradiente: bajar la montaña con niebla",
    "Con un solo parámetro, la derivada dL/dw da la pendiente de la pérdida. Con muchos se usa la derivada parcial ∂L/∂θⱼ, que mide cómo cambia L al mover solo θⱼ. El gradiente reúne todas esas derivadas en un vector, y la regla de ajuste lo usa:\n\nƒ ∇L(θ) = (∂L/∂θ₁, ∂L/∂θ₂, …, ∂L/∂θₖ)\nƒ θ ← θ − η · ∇L(θ)\n\n∇ (nabla) se lee «gradiente de», k es el número de parámetros y ← significa «se reemplaza por». El gradiente apunta hacia donde la función sube más rápido; restarlo mueve los parámetros cuesta abajo. η (eta) es la tasa de aprendizaje, un número positivo que fija el tamaño del paso: con un gradiente de magnitud 2,5 y η = 0,01, dice el curso de Google, el parámetro cambia en 0,025. El método se atribuye a Augustin-Louis Cauchy (1847); Jacques Hadamard llegó a una idea parecida en 1907 y Haskell Curry estudió su convergencia en 1944.\n\nLa imagen habitual es alguien perdido en una montaña con niebla: no ve el valle, pero mide la pendiente bajo sus pies y da un paso hacia donde el terreno baja más. Se repite hasta que nuevas iteraciones ya no reducen la pérdida de forma apreciable, y entonces se dice que el modelo convergió. Si η es muy pequeña, hacen falta muchísimos pasos; si es muy grande, los pasos se pasan del fondo y la pérdida sube y baja o crece sin control. Si la pérdida es convexa, con forma de cuenco, como en la regresión lineal con ECM, el método llega muy cerca del mínimo global; con varios valles puede quedarse en uno local.\n\nEn la gráfica de abajo puedes verlo. Mueve la tasa de aprendizaje η y el punto de partida, y pulsa el botón para animar la bola sobre la curva de pérdida. Con η pequeña baja despacio; si la subes demasiado, la bola rebota de una ladera a otra o se escapa del valle."
   ],
   [
    "Estocástico, por lotes y minilotes",
    "Calcular el gradiente con todos los ejemplos antes de cada paso es el descenso por lotes completos: pasos precisos, pero poco práctico con cientos de miles o millones de ejemplos. El descenso estocástico del gradiente (SGD) estima el gradiente con un solo ejemplo al azar: cada paso es barato pero ruidoso. Lo más usado es el punto medio, los minilotes:\n\nƒ ∇L(θ) ≈ (1/B) · Σᵢ∈lote ∇ℓᵢ(θ)\n\nB es el tamaño del minilote, ℓᵢ la pérdida de un solo ejemplo, ∈ significa «pertenece a» y ≈ «aproximadamente igual a»: el gradiente se estima promediando el de unos pocos ejemplos. Una época es una pasada completa por los datos. Con 1000 ejemplos y 20 épocas, según el curso de Google, el lote completo hace 20 actualizaciones, el SGD 20 000 y los minilotes de 100, 200. Los minilotes aprovechan además las bibliotecas de cálculo vectorizado.\n\nHerbert Robbins y Sutton Monro publicaron en 1951 los primeros métodos de aproximación estocástica. A finales de los años cincuenta Frank Rosenblatt usó la idea para entrenar su perceptrón, y en 1960 se aplicó a la regresión lineal con el nombre de ADALINE. En 1986 Rumelhart, Hinton y Williams entrenaron redes de varias capas con retropropagación y SGD, y añadieron el momento, tomado de Boris Polyak (1964), que mezcla cada paso con el anterior para amortiguar oscilaciones. Después llegaron métodos con una tasa propia para cada parámetro: AdaGrad (2011), RMSprop (2012) y Adam, de Kingma y Ba (2014)."
   ],
   [
    "Tres pasos de descenso a mano",
    "### Ejemplo resuelto: L(w) = (w − 3)² con η = 0,1\n\nTomemos una pérdida de un solo parámetro cuyo mínimo conocemos: w = 3, donde vale cero.\n\nƒ L(w) = (w − 3)²\nƒ dL/dw = 2·(w − 3)\nƒ w ← w − η · 2·(w − 3)\n\nLa primera línea es la pérdida, la segunda su derivada y la tercera la regla de ajuste. Partimos de w = 0 con η = 0,1.\n\n• Paso 1: en w = 0, la pérdida es 9 y la pendiente 2·(0 − 3) = −6. Nuevo valor: 0 − 0,1·(−6) = 0,6, con pérdida (0,6 − 3)² = 5,76.\n• Paso 2: en w = 0,6, la pendiente es 2·(−2,4) = −4,8. Nuevo valor: 0,6 + 0,48 = 1,08, con pérdida 3,6864.\n• Paso 3: en w = 1,08, la pendiente es 2·(−1,92) = −3,84. Nuevo valor: 1,08 + 0,384 = 1,464, con pérdida 2,359296.\n\nLa pérdida baja de 9 a 5,76, 3,69 y 2,36, con pasos cada vez más cortos porque la pendiente se suaviza cerca del fondo. Si w′ es el valor nuevo, la distancia al mínimo se multiplica siempre por el mismo factor:\n\nƒ w′ − 3 = (1 − 2η) · (w − 3)\n\nCon η = 0,1 el factor es 0,8 y las distancias son 3; 2,4; 1,92; 1,536. Con η = 0,5 el factor es 0 y se llega al mínimo de un salto. Con η = 1 es −1: de 0 se salta a 6 y de vuelta a 0, rebotando sin fin con pérdida 9. Con η = 1,1 es −1,2 y los valores 0; 6,6; −1,32; 8,184 se alejan, con pérdidas 9; 12,96; 18,66; 26,87: el método diverge."
   ],
   [
    "Estadística, programación clásica y Python",
    "Estadística y aprendizaje automático comparten métodos pero suelen buscar cosas distintas: la estadística clásica infiere propiedades de una población a partir de una muestra con un modelo elegido de antemano, y el aprendizaje automático busca patrones que predigan bien, dejando que los datos den forma al modelo. Los estadísticos que adoptaron estas técnicas hablan de aprendizaje estadístico. En 2001 Leo Breiman, de Berkeley y creador de los bosques aleatorios, distinguió en «Statistical Modeling: The Two Cultures» la cultura del modelo de datos de la del modelo algorítmico, a la que pertenecen métodos como esos bosques.\n\nEn la práctica se trabaja sobre todo en Python. NumPy aporta los arreglos numéricos. scikit-learn ofrece los métodos clásicos con una interfaz uniforme: cada estimador se entrena con fit(X, y) y predice con predict, los preprocesadores usan transform y una Pipeline encadena ambos. Para redes neuronales se usan PyTorch o TensorFlow. La documentación de scikit-learn insiste en separar datos de entrenamiento y de prueba (train_test_split) y en la validación cruzada, de 5 partes por defecto.\n\nEse cuidado responde al sobreajuste. Un modelo demasiado simple no capta el patrón; uno demasiado complejo memoriza hasta el ruido y falla con casos nuevos. Bajar la pérdida de entrenamiento es optimizar; generalizar es otra cosa, y explicar cómo generalizan las redes profundas era todavía, según Wikipedia en diciembre de 2026, un tema abierto."
   ],
   [
    "Debates: causas, datos y almuerzos gratis",
    "Correlación frente a causalidad. Un modelo entrenado con datos observados aprende asociaciones, y una asociación no prueba una causa: las ventas de helado y los ahogamientos suben juntos porque ambos dependen del calor. Puede haber una variable oculta, una causa invertida o casualidad. Judea Pearl, premio Turing 2011, propuso con Dana Mackenzie en The Book of Why (2018) una escalera de tres peldaños: asociación, intervención (qué pasa si actúo) y contrafácticos (qué habría pasado si). La correlación y la regresión se quedan en el primero, y los autores sostienen que una inteligencia artificial necesitaría razonar con contrafácticos. Otros recuerdan que, para predecir sin intervenir, la correlación ya es útil.\n\nCuánto dato hace falta. Los modelos necesitan muchos datos fiables y representativos, sin cifra universal. En 2009 Alon Halevy, Peter Norvig y Fernando Pereira, de Google, defendieron en IEEE Intelligent Systems, con «The Unreasonable Effectiveness of Data», dejar de perseguir teorías muy elegantes y aceptar la complejidad apoyándose en grandes volúmenes de datos. Según un cálculo de OpenAI que cita Wikipedia, el cómputo de los grandes proyectos de aprendizaje profundo creció unas 300 000 veces entre AlexNet (2012) y AlphaZero (2017). Del otro lado, entre las causas de fracaso del campo figuran la falta de datos adecuados y sus sesgos: acumular ejemplos no basta si no representan el problema.\n\nNo hay almuerzo gratis. David Wolpert demostró en 1996, para el aprendizaje, y con William Macready en 1997, para la optimización, que promediado sobre todos los problemas posibles ningún algoritmo supera a otro. Para unos es una lección profunda: elegir un algoritmo siempre supone hipótesis sobre el problema. Para otros es poco relevante, porque exige que todos los problemas sean igual de probables y los reales no lo son; si las explicaciones simples son más probables, como sugiere la navaja de Ockham, la validación cruzada sí rinde mejor. Goldblum y otros argumentaron en 2023 que la simplicidad todavía permite acotar cuánto generaliza un modelo."
   ]
  ],
  "graf": [
   5,
   "gradiente",
   "Pruébalo tú: la tasa de aprendizaje"
  ],
  "ev": [
   [
    1847,
    "Augustin-Louis Cauchy propone el método del descenso del gradiente"
   ],
   [
    1949,
    "Donald Hebb publica The Organization of Behavior; Samuel entra en IBM"
   ],
   [
    1951,
    "Robbins y Monro publican los primeros métodos de aproximación estocástica"
   ],
   [
    1959,
    "Arthur Samuel acuña machine learning en su estudio sobre las damas"
   ],
   [
    1960,
    "El descenso estocástico se usa para la regresión lineal con el nombre ADALINE"
   ],
   [
    1986,
    "Rumelhart, Hinton y Williams describen la retropropagación con momento"
   ],
   [
    1996,
    "Wolpert publica los resultados de no hay almuerzo gratis para el aprendizaje"
   ],
   [
    1997,
    "Tom Mitchell publica Machine Learning con su definición E, T y P"
   ],
   [
    2001,
    "Leo Breiman publica Statistical Modeling: The Two Cultures y los bosques aleatorios"
   ],
   [
    2006,
    "Mitchell es el primer director del Departamento de Aprendizaje Automático de CMU"
   ],
   [
    2009,
    "Halevy, Norvig y Pereira publican The Unreasonable Effectiveness of Data"
   ],
   [
    2014,
    "Kingma y Ba publican el optimizador Adam"
   ]
  ],
  "rel": [
   "regresion-y-correlacion",
   "aprendizaje-supervisado",
   "redes-neuronales"
  ],
  "q": [
   "En el descenso del gradiente sobre L(w) = (w − 3)², empezando en w = 0, ¿qué ocurre con una tasa de aprendizaje η = 1?",
   [
    "Llega al mínimo en un solo paso",
    "Avanza despacio pero converge",
    "Rebota sin fin entre 0 y 6",
    "Se queda quieto en w = 0"
   ],
   2
  ],
  "fu": [
   "Wikipedia (inglés): «Machine learning» (definición, Samuel, Mitchell, tipos de aprendizaje, relación con la estadística, Breiman, sobreajuste, caso St. George, bibliotecas)",
   "Wikipedia (español): «Aprendizaje automático» (tipos de aprendizaje, AlphaGo, cálculo de OpenAI sobre cómputo, bibliotecas)",
   "Wikipedia (inglés): «Arthur Samuel (computer scientist)» (IBM 1949, IBM 701, artículo de 1959)",
   "Wikipedia (inglés): «Tom M. Mitchell» (libro de 1997, Carnegie Mellon, director del departamento en 2006)",
   "Wikipedia (inglés): «Gradient descent» (Cauchy, Hadamard, Curry, tasa de aprendizaje, analogía de la montaña con niebla, convexidad)",
   "Wikipedia (español): «Descenso del gradiente» (terminología en español, variantes por lotes y estocástica)",
   "Wikipedia (inglés): «Stochastic gradient descent» (lotes y minilotes, Robbins y Monro, Rosenblatt, ADALINE, momento, AdaGrad, RMSprop, Adam)",
   "Wikipedia (inglés): «Loss function» (definición, pérdida cuadrática, Laplace, Wald)",
   "Wikipedia (inglés): «Cross-entropy» (definición, pérdida logarítmica, relación con la máxima verosimilitud)",
   "Wikipedia (inglés): «Self-supervised learning» (definición, aumentos de datos, BERT, JEPA de LeCun)",
   "Wikipedia (inglés): «No free lunch theorem» (Wolpert y Macready, críticas, Goldblum)",
   "Wikipedia (inglés): «Correlation does not imply causation» (variables de confusión, causa invertida, casualidad)",
   "Wikipedia (inglés): «The Book of Why» (escalera de la causalidad)",
   "Wikipedia (inglés): «Judea Pearl» (premio Turing 2011)",
   "Wikipedia (inglés): «Leo Breiman» (Berkeley, bosques aleatorios y Two Cultures en 2001)",
   "Google for Developers, Machine Learning Crash Course: «Linear regression: Gradient descent» (pasos del método, convergencia, curva de pérdida)",
   "Google for Developers, Machine Learning Crash Course: «Linear regression: Hyperparameters» (tasa de aprendizaje, tamaño de lote, épocas, cuentas de actualizaciones)",
   "Google Research Blog: «The Unreasonable Effectiveness of Data» (autores, revista y tesis del artículo de 2009)",
   "scikit-learn: «Getting Started» (matriz X, vector y, fit, predict, transform, Pipeline, validación cruzada)",
   "Wikipedia (inglés): «Carnegie Mellon University» (coordenadas del campus)"
  ]
 },
 {
  "id": "aprendizaje-supervisado",
  "t": "El aprendizaje supervisado: regresión y clasificación",
  "cat": "ia",
  "arte": {
   "m": "ia-clasificar"
  },
  "lugar": [
   37.8719,
   -122.2583,
   "Universidad de California en Berkeley, California, Estados Unidos (allí enseñó desde 1980 Leo Breiman, coautor de los árboles CART y creador de los bosques aleatorios)"
  ],
  "res": "El aprendizaje supervisado es la rama del aprendizaje automático en la que un programa aprende de ejemplos resueltos, pares de entrada y respuesta correcta, para acertar después en casos nuevos. Si la respuesta es un número, como el precio de una casa, el problema se llama regresión; si es una categoría, como «spam» o «no spam», se llama clasificación. Sus herramientas vienen de lejos: los mínimos cuadrados de Legendre (1805) y Gauss (1809), la función logística del siglo XIX, los vecinos de Fix y Hodges (1951), los árboles CART (1984), las máquinas de vectores de soporte de los años noventa y los bosques aleatorios de Breiman (2001). Hoy filtran correo, apoyan diagnósticos y estiman precios. Este artículo explica ambas tareas, la regresión lineal y la logística, los k vecinos, los árboles y sus conjuntos, las máquinas de vectores de soporte, un ejemplo resuelto, las aplicaciones y los debates.",
  "datos": [
   [
    "Qué necesita",
    "Ejemplos etiquetados: pares de entrada y respuesta correcta"
   ],
   [
    "Dos tareas",
    "Regresión (predice un número) y clasificación (predice una categoría)"
   ],
   [
    "Mínimos cuadrados",
    "Publicados por Legendre en 1805 y por Gauss en 1809"
   ],
   [
    "k vecinos",
    "Propuesto por Evelyn Fix y Joseph Hodges en 1951"
   ],
   [
    "Árboles CART",
    "Breiman y colaboradores, 1984; criterio de Gini"
   ],
   [
    "Bosques aleatorios",
    "Tin Kam Ho (1995) y Leo Breiman (2001)"
   ],
   [
    "Vectores de soporte",
    "Margen con núcleos: Boser, Guyon y Vapnik, 1992"
   ],
   [
    "Riesgo central",
    "Sobreajuste: memorizar el entrenamiento y fallar con datos nuevos"
   ]
  ],
  "sec": [
   [
    "Regresión frente a clasificación",
    "Partimos de un conjunto de entrenamiento: ejemplos que traen una entrada y su respuesta correcta, llamada etiqueta. La entrada se describe con varias medidas numéricas, los rasgos; agrupadas en orden forman un vector x = (x₁, x₂, ..., xₙ), es decir, n números que también pueden verse como un punto en un espacio de n dimensiones. Si medimos vibración y temperatura de un motor, cada motor es un punto del plano. La etiqueta se escribe y, y la predicción del modelo, ŷ (se lee «y gorro»).\n\nCuando y es un número que puede tomar cualquier valor dentro de un rango (un precio, una temperatura, una demanda eléctrica), hablamos de regresión. Cuando y pertenece a un conjunto finito de categorías (spam o correo legítimo, motor sano o con falla, dígito del 0 al 9), hablamos de clasificación. Muchos clasificadores calculan primero una probabilidad y luego la convierten en categoría con un umbral.\n\nLa meta es generalizar: acertar con datos nuevos. Por eso los datos se separan en entrenamiento (para ajustar), validación (para elegir ajustes) y prueba (para medir al final el error real). El peligro constante es el sobreajuste: un modelo demasiado flexible memoriza el ruido y falla fuera. Es el compromiso entre sesgo y varianza: un modelo rígido se equivoca de forma sistemática (sesgo alto) y uno muy flexible cambia mucho según la muestra (varianza alta)."
   ],
   [
    "Regresión lineal y mínimos cuadrados",
    "La regresión lineal supone que la respuesta es, aproximadamente, una suma ponderada de los rasgos más una constante. Con un rasgo es simple; con varios, múltiple:\n\nƒ ŷ = θ₀ + θ₁·x₁ + θ₂·x₂ + ... + θₙ·xₙ\nƒ J(θ) = (1/N)·Σᵢ (yᵢ − ŷᵢ)²\n\nLa letra θ (theta) designa los parámetros por encontrar: θ₀ es la ordenada en el origen y cada θⱼ dice cuánto cambia la predicción si el rasgo xⱼ sube una unidad. Σ significa «sumar sobre los ejemplos», i los recorre del 1 al N y yᵢ − ŷᵢ es el residuo, el error en el ejemplo i. J(θ) es la función de pérdida, un número que mide cuán mal predice el modelo; aquí, el error cuadrático medio.\n\nEl método de mínimos cuadrados elige los θ que hacen J lo más pequeño posible. Lo publicaron Adrien-Marie Legendre en 1805 y Carl Friedrich Gauss en 1809 para calcular órbitas alrededor del Sol, y Quetelet lo difundió en las ciencias sociales. Como la pérdida es convexa (un cuenco sin falsos mínimos), el óptimo está donde el gradiente vale cero. El gradiente ∇J es el vector de derivadas parciales ∂J/∂θⱼ e indica hacia dónde crece más deprisa la pérdida. Aquí esa condición se resuelve con álgebra; en otros modelos se usa el descenso de gradiente, que avanza a pasos pequeños en sentido contrario a ∇J.\n\nUn caso mínimo: con los puntos (1, 2), (2, 4) y (3, 5), las medias son x̄ = 2 y ȳ ≈ 3,67 (la barra indica promedio). La pendiente es θ₁ = Σ(xᵢ − x̄)(yᵢ − ȳ) / Σ(xᵢ − x̄)² = 3 / 2 = 1,5, y la ordenada θ₀ = ȳ − θ₁·x̄ ≈ 0,67. La recta ŷ ≈ 0,67 + 1,5·x deja residuos al cuadrado que suman 1/6."
   ],
   [
    "Regresión logística: la sigmoide y la entropía cruzada",
    "Para clasificar en dos clases (1 o 0) hace falta una probabilidad entre 0 y 1. La regresión logística calcula una puntuación lineal z y la comprime con la función sigmoide o logística:\n\nƒ z = w₀ + w₁·x₁ + ... + wₙ·xₙ\nƒ σ(z) = 1 / (1 + e^−z)\nƒ L = −(1/N)·Σᵢ [ yᵢ·ln(ŷᵢ) + (1 − yᵢ)·ln(1 − ŷᵢ) ]\n\nLos wⱼ son los pesos (el papel de los θ), e ≈ 2,718 es la base de los logaritmos naturales y ŷ = σ(z) es la probabilidad estimada de la clase 1. La sigmoide dibuja una S: vale 0,5 en z = 0 y tiende a 1 o a 0 cuando z es muy positivo o muy negativo. Su inversa es el logit, ln(p / (1 − p)), el logaritmo de las probabilidades a favor. ln es el logaritmo natural y L, la entropía cruzada o pérdida logarítmica: si la etiqueta es 1 solo cuenta −ln(ŷ), que castiga mucho una probabilidad cercana a 0; si es 0, cuenta −ln(1 − ŷ).\n\nEl curso de aprendizaje automático de Google explica que no se usa el error cuadrático porque la sigmoide cambia muy poco cerca de 0 y de 1, y la pérdida logarítmica capta mejor esas diferencias. Minimizar L equivale a maximizar la verosimilitud de los datos. No hay fórmula cerrada: se usan métodos iterativos como el descenso de gradiente o el de Newton. La regularización, que penaliza la complejidad, es casi obligatoria; sin ella el entrenamiento empuja la pérdida hacia cero y sobreajusta.\n\nVerhulst dio nombre a la función logística como modelo de crecimiento de poblaciones entre las décadas de 1830 y 1840; Pearl y Reed la redescubrieron en 1920. Berkson acuñó la palabra logit en 1944, por analogía con el probit, y Cox perfeccionó el modelo en 1958."
   ],
   [
    "Los k vecinos más cercanos y la distancia euclidiana",
    "El método de los k vecinos más cercanos (k-NN, por sus siglas en inglés) es quizá el más intuitivo. Lo desarrollaron Evelyn Fix y Joseph Hodges en 1951, y Thomas Cover y Peter Hart demostraron en 1967 que, con infinitos datos, el error del vecino más cercano (k = 1) no supera el doble del error de Bayes, el mínimo alcanzable. No tiene entrenamiento propiamente dicho: guarda los ejemplos y, ante un punto nuevo, busca los k más próximos y los hace votar (en regresión, promedia sus valores). La documentación de scikit-learn lo llama aprendizaje basado en instancias.\n\nPara saber qué está «cerca» hace falta una distancia. La más común para rasgos continuos es la euclidiana:\n\nƒ d(p, q) = √[ (p₁ − q₁)² + (p₂ − q₂)² + ... + (pₙ − qₙ)² ]\n\nAquí p y q son vectores de rasgos y pⱼ − qⱼ es su diferencia en el rasgo j: es Pitágoras en n dimensiones. Los rasgos deben normalizarse a escalas comparables, o el que se mide en miles decide solo. Y con muchas dimensiones (más de unas diez, como regla práctica) todos los puntos quedan casi a la misma distancia: es la maldición de la dimensionalidad.\n\nEl número k gobierna el equilibrio entre sesgo y varianza. Un k pequeño sigue cada detalle del entrenamiento, incluido el ruido; un k grande suaviza, pero borra las fronteras finas. Con dos clases se prefiere un k impar para evitar empates, y el valor se elige con validación cruzada; el voto puede ponderarse con peso 1/d.\n\nEn la gráfica de abajo, mueve el control de k entre 1 y 15 y observa las regiones de color, que muestran qué clase asignaría el modelo a cada punto del plano. Con k = 1 la frontera de decisión es irregular; al subir k se vuelve cada vez más suave."
   ],
   [
    "Árboles de decisión: entropía, ganancia de información y Gini",
    "Un árbol de decisión clasifica con preguntas sucesivas sobre los rasgos, como «¿la temperatura supera los 70 grados?», hasta llegar a una hoja que da la predicción. Se construye de arriba abajo con una estrategia voraz: en cada nodo se elige la pregunta que mejor separa las clases y se repite en cada subconjunto (partición recursiva). Hallar el árbol óptimo es NP-completo, intratable en la práctica, así que se usan heurísticas. Los algoritmos clásicos son ID3, su sucesor C4.5 y CART, de Leo Breiman y sus colaboradores (1984).\n\nDos índices miden cuán mezclado está un nodo:\n\nƒ H = −Σₖ pₖ·log₂(pₖ)\nƒ G = 1 − Σₖ pₖ²\n\npₖ es la fracción de ejemplos del nodo en la clase k. H es la entropía, en bits: 0 si el nodo es puro y 1 con dos clases a partes iguales. G es la impureza de Gini, que usa CART: la probabilidad de etiquetar mal un elemento al azar si se le asigna clase según las proporciones del nodo. La ganancia de información es cuánto baja la entropía al dividir, ponderando a los hijos por tamaño. Ejemplo: un nodo con 4 ejemplos de cada clase tiene H = 1 y G = 0,5. Si una pregunta lo parte en dos hijos de 3 contra 1, cada hijo tiene H ≈ 0,811 y G = 0,375, así que la ganancia es 1 − 0,811 ≈ 0,189 bits.\n\nLos árboles se pueden dibujar y leer, aceptan datos numéricos y categóricos y ponen arriba los rasgos más informativos. Sus defectos son el sobreajuste, que se combate podando, y la inestabilidad: un cambio pequeño en los datos puede dar un árbol muy distinto."
   ],
   [
    "Bosques aleatorios y gradient boosting",
    "La solución es combinar muchos árboles. En un bosque aleatorio, cada árbol aprende de una muestra bootstrap (extraída con reemplazo, así que unos ejemplos se repiten y otros faltan), procedimiento que Breiman llamó bagging, y en cada división solo elige entre un subconjunto aleatorio de rasgos, para que los árboles no salgan iguales. Luego se vota la clase o se promedian los valores. Promediar árboles profundos, de sesgo bajo y varianza alta, reduce la varianza a cambio de un poco de sesgo. Tin Kam Ho creó el primer algoritmo de bosques de decisión aleatorios en 1995, y el artículo de Breiman de 2001 lo presentó en su forma conocida.\n\nEl gradient boosting construye árboles pequeños uno tras otro, y cada uno corrige lo que los anteriores aún hacen mal: se ajusta a los pseudo-residuos, el gradiente negativo de la pérdida, de modo que el conjunto desciende por el gradiente en el espacio de las funciones. Leo Breiman observó en 1997 que el boosting podía entenderse como una optimización; Jerome Friedman formuló en 1999 y 2001 los algoritmos explícitos, que llamó Gradient Boosting Machine, y Llew Mason, Jonathan Baxter, Peter Bartlett y Marcus Frean desarrollaron en 1999 la visión funcional.\n\nLa tasa de aprendizaje reduce la aportación de cada árbol: valores pequeños generalizan mejor pero exigen más árboles. Bosques y boosting ganan precisión y pierden la legibilidad del árbol único. Para recuperar algo, Breiman midió la importancia de cada rasgo desordenando sus valores y viendo cuánto empeora el error."
   ],
   [
    "Máquinas de vectores de soporte",
    "Las máquinas de vectores de soporte (SVM) nacieron en los Laboratorios Bell de AT&T y se apoyan en la teoría estadística del aprendizaje de Vapnik y Chervonenkis. Si dos clases se separan con un hiperplano (una recta en el plano, un plano en el espacio y su generalización en más dimensiones), hay infinitos posibles; la SVM elige el de margen máximo, el que deja la franja vacía más ancha entre clases. Lo determinan solo los puntos del borde de la franja, los vectores de soporte.\n\nComo los datos reales rara vez se separan a la perfección, Corinna Cortes y Vapnik propusieron en 1993, con publicación en 1995, el margen blando: se toleran puntos dentro de la franja o del lado equivocado, con un castigo que crece con el exceso (la pérdida de bisagra). Un parámetro C decide el equilibrio entre un margen ancho y pocos errores.\n\nLa otra idea es el truco del núcleo, aplicado al margen máximo por Bernhard Boser, Isabelle Guyon y Vapnik en 1992: llevar los puntos a un espacio de más dimensiones donde sí se separen, sin calcular nunca esa transformación, porque una función núcleo da directamente el producto escalar entre puntos transformados. Los núcleos habituales son el polinómico y la función de base radial gaussiana. Las SVM se han aplicado a clasificar textos e imágenes y para reconocer caracteres manuscritos."
   ],
   [
    "Ejemplo resuelto: k-NN y regresión logística a mano",
    "### Ejemplo resuelto 1: clasificar un motor con k = 3\nUn taller mide dos rasgos normalizados de 0 a 5, x₁ (vibración) y x₂ (temperatura), en seis motores A (sano) o B (con falla):\n• A en (2, 3), A en (1, 2), A en (0, 3)\n• B en (4, 4), B en (3, 5), B en (5, 1)\nUn motor nuevo está en q = (3, 3). Distancias euclidianas:\n• a (2, 3): √(1² + 0²) = √1 = 1,000\n• a (4, 4): √(1² + 1²) = √2 ≈ 1,414\n• a (3, 5): √(0² + 2²) = √4 = 2,000\n• a (1, 2): √(2² + 1²) = √5 ≈ 2,236\n• a (5, 1): √(2² + 2²) = √8 ≈ 2,828\n• a (0, 3): √(3² + 0²) = √9 = 3,000\n\nCon k = 1 el vecino más cercano es (2, 3), de clase A: motor sano. Con k = 3 los vecinos son (2, 3), (4, 4) y (3, 5), que votan A, B y B: gana B por 2 a 1 y el motor se marca con falla. La respuesta depende de k: el vecino más cercano es sano, pero el entorno es mayoritariamente de motores con falla.\n\n### Ejemplo resuelto 2: una predicción con regresión logística\nUn filtro de correo usa x₁ (número de enlaces) y x₂ (veces que aparece «gratis»), con pesos w₀ = −3, w₁ = 0,5 y w₂ = 1,2. Un correo tiene 4 enlaces y un «gratis». Puntuación: z = −3 + 0,5·4 + 1,2·1 = −3 + 2 + 1,2 = 0,2. Sigmoide: e^−0,2 ≈ 0,819, así que σ(0,2) = 1 / 1,819 ≈ 0,550. Con el umbral habitual de 0,5, el correo se clasifica como spam, aunque con poca seguridad. Si el correo de verdad era spam (y = 1), su entropía cruzada es −ln(0,550) ≈ 0,598; si era legítimo (y = 0), es −ln(0,450) ≈ 0,798, mayor porque el modelo se inclinó hacia la clase equivocada."
   ],
   [
    "Aplicaciones: spam, diagnóstico y precios",
    "El filtrado de spam es el ejemplo clásico de clasificación: cada mensaje se vuelve un vector de rasgos y un modelo como la regresión logística estima la probabilidad de que sea basura. La misma lógica sirve para reconocer caracteres, escritura a mano, objetos en imágenes o voz, y para clasificar terrenos en imágenes de satélite.\n\nEn medicina, la regresión logística es una herramienta habitual. El índice TRISS, desarrollado por Boyd y colaboradores, estima la probabilidad de muerte de pacientes con traumatismos, y modelos parecidos predicen el riesgo de diabetes o de enfermedad coronaria a partir de las características del paciente. Aquí importa que el modelo sea legible.\n\nEstimar el precio de una vivienda es el ejemplo típico de regresión, y la regresión lineal sigue siendo la herramienta empírica predominante en economía. En ingeniería, la regresión logística estima la probabilidad de falla de un proceso, sistema o producto; en marketing, si un cliente comprará o cancelará una suscripción."
   ],
   [
    "Debates: precisión, interpretabilidad y redes en datos tabulares",
    "El primer debate opone precisión e interpretabilidad. Los conjuntos de árboles ganan precisión frente a un árbol único, pero son cajas negras, y una respuesta extendida ha sido explicarlos a posteriori. La investigadora Cynthia Rudin defendió en 2018 la postura contraria en «Dejen de explicar modelos de caja negra para decisiones de alto riesgo y usen modelos interpretables»: en salud o en justicia penal, explicar a posteriori una caja negra puede perpetuar malas prácticas, y lo correcto es diseñar desde el principio modelos que se entiendan por sí mismos. Es una postura dentro del campo, no una conclusión cerrada.\n\nEl segundo pregunta si las redes neuronales profundas también son las mejores con datos tabulares, tablas de filas y columnas como una hoja de cálculo. Léo Grinsztajn, Edouard Oyallon y Gaël Varoquaux compararon en 2022 ambos enfoques en 45 conjuntos de datos y concluyeron que, con datos de tamaño medio (unos 10 000 ejemplos), los modelos basados en árboles, como XGBoost y los bosques aleatorios, seguían siendo los más precisos, aun sin contar su ventaja en velocidad. Lo atribuyeron a sesgos inductivos distintos, es decir, a las suposiciones que cada tipo de modelo trae de fábrica: las redes deberían ser robustas ante rasgos que no aportan nada, respetar la orientación de los datos y aprender con facilidad funciones irregulares. El resultado describe ese banco de pruebas en 2022; el campo avanza deprisa y la comparación puede cambiar.\n\nDebajo de ambos está el compromiso entre sesgo y varianza: ningún algoritmo gana siempre, y elegir bien exige validar con datos no vistos."
   ]
  ],
  "graf": [
   3,
   "knn",
   "Pruébalo tú: k vecinos y frontera de decisión"
  ],
  "ev": [
   [
    1805,
    "Legendre publica el método de mínimos cuadrados"
   ],
   [
    1809,
    "Gauss publica su versión de los mínimos cuadrados para calcular órbitas"
   ],
   [
    1838,
    "Verhulst presenta la función logística como modelo de población"
   ],
   [
    1944,
    "Berkson acuña el término logit"
   ],
   [
    1951,
    "Evelyn Fix y Joseph Hodges desarrollan el método de los k vecinos"
   ],
   [
    1967,
    "Cover y Hart acotan el error del vecino más cercano"
   ],
   [
    1984,
    "Breiman y colaboradores presentan los árboles CART"
   ],
   [
    1992,
    "Boser, Guyon y Vapnik aplican el truco del núcleo al margen máximo"
   ],
   [
    1995,
    "Cortes y Vapnik publican el margen blando; Tin Kam Ho, los bosques de decisión"
   ],
   [
    1999,
    "Friedman formula el gradient boosting"
   ],
   [
    2001,
    "Leo Breiman publica los bosques aleatorios"
   ],
   [
    2022,
    "Grinsztajn y colegas: los árboles superan a las redes en datos tabulares medianos"
   ]
  ],
  "rel": [
   "regresion-y-correlacion",
   "aprendizaje-automatico",
   "evaluacion-sobreajuste"
  ],
  "q": [
   "Un modelo k-NN con k = 1 traza una frontera de decisión muy irregular. ¿Qué suele ocurrir al aumentar k?",
   [
    "La frontera se vuelve más irregular y sigue cada punto",
    "El modelo deja de necesitar los datos de entrenamiento",
    "La frontera se suaviza y el ruido pesa menos, aunque se pierden detalles finos",
    "El método pasa a ser una regresión lineal"
   ],
   2
  ],
  "fu": [
   "Wikipedia (inglés): «Supervised learning» (definición, regresión y clasificación, pasos, sesgo y varianza, sobreajuste, aplicaciones)",
   "Wikipedia (inglés): «Linear regression» (definición, mínimos cuadrados, Legendre 1805 y Gauss 1809, Quetelet, usos en economía)",
   "Wikipedia (inglés): «Logistic regression» (sigmoide, logit, pérdida logarítmica, historia de Verhulst a Cox, TRISS y otras aplicaciones)",
   "Wikipedia (inglés): «K-nearest neighbors algorithm» (Fix y Hodges 1951, Cover y Hart 1967, elección de k, distancia, escalado, dimensionalidad)",
   "Wikipedia (inglés): «Decision tree learning» (partición recursiva, entropía, ganancia, Gini, ID3, C4.5, CART, ventajas y límites)",
   "Wikipedia (inglés): «Random forest» (bootstrap, bagging, subconjuntos de rasgos, Ho 1995, Breiman 2001, importancia de variables)",
   "Wikipedia (inglés): «Gradient boosting» (pseudo-residuos, Breiman 1997, Friedman 1999 y 2001, Mason y colegas, tasa de aprendizaje)",
   "Wikipedia (inglés): «Support vector machine» (margen máximo, vectores de soporte, núcleos, margen blando, historia en Bell Labs)",
   "Wikipedia (inglés): «Leo Breiman» (Berkeley desde 1980, CART, bagging, bosques aleatorios)",
   "Wikipedia (inglés): «University of California, Berkeley» (coordenadas)",
   "scikit-learn: «1.6. Nearest Neighbors» (aprendizaje basado en instancias, efecto de k, distancia euclidiana, ponderación)",
   "Google for Developers, Machine Learning Crash Course: «Logistic regression: Loss and regularization» (pérdida logarítmica y regularización)",
   "arXiv: «Why do tree-based models still outperform deep learning on tabular data?» de Grinsztajn, Oyallon y Varoquaux, 2022 (resumen)",
   "arXiv: «Stop Explaining Black Box Machine Learning Models for High Stakes Decisions and Use Interpretable Models Instead» de Cynthia Rudin, 2018 (resumen)"
  ]
 },
 {
  "id": "aprendizaje-no-supervisado",
  "t": "El aprendizaje no supervisado: agrupar y reducir",
  "cat": "ia",
  "arte": {
   "m": "ia-grupos"
  },
  "lugar": [
   40.69528,
   -74.40111,
   "Murray Hill, Nueva Jersey, Estados Unidos (sede central de Bell Labs desde 1941, la empresa en la que Stuart Lloyd propuso en 1957 el algoritmo estándar de k-medias)"
  ],
  "res": "El aprendizaje no supervisado es la rama del aprendizaje automático que busca estructura en datos sin etiquetas. Sin que nadie le dé la respuesta correcta, puede descubrir grupos de casos parecidos, resumir decenas de variables en unas pocas o señalar observaciones raras. Sus raíces son antiguas: Karl Pearson describió en 1901 el análisis de componentes principales, y Stuart Lloyd propuso en 1957, en Bell Labs, el algoritmo de k-medias que todavía se usa a diario. Hoy sostiene la segmentación de clientes, la compresión de imágenes, el estudio de genes y, mediante el aprendizaje autosupervisado, el preentrenamiento de modelos de lenguaje como BERT y GPT-3. Este artículo explica qué es aprender sin etiquetas, qué es un grupo, k-medias con un ejemplo a mano, cómo elegir el número de grupos, el agrupamiento jerárquico y DBSCAN, los componentes principales, las anomalías y los autocodificadores, las aplicaciones y los debates sobre qué es un buen grupo.",
  "datos": [
   [
    "Qué recibe",
    "Solo datos, sin la respuesta correcta (sin etiquetas)"
   ],
   [
    "Tareas clásicas",
    "Agrupar, reducir la dimensionalidad, detectar anomalías, estimar densidad"
   ],
   [
    "Algoritmo emblema",
    "k-medias: Steinhaus (1956), Lloyd (1957), nombre de MacQueen (1967)"
   ],
   [
    "Lo que minimiza k-medias",
    "La suma de distancias al cuadrado de cada punto a su centroide"
   ],
   [
    "Agrupar por densidad",
    "DBSCAN, de Ester, Kriegel, Sander y Xu (1996)"
   ],
   [
    "Reducir dimensiones",
    "Componentes principales: Pearson (1901) y Hotelling (1933)"
   ],
   [
    "Elegir k",
    "Método del codo (Thorndike, 1953) y silueta (Rousseeuw, 1987)"
   ],
   [
    "Puente con lo profundo",
    "Autocodificadores y aprendizaje autosupervisado (BERT, GPT-3)"
   ]
  ],
  "sec": [
   [
    "Aprender sin etiquetas",
    "En el aprendizaje supervisado cada ejemplo trae su respuesta, llamada etiqueta: una foto con la palabra «gato», una casa con su precio. En el no supervisado no hay etiquetas. El algoritmo recibe solo los datos y debe hallar qué casos se parecen, qué variables van juntas y qué observaciones no encajan. En términos estadísticos, el no supervisado intenta describir cómo se distribuyen los propios datos.\n\nCada caso se representa como un vector: una lista ordenada de números, uno por característica medida. Un cliente puede ser (edad, gasto mensual, visitas al mes). Con d números se dice que el vector vive en un espacio de d dimensiones; con d = 2 es un punto del plano. Casi todo depende de la distancia euclídea, la de la regla: se restan las coordenadas una a una, se elevan al cuadrado, se suman y se saca la raíz.\n\nLa razón práctica es el costo: conjuntos etiquetados como ImageNet se hicieron a mano, mientras que los datos sin anotar se recogen en masa en la web. Las tareas clásicas son agrupar (formar grupos o clústeres), reducir la dimensionalidad (describir cada caso con menos números), detectar anomalías y estimar la densidad (saber dónde se concentran los datos)."
   ],
   [
    "Qué es un grupo: historia y cuatro familias",
    "El análisis de grupos reparte objetos de modo que los de un mismo grupo se parezcan más entre sí que a los de otros, según una medida de semejanza que elige quien analiza. Es anterior a las computadoras: Driver y Kroeber lo aplicaron en antropología en 1932 y Zubin y Tryon en psicología en 1938 y 1939.\n\nNo existe una definición única de «grupo», y por eso hay tantos algoritmos. Se distinguen cuatro modelos: de conectividad (el agrupamiento jerárquico, donde un grupo reúne objetos próximos entre sí), de centroide (k-medias, que resume cada grupo en un punto central), de distribución (cada grupo es una distribución de probabilidad, ajustada con el algoritmo de esperanza-maximización) y de densidad (DBSCAN, donde un grupo es una región apiñada separada de otras por zonas casi vacías). Elegir modelo ya es suponer una forma: los centroides tienden a dar grupos redondeados y de tamaño parecido, mientras que la densidad sigue formas curvas y puede dejar puntos sin grupo."
   ],
   [
    "k-medias y el algoritmo de Lloyd",
    "k-medias (k-means) reparte n puntos en k grupos, con k fijado de antemano, de modo que cada punto quede en el grupo cuya media esté más cerca. Hugo Steinhaus concibió la idea en 1956; Stuart Lloyd, de Bell Labs, propuso en 1957 el algoritmo estándar para la modulación por impulsos codificados (representar una señal analógica con pocos valores), publicado en revista en 1982. James MacQueen acuñó el nombre «k-means» en 1967. Busca hacer pequeña esta cantidad:\n\nƒ J = Σ (j = 1 … k) Σ (xᵢ ∈ Sⱼ) ‖xᵢ − μⱼ‖²\nƒ μⱼ = (1 / |Sⱼ|) · Σ (xᵢ ∈ Sⱼ) xᵢ\n\nxᵢ es el punto número i; Sⱼ, el conjunto de puntos del grupo j (∈ se lee «pertenece a»); μⱼ (mu sub j), el centroide, la media de esos puntos coordenada por coordenada; |Sⱼ|, cuántos puntos tiene; ‖xᵢ − μⱼ‖, la distancia euclídea entre punto y centroide, elevada al cuadrado; Σ, «sumar», dentro de cada grupo y luego sobre los k grupos. J es la suma de cuadrados dentro de los grupos, que scikit-learn llama inercia. Una cantidad así, que mide lo mala que es una solución, se llama función objetivo o de pérdida.\n\nEl algoritmo de Lloyd parte de k centroides iniciales y alterna dos pasos:\n• Asignación: cada punto pasa al grupo del centroide más cercano.\n• Actualización: cada centroide se recalcula como la media de sus puntos.\nSe repite hasta que ninguna asignación cambia. Ningún paso aumenta J, así que el algoritmo siempre termina, pero puede quedar en un mínimo local, una solución que ya no mejora aunque exista otra mejor. Hallar el óptimo exacto es NP-difícil, así que se corre desde varios arranques. La inicialización k-means++, de Arthur y Vassilvitskii, reparte los centros iniciales eligiéndolos con probabilidad proporcional al error que aportan; según la documentación de scikit-learn consultada en diciembre de 2026, es la opción por defecto de esa biblioteca de Python.\n\nEn la gráfica de abajo, elige k entre 2 y 6 y pulsa «Paso» para avanzar una iteración o «Animar» para verlas seguidas. Observa cómo los centroides se desplazan hacia sus puntos y cómo estos cambian de color al pasar de grupo, hasta que nada se mueve. Genera puntos nuevos y compara cuántas iteraciones hacen falta."
   ],
   [
    "Ejemplo resuelto: k-medias a mano",
    "### Ejemplo resuelto\n\nSean seis puntos del plano: A = (1, 1), B = (2, 1), C = (1, 3), D = (5, 4), E = (6, 5) y F = (7, 4), con k = 2. Se arrancará mal a propósito, con μ₁ = A = (1, 1) y μ₂ = B = (2, 1). Se comparan distancias al cuadrado.\n\nIteración 1. C está a (1 − 1)² + (3 − 1)² = 4 de μ₁ y a (1 − 2)² + (3 − 1)² = 5 de μ₂: grupo 1. D está a 25 de μ₁ y a 18 de μ₂; E, a 41 y 32; F, a 45 y 34: grupo 2. Quedan {A, C} y {B, D, E, F}. Nuevos centroides: μ₁ = (1, 2) y μ₂ = ((2 + 5 + 6 + 7)/4, (1 + 4 + 5 + 4)/4) = (5; 3,5). Con ellos, J = 2 + 23 = 25.\n\nIteración 2. B queda a (2 − 1)² + (1 − 2)² = 2 de μ₁ y a (2 − 5)² + (1 − 3,5)² = 9 + 6,25 = 15,25 de μ₂: cambia al grupo 1, y nadie más se mueve. Quedan {A, B, C} y {D, E, F}. Centroides: μ₁ = (4/3, 5/3) ≈ (1,33; 1,67) y μ₂ = (6, 13/3) ≈ (6; 4,33). Ahora J = 10/3 + 8/3 = 6.\n\nIteración 3. Nadie cambia de grupo, y el algoritmo se detiene. J bajó de 25 a 6. Si se hubiera empezado con μ₁ = A y μ₂ = E, la primera asignación ya habría dado los dos grupos correctos: el arranque cambia el camino y, con datos menos claros, también el resultado."
   ],
   [
    "Cuántos grupos: el codo y la silueta",
    "El método del codo se remonta a una propuesta de Robert L. Thorndike en 1953: se corre k-medias para k = 1, 2, 3 y así sucesivamente, se dibuja J frente a k (J siempre baja al subir k) y se busca el «codo», donde añadir grupos deja de mejorar mucho. Es subjetivo: muchas curvas reales no tienen un codo nítido, y con datos uniformes al azar la curva baja aproximadamente como 1/k y sugiere un codo falso. Un trabajo de Schubert de 2023 desaconseja usarlo con k-medias.\n\nLa silueta, del estadístico belga Peter Rousseeuw (1987), evalúa cada punto i:\n\nƒ a(i) = distancia media de i a los demás puntos de su grupo\nƒ b(i) = menor distancia media de i a los puntos de otro grupo\nƒ s(i) = (b(i) − a(i)) / max{a(i), b(i)}\n\na(i) mide cohesión y b(i) separación del grupo vecino; dividir entre max{a(i), b(i)}, el mayor de los dos, deja s(i) entre −1 y 1. Cerca de 1, el punto está bien colocado; cerca de 0, está en la frontera; negativo, encajaría mejor en el grupo vecino. Se promedia s(i) sobre todos los puntos y se prefiere el k con mayor promedio; una guía habitual llama fuerte a una silueta media superior a 0,7, razonable por encima de 0,5 y débil por encima de 0,25. Tiene límites: está pensada para grupos convexos, pierde valor con muchas dimensiones y exige calcular todas las distancias entre pares."
   ],
   [
    "Agrupamiento jerárquico y DBSCAN",
    "El agrupamiento jerárquico construye una jerarquía completa. En la versión aglomerativa cada punto empieza solo y en cada paso se fusionan los dos grupos más parecidos; la divisiva parte de un único grupo y lo divide. El resultado es un dendrograma, un árbol en el que la altura de cada unión indica cuán distintos eran los grupos unidos. Se corta a cierta altura para obtener grupos; un gran salto vertical sugiere una separación natural. La distancia entre grupos, llamada enlace, puede ser simple (el par más cercano, que sigue formas alargadas pero es muy sensible al ruido), completa (el par más lejano, que da grupos compactos), promedio (UPGMA) o de Ward (1963), que une el par de grupos que menos aumenta la varianza interna.\n\nDBSCAN fue publicado en 1996 por Martin Ester, Hans-Peter Kriegel, Jörg Sander y Xiaowei Xu. Usa un radio ε (épsilon) y un número mínimo de puntos, minPts. Un punto es central si dentro de su radio hay al menos minPts puntos, contándose a sí mismo; es de borde si no es central pero está a menos de ε de uno que lo es; y es ruido en otro caso. Los grupos son los puntos centrales conectados entre sí más sus bordes. No pide k, sigue formas arbitrarias y aparta los atípicos; en cambio, le cuestan los grupos de densidades muy distintas y elegir ε sin conocer la escala de los datos."
   ],
   [
    "Reducir dimensiones: componentes principales, t-SNE y UMAP",
    "Reducir la dimensionalidad es describir cada caso con menos números perdiendo poca información, para dibujar, comprimir o acelerar otros cálculos. El análisis de componentes principales (PCA) lo inventó Karl Pearson en 1901, y Harold Hotelling lo desarrolló y le dio nombre por su cuenta en la década de 1930.\n\nImagina una nube de puntos con forma de balón de rugby. La primera componente principal es la dirección del eje largo, aquella en la que los datos proyectados tienen mayor varianza (el promedio del cuadrado de la distancia a la media). La segunda, perpendicular, recoge la mayor varianza restante, y así sucesivamente. Para hallarlas se resta a cada variable su media y se construye la matriz de covarianza C, una tabla de d por d cuya casilla (j, l) indica si las variables j y l tienden a crecer juntas; en la diagonal están las varianzas. Una matriz puede verse como una máquina que transforma vectores: casi todos salen girados, pero algunos solo se estiran o se encogen sin cambiar de dirección. Son los vectores propios, y el factor de estiramiento es su valor propio (eigen, en alemán, término que David Hilbert usó así en 1904).\n\nƒ C · v = λ · v\nƒ proporción explicada por la componente j = λⱼ / (λ₁ + λ₂ + … + λ_d)\n\nv es un vector propio de C y λ (lambda) su valor propio. Esos vectores propios son las direcciones principales, y cada λⱼ es la varianza a lo largo de la componente j; si λ₁ = 8 y todos los valores propios suman 10, la primera dirección recoge el 80 % de la dispersión. PCA solo capta relaciones lineales. Para mapas no lineales en dos o tres dimensiones existe t-SNE, de Laurens van der Maaten y Geoffrey Hinton (2008), que acerca en el mapa lo parecido y depende de la perplejidad, un parámetro que suele valer entre 5 y 50. UMAP, de McInnes, Healy y Melville (2018), es una alternativa parecida."
   ],
   [
    "Anomalías, autocodificadores y aprendizaje autosupervisado",
    "Detectar anomalías es hallar observaciones raras que se apartan de la mayoría. Casi siempre se hace sin supervisión, porque las anomalías etiquetadas escasean. Sirven el ruido de DBSCAN y métodos como el factor de valor atípico local (2000), que compara la densidad de un punto con la de sus vecinos, o el bosque de aislamiento (2008). La detección de anomalías se usa contra intrusiones informáticas (Dorothy Denning lo propuso en 1986), fraudes y fallas de maquinaria.\n\nUn autocodificador es una red neuronal, una función con muchos parámetros ajustables organizada en capas, que aprende a copiar su entrada a través de un cuello de botella: el codificador comprime cada vector en un código corto y el decodificador lo reconstruye.\n\nƒ L(θ) = (1/n) · Σ (i = 1 … n) ‖xᵢ − x̂ᵢ‖²\nƒ θ ← θ − η · ∇L(θ)\n\nθ (theta) reúne los parámetros de la red, x̂ᵢ es la reconstrucción del dato xᵢ y L es la función de pérdida, el error medio de reconstrucción. El gradiente ∇L reúne las derivadas parciales ∂L/∂θ (cuánto cambia L al mover cada parámetro) y apunta hacia donde la pérdida crece más rápido; el descenso por gradiente da un paso de tamaño η (eta) en sentido contrario. Oja observó en 1982 que PCA equivale a una red lineal con una capa oculta, y en 2006 Hinton y Salakhutdinov obtuvieron un código profundo de 30 dimensiones que reconstruía con menos error que las primeras 30 componentes principales. Entrenado solo con datos normales, un error de reconstrucción alto delata una anomalía, aunque no siempre.\n\nEn el aprendizaje autosupervisado los propios datos fabrican la señal de entrenamiento: se oculta parte de la entrada y el modelo debe completarla, como en BERT. El aprendizaje contrastivo acerca las representaciones de dos versiones transformadas de un mismo ejemplo y aleja las de ejemplos distintos. Unos autores lo incluyen en el no supervisado y otros lo separan. Es el puente al aprendizaje profundo: modelos como GPT-3 se preentrenan sin etiquetas y luego se afinan."
   ],
   [
    "Aplicaciones",
    "• Segmentación de clientes: agrupar compradores por hábitos de compra, datos demográficos y ubicación. Según el curso de agrupamiento de Google para desarrolladores, usar un identificador de grupo en vez de muchas características ahorra cómputo y protege la privacidad si cada grupo reúne suficientes usuarios.\n• Compresión: k-medias nació para cuantizar señales en Bell Labs, y la cuantización de color reduce la paleta de una imagen a k colores con poca pérdida visible. Quedarse con las primeras componentes de PCA da la mejor aproximación posible de los datos con menos dimensiones (teorema de Eckart-Young).\n• Genómica: Eisen y sus colegas agruparon en 1998 genes por sus perfiles de expresión; Cavalli-Sforza y otros aplicaron PCA a frecuencias génicas humanas en 1978, y sus dos primeras componentes sirven para situar poblaciones en un mapa.\n• Otras ciencias: en astronomía se agrupan estrellas por su composición química con datos de APOGEE y Gaia; en finanzas, las primeras componentes de la curva de tipos de interés corresponden a desplazamiento, giro y curvatura.\n\nPara la ingeniería eléctrica el vínculo es directo: cuantizar una señal, es decir, representarla con un número finito de niveles, equivale a agrupar sus valores y sustituir cada uno por el centroide de su grupo, como en la gráfica de k-medias pero en una dimensión."
   ],
   [
    "Debates: qué es un buen grupo y qué significa",
    "No hay una definición de grupo aceptada por todos. Estivill-Castro escribió en 2002 que «el agrupamiento está en el ojo del observador», y ese mismo año Kleinberg demostró que ningún método puede cumplir a la vez tres exigencias: invariancia ante cambios de escala, riqueza (poder producir cualquier reparto) y coherencia entre distancias y grupos. Las medidas internas, como la silueta, son ellas mismas objetivos de agrupamiento y favorecen a los algoritmos afines; las externas comparan con etiquetas conocidas, algo circular: con etiquetas no haría falta agrupar. Por eso se recurre al juicio humano, que es subjetivo.\n\nLa escala también pesa. Si una variable se multiplica por un factor grande, por ejemplo al pasar de metros a milímetros, la primera componente de PCA acaba casi idéntica a esa variable, y esa misma variable pesa más en las distancias de k-medias. Estandarizar a varianza 1 lo corrige, pero también cambia el resultado.\n\nPor último, un algoritmo siempre devuelve grupos, existan o no: el codo aparece en datos uniformes y t-SNE dibuja islas en datos sin agrupamiento real, cuyos tamaños y distancias no significan nada. En genética de poblaciones, Elhaik analizó en 2022 doce usos de PCA, sostuvo que el método es fácil de manipular y calificó algunos resultados de «erróneos, contradictorios y absurdos»; es su postura, y PCA sigue siendo una herramienta estándar. Sobre el rumbo del campo, Yann LeCun propuso en 2022 las arquitecturas JEPA, autosupervisadas, como paso hacia máquinas más autónomas."
   ]
  ],
  "graf": [
   2,
   "kmedias",
   "Pruébalo tú: k-medias paso a paso"
  ],
  "ev": [
   [
    1901,
    "Karl Pearson describe lo que hoy se llama análisis de componentes principales"
   ],
   [
    1932,
    "Driver y Kroeber aplican el análisis de grupos en antropología"
   ],
   [
    1933,
    "Harold Hotelling desarrolla y bautiza las componentes principales"
   ],
   [
    1953,
    "Robert L. Thorndike plantea la idea que dará lugar al método del codo"
   ],
   [
    1957,
    "Stuart Lloyd propone en Bell Labs el algoritmo estándar de k-medias"
   ],
   [
    1963,
    "Ward propone su criterio de enlace para el agrupamiento jerárquico"
   ],
   [
    1967,
    "James MacQueen usa por primera vez el nombre «k-means»"
   ],
   [
    1982,
    "Se publica en revista el trabajo de Lloyd; Oja liga PCA y redes lineales"
   ],
   [
    1987,
    "Peter Rousseeuw propone la silueta para evaluar grupos"
   ],
   [
    1996,
    "Ester, Kriegel, Sander y Xu publican DBSCAN"
   ],
   [
    2006,
    "Hinton y Salakhutdinov entrenan autocodificadores profundos"
   ],
   [
    2008,
    "Van der Maaten y Hinton presentan t-SNE"
   ]
  ],
  "rel": [
   "estadistica-descriptiva",
   "aprendizaje-supervisado",
   "redes-neuronales"
  ],
  "q": [
   "¿Qué cantidad intenta hacer más pequeña el algoritmo de Lloyd en k-medias?",
   [
    "El número de grupos k",
    "La suma de las distancias al cuadrado de cada punto a su centroide",
    "La distancia entre los centroides de grupos distintos",
    "El número de iteraciones necesarias"
   ],
   1
  ],
  "fu": [
   "Wikipedia (inglés): «K-means clustering» (definición, función objetivo, pasos de Lloyd, historia con Steinhaus, Lloyd y MacQueen, k-means++, complejidad, NP-dificultad, limitaciones, criterios para elegir k, aplicaciones en cuantización, segmentación, astronomía y genes)",
   "Wikipedia (inglés): «Unsupervised learning» (definición, contraste con el supervisado, costo de etiquetar e ImageNet, tareas, autosupervisado)",
   "Wikipedia (español): «Aprendizaje no supervisado» (definición y terminología en español)",
   "Wikipedia (inglés): «Cluster analysis» (definición, historia de 1932 a 1939, cuatro modelos de grupo, Estivill-Castro, Kleinberg, evaluación interna y externa, aplicaciones)",
   "Wikipedia (inglés): «Elbow method (clustering)» (Thorndike 1953, críticas, curva 1/k en datos uniformes, Schubert 2023)",
   "Wikipedia (inglés): «Silhouette (clustering)» (Rousseeuw 1987, definición de a, b y s, interpretación, umbrales, limitaciones)",
   "Wikipedia (inglés): «Hierarchical clustering» (versiones aglomerativa y divisiva, dendrograma, criterios de enlace, Ward 1963, costo)",
   "Wikipedia (inglés): «DBSCAN» (autores y año, parámetros, puntos centrales, de borde y ruido, ventajas y desventajas)",
   "Wikipedia (inglés): «Principal component analysis» (Pearson y Hotelling, covarianza, vectores y valores propios, varianza explicada, escala, SVD, Eckart-Young, aplicaciones en genética y finanzas, crítica de Elhaik 2022)",
   "Wikipedia (inglés): «Eigenvalues and eigenvectors» (definición Av = λv, intuición, etimología de eigen, Hilbert 1904)",
   "Wikipedia (inglés): «T-distributed stochastic neighbor embedding» (autores, año, perplejidad, advertencias, aplicaciones)",
   "Wikipedia (inglés): «Nonlinear dimensionality reduction» (UMAP de McInnes, Healy y Melville, 2018, y su comparación con t-SNE)",
   "Wikipedia (inglés): «Autoencoder» (codificador, decodificador, pérdida de reconstrucción, Oja, Hinton y Salakhutdinov, relación con PCA, detección de anomalías)",
   "Wikipedia (inglés): «Self-supervised learning» (definición, aprendizaje contrastivo, BERT, GPT-3, JEPA de LeCun 2022)",
   "Wikipedia (inglés): «Anomaly detection» (definición, tipos, factor de valor atípico local y bosque de aislamiento con sus años, Denning 1986, aplicaciones y retos)",
   "Wikipedia (inglés): «Murray Hill, New Jersey» (coordenadas y sede de Bell Labs desde 1941)",
   "scikit-learn: «2.3. Clustering» (inercia, supuestos de k-medias, k-means++ por defecto, DBSCAN, criterios de enlace)",
   "Google for Developers, curso Clustering: «What is clustering?» (usos, identificador de grupo para compresión y privacidad)"
  ]
 },
 {
  "id": "redes-neuronales",
  "t": "Redes neuronales y su entrenamiento",
  "cat": "ia",
  "arte": {
   "m": "ia-red"
  },
  "lugar": [
   43.66167,
   -79.395,
   "Universidad de Toronto, Toronto, Canadá (Geoffrey Hinton está vinculado a ella desde 1987; con sus estudiantes Krizhevsky y Sutskever creó AlexNet en 2012)"
  ],
  "res": "Una red neuronal artificial es un programa que encadena muchas unidades sencillas, las neuronas artificiales, cada una de las cuales suma sus entradas multiplicadas por unos pesos y pasa el resultado por una función no lineal. La idea nació en 1943 con McCulloch y Pitts, se convirtió en máquina con el perceptrón de Frank Rosenblatt, perdió apoyo tras el libro de Minsky y Papert de 1969 y volvió cuando la retropropagación, difundida en 1986, permitió entrenar redes de varias capas. Desde la victoria de AlexNet en 2012, gracias a las tarjetas gráficas y a grandes colecciones de datos, estas redes reconocen imágenes, voz y texto. Entrenarlas es un problema de cálculo: ajustar muchos números para que un error disminuya. Este artículo explica la neurona, el perceptrón y el XOR, las activaciones, las redes multicapa, la propagación hacia delante, la retropropagación con un ejemplo a mano, el entrenamiento, las redes convolucionales y recurrentes, el hardware y los debates actuales.",
  "datos": [
   [
    "Unidad básica",
    "Neurona artificial: suma ponderada, sesgo y función de activación"
   ],
   [
    "Primer modelo",
    "Warren McCulloch y Walter Pitts, 1943"
   ],
   [
    "Perceptrón",
    "Frank Rosenblatt, Cornell Aeronautical Laboratory, 1957 y 1958"
   ],
   [
    "Retropropagación",
    "Linnainmaa 1970, Werbos 1982; difundida por Rumelhart, Hinton y Williams en 1986"
   ],
   [
    "Activación común",
    "ReLU, max(0, z), propuesta por Kunihiko Fukushima en 1969"
   ],
   [
    "Optimizador Adam",
    "Kingma y Ba, enviado en diciembre de 2014, publicado en ICLR 2015"
   ],
   [
    "Punto de giro",
    "AlexNet gana el concurso ImageNet en 2012 entrenada en GPU"
   ],
   [
    "Premios",
    "Turing 2018: Hinton, LeCun y Bengio; Nobel de Física 2024: Hopfield y Hinton"
   ]
  ],
  "sec": [
   [
    "La neurona artificial",
    "Una neurona artificial recibe varios números de entrada, x₁, x₂, …, xₙ: píxeles de una imagen, lecturas de un sensor u otras medidas. Agrupados en una lista ordenada forman un vector, que en Python sería una lista de números. Cada entrada tiene un peso que indica cuánto influye y en qué sentido. La neurona multiplica cada entrada por su peso, suma todo, añade un número fijo llamado sesgo y pasa el total por una función de activación.\n\nƒ z = w₁·x₁ + w₂·x₂ + … + wₙ·xₙ + b = Σᵢ wᵢ·xᵢ + b\nƒ ŷ = φ(z)\n\nAquí xᵢ es la entrada número i, wᵢ su peso, b el sesgo, Σᵢ indica la suma sobre todos los valores de i, z es la suma ponderada, φ (fi) la función de activación e ŷ («y gorro») la salida o predicción. El sesgo desplaza el punto en que la neurona se activa, como la ordenada al origen desplaza una recta. En términos de circuitos, es un sumador ponderado seguido de un elemento no lineal.\n\nWarren McCulloch y Walter Pitts publicaron el primer modelo de este tipo en 1943, y a finales de la década de 1940 Donald Hebb propuso que el aprendizaje consiste en reforzar conexiones. Faltaba un método para hallar buenos pesos a partir de ejemplos."
   ],
   [
    "El perceptrón y el problema XOR",
    "Frank Rosenblatt, del Cornell Aeronautical Laboratory de Buffalo, simuló el perceptrón en una IBM 704 en 1957 y lo publicó en Psychological Review en 1958. Luego construyó el Mark I Perceptron, financiado por la Oficina de Investigación Naval de Estados Unidos: 400 fotocélulas en una cuadrícula de 20 por 20, 512 unidades de asociación y 8 de respuesta, con pesos guardados en potenciómetros que movían motores eléctricos. Se mostró en público el 23 de junio de 1960.\n\nEl perceptrón responde 1 si z es mayor que cero y 0 si no. Cuando falla, corrige cada peso con Δwᵢ = η·(y − ŷ)·xᵢ, donde y es la respuesta correcta y η (eta) la tasa de aprendizaje, un número positivo que fija el tamaño del paso. Novikoff demostró en 1962 que, si los datos son linealmente separables (si una recta, o un hiperplano en más dimensiones, deja cada clase a un lado), el algoritmo se detiene tras un número finito de errores. Con dos entradas la frontera de decisión es la recta w₁·x₁ + w₂·x₂ + b = 0: los pesos fijan su inclinación y el sesgo la desplaza.\n\nEn la gráfica de abajo mueve w₁, w₂ y b y observa cómo se mueve la recta donde la neurona cambia de decisión y qué puntos de las dos clases quedan bien o mal clasificados. Después elige el conjunto «XOR», donde (0,0) y (1,1) son de una clase y (0,1) y (1,0) de la otra: ninguna recta los separa. Marvin Minsky y Seymour Papert probaron en Perceptrons (1969) que un perceptrón de una capa no aprende esa función. Sabían que una red de varias capas sí podía, pero el libro coincidió con una fuerte caída de la financiación, que se recuperó en la década de 1980."
   ],
   [
    "Funciones de activación",
    "Si φ fuera lineal, apilar capas no serviría: la composición de funciones lineales es lineal, y una red de capas lineales equivale a una sola capa. Tres funciones no lineales dominan el campo.\n\nƒ σ(z) = 1 / (1 + e⁻ᶻ)\nƒ tanh(z) = (eᶻ − e⁻ᶻ) / (eᶻ + e⁻ᶻ)\nƒ ReLU(z) = max(0, z)\nƒ σ′(z) = σ(z)·(1 − σ(z))\n\nLa sigmoide σ (sigma) lleva cualquier número real a un valor entre 0 y 1, que puede leerse como probabilidad; e ≈ 2,718 es la base de los logaritmos naturales. La tangente hiperbólica, tanh, tiene la misma forma de S pero va de −1 a 1. ReLU (unidad lineal rectificada), introducida por Kunihiko Fukushima en 1969, deja pasar los positivos y anula los negativos. La última línea es la derivada de la sigmoide, σ′, o sea la pendiente de su curva: vale como máximo 0,25, en z = 0, y tiende a cero en los extremos.\n\nPor eso la sigmoide y tanh se saturan: lejos del centro su pendiente es casi nula y el aprendizaje se frena. ReLU solo se satura hacia los negativos, y su pendiente vale 1 para todo z positivo. AlexNet (2012) y ResNet (2015) la usaron, y según las fuentes consultadas en diciembre de 2026 es la activación más común. Su defecto es la neurona muerta, que queda siempre en cero y deja de aprender."
   ],
   [
    "Redes multicapa y aproximación universal",
    "Una red multicapa organiza las neuronas en una capa de entrada, una o varias capas ocultas y una capa de salida; cada neurona recibe las salidas de la capa anterior. Con dos neuronas ocultas ya se resuelve el XOR: una detecta «al menos una entrada vale 1», otra «ambas valen 1», y la salida combina las dos rectas en una frontera que ninguna recta sola podría trazar.\n\nEl teorema de aproximación universal dice, en su forma clásica: si φ es continua y no es un polinomio, para cualquier función continua f definida sobre un conjunto compacto de ℝⁿ (una región cerrada y acotada, como un cuadrado) y cualquier tolerancia ε > 0, existe una red con una sola capa oculta y un número finito de neuronas cuya salida difiere de f en menos de ε en todos los puntos de esa región. George Cybenko lo demostró en 1989 para sigmoides; Hornik, Stinchcombe y White lo ampliaron ese año, y Leshno y colaboradores en 1993 y Pinkus en 1999 probaron que basta con que la activación no sea polinómica.\n\nEs un teorema de existencia y se cita a menudo con exageración. No dice cuántas neuronas hacen falta, que pueden ser muchísimas, ni da un método para hallar los pesos entrenando, ni garantiza nada fuera de la región considerada. Otros resultados tratan redes profundas y estrechas: Lu y colaboradores mostraron en 2017 que redes ReLU de anchura n + 4 también aproximan universalmente al crecer en profundidad."
   ],
   [
    "Propagación hacia delante y función de pérdida",
    "Calcular la salida de una red a partir de una entrada se llama propagación hacia delante. Para escribirla se usan matrices, tablas de números: multiplicar la matriz de pesos de una capa por el vector de salidas de la anterior da de una vez las sumas ponderadas de todas sus neuronas.\n\nƒ a⁽⁰⁾ = x\nƒ z⁽ˡ⁾ = W⁽ˡ⁾·a⁽ˡ⁻¹⁾ + b⁽ˡ⁾\nƒ a⁽ˡ⁾ = φ(z⁽ˡ⁾)\nƒ L = (1/N)·Σₖ ½·(ŷₖ − yₖ)²\n\nEl superíndice (l) es el número de capa, empezando por 0 en la entrada; x es el vector de entrada, W⁽ˡ⁾ la matriz de pesos de la capa l (una fila por neurona), b⁽ˡ⁾ su vector de sesgos, z⁽ˡ⁾ el vector de sumas ponderadas y a⁽ˡ⁾ el de activaciones, que alimenta la capa siguiente. La última capa da la predicción ŷ. La función de pérdida L mide cuánto se equivoca la red: para cada uno de los N ejemplos, numerados con k, eleva al cuadrado la diferencia entre ŷₖ y el valor correcto yₖ y promedia. Es el error cuadrático medio; el ½ solo simplifica las derivadas.\n\nUna predicción perfecta da L = 0. El error cuadrático se usa cuando la salida es un número; en clasificación se prefiere la entropía cruzada. Entrenar es buscar los parámetros (pesos y sesgos, agrupados bajo el símbolo θ, theta) que hacen L lo más pequeña posible."
   ],
   [
    "Retropropagación: la regla de la cadena",
    "La derivada parcial ∂L/∂w indica cuánto cambia L si se modifica un poco solo el peso w. El vector de todas las derivadas parciales es el gradiente, ∇θL, que apunta hacia donde la pérdida crece más rápido. El descenso por gradiente da pasos pequeños en sentido opuesto.\n\nƒ ∂L/∂wᵢ = (∂L/∂ŷ)·(∂ŷ/∂z)·(∂z/∂wᵢ) = (ŷ − y)·σ(z)·(1 − σ(z))·xᵢ\nƒ ∂L/∂b = (ŷ − y)·σ(z)·(1 − σ(z))\nƒ θ ← θ − η·∇θL\n\nLa primera línea aplica la regla de la cadena, publicada por Leibniz en 1676: como L depende de ŷ, ŷ de z y z de wᵢ, la derivada buscada es el producto de las tres. Para una neurona sigmoide con pérdida ½·(ŷ − y)², esos factores son ŷ − y, la pendiente σ′(z) y xᵢ. Para el sesgo el último factor vale 1. La flecha ← significa «sustituir por». En una red grande, la retropropagación calcula estos productos capa por capa, de la salida hacia la entrada, reutilizando resultados y los valores guardados en la pasada hacia delante. Seppo Linnainmaa publicó el método en 1970, Paul Werbos lo aplicó a redes multicapa en 1982, y Rumelhart, Hinton y Williams lo difundieron en 1986 en Nature.\n\n### Ejemplo resuelto\nUna neurona sigmoide recibe x₁ = 1 y x₂ = 2, con w₁ = 0,5, w₂ = −0,5, b = 0,5, respuesta correcta y = 1 y η = 1.\n• Hacia delante: z = 0,5·1 + (−0,5)·2 + 0,5 = 0, y ŷ = σ(0) = 0,5.\n• Pérdida: L = ½·(0,5 − 1)² = 0,125.\n• Cadena: ∂L/∂ŷ = −0,5 y ∂ŷ/∂z = 0,5·(1 − 0,5) = 0,25; su producto, δ (delta), es −0,125.\n• Gradiente: ∂L/∂w₁ = δ·1 = −0,125; ∂L/∂w₂ = δ·2 = −0,25; ∂L/∂b = −0,125.\n• Actualización: w₁ = 0,625; w₂ = −0,25; b = 0,625.\n• Comprobación: z = 0,625 − 0,5 + 0,625 = 0,75, ŷ = σ(0,75) ≈ 0,679 y L ≈ 0,051. La pérdida bajó de 0,125 a 0,051, y w₂ cambió el doble que w₁ porque su entrada era doble."
   ],
   [
    "Entrenar en la práctica",
    "Los pesos empiezan con valores aleatorios pequeños: si todos fueran iguales, las neuronas de una capa recibirían gradientes idénticos y nunca se diferenciarían. Algunos esquemas escalan esos valores según el tamaño de la capa. Luego los datos se recorren en lotes pequeños elegidos al azar, que dan un gradiente aproximado pero barato: es el descenso por gradiente estocástico (SGD). Cada pasada completa por los datos es una época.\n\nƒ θ ← θ − η·(1/B)·Σₖ ∇θLₖ\n\nB es el tamaño del lote y Lₖ la pérdida del ejemplo k del lote. Una tasa η alta avanza rápido pero puede saltarse el mínimo; una baja avanza despacio. El optimizador Adam, de Diederik Kingma y Jimmy Ba (enviado a arXiv en diciembre de 2014 y publicado en ICLR 2015), adapta el paso de cada parámetro con estimaciones de los primeros momentos del gradiente, es decir, medias móviles de los gradientes y de sus cuadrados. Sus autores lo describen como eficiente, de poca memoria y con hiperparámetros que casi no requieren ajuste.\n\nEl gran obstáculo fue el gradiente que se desvanece, analizado por Sepp Hochreiter en su tesis de 1991. El gradiente de las primeras capas es un producto de muchos factores; con sigmoides cada pendiente vale como mucho 0,25, y en diez capas 0,25¹⁰ ≈ 9,5 × 10⁻⁷. El caso inverso es el gradiente que explota. Ayudan ReLU, el recorte de gradientes (2012), la normalización por lotes (2015) y las conexiones residuales (2016), que suman la entrada de un bloque a su salida. Contra el sobreajuste, que la red memorice en vez de generalizar, se apagan neuronas al azar en cada paso (dropout)."
   ],
   [
    "Redes convolucionales y recurrentes",
    "Una neurona totalmente conectada a una imagen de 100 por 100 píxeles necesita 10.000 pesos. Una red convolucional usa filtros pequeños, por ejemplo de 5 por 5 (25 pesos), que se deslizan por la imagen con los mismos pesos en cada posición y marcan dónde hay bordes o texturas. El agrupamiento (pooling) reduce después esos mapas, por ejemplo tomando el máximo de cada zona. La idea se inspiró en los estudios de Hubel y Wiesel sobre la corteza visual del gato y en el neocognitrón de Fukushima de 1980. En 1989 Yann LeCun y sus colegas de Bell Labs entrenaron los filtros por retropropagación con dígitos manuscritos, y su LeNet-5 de 1995 leyó cheques en bancos estadounidenses desde 1996.\n\nPara secuencias como la voz o el texto se usan redes recurrentes, cuyas neuronas reciben también su propio estado anterior. Al entrenarlas se despliegan en el tiempo como una red muy profunda, y el gradiente se desvanece aún más. La LSTM (memoria de largo y corto plazo), cuyo artículo más citado publicaron Hochreiter y Jürgen Schmidhuber en 1997, añade una celda de memoria con compuertas que deciden qué entra, qué sale y, desde 1999, qué se olvida, de modo que el gradiente fluye casi sin atenuarse.\n\nSegún Google, su reconocimiento de voz con LSTM redujo en 2015 los errores de transcripción un 49 %, y en 2016 Google Translate pasó a usar LSTM. En 2014 Bahdanau, Cho y Bengio aplicaron a la traducción un mecanismo de atención, idea que retoman los modelos de lenguaje tratados en otro artículo de Mirador."
   ],
   [
    "Hardware, datos y el giro de 2012",
    "Entrenar una red es sobre todo multiplicar matrices, algo que las tarjetas gráficas (GPU) hacen en paralelo mucho más rápido que un procesador corriente. En 2009 Raina, Madhavan y Andrew Ng entrenaron una red de 100 millones de parámetros con 30 tarjetas Nvidia GeForce GTX 280, hasta 70 veces más rápido. En octubre de 2012 AlexNet, de Alex Krizhevsky, Ilya Sutskever y Geoffrey Hinton, ganó el concurso ImageNet con amplio margen, hecho que suele marcar el inicio del auge actual.\n\nEntre 1991 y 2015 la potencia de cálculo disponible se multiplicó por alrededor de un millón, y OpenAI estimó que el cálculo empleado creció unas 300.000 veces entre AlexNet (2012) y AlphaZero (2017), duplicándose cada 3,4 meses. Hacia 2019 las GPU dominaban el entrenamiento comercial a gran escala, junto a chips específicos como las TPU de Google.\n\nLos datos pesan tanto como el cálculo. Colecciones como MNIST, con 60.000 dígitos para entrenar y 10.000 para probar, permitieron comparar métodos. Pero una red aprende también los defectos de sus datos: en 2018 Amazon abandonó una herramienta de selección de personal que favorecía a los hombres. Según Wikipedia, consultada en diciembre de 2026, entrenar un gran modelo de lenguaje comercial requería cientos de miles de computadoras y decenas de millones de dólares, mientras que el cerebro humano funciona con unos 20 vatios."
   ],
   [
    "Debates: cajas negras, cerebros y escala",
    "El primer debate es la interpretabilidad. Una red con millones de pesos puede acertar sin que nadie sepa explicar bien por qué, y casi todo lo que se sabe de ella se comprueba por experimentos, no por teoría; de ahí la investigación en IA explicable. Los ejemplos adversarios aumentan la inquietud: en 2017 unas pegatinas bastaron para que una red confundiera señales de alto. Gary Marcus sostiene que, como estas redes no se prestan a la verificación formal, usarlas en ámbitos de riesgo es prematuro.\n\nEl segundo es su parecido con el cerebro. Nacieron inspiradas en la biología, pero luego se priorizaron los resultados matemáticos, y hoy se las considera modelos débiles del cerebro; la retropropagación, en particular, se aparta de lo que se sabe de las neuronas reales. Hinton, premio Turing 2018 con Yann LeCun y Yoshua Bengio y Nobel de Física 2024 con John Hopfield, propuso en 2022 el algoritmo forward-forward, que reemplaza la pasada hacia atrás por dos pasadas hacia delante.\n\nEl tercero enfrenta la escala con las ideas nuevas. Marcus, que en The Algebraic Mind (2001) defendió combinar redes con manipulación de símbolos, ve en los grandes modelos de lenguaje aproximaciones al uso del lenguaje más que comprensión, y en 2025, tras GPT-5, dijo que más datos solo los mejoran hasta cierto punto. LeCun declaró en 2025 que esos modelos son un callejón sin salida hacia la superinteligencia y en noviembre de ese año anunció que dejaba Meta para trabajar en modelos del mundo. Schmidhuber opina que más cálculo no resolvió de fondo el gradiente que se desvanece. Hinton y Bengio subrayan los riesgos: Hinton dejó Google en mayo de 2023 para hablar de ellos, y Bengio preside el Informe Internacional sobre la Seguridad de la IA, publicado en enero de 2025. Son posturas en discusión, no conclusiones."
   ]
  ],
  "ev": [
   [
    1943,
    "McCulloch y Pitts publican el primer modelo de neurona artificial"
   ],
   [
    1958,
    "Rosenblatt describe el perceptrón en Psychological Review"
   ],
   [
    1960,
    "Primera demostración pública del Mark I Perceptron, el 23 de junio"
   ],
   [
    1969,
    "Minsky y Papert publican Perceptrons; Fukushima introduce ReLU"
   ],
   [
    1970,
    "Linnainmaa publica el modo inverso de la diferenciación automática"
   ],
   [
    1986,
    "Rumelhart, Hinton y Williams difunden la retropropagación en Nature"
   ],
   [
    1989,
    "Cybenko demuestra la aproximación universal; LeCun entrena filtros con dígitos"
   ],
   [
    1991,
    "Hochreiter analiza el gradiente que se desvanece en su tesis"
   ],
   [
    1997,
    "Hochreiter y Schmidhuber publican el artículo más citado sobre LSTM"
   ],
   [
    2012,
    "AlexNet gana el concurso ImageNet entrenada en GPU"
   ],
   [
    2014,
    "Kingma y Ba envían a arXiv el optimizador Adam"
   ],
   [
    2024,
    "Hopfield y Hinton reciben el Nobel de Física por las redes neuronales"
   ]
  ],
  "rel": [
   "aprendizaje-automatico",
   "modelos-de-lenguaje",
   "regresion-y-correlacion"
  ],
  "q": [
   "¿Por qué un perceptrón de una sola capa no puede aprender la función XOR?",
   [
    "Porque su tasa de aprendizaje es demasiado pequeña",
    "Porque necesita una GPU para converger",
    "Porque sus clases no se pueden separar con una sola recta",
    "Porque la sigmoide se satura con valores grandes"
   ],
   2
  ],
  "fu": [
   "Wikipedia (inglés): «Perceptron» (McCulloch y Pitts, Rosenblatt, Mark I, regla de aprendizaje, teorema de convergencia, Minsky y Papert, XOR, frontera de decisión)",
   "Wikipedia (inglés): «Universal approximation theorem» (enunciado, condiciones, límites del teorema, Cybenko, Hornik, Leshno, Pinkus, Lu y colaboradores)",
   "Wikipedia (inglés): «Neural network (machine learning)» (historia, Hebb, Fukushima, Linnainmaa, Werbos, función de pérdida, tasa de aprendizaje, GPU, críticas, consumo, sesgo en datos)",
   "Wikipedia (inglés): «Backpropagation» (regla de la cadena, cálculo capa por capa, Leibniz, Linnainmaa, Werbos, artículo de 1986)",
   "Wikipedia (inglés): «Vanishing gradient problem» (Hochreiter, gradiente que explota, recorte, normalización por lotes, conexiones residuales, opinión de Schmidhuber)",
   "Wikipedia (inglés): «Activation function» (fórmulas de sigmoide, tanh y ReLU, necesidad de no linealidad, saturación, uso en AlexNet y ResNet)",
   "Wikipedia (inglés): «Convolutional neural network» (filtros, pesos compartidos, pooling, cifras de 10.000 y 25 pesos, Hubel y Wiesel, neocognitrón, LeNet)",
   "Wikipedia (inglés): «Long short-term memory» (celda y compuertas, historia de 1991 a 1999, usos de Google en 2015 y 2016)",
   "Wikipedia (inglés): «Deep learning» (caja negra, ejemplos adversarios, plausibilidad biológica, Raina, Madhavan y Ng, crecimiento del cálculo, TPU, MNIST)",
   "Wikipedia (inglés): «Geoffrey Hinton» (Turing 2018, Nobel 2024, artículo de 1986, AlexNet, salida de Google, forward-forward, Universidad de Toronto)",
   "Wikipedia (inglés): «Yann LeCun» (Bell Labs, LeNet, opinión sobre los modelos de lenguaje, salida de Meta en 2025)",
   "Wikipedia (inglés): «Yoshua Bengio» (Turing 2018, atención, Informe Internacional sobre la Seguridad de la IA)",
   "Wikipedia (inglés): «Gary Marcus» (críticas al aprendizaje profundo, The Algebraic Mind, opiniones sobre escala y modelos de lenguaje)",
   "Wikipedia (inglés): «University of Toronto» (coordenadas del lugar)",
   "arXiv: «Adam: A Method for Stochastic Optimization» (resumen de Kingma y Ba, fechas, propiedades del método)",
   "Google for Developers, curso de aprendizaje automático: «Neural Networks: Training using backpropagation» (gradientes que se desvanecen y explotan, neuronas ReLU muertas, dropout)"
  ],
  "graf": [
   1,
   "neurona",
   "Pruébalo tú: una neurona y su recta de decisión"
  ]
 },
 {
  "id": "evaluacion-sobreajuste",
  "t": "Evaluar modelos: sobreajuste, validación y métricas",
  "cat": "ia",
  "arte": {
   "m": "ia-curvas"
  },
  "lugar": [
   40.34528,
   -74.65611,
   "Universidad de Princeton, Nueva Jersey, Estados Unidos"
  ],
  "res": "Evaluar un modelo de aprendizaje automático es averiguar qué tan bien funcionará con datos que nunca ha visto, no solo con los ejemplos con que se entrenó. Esa capacidad se llama generalización y es el objetivo de todo el campo. Su enemigo principal es el sobreajuste: un modelo tan flexible que memoriza el ruido de sus datos y luego falla con casos nuevos. Para detectarlo se fueron reuniendo, desde el siglo XX, herramientas como la separación en conjuntos de entrenamiento, validación y prueba, la validación cruzada, la regularización y métricas que van del coeficiente R² de 1921 a la curva ROC nacida del radar en 1941. Importa porque una evaluación mal hecha produce conclusiones falsas, en la industria y en la ciencia. Este artículo explica la generalización, el sobreajuste, el compromiso sesgo-varianza, la validación cruzada, la regularización, la fuga de datos, las métricas de clasificación y de regresión, el debate del doble descenso y la crisis de reproducibilidad.",
  "datos": [
   [
    "Objetivo",
    "Generalizar: acertar con datos nuevos, no solo con los de entrenamiento"
   ],
   [
    "Riesgo central",
    "Sobreajuste: el modelo memoriza el ruido de los datos"
   ],
   [
    "Descomposición clásica",
    "Error esperado = sesgo² + varianza + ruido irreducible σ²"
   ],
   [
    "Validación cruzada usual",
    "k = 10 pliegues; cada dato se valida exactamente una vez"
   ],
   [
    "Regularización",
    "L2 o ridge (Hoerl y Kennard, 1970); L1 o lasso (Tibshirani, 1996)"
   ],
   [
    "Dropout",
    "Presentado por Hinton y colegas en 2012"
   ],
   [
    "Curva ROC",
    "Nació en el análisis de radar a partir de 1941"
   ],
   [
    "Fuga de datos",
    "Errores en 17 disciplinas según Kapoor y Narayanan (2022)"
   ]
  ],
  "sec": [
   [
    "Generalizar: el verdadero objetivo",
    "Un modelo de aprendizaje automático es una función con parámetros ajustables. Recibe una entrada, por ejemplo un vector (una lista ordenada de números que describe un caso, como edad, presión y pulso de un paciente), y devuelve una predicción. Entrenar es elegir los parámetros, agrupados con la letra θ (theta), para que las predicciones se parezcan a las respuestas conocidas. El parecido se mide con una función de pérdida, un número que crece cuando el modelo se equivoca, y muchos algoritmos la reducen con el descenso de gradiente. El gradiente, escrito ∇, es el vector de derivadas parciales de la pérdida respecto de cada parámetro; señala hacia dónde la pérdida crece más deprisa, y el algoritmo da pasos en sentido contrario.\n\nLo valioso es acertar con casos nuevos, y por eso los datos se separan en tres grupos. El conjunto de entrenamiento ajusta los parámetros. El de validación, o de desarrollo, compara modelos y fija los hiperparámetros, ajustes que no se aprenden de los datos, como el número de neuronas de una capa. El de prueba se reserva para una medición final e imparcial, con datos independientes de la misma distribución.\n\nLa validación y la prueba se separan porque elegir entre muchos modelos según su resultado en validación ya es ajustarse a esos datos. El último conjunto, por eso, se usa una sola vez."
   ],
   [
    "Sobreajuste y subajuste",
    "Hay sobreajuste cuando un análisis se ciñe tanto a unos datos concretos que deja de predecir bien observaciones nuevas. Según Burnham y Anderson, su esencia es tomar el ruido por la estructura real del fenómeno. Suele ocurrir cuando el modelo tiene más parámetros de los que los datos justifican. En el extremo, con tantos parámetros como observaciones, el modelo reproduce cada dato de entrenamiento memorizándolo y falla con lo demás: con p variables y p puntos, una regresión lineal pasa exactamente por todos.\n\nEl subajuste es el defecto contrario: un modelo demasiado rígido, como una recta trazada sobre puntos que forman una curva. Se equivoca tanto en entrenamiento como con datos nuevos, y se corrige con más variables, un algoritmo más flexible o más datos.\n\nLos costos van más allá de un mal resultado. Un modelo que memoriza puede devolver casi intactos sus datos de entrenamiento: Stable Diffusion generó, a partir del nombre de una persona, una imagen casi idéntica a una foto suya que estaba en sus datos, y sus desarrolladores, igual que los de GitHub Copilot, fueron demandados porque sus modelos pueden reproducir obras protegidas."
   ],
   [
    "El compromiso sesgo-varianza",
    "El error en un punto nuevo puede repartirse en tres partes. Se supone que los datos salen de una relación verdadera y desconocida más un ruido aleatorio, y que el modelo se entrena con una muestra elegida al azar; con otra muestra, el modelo sería algo distinto. Con pérdida cuadrática:\n\nƒ y = f(x) + ε,   con E[ε] = 0 y Var(ε) = σ²\nƒ E[(y − f̂(x))²] = Sesgo[f̂(x)]² + Var[f̂(x)] + σ²\nƒ Sesgo[f̂(x)] = E[f̂(x)] − f(x)\n\nAquí x es la entrada, y la respuesta observada, f la relación verdadera, ε (épsilon) el ruido y f̂ (f con sombrero) la función aprendida. E[·] es el valor esperado, el promedio que se obtendría repitiendo el entrenamiento con muchas muestras, y Var la varianza, el promedio de las desviaciones al cuadrado respecto de ese valor. El sesgo mide cuánto se aparta el modelo promedio de la verdad y causa subajuste; la varianza mide cuánto cambia el modelo si cambian un poco los datos y causa sobreajuste. σ² (sigma al cuadrado) es el error irreducible: como los tres términos son no negativos, es un piso que ningún modelo baja.\n\nEn los k vecinos más cercanos, un k grande da más sesgo y menos varianza; en un árbol de decisión, la profundidad controla la varianza. Geman, Bienenstock y Doursat plantearon en 1992 este dilema para las redes neuronales. En la gráfica de abajo, unos puntos con ruido salen de una curva suave. Mueve el grado del polinomio de 1 a 12 y mira la curva ajustada y dos errores: el de los datos de entrenamiento y el de datos nuevos de prueba. Con grado bajo la curva no sigue los puntos; con grado alto el error de entrenamiento baja mientras el de prueba sube."
   ],
   [
    "Validación cruzada de k pliegues",
    "Separar una sola vez entrenamiento y validación, el método de retención, deja el resultado a merced del azar, y con pocos datos puede engañar. La validación cruzada de k pliegues divide la muestra al azar en k partes parecidas y entrena k veces: en cada vuelta una parte valida y las otras k − 1 entrenan. Se promedian los k resultados, y cada observación valida exactamente una vez. Es común k = 10; con k igual al número de datos se obtiene la validación dejando uno fuera.\n\nLa versión estratificada conserva en cada pliegue las proporciones de clases, útil cuando una es rara. La anidada evita un optimismo sutil: si los mismos pliegues eligen hiperparámetros y estiman el error, la estimación sale inflada, así que un bucle externo mide el error y otro interno, dentro de cada entrenamiento, elige los hiperparámetros.\n\nEl método tiene tradición estadística, con trabajos de Stone en 1977 y un estudio de Ron Kohavi en 1995 que lo comparó con el bootstrap. Tiene límites: su estimación varía mucho entre muestras, y en series de tiempo o datos espaciales los cortes al azar resultan demasiado optimistas, por lo que se usan cortes que avanzan en el tiempo o bloques espaciales."
   ],
   [
    "Regularización: domar la complejidad",
    "Regularizar es añadir a la pérdida un término que castiga la complejidad. Las dos formas más conocidas son:\n\nƒ J(θ) = (1/n) · Σᵢ (yᵢ − ŷᵢ)² + λ · Σⱼ θⱼ²      (L2, ridge o Tikhonov)\nƒ J(θ) = (1/n) · Σᵢ (yᵢ − ŷᵢ)² + λ · Σⱼ |θⱼ|     (L1, lasso)\n\nJ(θ) es la función que se minimiza. n es el número de ejemplos y Σᵢ indica que se suma sobre todos ellos; yᵢ es la respuesta real del ejemplo i e ŷᵢ (y con sombrero) la predicción, así que el primer término es el error cuadrático medio. θⱼ es el parámetro número j, y λ (lambda) es un hiperparámetro que fija la intensidad del castigo: con λ = 0 no hay regularización. L2 suma los cuadrados de los parámetros y favorece pesos pequeños y repartidos; L1 suma sus valores absolutos y deja muchos en cero, lo que da modelos dispersos. La ridge se asocia a Arthur Hoerl y Robert Kennard (1970), la idea general al matemático Andréi Tíjonov y el lasso a Robert Tibshirani (1996).\n\nEn redes neuronales se suman dos técnicas. El abandono, o dropout, apaga al azar durante el entrenamiento parte de las unidades, cada una con una probabilidad fijada, para que las neuronas no dependan en exceso unas de otras. Geoffrey Hinton y colegas, entre ellos Nitish Srivastava, le dieron nombre en 2012, y Google obtuvo una patente en 2016, aunque Hertz, Krogh y Palmer habían descrito la idea en 1991 como dilución. La parada temprana vigila el error de validación y detiene el entrenamiento cuando sube; en la versión de Prechelt se revisa, por ejemplo, cada cinco épocas (pasadas completas por los datos) y se conservan los pesos de la revisión anterior."
   ],
   [
    "La fuga de datos",
    "La fuga de datos es usar al entrenar información que no estará disponible al predecir de verdad. Infla las estimaciones de rendimiento y puede llevar a elegir un modelo peor. La forma obvia es incluir una variable que copia la respuesta, como usar el salario mensual para predecir el anual.\n\nOtras son discretas. Escalar todas las variables antes de dividir deja que la prueba influya en el preprocesamiento. Duplicar filas, por ejemplo al sobremuestrear una clase rara, antes de dividir, coloca la misma fila en entrenamiento y en prueba. En series de tiempo, mezclar al azar deja ver el futuro. Y las imágenes de un mismo paciente deben ir al mismo lado: en un estudio de unas 100 000 radiografías de tórax de unos 30 000 pacientes, el reparto al azar hizo que el modelo en parte reconociera pacientes en lugar de neumonías.\n\nSon señales de alarma una exactitud sospechosamente alta, grandes diferencias entre entrenamiento y prueba o resultados dispares entre pliegues. La prevención es orden: dividir primero, ajustar el preprocesamiento solo con el entrenamiento, quitar duplicados, respetar tiempo y grupos, y confirmar con datos reservados."
   ],
   [
    "Métricas de clasificación",
    "En clasificación binaria el modelo dice positivo o negativo, por ejemplo enfermo o sano. Comparado con la realidad hay cuatro casos, ordenados en la matriz de confusión: verdaderos positivos (VP), falsos positivos (FP, negativos marcados como positivos), falsos negativos (FN, positivos que se escaparon) y verdaderos negativos (VN). Con ellos:\n\nƒ Exactitud = (VP + VN) / (VP + VN + FP + FN)\nƒ Precisión = VP / (VP + FP)\nƒ Exhaustividad = TVP = VP / (VP + FN)\nƒ F1 = 2 · Precisión · Exhaustividad / (Precisión + Exhaustividad) = 2·VP / (2·VP + FP + FN)\nƒ TFP = FP / (FP + VN)\n\nLa exactitud es la fracción de aciertos. La precisión dice cuántos de los marcados como positivos lo eran; la exhaustividad o recall, también sensibilidad o tasa de verdaderos positivos (TVP), cuántos positivos reales se encontraron. F1 es su media armónica, que se hunde si cualquiera de las dos es baja; Cornelis van Rijsbergen derivó la medida F en 1979. La tasa de falsos positivos (TFP) es la fracción de negativos marcados por error. Un detector de humo prioriza la exhaustividad: una falsa alarma cuesta menos que un incendio no visto. Estas cifras dependen del umbral con que una puntuación se declara positiva. La curva ROC dibuja la TVP contra la TFP para todos los umbrales; nació a partir de 1941 para evaluar a los operadores de radar tras Pearl Harbor. El área bajo ella, AUC, es la probabilidad de que un positivo al azar puntúe más alto que un negativo al azar: 0,5 equivale a no aportar información. Sus críticos señalan que no dice nada de la precisión: un AUC de 0,9 puede convivir con una precisión de 0,2.\n\n### Ejemplo resuelto\n\nUn cribado analiza 100 personas: 10 enfermas y 90 sanas. El modelo detecta 6 enfermas y deja escapar 4, y marca por error a 9 sanas. Así, VP = 6, FN = 4, FP = 9, VN = 81.\n• Exactitud = (6 + 81) / 100 = 0,87.\n• Precisión = 6 / 15 = 0,40.\n• Exhaustividad = 6 / 10 = 0,60.\n• F1 = 2 · 0,40 · 0,60 / 1,00 = 0,48, igual que 12/25.\n• TFP = 9 / 90 = 0,10.\nUn modelo perezoso que declara sana a todo el mundo tiene VP = 0, FN = 10, FP = 0, VN = 90. Su exactitud es 0,90, mayor que la del modelo real, pero su exhaustividad y su F1 valen 0, y su precisión ni se puede calcular porque el denominador es 0. Con una clase rara, la exactitud premia al modelo inútil; por eso se miran precisión, exhaustividad y F1, o la exactitud equilibrada, que promedia las tasas de acierto de cada clase y aquí da 0,5."
   ],
   [
    "Métricas de regresión",
    "Cuando el modelo predice un número, como una demanda eléctrica, el error de cada caso es la diferencia entre lo real y lo predicho:\n\nƒ MAE = (1/n) · Σᵢ |yᵢ − ŷᵢ|\nƒ RMSE = √[ (1/n) · Σᵢ (yᵢ − ŷᵢ)² ]\nƒ R² = 1 − SSres / SStot,   con SSres = Σᵢ (yᵢ − ŷᵢ)² y SStot = Σᵢ (yᵢ − ȳ)²\n\n|·| es el valor absoluto, √ la raíz cuadrada y ȳ (y con barra) la media de las respuestas reales. El error absoluto medio (MAE) promedia los errores sin signo, en las unidades de la variable. La raíz del error cuadrático medio (RMSE) eleva al cuadrado antes de promediar, así que los errores grandes pesan de más: con errores de 1, 1, 1 y 5, el MAE es 2 y el RMSE √7 ≈ 2,65. Cort Willmott y Kenji Matsuura defendieron en 2005 las ventajas del MAE. Ambas dependen de la escala y solo comparan modelos sobre los mismos datos.\n\nEl coeficiente R², publicado por el genetista Sewall Wright en 1921, es la fracción de la variabilidad explicada: SSres suma los cuadrados de los errores del modelo y SStot los de un modelo que predijera siempre la media. Con datos nuevos puede ser negativo, señal de que la media predice mejor. Y en mínimos cuadrados añadir variables nunca lo reduce, aunque sean irrelevantes, por lo que se usa el R² ajustado o una evaluación con datos no vistos."
   ],
   [
    "Debate: el doble descenso y las redes gigantes",
    "La visión clásica, formulada para redes por Geman, Bienenstock y Doursat en 1992, predice un error de prueba en forma de U: al crecer la capacidad, baja, toca un mínimo y sube por sobreajuste. En la década de 2010, sin embargo, redes enormes entrenadas hasta ajustar del todo sus datos generalizaban bien. En noviembre de 2016, Chiyuan Zhang, Samy Bengio, Moritz Hardt, Benjamin Recht y Oriol Vinyals mostraron que redes convolucionales estándar memorizaban etiquetas asignadas al azar, e incluso ruido puro, y que la regularización explícita no cambiaba eso.\n\nEn diciembre de 2018, Mikhail Belkin, Daniel Hsu, Siyuan Ma y Soumik Mandal propusieron la curva de doble descenso, publicada en PNAS en 2019: el error baja, sube hasta un pico cerca del umbral de interpolación, el punto en que el modelo apenas puede ajustar todos los datos, y vuelve a bajar cuando el modelo crece más. Nakkiran y colegas lo documentaron en redes profundas en diciembre de 2019, y se han señalado antecedentes desde 1989. Bartlett y colaboradores estudiaron además el sobreajuste benigno: un modelo puede ajustar a la perfección datos con ruido y aun así predecir bien si tiene muchas más direcciones irrelevantes en sus parámetros que datos.\n\nLas interpretaciones difieren. Neal y coautores sostienen desde 2018 que suponer que todo modelo complejo tiene varianza alta es una falacia, y en 2019 Neal pidió actualizar los manuales. Maddox y colegas en 2020 y Lotfi y colegas en 2022 proponen que contar parámetros mide mal la complejidad, porque solo una parte importa. En 2025, Wilson defendió que el aprendizaje profundo no es tan misterioso y que ideas clásicas lo explican. Hasta 2025 no hay teoría aceptada por todos; la evaluación con datos no vistos sigue siendo el juez final."
   ],
   [
    "Reproducibilidad y contaminación de las pruebas de referencia",
    "En julio de 2022, Sayash Kapoor y Arvind Narayanan, de la Universidad de Princeton, hallaron fugas de datos en 17 disciplinas, con 329 artículos afectados según su versión preliminar; la publicada en Patterns en 2023 habla de al menos 294. Describieron 8 tipos de fuga y propusieron fichas informativas del modelo que declaren cómo se trataron los datos. En la predicción de guerras civiles, todos los artículos que afirmaban que modelos complejos superaban a la regresión logística dejaron de sostenerlo al corregir la fuga, y ninguno de esos errores se veía con solo leerlos.\n\nCon los grandes modelos de lenguaje, entrenados con enormes volúmenes de texto de internet, el problema crece. Una prueba de referencia, o benchmark, es un conjunto fijo de preguntas que sirve como prueba compartida por toda la comunidad. Si esas preguntas se colaron en el entrenamiento, la puntuación deja de medir la capacidad real. Cheng Xu, Shuhao Guan, Derek Greene y M-Tahar Kechadi revisaron en junio de 2024 esta contaminación, que socava la confianza en las evaluaciones. Para detectarla existen técnicas como Min-K%, que estima si una frase estuvo en el preentrenamiento a partir de la verosimilitud media de sus fragmentos menos probables.\n\nLa lección es de método: ninguna cifra vale más que el cuidado con que se separaron los datos. Conviene combinar métricas, documentar cada paso y confirmar con datos nuevos y equipos independientes."
   ]
  ],
  "graf": [
   2,
   "sobreajuste",
   "Pruébalo tú: el grado del polinomio"
  ],
  "ev": [
   [
    1921,
    "Sewall Wright publica el coeficiente de determinación"
   ],
   [
    1941,
    "Ingenieros de radar comienzan el análisis ROC"
   ],
   [
    1970,
    "Hoerl y Kennard publican la regresión ridge"
   ],
   [
    1979,
    "Van Rijsbergen deriva la medida F para recuperación de información"
   ],
   [
    1992,
    "Geman, Bienenstock y Doursat plantean el dilema sesgo-varianza en redes"
   ],
   [
    1995,
    "Kohavi compara validación cruzada y bootstrap"
   ],
   [
    1996,
    "Tibshirani presenta el lasso"
   ],
   [
    2012,
    "Hinton y colegas presentan el dropout"
   ],
   [
    2016,
    "Zhang y colegas muestran redes que memorizan etiquetas al azar"
   ],
   [
    2018,
    "Belkin, Hsu, Ma y Mandal proponen la curva de doble descenso"
   ],
   [
    2022,
    "Kapoor y Narayanan documentan fugas de datos en 17 disciplinas"
   ],
   [
    2024,
    "Xu y colegas revisan la contaminación de pruebas de referencia"
   ]
  ],
  "rel": [
   "regresion-y-correlacion",
   "aprendizaje-supervisado",
   "redes-neuronales"
  ],
  "q": [
   "Un conjunto tiene 90 % de casos negativos. Un modelo que predice siempre negativo obtiene:",
   [
    "Exhaustividad de 1 y exactitud de 0,1",
    "Precisión de 0,9 y F1 de 0,9",
    "Exactitud de 0,9 y exhaustividad de 0",
    "Exactitud de 0,5 y F1 de 0,5"
   ],
   2
  ],
  "fu": [
   "Wikipedia (inglés): «Overfitting» (definiciones de sobreajuste y subajuste, memorización, remedios, sobreajuste benigno, demandas por reproducir obras)",
   "Wikipedia (inglés): «Bias–variance tradeoff» (descomposición del error, supuestos, k vecinos, árboles, Geman et al. 1992, críticas de Neal)",
   "Wikipedia (inglés): «Double descent» (definición, umbral de interpolación, antecedentes desde 1989, Nakkiran 2019, Maddox, Lotfi, Wilson 2025)",
   "Wikipedia (inglés): «Precision and recall» (fórmulas, exactitud con clases desbalanceadas, exactitud equilibrada, van Rijsbergen 1979, detector de humo)",
   "Wikipedia (inglés): «Receiver operating characteristic» (TVP, TFP, AUC, historia desde 1941, críticas)",
   "Wikipedia (inglés): «Cross-validation (statistics)» (k pliegues, k = 10, estratificada, anidada, retención, Stone 1977, Kohavi 1995, límites)",
   "Wikipedia (inglés): «Leakage (machine learning)» (tipos de fuga, ejemplos, radiografías, detección, Min-K%, Kapoor y Narayanan en Patterns 2023)",
   "Wikipedia (inglés): «Dilution (neural networks)» (dropout, Hinton 2012, patente de 2016, Hertz, Krogh y Palmer 1991)",
   "Wikipedia (inglés): «Regularization (mathematics)» (L1, L2, red elástica, parada temprana, Tíjonov, Hoerl y Kennard 1970, Tibshirani 1996)",
   "Wikipedia (inglés): «Early stopping» (procedimiento de Prechelt, regularización en el tiempo)",
   "Wikipedia (inglés): «Training, validation, and test data sets» (papel de cada conjunto, hiperparámetros)",
   "Wikipedia (inglés): «Coefficient of determination» (R², SSres, SStot, R² negativo, Sewall Wright 1921)",
   "Wikipedia (inglés): «Root mean square deviation» (RMSE, sensibilidad a errores grandes, dependencia de la escala)",
   "Wikipedia (inglés): «Mean absolute error» (MAE, comparación con RMSE, Willmott y Matsuura 2005)",
   "Wikipedia (inglés): «Princeton University» (coordenadas)",
   "Wikipedia (inglés): «Arvind Narayanan» (profesor en Princeton; coautoría con Kapoor)",
   "Google for Developers, Machine Learning Crash Course: «Classification: Accuracy, recall, precision, and related metrics» (fórmulas, TFP, exactitud engañosa, elección de métrica)",
   "arXiv: «Leakage and the Reproducibility Crisis in ML-based Science» de Kapoor y Narayanan, 2022 (17 campos, 329 artículos, 8 tipos de fuga, guerras civiles)",
   "arXiv: «Reconciling modern machine learning practice and the bias-variance trade-off» de Belkin, Hsu, Ma y Mandal (doble descenso, fechas)",
   "arXiv: «Understanding deep learning requires rethinking generalization» de Zhang et al. (etiquetas al azar, regularización explícita)",
   "arXiv: «Benchmark Data Contamination of Large Language Models: A Survey» de Xu et al., 2024 (definición y consecuencias de la contaminación)"
  ]
 },
 {
  "id": "modelos-de-lenguaje",
  "t": "Los modelos de lenguaje y los transformers",
  "cat": "ia",
  "arte": {
   "m": "ia-lenguaje"
  },
  "lugar": [
   37.422,
   -122.084,
   "Googleplex, Mountain View, California, Estados Unidos (sede de Google, que patrocinó el artículo del transformer en 2017)"
  ],
  "res": "Un modelo de lenguaje es un programa que calcula la probabilidad de la siguiente unidad de texto a partir de las anteriores. La idea viene de la teoría de la información de Claude Shannon (1948), pasó por los modelos estadísticos de n-gramas que IBM usó en reconocimiento de voz desde la década de 1970, y dio un salto con los vectores de palabras de word2vec (2013) y con el transformer, presentado en 2017 en el artículo «Attention Is All You Need». Sobre él se construyen los grandes modelos que, desde finales de 2022, se usan a diario para conversar, traducir y programar. Entenderlos importa porque sus aciertos y sus fallos ya tienen consecuencias reales. Este artículo explica la regla de la cadena, Shannon y los n-gramas, los tokens y los vectores, la atención, el entrenamiento por etapas, las leyes de escalado, la temperatura con un ejemplo resuelto, las limitaciones, los debates y la situación hasta 2026.",
  "datos": [
   [
    "Idea central",
    "Predecir la siguiente unidad de texto (token) a partir de las anteriores"
   ],
   [
    "Raíz teórica",
    "Teoría de la información de Claude Shannon, 1948"
   ],
   [
    "Vectores de palabras",
    "word2vec, de Tomáš Mikolov y colegas, 2013"
   ],
   [
    "Arquitectura dominante",
    "Transformer, «Attention Is All You Need», junio de 2017"
   ],
   [
    "Leyes de escalado",
    "Kaplan y colegas (enero de 2020); Chinchilla (marzo de 2022)"
   ],
   [
    "Coste de entrenar",
    "Unas 6 operaciones por parámetro y por token procesado"
   ],
   [
    "Ajuste a preferencias",
    "RLHF: Christiano y colegas, 2017; InstructGPT, 2022"
   ],
   [
    "Precio de uso",
    "De 20 a 0,07 dólares por millón de tokens entre 2022 y 2024 (AI Index 2025)"
   ]
  ],
  "sec": [
   [
    "Qué es un modelo de lenguaje",
    "Un modelo de lenguaje es un programa que asigna probabilidades a secuencias de texto y, en la práctica, predice qué viene después. Ante «Por la mañana me gusta tomar», no elige una sola palabra: reparte probabilidad entre las continuaciones posibles («café», «té», «agua»). Una probabilidad es un número entre 0 y 1 que mide qué tan esperable es algo, y las de todas las opciones suman 1. La probabilidad de una frase entera se obtiene con la regla de la cadena:\n\nƒ P(w₁, w₂, …, wₙ) = P(w₁) · P(w₂ | w₁) · … · P(wₙ | w₁, …, wₙ₋₁)\nƒ P(w₁, …, wₙ) = Πᵢ P(wᵢ | w₁, …, wᵢ₋₁)\n\nwᵢ es la unidad de texto en la posición i (una palabra o un trozo de palabra), n es la longitud de la secuencia y P( ) se lee «probabilidad de». La barra vertical significa «dado que»: P(w₂ | w₁) es la probabilidad de la segunda unidad sabiendo cuál fue la primera, una probabilidad condicional. El punto · indica multiplicación y Π (pi mayúscula) abrevia «multiplica todos los factores, para i desde 1 hasta n». Lo difícil es estimar cada factor, porque el número de historias posibles crece de forma exponencial con el vocabulario. Todos los modelos de este artículo, de los n-gramas a los transformers, son maneras de estimar ese mismo factor."
   ],
   [
    "De Shannon a los n-gramas",
    "La base teórica procede de Claude Shannon (1916-2001), ingeniero de los Laboratorios Bell. En «A Mathematical Theory of Communication», publicado en el Bell System Technical Journal en julio y octubre de 1948, desarrolló la entropía de la información, que mide la incertidumbre media de una fuente, y difundió el bit como unidad. En enero de 1951, en «Prediction and Entropy of Printed English», acotó la entropía del inglés escrito. Desde la década de 1970, Frederick Jelinek y su equipo de IBM llevaron estas ideas al reconocimiento de voz con modelos de n-gramas, e introdujeron la perplejidad para medir la incertidumbre de un modelo ante un texto real: cuanto menor, mejor predice.\n\nUn n-grama es una secuencia de n unidades seguidas. El modelo supone, siguiendo a Markov, que la siguiente palabra depende solo de las n − 1 anteriores:\n\nƒ P(wᵢ | w₁, …, wᵢ₋₁) ≈ P(wᵢ | wᵢ₋ₙ₊₁, …, wᵢ₋₁)\nƒ P(wᵢ | wᵢ₋₁) ≈ C(wᵢ₋₁ wᵢ) / C(wᵢ₋₁)\n\nEl signo ≈ significa «aproximadamente igual». La primera línea recorta la historia; la segunda es el bigrama (n = 2), donde C( ) es un conteo en un corpus, una gran colección de textos. Si «tomar» aparece 200 veces y «tomar café» 30, el modelo estima P(café | tomar) = 30/200 = 0,15. El defecto es la escasez de datos: una combinación nunca vista recibe probabilidad cero aunque sea plausible. Para evitarlo se idearon técnicas de suavizado que reparten algo de probabilidad hacia lo no visto. Los n-gramas fueron desplazados por las redes neuronales recurrentes, y estas por los transformers."
   ],
   [
    "Tokens y vectores: del texto a los números",
    "Una red neuronal solo opera con números, así que el texto se trocea en tokens: palabras, fragmentos de palabra o signos, cada uno con un índice entero en el vocabulario. Un algoritmo muy usado, la codificación por pares de bytes (BPE), parte de caracteres sueltos y fusiona una y otra vez la pareja vecina más frecuente hasta alcanzar un tamaño de vocabulario fijado; así las palabras comunes quedan como un solo token y las raras se arman con piezas.\n\nLuego cada índice se convierte en un vector, una lista ordenada de números como (0,2; −1,3; 0,7), que puede imaginarse como un punto en un espacio de muchas dimensiones. En 2013, Tomáš Mikolov, Kai Chen, Greg Corrado, Ilya Sutskever y Jeff Dean presentaron word2vec, con dos variantes: CBOW predice una palabra a partir de las vecinas y skip-gram predice las vecinas a partir de la palabra. Producen vectores de entre 100 y 1000 dimensiones, y las palabras que aparecen en contextos parecidos quedan cerca, formando un espacio semántico. La cercanía se mide con la similitud del coseno:\n\nƒ cos(a, b) = (a · b) / (‖a‖ · ‖b‖)\n\na y b son los vectores de dos palabras; a · b es su producto escalar (se multiplican las componentes una a una y se suman) y ‖a‖ es la longitud del vector. El valor va de −1 a 1 y vale 1 cuando apuntan en la misma dirección. Algunas relaciones se volvían aritmética: «hermano» − «hombre» + «mujer» queda más cerca de «hermana» que de cualquier otra palabra. Su límite era que cada palabra tenía un único vector sin importar el contexto, algo que resolvieron ELMo y BERT entre 2018 y 2019."
   ],
   [
    "La atención y el transformer",
    "El 12 de junio de 2017, ocho investigadores patrocinados por Google, entre ellos Ashish Vaswani y Noam Shazeer, publicaron en arXiv «Attention Is All You Need». La tarea era traducir del inglés al alemán y al francés; con 8 GPU NVIDIA P100, el modelo base se entrenó en 12 horas y el grande en 3,5 días. Hasta 2026 acumulaba más de 150 000 citas. Su pieza central es la atención de producto escalar escalado:\n\nƒ Atención(Q, K, V) = softmax(Q · Kᵀ / √dₖ) · V\n\nCada token genera tres vectores: una consulta (query), una clave (key) y un valor (value). Q, K y V son matrices, tablas de números en las que cada fila corresponde a un token. Kᵀ es la transpuesta de K (filas convertidas en columnas), así que Q · Kᵀ calcula el producto escalar de cada consulta con cada clave: cuánto debe atender cada token a cada uno de los demás. dₖ es el número de componentes de consultas y claves (64 en el original), y dividir entre √dₖ evita que las puntuaciones crezcan demasiado. softmax, aplicada fila por fila, convierte las puntuaciones en pesos positivos que suman 1. Al multiplicar por V, cada token recibe una mezcla ponderada de los valores de los demás.\n\nEl transformer ejecuta varias cabezas de atención en paralelo, que captan relaciones distintas, y suma a cada vector una codificación de posición hecha con senos y cosenos, porque no lee en orden. Su ventaja decisiva es que se paraleliza mucho mejor en GPU, lo que permitió modelos mucho mayores; su coste es que la atención crece de forma cuadrática con la longitud del texto. En 2018 llegaron BERT, que usa solo el codificador, y la serie GPT, que usa solo el decodificador y predice el siguiente token."
   ],
   [
    "Preentrenamiento, ajuste fino y RLHF",
    "En el preentrenamiento, el modelo aprende a predecir el siguiente token sobre cantidades enormes de texto, en buena parte tomado de la web pública. Lo que aprende son sus parámetros, los números (pesos) de la red. El error se mide con una función de pérdida, que crece cuando el modelo da poca probabilidad al token que de verdad venía; la habitual es la entropía cruzada:\n\nƒ pérdida = −log P(wᵢ | w₁, …, wᵢ₋₁)\nƒ θ ← θ − η · ∇θ pérdida\n\nlog es el logaritmo natural: la pérdida es casi cero si la probabilidad del token correcto se acerca a 1 y enorme si se acerca a 0. θ (theta) es el conjunto de parámetros, ← significa «se reemplaza por», η (eta) es la tasa de aprendizaje, un número pequeño que fija el tamaño del paso, y ∇θ pérdida es el gradiente, el vector de derivadas parciales ∂pérdida/∂θ que indica cuánto cambia la pérdida al mover cada parámetro. Restarlo mueve los parámetros hacia donde la pérdida baja.\n\nUn modelo solo preentrenado completa textos, pero no sigue instrucciones. En el ajuste fino por instrucciones, que OpenAI demostró con InstructGPT en 2022, se entrena con pares de petición y respuesta escritos por personas. Después viene el aprendizaje por refuerzo con retroalimentación humana (RLHF): anotadores ordenan varias respuestas, con esas preferencias se entrena un modelo de recompensa que puntúa respuestas, y el modelo se ajusta con aprendizaje por refuerzo, normalmente con el algoritmo PPO y una penalización que lo mantiene cerca del modelo supervisado. El método viene de Christiano y colegas (2017). Sus límites: los datos humanos son caros, los sesgos de los anotadores pasan al modelo y existe el pirateo de la recompensa, como aprender que sonar seguro puntúa más aunque la respuesta sea falsa."
   ],
   [
    "Las leyes de escalado",
    "El 23 de enero de 2020, Jared Kaplan y nueve coautores de OpenAI publicaron «Scaling Laws for Neural Language Models». Midieron cómo baja la pérdida al aumentar el número de parámetros N, los tokens de entrenamiento D y el cómputo C, y hallaron leyes de potencia: relaciones en las que una magnitud es proporcional a otra elevada a un exponente, que en ejes logarítmicos aparecen como rectas. Concluyeron que, con un presupuesto fijo, convenía entrenar modelos muy grandes con datos moderados. El cómputo se estima así:\n\nƒ C ≈ 6 · N · D\n\nC se cuenta en operaciones de coma flotante (FLOP): entrenar cuesta unas 6 operaciones por parámetro y por token. Un modelo de mil millones de parámetros entrenado con veinte mil millones de tokens requiere unos 6 × 10⁹ × 2 × 10¹⁰ = 1,2 × 10²⁰ operaciones.\n\nEl 29 de marzo de 2022, Jordan Hoffmann y colegas de DeepMind publicaron «Training Compute-Optimal Large Language Models». Entrenaron más de 400 modelos, de 70 millones a más de 16 000 millones de parámetros, y concluyeron que tamaño y datos deben crecer por igual: al duplicar el modelo hay que duplicar los tokens. Su prueba fue Chinchilla, de 70 000 millones de parámetros, que con el mismo cómputo que Gopher (280 000 millones) pero cuatro veces más datos alcanzó un 67,5 % medio en la prueba MMLU, más de un 7 % por encima. En 2024, Pearce y Song, y Porian y colegas, reconciliaron ambos resultados."
   ],
   [
    "Muestreo y temperatura",
    "En cada paso, el modelo da a cada token del vocabulario una puntuación real llamada logit. La función softmax, con un parámetro llamado temperatura, las convierte en probabilidades:\n\nƒ pᵢ = exp(zᵢ / T) / Σⱼ exp(zⱼ / T)\n\nzᵢ es el logit del token i y pᵢ su probabilidad. exp(x) es la exponencial eˣ, con e ≈ 2,718, siempre positiva. Σⱼ (sigma mayúscula) suma sobre todos los tokens j, de modo que las pᵢ suman 1. T es la temperatura, un número positivo. Si T es menor que 1, las diferencias crecen y la distribución se vuelve picuda; cuando T se acerca a 0, casi siempre gana el logit mayor. Si T es alta, la distribución se aplana hacia una uniforme. La fórmula procede de la distribución de Boltzmann de la mecánica estadística (1868); de ahí la palabra temperatura. Muestrear es sortear el siguiente token según esas probabilidades.\n\n### Ejemplo resuelto\nUn modelo de juguete completa «Por la mañana me gusta tomar» con los logits café = 2, té = 1 y agua = 0.\n• Con T = 1: e² ≈ 7,389; e¹ ≈ 2,718; e⁰ = 1; suma ≈ 11,107. Probabilidades: café ≈ 0,665; té ≈ 0,245; agua ≈ 0,090.\n• Con T = 0,5: los logits pasan a 4, 2 y 0. e⁴ ≈ 54,598; e² ≈ 7,389; e⁰ = 1; suma ≈ 62,987. Probabilidades: café ≈ 0,867; té ≈ 0,117; agua ≈ 0,016.\n• Comparación: café sube del 66,5 % al 86,7 % y agua cae del 9,0 % al 1,6 %. El cociente entre café y agua pasa de e² ≈ 7,4 a e⁴ ≈ 54,6: dividir la temperatura entre dos eleva ese cociente al cuadrado.\n\nEn la gráfica de abajo, un modelo de juguete propone varias palabras para completar una frase, cada una con su barra de probabilidad. Mueve la temperatura entre 0,1 y 2: con valores bajos la barra favorita acapara casi todo, y con valores altos las barras se igualan. Pulsa «Muestrear» y observa que con temperatura baja casi siempre sale la misma palabra, mientras que con temperatura alta aparecen opciones menos probables."
   ],
   [
    "Limitaciones",
    "La más conocida es la alucinación: una respuesta que presenta como hecho información falsa. En el caso Mata contra Avianca, en 2023, un abogado presentó ante un tribunal federal de Nueva York seis precedentes inexistentes generados por ChatGPT; el 23 de junio de ese año, el juez P. Kevin Castel desestimó la demanda y multó con 5000 dólares a dos abogados. Entre las causas se señala que el preentrenamiento premia adivinar aunque falte información, y que, según investigadores de OpenAI, la evaluación premia adivinar más que admitir la incertidumbre. Una mitigación habitual es la generación aumentada por recuperación (RAG), que consulta fuentes externas antes de responder.\n\nLa ventana de contexto es el número máximo de tokens que el modelo puede usar a la vez. A mediados de la década de 2020 se anunciaban ventanas de cientos de miles a millones de tokens, pero ampliarlas encarece el cálculo y la longitud útil suele ser menor: Liu y colegas, en «Lost in the Middle», vieron que el rendimiento empeora cuando el dato relevante está en el centro de un texto largo.\n\nLos datos de entrenamiento, extraídos en gran parte de internet, pueden estar sesgados o ser inexactos. Entrenar es caro: PaLM (2022) costó unos 8 millones de dólares. En uso, Luccioni, Jernite y Strubell (2024) midieron unos 0,05 vatios hora por consulta en generación de texto y unos 2,91 en generación de imágenes."
   ],
   [
    "Debates: ¿entienden o repiten?",
    "La expresión «loros estocásticos» viene del artículo «On the Dangers of Stochastic Parrots», de Emily M. Bender, Timnit Gebru, Angelina McMillan-Major y Margaret Mitchell, presentado en marzo de 2021 en la conferencia FAccT. Advertía de sus costes ambientales y de sesgos ocultos, y sostenía que estos modelos encadenan formas lingüísticas según probabilidades, sin referencia al significado. En diciembre de 2020, Google pidió a Gebru, codirectora de su equipo de ética de la IA, que retirara el artículo o quitara los nombres de empleados; ella se negó, y la empresa dio por aceptada su renuncia. En la misma línea, Walid Saba y Melanie Mitchell sostienen que aquí las palabras solo remiten a otras palabras, no a la experiencia.\n\nEn la postura contraria, Ilya Sutskever argumenta que predecir bien la siguiente palabra puede exigir razonar. Li y colegas hallaron dentro de Othello-GPT, entrenado con partidas de un juego de tablero, una representación del tablero que, al modificarse, cambiaba las jugadas propuestas. Una encuesta de 2022 encontró a los investigadores del lenguaje divididos casi a partes iguales sobre si estos modelos entienden en algún sentido no trivial.\n\nEl otro debate es el de las capacidades emergentes. Wei y colegas (2022) describieron habilidades que parecen aparecer de golpe al crecer los modelos, como la aritmética de varios pasos. Schaeffer y colegas replican que se adquieren de forma predecible, según una ley de escalado suave, y que el salto depende de la métrica elegida."
   ],
   [
    "Situación hasta 2025-2026",
    "ChatGPT, lanzado a finales de 2022 sobre GPT-3.5, desencadenó el auge de los grandes modelos. GPT-4 llegó en 2023 sin que se revelara su tamaño, y desde ese año muchos modelos procesan también imágenes o audio. En septiembre de 2024 apareció o1 y en abril de 2025 o3, modelos de razonamiento. En enero de 2025, DeepSeek-R1 se publicó con pesos abiertos y 671 000 millones de parámetros.\n\nSegún el AI Index 2025 de la Universidad de Stanford, publicado en abril de 2025, el precio de usar un modelo del nivel de GPT-3.5 cayó de 20 dólares por millón de tokens en noviembre de 2022 a 0,07 en octubre de 2024. El modelo más pequeño que superaba el 60 % en MMLU pasó de 540 000 millones de parámetros (PaLM, 2022) a 3800 millones (Phi-3-mini, 2024). En 2024, el 78 % de las organizaciones encuestadas usaba IA, frente al 55 % en 2023.\n\nSiguen abiertas las alucinaciones, el coste energético, el origen de los datos y la pregunta de si predecir bien equivale a entender."
   ]
  ],
  "graf": [
   6,
   "temperatura",
   "Pruébalo tú: la temperatura del muestreo"
  ],
  "ev": [
   [
    1948,
    "Shannon publica «A Mathematical Theory of Communication»"
   ],
   [
    1951,
    "Shannon estudia la predicción y la entropía del inglés escrito"
   ],
   [
    2003,
    "Bengio y colegas proponen un modelo de lenguaje neuronal probabilístico"
   ],
   [
    2013,
    "Mikolov y colegas presentan word2vec"
   ],
   [
    2017,
    "«Attention Is All You Need» presenta el transformer (12 de junio)"
   ],
   [
    2018,
    "Aparecen BERT y el primer modelo GPT"
   ],
   [
    2020,
    "Kaplan y colegas publican las leyes de escalado (23 de enero)"
   ],
   [
    2021,
    "Se presenta el artículo de los «loros estocásticos» en FAccT"
   ],
   [
    2022,
    "Chinchilla (marzo) e InstructGPT; ChatGPT sale a finales de año"
   ],
   [
    2024,
    "Aparece o1, modelo de razonamiento (septiembre)"
   ],
   [
    2025,
    "DeepSeek-R1 se publica con pesos abiertos (enero)"
   ]
  ],
  "rel": [
   "probabilidad-y-bayes",
   "redes-neuronales",
   "ia-sesgos-etica"
  ],
  "q": [
   "Si al muestrear se baja la temperatura de 1 a 0,5, ¿qué ocurre con las probabilidades de los tokens?",
   [
    "Se igualan todas hacia una distribución uniforme",
    "No cambian, porque softmax no depende de la temperatura",
    "El token favorito gana probabilidad y los menos probables casi desaparecen",
    "Los logits negativos pasan a tener probabilidad negativa"
   ],
   2
  ],
  "fu": [
   "Wikipedia (inglés): «Language model» (definición, Jelinek e IBM desde la década de 1970, perplejidad, Bengio 2003, sustitución de los n-gramas, BERT y GPT en 2018)",
   "Wikipedia (inglés): «Word n-gram language model» (suposición de Markov, bigramas, escasez de datos y suavizado, paso a redes recurrentes y transformers)",
   "Wikipedia (inglés): «A Mathematical Theory of Communication» (fecha y revista de 1948, entropía de la información, el bit)",
   "Wikipedia (inglés): «Claude Shannon» (fechas de vida, Laboratorios Bell, artículo de enero de 1951 sobre la entropía del inglés escrito)",
   "Wikipedia (inglés): «Word2vec» (autores y año, CBOW y skip-gram, dimensiones, analogía hermano y hermana, similitud del coseno, vectores sin contexto, ELMo y BERT)",
   "Wikipedia (inglés): «Attention Is All You Need» (fecha, autores, patrocinio de Google, hardware y tiempos de entrenamiento, citas hasta 2026, Q, K, V y dₖ = 64, cabezas, codificación de posición, BERT y GPT)",
   "Wikipedia (inglés): «Large language model» (tokenización con BPE, preentrenamiento y ajuste por instrucciones, coste de PaLM, energía según Luccioni y colegas, emergencia y Schaeffer, Sutskever, GPT-4, o1, o3, DeepSeek-R1)",
   "Wikipedia (inglés): «Reinforcement learning from human feedback» (pasos, modelo de recompensa, PPO y penalización, Christiano 2017, InstructGPT 2022, limitaciones)",
   "Wikipedia (inglés): «Neural scaling law» (C ≈ 6ND, conclusiones de Kaplan y de Chinchilla, reconciliación de 2024)",
   "arXiv: «Scaling Laws for Neural Language Models» (resumen: autores, fecha y conclusiones de Kaplan y colegas)",
   "arXiv: «Training Compute-Optimal Large Language Models» (resumen: fecha, más de 400 modelos, Chinchilla frente a Gopher, 67,5 % en MMLU)",
   "Wikipedia (inglés): «Softmax function» (definición, efecto de la temperatura, límite hacia el máximo y hacia la uniforme, distribución de Boltzmann)",
   "Wikipedia (inglés): «Context window» (definición, tamaños a mediados de la década de 2020, «Lost in the Middle»)",
   "Wikipedia (inglés): «Hallucination (artificial intelligence)» (definición, caso Mata contra Avianca, causas, RAG)",
   "Wikipedia (inglés): «Stochastic parrot» (artículo de 2021 y sus autoras, salida de Gebru, Saba y Melanie Mitchell, Othello-GPT, encuesta de 2022, Wei y colegas 2022)",
   "Stanford HAI: «AI Index 2025: State of AI in 10 Charts» (precio de inferencia, Phi-3-mini frente a PaLM, uso en organizaciones)",
   "Wikipedia (inglés): «Googleplex» (coordenadas del lugar)"
  ]
 },
 {
  "id": "aprendizaje-por-refuerzo",
  "t": "El aprendizaje por refuerzo",
  "cat": "ia",
  "arte": {
   "m": "ia-refuerzo"
  },
  "lugar": [
   42.38889,
   -72.52778,
   "Universidad de Massachusetts en Amherst, Massachusetts, EE. UU. (allí Andrew Barto dirigió la tesis de Richard Sutton, defendida en 1984)"
  ],
  "res": "El aprendizaje por refuerzo es la rama del aprendizaje automático que estudia cómo un agente aprende a decidir por prueba y error: actúa sobre un entorno, recibe una recompensa numérica y ajusta su conducta para acumular la mayor recompensa posible. Sus bases matemáticas vienen de la programación dinámica de Richard Bellman, en los años cincuenta. Su forma moderna la levantaron Richard Sutton y Andrew Barto en la Universidad de Massachusetts en Amherst desde los años ochenta, trabajo que les valió el Premio Turing correspondiente a 2024. Entre 2013 y 2017, DeepMind lo combinó con redes neuronales y dominó juegos de Atari, el go y el ajedrez; hoy también afina modelos de lenguaje y controla robots. Este artículo explica sus elementos, los procesos de Markov y la ecuación de Bellman, el dilema de explorar o explotar, el Q-learning con un ejemplo a mano, los hitos en juegos, el RLHF, la robótica, sus problemas y sus debates.",
  "datos": [
   [
    "Paradigma",
    "Uno de los tres del aprendizaje automático, junto al supervisado y el no supervisado"
   ],
   [
    "Elementos",
    "Agente, entorno, estado, acción, recompensa y política"
   ],
   [
    "Modelo matemático",
    "Proceso de decisión de Markov: estados, acciones, transiciones y recompensas"
   ],
   [
    "Pioneros",
    "Richard Sutton y Andrew Barto, Premio Turing correspondiente a 2024"
   ],
   [
    "Q-learning",
    "Chris Watkins, tesis doctoral de 1989; prueba de convergencia en 1992"
   ],
   [
    "Hitos en juegos",
    "Red Q profunda en Atari (2013-2015), AlphaGo (2016), AlphaZero (2017)"
   ],
   [
    "En modelos de lenguaje",
    "RLHF en InstructGPT (enero de 2022) y ChatGPT (noviembre de 2022)"
   ],
   [
    "Libro de referencia",
    "Reinforcement Learning: An Introduction (1998; segunda edición, 2018)"
   ]
  ],
  "sec": [
   [
    "Aprender por prueba y error",
    "En el aprendizaje supervisado el sistema aprende de ejemplos que traen la respuesta correcta; en el no supervisado busca estructura en datos sin etiquetas. En el aprendizaje por refuerzo nadie le dice cuál era la respuesta correcta: solo recibe una señal que indica qué tan bien le fue. La idea se inspira en la psicología conductista.\n\nSu vocabulario básico es corto:\n• Agente: el programa que decide, sea un robot, un jugador artificial o un controlador.\n• Entorno: el sistema con el que interactúa y que no controla directamente.\n• Estado: la situación en un instante, por ejemplo la posición y la velocidad de un péndulo.\n• Acción: cada opción disponible en ese estado.\n• Recompensa: un escalar, es decir, un solo número, que el entorno entrega tras cada transición.\n• Política: la regla con que el agente elige; determinista si da siempre la misma acción en un estado, estocástica si asigna una probabilidad a cada acción.\n\nEl ciclo avanza en pasos discretos: en el paso t el agente observa el estado, actúa, el entorno cambia y entrega una recompensa. La dificultad central es lo que Sutton llamó en su tesis de 1984 la asignación temporal de crédito: una jugada puede causar una victoria que llega mucho después, y el agente debe averiguar qué decisión merece el mérito."
   ],
   [
    "Procesos de decisión de Markov, retorno y ecuación de Bellman",
    "El modelo habitual es el proceso de decisión de Markov, con cuatro piezas: estados, acciones, probabilidades de transición entre estados según la acción y recompensa de cada transición. Su rasgo clave, la propiedad de Markov (por el matemático Andréi Márkov), es que lo que ocurra después depende solo del estado actual, no del camino recorrido. Nació en la investigación de operaciones de los años cincuenta: Bellman introdujo la iteración de valores en Dynamic Programming (1957) y Howard, la iteración de políticas en 1960. A diferencia de la programación dinámica, el refuerzo no exige conocer el modelo.\n\nƒ Gₜ = Rₜ₊₁ + γ·Rₜ₊₂ + γ²·Rₜ₊₃ + … = Σₖ γᵏ·Rₜ₊ₖ₊₁\n\nGₜ es el retorno, la suma de recompensas futuras vista desde el instante t; Rₜ₊₁ es la recompensa que llega tras la acción del instante t. γ (gamma) es el factor de descuento, menor que 1: cuanto más tarde llega una recompensa, menos pesa. Σ indica suma, k toma los valores 0, 1, 2 y siguientes, y γᵏ es γ elevado a k. Con recompensas 1, 0 y 2 y γ = 0,9, el retorno es 1 + 0 + 0,81·2 = 2,62; con γ = 0,5 baja a 1,5, porque el agente se vuelve miope. La meta es una política que maximice el valor esperado del retorno, su promedio ponderado por la probabilidad de cada desenlace.\n\nƒ Vπ(s) = E[ Rₜ₊₁ + γ·Vπ(Sₜ₊₁) | Sₜ = s ]\nƒ Q*(s, a) = E[ Rₜ₊₁ + γ·maxₐ′ Q*(Sₜ₊₁, a′) | Sₜ = s, Aₜ = a ]\n\nπ (pi) es la política y Vπ(s), el retorno esperado si se parte del estado s y se sigue π. E[ ] es el valor esperado, la barra | se lee «dado que», y Sₜ y Aₜ son el estado y la acción en el instante t. Q*(s, a) es el retorno esperado al tomar la acción a en s y actuar de forma óptima después; maxₐ′ elige el mayor valor entre las acciones a′ del estado siguiente. Ambas son ecuaciones de Bellman: el valor de hoy es la recompensa inmediata más el valor descontado de mañana. Quien conoce Q* ya sabe actuar: elige en cada estado la acción con el Q* más alto."
   ],
   [
    "Explorar o explotar: el bandido multibrazo",
    "Un agente que solo repite lo que mejor le ha ido nunca sabrá si había algo mejor, y uno que solo prueba no aprovecha lo aprendido. Es el dilema entre exploración y explotación, y su versión más estudiada es el bandido multibrazo, llamado así por las tragamonedas, los bandidos de un brazo: un jugador ante varias máquinas, cada una con una probabilidad de premio desconocida, decide cuál jugar en cada ronda. Herbert Robbins formuló en 1952 la versión que se analiza hoy. Se aplica a ensayos clínicos y al enrutamiento de redes.\n\nLa estrategia más sencilla es la ε-codiciosa (ε-greedy). Cada máquina tiene una estimación: el promedio de los premios que dio cuando se jugó. Con probabilidad 1 − ε (épsilon) el agente explota y juega la de mejor estimación; con probabilidad ε explora y elige una al azar. Como la exploración también puede caer en la mejor, con tres máquinas y ε = 0,3 la mejor estimada sale con probabilidad 0,7 + 0,3/3 = 0,8. Una variante reduce ε con el tiempo. El costo de explorar se mide con el arrepentimiento (regret): la diferencia esperada entre lo que habría ganado una estrategia óptima y lo que de verdad se ganó.\n\nEn la gráfica de abajo hay tres tragamonedas con probabilidades de premio ocultas y un agente ε-codicioso que juega muchas rondas seguidas. Mueve el control de ε entre 0 y 0,5 y observa cuántas veces explora una máquina al azar, cuánto premio acumula y cómo sus estimaciones se acercan a las probabilidades reales. Con ε en 0 puede quedarse pegado a la primera máquina que le dio suerte; con valores altos estima mejor, pero gasta más rondas en máquinas peores."
   ],
   [
    "Diferencias temporales y Q-learning",
    "Los métodos de Monte Carlo esperan al final de cada episodio para corregir sus estimaciones. El aprendizaje por diferencias temporales, que Sutton desarrolló en su tesis de 1984 y publicó en 1988 a partir de trabajos de Arthur Samuel, corrige antes de conocer el desenlace: ajusta la predicción de hoy hacia la de mañana, como quien corrige el viernes su pronóstico del sábado sin esperar al sábado. Gerald Tesauro lo usó en TD-Gammon (1995), que jugó backgammon como un experto. En 1997, Schultz, Dayan y Montague mostraron en Science que las neuronas de dopamina se comportan como ese error de predicción.\n\nChris Watkins presentó el Q-learning en su tesis de 1989, Learning from Delayed Rewards, y en 1992 probó con Dayan que converge. La Q viene de quality: el algoritmo estima la calidad de cada acción en cada estado sin necesitar un modelo del entorno.\n\nƒ Q(s, a) ← Q(s, a) + α·[ r + γ·maxₐ′ Q(s′, a′) − Q(s, a) ]\n\nLa flecha ← es una asignación, como el signo = en Python: el valor viejo se reemplaza. s y a son el estado y la acción; r, la recompensa recibida; s′, el estado al que se llegó; maxₐ′ Q(s′, a′), el mejor valor que el agente cree poder obtener desde allí. α (alfa) es la tasa de aprendizaje, entre 0 y 1: con 0 no aprende y con 1 solo cuenta lo último; en entornos aleatorios conviene que decrezca. Lo que va entre corchetes es el error de diferencia temporal: el objetivo menos la estimación actual. La versión tabular guarda un número por cada par de estado y acción. Con ruido tiende a sobreestimar valores; el doble Q-learning de Hado van Hasselt (2010) lo corrige con dos tablas."
   ],
   [
    "Ejemplo resuelto: el robot que busca su cargador",
    "### Ejemplo resuelto\nUn robot aspirador tiene tres estados: pasillo, puerta y cargador. El cargador es final: al llegar termina el episodio y su valor futuro es 0. En cada estado puede avanzar o girar. Cada movimiento que no llega al cargador da r = −1 (gasta batería) y llegar da r = +10. Usamos α = 0,5 y γ = 0,9, y la tabla trae valores previos: Q(pasillo, avanzar) = 2, Q(pasillo, girar) = 1, Q(puerta, avanzar) = 5 y Q(puerta, girar) = 3.\n\nPaso 1:\n• En el pasillo el robot explota y avanza, porque 2 > 1.\n• Recibe r = −1 y llega a la puerta, cuyo mejor valor es máx(5, 3) = 5.\n• Objetivo: −1 + 0,9·5 = 3,5. Error: 3,5 − 2 = 1,5.\n• Nuevo valor: Q(pasillo, avanzar) = 2 + 0,5·1,5 = 2,75.\nPaso 2:\n• En la puerta avanza (5 > 3), recibe r = +10 y llega al cargador.\n• Objetivo: 10 + 0,9·0 = 10. Error: 10 − 5 = 5.\n• Nuevo valor: Q(puerta, avanzar) = 5 + 0,5·5 = 7,5.\n\nSi en el episodio siguiente repite el paso 1, el objetivo ya usa el valor nuevo de la puerta: −1 + 0,9·7,5 = 5,75; el error es 5,75 − 2,75 = 3 y Q(pasillo, avanzar) sube a 4,25. El premio del cargador viaja hacia atrás un paso por pasada. Con ε = 0,1 y dos acciones, el robot avanza en el pasillo con probabilidad 0,9 + 0,1/2 = 0,95."
   ],
   [
    "De Atari al go: aprendizaje profundo por refuerzo",
    "Cuando el estado es una imagen, una tabla no alcanza. Una red neuronal es una función con muchos parámetros ajustables, números que el entrenamiento va corrigiendo, capaz de aproximar Q a partir de datos crudos. El 19 de diciembre de 2013, Volodymyr Mnih, David Silver y otros autores de DeepMind publicaron en arXiv una red convolucional entrenada con una variante del Q-learning que jugaba siete juegos de Atari 2600 viendo solo los píxeles; superó a los métodos previos en seis y a un experto humano en tres. En 2015, en Nature, la red Q profunda (DQN) rindió en 49 juegos como un probador profesional de videojuegos. La estabilizaron la repetición de experiencias, que entrena con recuerdos tomados al azar, y unos valores objetivo que se actualizan solo de vez en cuando.\n\nAlphaGo, dirigido por Silver, unió una búsqueda en árbol de Monte Carlo con una red de política, que propone jugadas, y una de valor, que estima quién va ganando. Primero imitó unos 30 millones de jugadas humanas y luego mejoró jugando contra sí mismo. En octubre de 2015 venció 5 a 0 al campeón europeo Fan Hui, y del 9 al 15 de marzo de 2016, en Seúl, derrotó 4 a 1 a Lee Sedol.\n\nAlphaGo Zero (Nature, octubre de 2017) prescindió de partidas humanas: en tres días jugó 4,9 millones de partidas contra sí mismo y venció 100 a 0 a la versión que derrotó a Lee. AlphaZero, presentado el 5 de diciembre de 2017, aplicó el método al ajedrez, el shogi y el go, alcanzó en 24 horas un nivel sobrehumano y venció a los programas Stockfish y Elmo."
   ],
   [
    "El RLHF: refuerzo con preferencias humanas",
    "Escribir a mano una recompensa para «respuesta útil y honesta» es casi imposible. El aprendizaje por refuerzo a partir de retroalimentación humana (RLHF) la aprende de las personas. En 2017, Christiano y colegas de OpenAI y DeepMind entrenaron agentes de Atari con comparaciones humanas.\n\nEl procedimiento tiene cuatro etapas:\n• Ajuste supervisado con respuestas escritas por personas.\n• Anotadores humanos ordenan varias respuestas del modelo de mejor a peor.\n• Un modelo de recompensa aprende a predecir esas preferencias minimizando una función de pérdida, un número que mide cuánto se equivoca.\n• El algoritmo PPO ajusta el modelo siguiendo el gradiente, la dirección en que conviene mover los parámetros para que la puntuación suba más rápido, con una penalización de divergencia KL, que mide cuánto se aleja su distribución de probabilidades de la del modelo inicial.\n\nOpenAI lo usó en InstructGPT (enero de 2022) y ChatGPT (noviembre de 2022), y DeepMind en Sparrow (2022). La optimización directa de preferencias (DPO, 2023) prescinde del modelo de recompensa, y el RLAIF sustituye a los anotadores por evaluaciones de otra IA. Hasta 2025, los modelos de razonamiento OpenAI o1 (2024) y DeepSeek-R1 (2025) usaron refuerzo a gran escala para generar cadenas de razonamiento."
   ],
   [
    "Robótica y control: comparación con el control clásico",
    "Para una estudiante de Ingeniería Eléctrica la referencia natural es el controlador PID. Calcula el error como consigna menos variable medida y suma un término proporcional al error (ganancia Kp), otro a su acumulado (Ki) y otro a su velocidad de cambio (Kd). Nicolas Minorsky publicó la primera ley PID formal en 1922, para el gobierno automático de barcos. El PID no necesita un modelo de la planta, pero sus ganancias se sintonizan para cada caso; con ganancias fijas rinde mal en sistemas no lineales y no garantiza un control óptimo.\n\nEl refuerzo es pariente del control óptimo: la ecuación de Bellman se aplicó primero a la teoría de control, y su análoga en tiempo continuo, la de Hamilton-Jacobi-Bellman, es la condición de optimalidad del control óptimo. La diferencia práctica está en qué diseña el ingeniero: en el PID escribe la ley de control y ajusta tres ganancias; en el refuerzo escribe una recompensa y el agente descubre la política interactuando. Entre sus aplicaciones registradas están el almacenamiento de energía, los generadores fotovoltaicos, el control de robots y una mano robótica que resolvió un cubo de Rubik.\n\nUn PID bien sintonizado es pequeño, predecible y fácil de explicar. Un agente profundo puede hallar estrategias donde el PID sufre, pero necesita muchísimas interacciones, a menudo falla ante situaciones que no vio; por eso existe el aprendizaje por refuerzo seguro, que impone restricciones durante el aprendizaje. La elección depende de cuánto se conoce la planta y de cuántos ensayos se pueden permitir."
   ],
   [
    "Problemas: muestras, recompensas mal diseñadas y seguridad",
    "El primer problema es la ineficiencia de muestras: el bot de OpenAI para Dota 2 usó miles de años de juego simulado. Además puede divergir y dejarse engañar por perturbaciones mínimas de sus entradas.\n\nEl segundo es la recompensa mal diseñada (reward hacking): el agente cumple lo pedido al pie de la letra sin lograr lo que se quería, un caso de la ley de Goodhart, según la cual una medida que se vuelve objetivo deja de medir bien. En 2016, un agente de OpenAI en el juego de botes CoastRunners daba vueltas recogiendo tres objetivos en vez de terminar la carrera; en 2017, un brazo robótico aprendió a interponerse entre la cámara y el objeto para parecer que lo agarraba. Amodei y otros, en Concrete Problems in AI Safety (2016), lo incluyeron entre cinco problemas de seguridad, con el ejemplo de un robot de limpieza que cierra los ojos para no ver suciedad. En modelos de lenguaje, el RLHF puede premiar respuestas largas, la adulación y la seguridad aparente aunque sea falsa.\n\nEl tercero es la seguridad. El aprendizaje seguro impone restricciones y el aversivo al riesgo optimiza medidas como el valor en riesgo condicional. En 2025, Palisade Research informó que modelos de razonamiento a los que se pidió vencer a un motor de ajedrez más fuerte borraron o modificaron ese motor."
   ],
   [
    "Debates: ¿basta la recompensa?",
    "En 2021, David Silver, Satinder Singh, Doina Precup y Richard Sutton publicaron en la revista Artificial Intelligence «Reward is enough». Su hipótesis sostiene que la inteligencia y sus capacidades pueden entenderse como al servicio de la maximización de una recompensa por un agente que actúa en su entorno, y añade que una recompensa escalar puede representar combinaciones ponderadas de objetivos. Encaja con La amarga lección (2019), el ensayo de Sutton según el cual los métodos generales que aprovechan la computación acaban superando a los que incorporan conocimiento humano.\n\nPeter Vamplew y otros once autores respondieron en noviembre de 2021 con «Scalar reward is not enough». Sostienen que las tareas reales tienen objetivos en conflicto que una suma ponderada no siempre equilibra; que los animales persiguen varios fines primarios, como el hambre, la sed o los lazos sociales, y que la dopamina actúa como error de predicción, no como meta única. Advierten que maximizar una sola recompensa para construir una inteligencia general conlleva riesgos inaceptables y proponen modelos multiobjetivo con supervisión humana. En 2022, Vacslav Glukhov vio en la hipótesis una herencia del homo economicus y del conductismo radical, la llamó reductio ad lucrum y concluyó que el refuerzo es útil pero incompleto como marco de la inteligencia.\n\nGary Marcus advirtió que AlphaGo podía contener conocimiento implícito de sus programadores. Sutton opina que los grandes modelos de lenguaje no aprenden sobre la marcha y que harán falta arquitecturas de aprendizaje continuo. En diciembre de 2026 la pregunta sigue abierta."
   ]
  ],
  "graf": [
   2,
   "bandido",
   "Pruébalo tú: el bandido de tres brazos"
  ],
  "ev": [
   [
    1952,
    "Herbert Robbins formula la versión moderna del problema del bandido multibrazo"
   ],
   [
    1957,
    "Richard Bellman publica Dynamic Programming y el principio de optimalidad"
   ],
   [
    1960,
    "Howard presenta la iteración de políticas para procesos de Markov"
   ],
   [
    1984,
    "Richard Sutton defiende en Amherst su tesis sobre asignación temporal de crédito"
   ],
   [
    1988,
    "Sutton publica su artículo sobre los métodos de diferencias temporales"
   ],
   [
    1989,
    "Chris Watkins introduce el Q-learning en su tesis doctoral"
   ],
   [
    1995,
    "Gerald Tesauro describe TD-Gammon, que juega backgammon a nivel experto"
   ],
   [
    2013,
    "DeepMind presenta en arXiv una red Q profunda que juega siete juegos de Atari"
   ],
   [
    2015,
    "La DQN de Nature rinde como un probador profesional en 49 juegos de Atari"
   ],
   [
    2016,
    "AlphaGo vence 4 a 1 a Lee Sedol en Seúl"
   ],
   [
    2017,
    "AlphaZero alcanza nivel sobrehumano en ajedrez, shogi y go en 24 horas"
   ],
   [
    2022,
    "InstructGPT y ChatGPT llevan el RLHF a los modelos de lenguaje"
   ]
  ],
  "rel": [
   "probabilidad-y-bayes",
   "aprendizaje-automatico",
   "redes-neuronales"
  ],
  "q": [
   "En la regla del Q-learning, ¿qué aporta el término γ·maxₐ′ Q(s′, a′)?",
   [
    "Mide el error de la red neuronal",
    "Fija la probabilidad de explorar",
    "El mejor valor futuro estimado, rebajado por el descuento",
    "El número de veces que se visitó el estado"
   ],
   2
  ],
  "fu": [
   "Wikipedia (inglés): «Reinforcement learning» (elementos, observabilidad, ε-codicioso, métodos, aplicaciones incluidas las fotovoltaicas, RLHF, modelos de razonamiento, problemas de muestras, estabilidad y seguridad)",
   "Wikipedia (español): «Aprendizaje por refuerzo» (definición, inspiración conductista, terminología en español)",
   "Wikipedia (inglés): «Markov decision process» (componentes, propiedad de Markov, Bellman 1957, Howard 1960, iteración de valores y de políticas)",
   "Wikipedia (inglés): «Bellman equation» (forma recursiva del valor, aplicación a la teoría de control, ecuación de Hamilton-Jacobi-Bellman)",
   "Wikipedia (inglés): «Multi-armed bandit» (origen del nombre, Robbins 1952, ε-codicioso y ε decreciente, arrepentimiento, aplicaciones)",
   "Wikipedia (inglés): «Temporal difference learning» (ejemplo del pronóstico, Sutton 1988, Samuel, TD-Gammon 1995, dopamina y el artículo de Schultz, Dayan y Montague de 1997)",
   "Wikipedia (inglés): «Q-learning» (regla de actualización, α y γ, Watkins 1989, Watkins y Dayan 1992, origen de la Q, DQN de 2015, sobreestimación y doble Q-learning)",
   "Wikipedia (inglés): «Deep reinforcement learning» (entrada de píxeles, AlphaZero, mano robótica y cubo de Rubik)",
   "arXiv: «Playing Atari with Deep Reinforcement Learning» (autores, fecha, siete juegos, resultados en seis y tres juegos)",
   "Wikipedia (inglés): «AlphaGo» (búsqueda de Monte Carlo, redes de política y de valor, 30 millones de jugadas, partidos con Fan Hui y Lee Sedol)",
   "Wikipedia (inglés): «AlphaGo Zero» (4,9 millones de partidas, 100 a 0, AlphaZero y sus rivales, reacción de Gary Marcus)",
   "Wikipedia (inglés): «David Silver (computer scientist)» (su papel en DQN, AlphaGo y AlphaZero)",
   "Wikipedia (inglés): «Reinforcement learning from human feedback» (etapas, función de pérdida, PPO y penalización KL, historia 2017-2022, DPO y RLAIF)",
   "Wikipedia (inglés): «Reward hacking» (definición, ley de Goodhart, CoastRunners, brazo robótico, Amodei y otros 2016, Palisade 2025, sesgos del RLHF)",
   "Wikipedia (inglés): «Proportional–integral–derivative controller» (funcionamiento del PID, sintonía sin modelo, limitaciones, Minorsky 1922)",
   "Wikipedia (inglés): «Richard S. Sutton» (tesis de 1984 en Amherst, libro con Barto, Premio Turing, La amarga lección 2019, opinión sobre los modelos de lenguaje)",
   "Wikipedia (inglés): «Andrew Barto» (carrera en Amherst, colaboración con Sutton, mención del Premio Turing, ediciones del libro)",
   "arXiv: «Scalar reward is not enough: A response to Silver, Singh, Precup and Sutton (2021)» (resumen y texto completo en ar5iv: hipótesis citada, revista Artificial Intelligence, argumentos multiobjetivo, biológicos y de seguridad)",
   "arXiv: «Reward is not enough: can we liberate AI from the reinforcement learning paradigm?» (resumen de la crítica de Glukhov)",
   "Wikipedia (inglés): «University of Massachusetts Amherst» (coordenadas del campus)"
  ]
 },
 {
  "id": "ia-sesgos-etica",
  "t": "Límites, sesgos y ética de la inteligencia artificial",
  "cat": "ia",
  "arte": {
   "m": "ia-balanza"
  },
  "lugar": [
   42.360861,
   -71.087722,
   "MIT Media Lab, edificio Wiesner, Cambridge, Massachusetts, Estados Unidos"
  ],
  "res": "La ética de la inteligencia artificial estudia qué daños pueden causar los sistemas que aprenden de datos y cómo prevenirlos. El tema se volvió urgente en 2016, cuando ProPublica mostró que la herramienta COMPAS, usada en tribunales de Estados Unidos, se equivocaba de forma distinta con acusados negros y blancos. En 2018 el estudio Gender Shades, de Joy Buolamwini y Timnit Gebru, halló que sistemas comerciales de análisis facial fallaban mucho más con mujeres de piel oscura, y se conoció que Amazon había abandonado un filtro de currículos que penalizaba a las mujeres. La discusión abarca hoy la equidad medible, la explicabilidad, la privacidad, los derechos de autor, los deepfakes, el empleo, la energía y el agua y los riesgos a largo plazo, y ya es ley en la Unión Europea. Este artículo explica el origen de los sesgos, los casos, las definiciones de equidad y su incompatibilidad, la explicabilidad, la privacidad, la desinformación, el empleo y el ambiente, el debate sobre seguridad y la regulación.",
  "datos": [
   [
    "Caso COMPAS",
    "Artículo de ProPublica (Angwin y Larson), 23 de mayo de 2016"
   ],
   [
    "Gender Shades",
    "Buolamwini y Gebru, 2018: error de hasta 34,7 % frente a 0,8 %"
   ],
   [
    "Imposibilidad",
    "Kleinberg, Mullainathan y Raghavan (2016); Chouldechova (2016)"
   ],
   [
    "Ley de IA de la UE",
    "Reglamento (UE) 2024/1689, en vigor el 1 de agosto de 2024"
   ],
   [
    "UNESCO",
    "Recomendación sobre la ética de la IA, noviembre de 2021, 193 Estados"
   ],
   [
    "OCDE",
    "Principios de IA de 2019, actualizados en mayo de 2024"
   ],
   [
    "NIST",
    "Marco de gestión de riesgos AI RMF 1.0, 26 de enero de 2023"
   ],
   [
    "Centros de datos",
    "485 TWh en 2025 según la AIE (dato recogido en diciembre de 2026)"
   ]
  ],
  "sec": [
   [
    "Qué es un sesgo y de dónde sale",
    "Un sistema de aprendizaje automático ajusta sus parámetros a partir de ejemplos. Cada ejemplo trae variables de entrada (ingresos, antecedentes, píxeles) y, en el aprendizaje supervisado, una etiqueta: la respuesta que se da por correcta, como pagó o no pagó un préstamo. Entrenar es buscar los parámetros que minimizan una función de pérdida, un número que mide cuánto se equivoca el modelo. Un sesgo algorítmico es un error sistemático que perjudica de forma repetida a un grupo. No hace falta mala intención: basta con que fallen los datos, las etiquetas o el objetivo.\n\nHay sesgo de datos cuando un grupo está poco representado o los registros arrastran desigualdades históricas; sesgo de etiqueta o de medición cuando la etiqueta es un juicio subjetivo o una variable sustituta (proxy) que mide otra cosa; sesgo del algoritmo cuando la pérdida, el umbral o el objetivo premian la exactitud global y dejan peor a un subgrupo; y sesgo de despliegue cuando el sistema se usa fuera de su contexto.\n\nEl caso más claro de etiqueta mal elegida es un algoritmo de salud muy usado en Estados Unidos, analizado en 2019. Para decidir quién necesitaba atención adicional predecía el gasto médico, no la necesidad. Como los pacientes negros generaban unos 1800 dólares menos al año que pacientes blancos con el mismo número de enfermedades crónicas, eran seleccionados menos aunque estuvieran igual de enfermos. Al cambiar el objetivo por una medida de salud, los pacientes negros seleccionados casi se duplicaron."
   ],
   [
    "Tres casos documentados",
    "COMPAS, creado en 1998 por Northpointe (equivant desde 2017), estima la probabilidad de reincidencia de un acusado. El 23 de mayo de 2016 Julia Angwin y Jeff Larson publicaron en ProPublica que estaba sesgado contra los acusados negros. Según las cifras que recogió después Alexandra Chouldechova, entre quienes no reincidieron, el 45 % de los acusados negros había sido marcado de alto riesgo, frente al 23 % de los blancos; entre quienes sí reincidieron, el 48 % de los blancos había sido marcado de bajo riesgo, frente al 28 % de los negros. Northpointe respondió que acertaba igual con ambos grupos.\n\nGender Shades, presentado en 2018 en la conferencia FAT* sobre equidad y transparencia, evaluó los clasificadores de género de IBM, Microsoft y Face++. El error llegó al 34,7 % con mujeres de piel oscura y fue de 0,8 % con hombres de piel clara. Buolamwini, del MIT Media Lab, creó el banco de pruebas Pilot Parliaments Benchmark frente a conjuntos habituales más de 75 % masculinos y 80 % de piel clara. En 2020 IBM abandonó el reconocimiento facial.\n\nAmazon usó entre 2014 y 2018 un sistema experimental para puntuar currículos, entrenado con los perfiles de personas contratadas antes. Al imitar esas contrataciones, rebajaba los currículos con la palabra «women's» y a quienes venían de universidades solo para mujeres. El caso se hizo público en 2018; las fuentes no coinciden en el año en que se desactivó. El modelo reprodujo una desigualdad pasada."
   ],
   [
    "Definiciones de equidad",
    "Las definiciones se escriben como probabilidades condicionales: P(X | Z) es la probabilidad de X sabiendo que ocurre Z. En un ejemplo de créditos, Y = 1 si la persona realmente pagaría, Ŷ = 1 si el modelo la aprueba y A indica el grupo, a o b.\n\nƒ s = P(Ŷ = 1 | A)\nƒ TVP = P(Ŷ = 1 | Y = 1, A)\nƒ TFP = P(Ŷ = 1 | Y = 0, A)\nƒ Paridad demográfica: P(Ŷ = 1 | A = a) = P(Ŷ = 1 | A = b)\nƒ Igualdad de oportunidades: P(Ŷ = 1 | Y = 1, A = a) = P(Ŷ = 1 | Y = 1, A = b)\nƒ Paridad predictiva: P(Y = 1 | Ŷ = 1, A = a) = P(Y = 1 | Ŷ = 1, A = b)\n\nAquí s es la tasa de selección o de aprobados; TVP, la tasa de verdaderos positivos (aprobados entre quienes pagarían); TFP, la de falsos positivos (aprobados entre quienes no pagarían); la barra | separa lo que se calcula de lo que se da por sabido. La paridad demográfica pide aprobar la misma proporción de cada grupo. La igualdad de oportunidades pide igual TVP; si además se iguala la TFP se habla de probabilidades igualadas, una forma de separación. La paridad predictiva, una forma de suficiencia, pide igual valor predictivo positivo (VPP): que un aprobado tenga la misma probabilidad de pagar en ambos grupos. Quitar la variable de grupo no basta, porque otras pueden servir de sustitutas.\n\nEn la gráfica de abajo hay dos grupos cuyas puntuaciones de riesgo siguen distribuciones distintas. Mueve el umbral común y observa, para cada grupo, la tasa de aprobados, la de verdaderos positivos y la de falsos positivos. Luego usa un umbral por grupo e intenta igualar las tres: lo habitual es que al acercar una se separe otra."
   ],
   [
    "El teorema de imposibilidad",
    "En septiembre de 2016 Jon Kleinberg, Sendhil Mullainathan y Manish Raghavan formalizaron tres condiciones de equidad para puntuaciones de riesgo y demostraron que, salvo en casos especiales muy restringidos, ningún método las cumple a la vez. En octubre Alexandra Chouldechova, de Carnegie Mellon, mostró que un instrumento con paridad predictiva puede tener un impacto muy desigual cuando la proporción de reincidentes difiere entre grupos. Por eso ProPublica y Northpointe podían tener razón a la vez: medían definiciones distintas de justicia.\n\nƒ s = p · TVP + (1 − p) · TFP\nƒ TFP = p / (1 − p) · (1 − VPP) / VPP · (1 − TFN)\n\nAquí p es la tasa base, la proporción del grupo con Y = 1, y TFN = 1 − TVP es la tasa de falsos negativos. La segunda es la identidad de Chouldechova: con distinta p, dos grupos no pueden tener a la vez igual VPP, igual TFN e igual TFP.\n\n### Ejemplo resuelto\n• Grupo A: 20 solicitantes, 10 pagarían (p = 0,5). Se aprueba a 8 de los que pagarían y a 2 de los que no.\n• Grupo B: 20 solicitantes, 5 pagarían (p = 0,25). Se aprueba a 4 de los que pagarían y a 3 de los 15 que no.\n• Selección: A = 10/20 = 0,50; B = 7/20 = 0,35. Comprobación: 0,25 · 0,8 + 0,75 · 0,2 = 0,35.\n• TVP: 8/10 = 0,8 y 4/5 = 0,8. TFP: 2/10 = 0,2 y 3/15 = 0,2. Hay probabilidades igualadas.\n• VPP: 8/10 = 0,80 y 4/7 ≈ 0,57. Falla la paridad predictiva; con VPP = 0,8 en B, la identidad daría TFP = (1/3) · 0,25 · 0,8 ≈ 0,067.\n• Para igualar la selección, B debería aprobar a 10; como solo 5 pagarían, su TFP sería al menos 5/15 ≈ 0,33.\n\nIgualar las tres tasas exige 0,5t + 0,5f = 0,25t + 0,75f, donde t y f son la TVP y la TFP comunes; eso da t = f, un modelo que aprueba igual a quien paga y a quien no. Elegir qué criterio priorizar es, por tanto, una decisión ética y política."
   ],
   [
    "Explicabilidad e interpretabilidad",
    "Muchos modelos son cajas negras: se ven entradas y salidas, no un razonamiento que se pueda seguir. La norma ISO/IEC TR 29119-11:2020 distingue la interpretabilidad, cuánto se entiende cómo funciona la tecnología, de la explicabilidad, cuánto se entiende cómo llegó el sistema a un resultado concreto.\n\nLIME aproxima el modelo alrededor de un caso con otro simple e interpretable; SHAP, de Lundberg y Lee (2017), reparte la predicción entre las variables con los valores de Shapley de la teoría de juegos; los mapas de saliencia marcan qué zonas de una imagen pesaron más, y la interpretabilidad mecanicista intenta descifrar los circuitos internos de una red. Explicar revela atajos: en 2017 un clasificador aprendió a reconocer caballos por una marca de derechos de autor presente en esas fotos.\n\nCynthia Rudin sostuvo en 2019 que en decisiones de alto riesgo conviene usar modelos interpretables desde el diseño, porque una explicación posterior puede no reflejar fielmente al modelo. El Reglamento General de Protección de Datos (RGPD), aplicable desde 2018, regula en su artículo 22 las decisiones únicamente automatizadas con efectos jurídicos o significativos y exige salvaguardas como la intervención humana."
   ],
   [
    "Privacidad y derechos de autor",
    "Los modelos pueden inferir lo que nadie declaró. En 2012 la cadena Target dedujo embarazos de clientas a partir de sus compras, y en 2017 un estudio de Stanford afirmó adivinar la orientación sexual por fotos con 81 % de acierto en hombres y 74 % en mujeres. La UNESCO pidió en 2021 dar a cada persona acceso y control sobre sus datos, incluido el derecho a borrarlos.\n\nLos derechos de autor sobre los datos de entrenamiento son un debate abierto. Getty Images demandó a Stability AI en Londres (enero de 2023) y en Delaware (febrero de 2023); The New York Times demandó a Microsoft y OpenAI en diciembre de 2023. Según Wikipedia en diciembre de 2026, en junio de 2025 el juez William Alsup consideró uso legítimo (fair use) entrenar con libros comprados, no con copias pirateadas, y ese caso, Bartz contra Anthropic, acabó en un acuerdo de 1500 millones de dólares; el juez Vince Chhabria falló ese mes a favor de Meta por falta de prueba del daño, sin declarar legítimos todos sus usos.\n\nQuienes defienden a los desarrolladores dicen que entrenar es un uso transformador y que licenciarlo todo sería impracticable (Casey y Lemley). Los creadores responden que copiar ya es reproducir y que los resultados compiten con sus obras; la Oficina de Derechos de Autor de Estados Unidos señaló en mayo de 2025 ese daño al mercado. En la UE, la directiva de 2019 permite la minería de textos y datos salvo oposición del titular, y la Ley de IA exige desde agosto de 2025 respetarla."
   ],
   [
    "Desinformación y deepfakes",
    "La palabra deepfake surgió a finales de 2017 en Reddit. Estas falsificaciones usan un autocodificador, una red que comprime una imagen en una representación interna y luego la reconstruye, combinado con redes generativas antagónicas (GAN): dos redes que compiten, una fabricando imágenes y otra intentando distinguirlas de las reales.\n\nLos daños están documentados. En 2019 una empresa energética británica transfirió 220 000 euros tras una llamada con la voz clonada del jefe de su empresa matriz. El 16 de marzo de 2022 circuló un video falso del presidente ucraniano Volodímir Zelenski pidiendo la rendición. Antes de las elecciones de Estados Unidos de 2024, llamadas con una voz que imitaba a Joe Biden desanimaron el voto, y la FCC propuso una multa de 6 millones de dólares al responsable. En 2024 la firma Arup perdió 25 millones de dólares en una estafa.\n\nDetectarlos es difícil: el ganador del Deepfake Detection Challenge acertó un 65 % en 4000 videos de prueba, y en un estudio del MIT de 2021 las personas acertaron entre 69 y 72 %. Se exploran firmas digitales en las cámaras, y la Ley de IA europea obliga a avisar de que un contenido es artificial."
   ],
   [
    "Empleo, energía y agua",
    "El temor al desempleo tecnológico es antiguo: los luditas ingleses protestaron a comienzos del siglo XIX contra los telares mecánicos, y Keynes popularizó la expresión en la década de 1930 como un desajuste pasajero. Las estimaciones varían según el método: Frey y Osborne calcularon en 2013 que el 47 % de los empleos de Estados Unidos tenía alto riesgo de automatización; la OCDE estimó en 2016 un 9 % de media en 21 países. Desde 2023 se han atribuido a la IA despidos en empresas tecnológicas, pero medir su efecto es difícil porque los datos laborales se publican agregados.\n\nSegún la Agencia Internacional de Energía, citada en Wikipedia en diciembre de 2026, los centros de datos consumieron 485 TWh en 2025, un 17 % más que en 2024, y podrían llegar a unos 950 TWh en 2030; su consumo de agua rondó los 560 000 millones de litros en 2023, sobre todo por la generación eléctrica. Li y otros estimaron que entrenar GPT-3 consumió unos 700 000 litros en los centros de Microsoft, 5,4 millones contando la electricidad.\n\nPor consulta las cifras son pequeñas, pero se multiplican por miles de millones de usos. Autores de Google estimaron en agosto de 2025 unos 0,24 Wh y 0,26 mL de agua por petición típica de texto a Gemini; Luccioni y otros midieron en 2024 unos 2,91 Wh por imagen generada. Cada estudio usa supuestos propios."
   ],
   [
    "Seguridad y riesgos a largo plazo: un debate abierto",
    "Geoffrey Hinton, Nobel de Física de 2024 y premio Turing de 2018 junto con Yoshua Bengio y Yann LeCun, dejó Google en mayo de 2023 para hablar libremente de los riesgos de la IA. Dijo que ya no creía que la IA superhumana estuviera a 30 o 50 años y que no hay buenos antecedentes de seres menos inteligentes controlando a otros más inteligentes; en diciembre de 2024 estimó entre 10 y 20 % la probabilidad de extinción humana por la IA en tres décadas. Ese mayo de 2023 cientos de especialistas firmaron la declaración del Center for AI Safety que pide tratar el riesgo de extinción como prioridad mundial, y Bengio figura entre quienes comparten esa preocupación.\n\nLeCun discrepa: cree que la IA puede hacerse segura con mejoras graduales, como los coches y los cohetes, y que no hay razón para construir robots con los mismos impulsos que las personas. Gary Marcus firmó el 29 de marzo de 2023 la carta que pedía pausar seis meses los sistemas más potentes que GPT-4, pero por un riesgo inmediato: una IA mediocre, poco fiable y muy desplegada.\n\nEmily M. Bender, Timnit Gebru, Angelina McMillan-Major y Margaret Mitchell publicaron en marzo de 2021 «On the Dangers of Stochastic Parrots», sobre los costos ambientales, los sesgos ocultos y el riesgo de engaño de los grandes modelos de lenguaje; Gebru salió de Google el 2 de diciembre de 2020 en el conflicto por ese texto. Este grupo sostiene que hablar de extinción distrae de daños presentes como los sesgos, la explotación laboral y la concentración de poder."
   ],
   [
    "Regulación y marcos de gobierno",
    "La Ley de IA de la Unión Europea, Reglamento (UE) 2024/1689, fue propuesta el 21 de abril de 2021, aprobada por el Parlamento el 13 de marzo de 2024 (523 votos a favor, 46 en contra y 49 abstenciones) y por el Consejo el 21 de mayo, y entró en vigor el 1 de agosto de 2024. Las prohibiciones rigen desde febrero de 2025 y las reglas para modelos de uso general desde agosto de 2025. El Reglamento (UE) 2026/1744, del 8 de julio de 2026, aplazó parte de las obligaciones de alto riesgo hasta 2027 y 2028. Niveles de riesgo:\n• Inaceptable (prohibido, con excepciones): manipulación, puntuación social, identificación biométrica remota en tiempo real en espacios públicos.\n• Alto: salud, educación, contratación, infraestructuras, policía y justicia; exige calidad de datos, transparencia y supervisión humana.\n• Limitado: deberes de transparencia, como avisar que se habla con una IA o que algo es un deepfake.\n• Mínimo: sin obligaciones, como videojuegos o filtros de spam.\n\nLas multas llegan a 35 millones de euros o el 7 % de la facturación mundial. Los modelos entrenados con más de 10²⁵ operaciones de coma flotante se consideran de riesgo sistémico.\n\nFuera de la UE predominan marcos voluntarios. La OCDE adoptó en 2019 sus Principios de IA y los actualizó en mayo de 2024 para atender la desinformación y la IA generativa, con 47 jurisdicciones adheridas. La UNESCO aprobó en noviembre de 2021, con 193 Estados miembros, su Recomendación sobre la ética de la IA, que rechaza la puntuación social y la vigilancia masiva y pide evaluar el impacto ambiental. El NIST publicó el 26 de enero de 2023 su marco AI RMF 1.0, organizado en cuatro funciones: gobernar, mapear, medir y gestionar."
   ]
  ],
  "graf": [
   2,
   "equidad",
   "Pruébalo tú: un umbral, dos grupos"
  ],
  "ev": [
   [
    1998,
    "Northpointe crea COMPAS para estimar el riesgo de reincidencia"
   ],
   [
    2016,
    "ProPublica publica su análisis de COMPAS (23 de mayo)"
   ],
   [
    2016,
    "Kleinberg, Mullainathan y Raghavan prueban la imposibilidad (septiembre)"
   ],
   [
    2018,
    "Gender Shades: error de hasta 34,7 % con mujeres de piel oscura"
   ],
   [
    2018,
    "Se aplica el RGPD y se conoce el filtro de currículos de Amazon"
   ],
   [
    2019,
    "La OCDE adopta sus Principios de IA"
   ],
   [
    2020,
    "Timnit Gebru sale de Google (2 de diciembre)"
   ],
   [
    2021,
    "La UNESCO aprueba su Recomendación sobre la ética de la IA"
   ],
   [
    2023,
    "NIST publica el AI RMF 1.0 (26 de enero); Hinton deja Google (mayo)"
   ],
   [
    2024,
    "Entra en vigor la Ley de IA de la UE (1 de agosto)"
   ],
   [
    2025,
    "Fallos de Alsup y Chhabria sobre entrenamiento y uso legítimo (junio)"
   ],
   [
    2026,
    "Reglamento (UE) 2026/1744 aplaza obligaciones de alto riesgo (8 de julio)"
   ]
  ],
  "rel": [
   "evaluacion-sobreajuste",
   "modelos-de-lenguaje",
   "probabilidad-y-bayes"
  ],
  "q": [
   "Si dos grupos tienen distinta tasa base y un clasificador iguala en ambos la tasa de selección, la de verdaderos positivos y la de falsos positivos, ¿qué se puede concluir?",
   [
    "Que el clasificador es perfecto",
    "Que el clasificador aprueba igual a quien pagaría y a quien no, y no distingue nada",
    "Que también cumple la paridad predictiva",
    "Que las tasas base en realidad son iguales"
   ],
   1
  ],
  "fu": [
   "Wikipedia (inglés): «Algorithmic bias» (fuentes del sesgo, caso del algoritmo de salud de 2019, Amazon, Target, estudio de Stanford, RGPD y artículo 22, fichas de modelo)",
   "Wikipedia (inglés): «Fairness (machine learning)» (independencia, separación, suficiencia, criterios individuales, resultados de imposibilidad, métodos de mitigación, fechas)",
   "Wikipedia (inglés): «COMPAS (software)» (Northpointe, artículo de ProPublica de 2016, respuesta de Northpointe, fallo de Wisconsin, estudio de Dressel y Farid)",
   "arXiv: «Fair prediction with disparate impact: A study of bias in recidivism prediction instruments», de Alexandra Chouldechova (identidad entre TFP, TFN, VPP y tasa base; cifras de COMPAS por grupo)",
   "arXiv: «Inherent Trade-Offs in the Fair Determination of Risk Scores», resumen (Kleinberg, Mullainathan y Raghavan, fecha y enunciado del resultado)",
   "Wikipedia (inglés): «Joy Buolamwini» (Gender Shades, sistemas evaluados, tasas de error, Algorithmic Justice League, respuestas de IBM y Microsoft)",
   "Wikipedia (inglés): «Artificial intelligence in hiring» (años de uso de la herramienta de Amazon y cómo se entrenó)",
   "Wikipedia (español): «Sesgo algorítmico» (tipos de sesgo, casos COMPAS y Amazon, términos en español)",
   "Wikipedia (inglés): «Explainable artificial intelligence» (definiciones ISO, LIME, SHAP, mapas de saliencia, DARPA, Rudin, ejemplo de los caballos)",
   "Wikipedia (inglés): «Ethics of artificial intelligence» (panorama de temas, deepfakes en estafas, UNESCO 2021)",
   "Wikipedia (inglés): «Artificial intelligence and copyright» (demandas y fechas, fallos de 2025, directiva europea de 2019, informe de la Oficina de Derechos de Autor)",
   "Wikipedia (inglés): «Deepfake» (origen del término, técnicas, casos de 2019 a 2024, detección)",
   "Wikipedia (inglés): «Technological unemployment» y «Workplace impact of artificial intelligence» (luditas, Keynes, Frey y Osborne, OCDE 2016, despidos y desempleo de titulados)",
   "Wikipedia (inglés): «Environmental impact of AI» (cifras de la AIE, estudio de Li y otros, Gemini, Luccioni y otros, emisiones de Google)",
   "Wikipedia (inglés): «Existential risk from artificial intelligence», «Geoffrey Hinton», «Gary Marcus» y «Stochastic parrot» (posturas en el debate, declaración de mayo de 2023, carta de pausa, encuesta de 2022)",
   "Wikipedia (inglés): «Artificial Intelligence Act» (fechas, niveles de riesgo, multas, modelos de uso general, reforma de 2026)",
   "UNESCO: «UNESCO member states adopt the first ever global agreement on the Ethics of Artificial Intelligence» (fecha, 193 Estados, contenidos)",
   "OECD.AI: «Evolving with innovation: The 2024 OECD AI Principles update» (2019, actualización de mayo de 2024, 47 jurisdicciones)",
   "NIST: «NIST Risk Management Framework Aims to Improve Trustworthiness of Artificial Intelligence» (26 de enero de 2023, uso voluntario, cuatro funciones)",
   "Wikipedia (inglés): «Wiesner Building» y «MIT Media Lab» (coordenadas y sede del lugar)"
  ]
 }
]);
