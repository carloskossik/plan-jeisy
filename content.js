/* =====================================================================
   CONTENIDO DEL PLAN DE JEISY  (versión 1 · 20 dic 2026)
   Este archivo se puede actualizar sin borrar el avance de Jeisy:
   su progreso se guarda aparte, en su teléfono.
   ===================================================================== */
window.PLAN = {
  version: "1.3",
  whatsapp: "584242538793",  // WhatsApp de Carlos para los reportes
  carrera: "Gastronomía Internacional",
  nombre: "Jeisy",
  coach: "Carlos Kossik",
  marca: "ComunicArte con Carlos Kossik",
  inicio: "2026-12-21",      // Día 1
  acto: "2027-01-07",        // Ceremonia de titulación
  horaPractica: "19:00",     // hora sugerida (hora de Chile)
  palabrasMin: [120, 130],   // ritmo objetivo para la ceremonia
  metaMin: [7, 9]            // duración objetivo del discurso con pausas y aplausos
};

/* ---------------------------------------------------------------------
   DISCURSO CON PARTITURA
   Símbolos (libro «Locución y voz para redes»):
     /   pausa breve      //  pausa larga      ///  pausa muy larga (3 s)
     *palabra*  énfasis     [R] respira aquí antes de seguir
   El texto es el original de Jeisy: solo se agregaron marcas.
   --------------------------------------------------------------------- */
window.BLOQUES = [
  { id: "b1", nombre: "Saludo y apertura", voz: "Volumen medio, firme y lento. Primero mira a la mesa de honor, luego al público." },
  { id: "b2", nombre: "El camino recorrido", voz: "Tono de conversación y de quien cuenta una historia. Aquí está la anécdota del cuchillo." },
  { id: "b3", nombre: "Todos llegamos distintos", voz: "Cálida e incluyente: recorre con la mirada a tus compañeros." },
  { id: "b4", nombre: "Agradecimientos", voz: "Voz cálida. Dos momentos emotivos: respira antes de cada uno." },
  { id: "b5", nombre: "Convertirnos en profesionales", voz: "Más firme y con un poco más de volumen: es el momento de la convicción." },
  { id: "b6", nombre: "Futuro y cierre", voz: "La energía crece hasta el final. «Que nunca olvidemos a esa persona» es lo más suave; «Felicitaciones» lo más alto." }
];

window.DISCURSO = [
  { b:"b1", t:"Distinguidas autoridades académicas, / estimados docentes, / integrantes de la comunidad educativa de AIEP, / familiares, / amigos / y queridos compañeros: //", v:"Lento y firme. Pendiente: confirmar nombres y cargos de la mesa de honor.", tono:"medio", vol:"medio" },
  { b:"b1", t:"Es un verdadero *honor* estar hoy frente a ustedes / y tener la oportunidad de representar a nuestra generación / en un momento tan significativo para nuestras vidas. //", v:"Sonríe. Apoya la voz en «honor».", tono:"medio", vol:"medio" },
  { b:"b2", t:"Confieso que, / cuando supe que me tocaría dirigir estas palabras, / sentí una mezcla de *emoción*, / *gratitud* / y *nervios*. //", v:"Tono de confidencia, como si se lo contaras a una amiga. Pausa breve antes de «nervios».", tono:"conversación", vol:"medio" },
  { b:"b2", t:"Y los nervios, / se los confieso, / siguen aquí. //", v:"OPCIONAL (humor suave). Dilo sonriendo y espera la reacción del público antes de seguir. Si no te sientes cómoda, sáltala.", tono:"sonrisa", vol:"medio", opcional:true },
  { b:"b2", t:"Y entendí que eran las mismas emociones de nuestro primer día de clases: // [R] la ilusión de comenzar algo nuevo, / la incertidumbre de no saber qué nos esperaba / y, sobre todo, / la *valentía de atrevernos*. //", v:"Respira después de «clases». En la lista de tres, sube un poco en cada parte y deja caer «atrevernos».", tono:"sube y cae", vol:"medio" },
  { b:"b2", t:"Recuerdo mi primer día en un taller de gastronomía. / Llegué entusiasmada, / pero también con muchas inquietudes. // [R] Llevaba varios años trabajando y emprendiendo en esta industria, / pero era la primera vez que entraba a una cocina profesional de formación académica. //", v:"Voz de narradora: un poco más baja y pausada.", tono:"narrativo", vol:"bajo-medio" },
  { b:"b2", t:"Y una de las primeras cosas que aprendí fue… // a sujetar un *cuchillo*. //", v:"Pausa de suspenso antes de «a sujetar». Aquí suele aparecer la primera sonrisa del público: déjala llegar.", tono:"narrativo", vol:"medio" },
  { b:"b2", t:"Sí: / después de años en la cocina, / yo lo tomaba *solo por el mango*. //", v:"HUMOR SUAVE, sobre ti misma. Sonríe y haz una pausa: si se ríen, espera.", tono:"sonrisa", vol:"medio" },
  { b:"b2", t:"El chef Claudio Tobar nos explicó / que el pulgar y el índice debían tomar la hoja, / y el resto de la mano, / empuñar el mango. // Así el cuchillo gana *estabilidad*. / Y yo sentí la diferencia / *de inmediato*. //", v:"Puedes hacer el gesto con la mano mientras lo explicas. Mira hacia los docentes al nombrar al chef.", tono:"narrativo", vol:"medio" },
  { b:"b2", t:"Algo aparentemente sencillo, / pero que para mí tuvo un gran significado. // Descubrí que incluso en los gestos más cotidianos de mi oficio / había técnicas que desconocía, / y comprendí cuánto me quedaba *por aprender*. //", v:"Más reflexiva. No corras.", tono:"reflexivo", vol:"medio" },
  { b:"b2", t:"Y aquella primera lección / fue solo *el comienzo*. //", v:"Lento. Pausa larga después: cierra la anécdota.", tono:"baja", vol:"medio" },
  { b:"b2", t:"Estoy segura de que, / sin importar la carrera que hayamos elegido, / muchos vivimos momentos parecidos: // momentos en que el conocimiento nos hizo mirar distinto / aquello que creíamos conocer. //", v:"Mira a tus compañeros: ahora hablas por todos.", tono:"medio", vol:"medio" },
  { b:"b3", t:"Cada uno de nosotros llegó a esta institución / con una historia diferente. /", v:"Cálida.", tono:"medio", vol:"medio" },
  { b:"b3", t:"Algunos recién egresados de la enseñanza media, / otros buscando nuevas oportunidades, / reinventándose / o profesionalizando aquello a lo que ya habían dedicado parte de sus vidas. //", v:"Enumeración: cambia la mirada en cada grupo.", tono:"medio", vol:"medio" },
  { b:"b3", t:"Durante mi formación compartí con compañeros de las jornadas diurna y vespertina. / Conocí distintas edades, / realidades y motivaciones. // [R] Y comprendí que no existe una edad única / ni un momento perfecto / para empezar a construir el futuro que deseamos. //", v:"Respira antes de «Y comprendí». Apoya «ni un momento perfecto».", tono:"medio", vol:"medio" },
  { b:"b3", t:"A pesar de nuestras diferencias, / todos compartimos algo: // la decisión de *seguir creciendo*. //", v:"Pausa larga antes de la idea. Más firme.", tono:"firme", vol:"medio-alto" },
  { b:"b3", t:"Recordamos las jornadas de estudio, / las evaluaciones, / los trabajos en equipo / y el desafío de compaginar nuestras responsabilidades personales, / laborales / y académicas. /", v:"Recorre con la mirada a tus compañeros: son experiencias de todos.", tono:"medio", vol:"medio" },
  { b:"b3", t:"Aprendimos que no todos avanzamos al mismo ritmo, / que cada persona tiene distintas fortalezas / y que alcanzar un objetivo común requiere aprender a *colaborar*. //", v:"Ritmo tranquilo.", tono:"medio", vol:"medio" },
  { b:"b3", t:"Porque detrás de cada diploma que hoy recibimos / hay una historia / que no cabe en una hoja de papel. //", v:"FRASE CENTRAL. Más lento, un poco más bajo, mirando al público. Pausa antes y después.", tono:"baja", vol:"bajo-medio", clave:true },
  { b:"b4", t:"Hay esfuerzo, / disciplina, / renuncias / y perseverancia. // Pero también hay personas que hicieron posible que hoy estemos aquí. //", v:"Cada palabra con peso propio. Luego, transición cálida.", tono:"firme", vol:"medio" },
  { b:"b4", t:"A nuestros docentes, / gracias por compartir no solo sus conocimientos, / sino también sus experiencias, / su pasión / y su manera de vivir la profesión. /", v:"Mira hacia los docentes.", tono:"cálido", vol:"medio" },
  { b:"b4", t:"Hay enseñanzas que recordaremos por su contenido. // Y hay docentes que recordaremos por la inspiración que dejaron en nosotros / y por mostrarnos la clase de profesionales / que podemos llegar a ser. /", v:"Respira en la pausa larga.", tono:"cálido", vol:"medio" },
  { b:"b4", t:"Gracias por confiar en nuestras capacidades, / incluso cuando nosotros mismos todavía estábamos aprendiendo a reconocerlas. //", v:"Sonríe.", tono:"cálido", vol:"medio" },
  { b:"b4", t:"A nuestros coordinadores, / a los equipos académicos / y a la Dirección de Asuntos Estudiantiles, / la DAE, / gracias por acompañarnos más allá de las aulas. /", v:"Mira hacia donde esté el equipo de la DAE, si lo ubicas.", tono:"cálido", vol:"medio" },
  { b:"b4", t:"En lo personal, / recibí un acompañamiento que fue fundamental para continuar mis estudios. // Por eso sé / que detrás de cada orientación y de cada gestión / puede haber una historia que cambia de rumbo. //", v:"Tono personal, un poco más bajo.", tono:"personal", vol:"bajo-medio" },
  { b:"b4", t:"A nuestras familias, / parejas y amigos, / gracias por comprender nuestras ausencias, / por escucharnos después de un día difícil / y por celebrar cada pequeño avance. /", v:"Busca a tu familia con la mirada.", tono:"cálido", vol:"medio" },
  { b:"b4", t:"[R] Este logro / también *les pertenece*. //", v:"RESPIRA antes. Lento: en tu diagnóstico la dijiste en 2 segundos; tómate 3 o 4. Aquí suele venir un aplauso: espera a que termine antes de seguir.", tono:"emotivo", vol:"medio", clave:true, aplauso:true },
  { b:"b4", t:"[R] Y a quienes, / por distintas circunstancias, / tenemos a nuestros seres queridos lejos, / deseo que este momento sea también una manera de *abrazarlos en la distancia*. //", v:"RESPIRA antes. Volumen más bajo. Si se te quiebra la voz: pausa, respira y sigue. Está bien emocionarse.", tono:"emotivo", vol:"bajo", clave:true },
  { b:"b5", t:"Queridos compañeros, // hoy celebramos la culminación de una etapa académica, / pero también tenemos la oportunidad de reflexionar / sobre lo que significa convertirnos en profesionales. //", v:"Cambio de bloque: sube la energía, voz más firme.", tono:"firme", vol:"medio-alto" },
  { b:"b5", t:"Desde la gastronomía internacional, / he comprendido que nuestro trabajo va mucho más allá de elaborar un plato. // Tenemos la capacidad de despertar emociones, / preservar culturas, / crear experiencias / y *conectar a las personas*. //", v:"Habla con orgullo de tu oficio.", tono:"firme", vol:"medio-alto" },
  { b:"b5", t:"Y así como sucede en la gastronomía, / cada profesión representada en esta ceremonia / tiene la capacidad de contribuir positivamente a la vida de otros. //", v:"Abre la mirada a toda la sala.", tono:"firme", vol:"medio-alto" },
  { b:"b5", t:"Ser profesionales implica mucho más que dominar una técnica. // Implica actuar con *ética*, / *responsabilidad* / y conciencia del impacto de nuestras decisiones. //", v:"Convicción.", tono:"firme", vol:"medio-alto" },
  { b:"b5", t:"Significa entender que la excelencia no termina en una calificación. // Debe convertirse en nuestra manera de ejercer la profesión, // incluso cuando *nadie nos esté evaluando*. //", v:"Remata lento.", tono:"firme", vol:"medio-alto", clave:true },
  { b:"b6", t:"Frente a esta nueva etapa, / seguramente encontraremos desafíos / para los que todavía no tenemos todas las respuestas. /", v:"Tono más bajo, reflexivo.", tono:"reflexivo", vol:"medio" },
  { b:"b6", t:"Pero si algo nos ha demostrado este camino, / es que no necesitamos saberlo todo / para *atrevernos a comenzar*. //", v:"Sube la energía desde «Pero».", tono:"sube", vol:"medio-alto" },
  { b:"b6", t:"Necesitamos *curiosidad* para seguir aprendiendo, / *humildad* para reconocer lo que desconocemos / y *valentía* para transformar nuestras ideas en acciones. //", v:"Tres ideas: dale a cada una su pausa.", tono:"firme", vol:"medio-alto" },
  { b:"b6", t:"Deseo que nunca perdamos esa curiosidad. /", v:"Serie de deseos (esta y las tres siguientes): cada «Que» con un poco más de intensidad.", tono:"crece", vol:"medio" },
  { b:"b6", t:"Que los años de experiencia no nos hagan perder la capacidad de sorprendernos ante una nueva enseñanza. /", v:"Crece.", tono:"crece", vol:"medio" },
  { b:"b6", t:"Que la rutina no apague nuestra creatividad / ni el miedo nos impida reconocer nuestras propias capacidades. /", v:"Crece.", tono:"crece", vol:"medio-alto" },
  { b:"b6", t:"Que tengamos la generosidad de compartir lo que sabemos / y la disposición de aprender de quienes nos rodean. //", v:"Crece y cierra la serie.", tono:"crece", vol:"medio-alto" },
  { b:"b6", t:"Porque la educación no solo transforma lo que sabemos, / sino también / lo que creemos que somos capaces de hacer. //", v:"Pausa breve después de «sino también».", tono:"firme", vol:"medio-alto" },
  { b:"b6", t:"Hoy somos el resultado de muchas decisiones, / de muchas personas que nos acompañaron / y de una versión de nosotros mismos que, / algún día, / decidió *atreverse*. //", v:"Ralentiza: aquí se une el final con el comienzo del discurso.", tono:"baja", vol:"medio" },
  { b:"b6", t:"Que nunca olvidemos / a esa persona. ///", v:"LO MÁS SUAVE y LENTO de todo el discurso: en tu diagnóstico duró 2 segundos y la pausa después, 1,3. Meta: decirla en 3 o 4 segundos y esperar 3 antes de «Felicitaciones».", tono:"suave", vol:"bajo", clave:true },
  { b:"b6", t:"*Felicitaciones*, / queridos compañeros. //", v:"Sube volumen y energía. Sonríe y mira a todos.", tono:"alto", vol:"alto" },
  { b:"b6", t:"Que nuestro conocimiento se convierta en *acción*, / nuestra vocación en *propósito* / y nuestro trabajo en una *contribución positiva a la sociedad*. //", v:"En crescendo: la última parte es la más fuerte. En tu diagnóstico el cierre sonó con la misma energía que el resto: aquí tiene que subir.", tono:"crece", vol:"alto", clave:true },
  { b:"b6", t:"Muchas gracias.", v:"Lento. Sostén la mirada y espera el aplauso antes de retirarte.", tono:"cálido", vol:"medio", aplauso:true }
];

/* ---------------------------------------------------------------------
   DIAGNÓSTICO DE LA GRABACIÓN BASE (21 dic 2026)
   --------------------------------------------------------------------- */
window.DIAGNOSTICO = {
  fecha:"21 de diciembre",
  datos:"8 min 55 s · unos 110 palabras por minuto",
  fuertes:[
    "Leíste el discurso completo, claro y sin cortarte. La duración (8:55) está dentro del máximo de 10 minutos.",
    "Respetas la partitura: en las pausas largas (//) te detuviste casi 9 de cada 10 veces. Antes de «Porque detrás de cada diploma» hiciste una pausa de casi 3 segundos: perfecta.",
    "Tu ritmo es tranquilo y estable, nada atropellado, y la anécdota del cuchillo fluye muy bien."
  ],
  prioridades:[
    "Darles tiempo a los momentos clave: «Este logro también les pertenece» y «Que nunca olvidemos a esa persona» los dijiste en unos 2 segundos cada uno. Merecen 3 o 4, y una pausa de 3 segundos antes de «Felicitaciones».",
    "Más contraste: tu tono y tu volumen se mantienen casi iguales de principio a fin. Las frases suaves tienen que sonar más suaves y el cierre tiene que crecer.",
    "Fidelidad al texto: cambiaste algunas palabras al leer y una de ellas cambia el sentido de la frase. Practica el ejercicio «Frases que cambiaste al leer»."
  ],
  cuidado:"Cuida tu voz estos días: agua a sorbos, nada de forzar ni gritar. Si te duele o estás ronca, ese día haz solo respiración y lectura en voz suave. Si no mejora en unos días, consulta a un médico."
};

/* ---------------------------------------------------------------------
   EJERCICIOS (cada uno con su contador de segundos)
   fuente: de qué material sale cada ejercicio.
   pasos del contador: [texto, segundos]  · rep: repeticiones del ciclo
   --------------------------------------------------------------------- */
window.EJERCICIOS = [
  /* RESPIRACIÓN */
  { id:"r1", cat:"Respiración", titulo:"Respiración diafragmática",
    para:"Aire estable para terminar cada frase sin quedarte sin voz.",
    pasos:["De pie o sentada derecha, hombros sueltos.","Una mano en el pecho y otra en el abdomen.","Inhala por la nariz en 2 a 4 segundos: debe moverse la mano del abdomen, no los hombros.","Suelta el aire lento y controlado.","Practica 5 minutos."],
    ciclo:[["Inhala por la nariz (abdomen)",4],["Suelta el aire lento",6]], rep:30,
    fuente:"Libro «Locución y voz para redes» (inhalación de 2 a 4 s; practicar 5 minutos) y audiolibro «Cómo ser más elocuente» (mano en pecho y abdomen). Los 6 s de salida son una sugerencia: ajústalos.",
    video:{t:"Para impostar la voz hay que respirar con el diafragma (Marta Pinillos, logofoniatra)", u:"https://www.youtube.com/watch?v=tvw0oN67RTM"},
    video2:{t:"Técnica de respiración diafragmática (ejercicio guiado)", u:"https://www.youtube.com/watch?v=hji0EyomoDE"} },
  { id:"r2", cat:"Respiración", titulo:"«Sss» sostenida",
    para:"Controlar la salida del aire para frases largas.",
    pasos:["Inhala con el abdomen.","Suelta el aire en una «sss» pareja, sin que se corte ni se acelere.","Meta: 15 a 20 segundos sostenidos.","Descansa y repite."],
    ciclo:[["Inhala",3],["«Sssss» pareja",20],["Descansa",10]], rep:5,
    fuente:"Libro «Locución y voz para redes»: sostener una «s» pareja 15 a 20 segundos.",
    video:{t:"Ejercicio con tracto vocal semiocluido (control de la presión del aire)", u:"https://www.youtube.com/watch?v=jdVcyZKgELA"} },
  { id:"r3", cat:"Respiración", titulo:"Respiración 4-7-8 para la calma",
    para:"Bajar las revoluciones antes de practicar o antes de subir al atril.",
    pasos:["Inhala por la nariz contando 4.","Retén el aire contando 7.","Exhala lento por la boca contando 8.","Haz 4 ciclos."],
    ciclo:[["Inhala por la nariz",4],["Retén el aire",7],["Exhala lento por la boca",8]], rep:4,
    fuente:"Audiolibro «Cómo ser más elocuente». Nota: el audiolibro promete efectos inmediatos que no están comprobados; úsala como técnica de calma, sin expectativas exageradas." },

  /* VOCALIZACIÓN */
  { id:"v1", cat:"Vocalización", titulo:"Calentamiento vocal de 10 minutos",
    para:"Preparar músculos y respiración. Hazlo antes de cada práctica y el día del acto.",
    pasos:["Estira cuello y hombros (2 min).","Inspira por la nariz y suelta en «sss» largo (1 min).","Vibra los labios en «brrr» (2 min).","Di «uuu» a través de una pajita, subiendo y bajando (2 min).","Sirenas suaves, de grave a agudo y de vuelta (1 min).","Articula trabalenguas (2 min).","Siempre de suave a moderado; nunca hasta sentir dolor."],
    ciclo:[["Cuello y hombros",120],["«Sss» largo",60],["Labios «brrr»",120],["«Uuu» con pajita, sube y baja",120],["Sirenas suaves",60],["Trabalenguas",120]], rep:1,
    fuente:"Libro «Locución y voz para redes», secuencia «Calentamiento vocal en 10 minutos».",
    video:{t:"Vibración de labios con trompetilla", u:"https://www.youtube.com/watch?v=2t2sj8X1hVY"},
    video2:{t:"Ejercicio con tracto vocal semiocluido (pajita)", u:"https://www.youtube.com/watch?v=jdVcyZKgELA"} },
  { id:"v2", cat:"Vocalización", titulo:"Vibración de labios «brrr»",
    para:"Soltar labios y cara, y unir aire con voz sin esfuerzo.",
    pasos:["Labios sueltos, juntos.","Sopla y hazlos vibrar con voz: «brrr».","10 segundos, descansa y repite."],
    ciclo:[["«Brrr» con voz",10],["Descansa",5]], rep:6,
    fuente:"Libro «Locución y voz para redes» (vibrar los labios 10 segundos).",
    video:{t:"Vibración de labios con trompetilla", u:"https://www.youtube.com/watch?v=2t2sj8X1hVY"} },
  { id:"v3", cat:"Vocalización", titulo:"«Uuu» con pajita",
    para:"Calentar la voz con muy poco esfuerzo de las cuerdas vocales.",
    pasos:["Pon una pajita entre los labios.","Di «uuu» a través de ella.","Sube y baja suavemente, como una sirena."],
    ciclo:[["«Uuu» por la pajita, sube y baja",120]], rep:1,
    fuente:"Libro «Locución y voz para redes» (cita: Titze, «Tracto vocal semiocluido», JSLHR 2006).",
    video:{t:"Ejercicio con tracto vocal semiocluido TVSO", u:"https://www.youtube.com/watch?v=jdVcyZKgELA"} },
  { id:"v4", cat:"Vocalización", titulo:"Tarareo con boca cerrada «mmm»",
    para:"Sentir la vibración de la voz en el pecho y la cara.",
    pasos:["Boca cerrada, dientes separados.","Tararea «mmm» en tu tono cómodo.","Siente la vibración en el pecho."],
    ciclo:[["«Mmm» tarareado",60]], rep:1,
    fuente:"Audiolibro «Cómo ser más elocuente» (tararear con la boca cerrada y sentir la vibración)." },

  /* DICCIÓN */
  { id:"d1", cat:"Dicción", titulo:"Labios, lengua y mandíbula",
    para:"Evitar hablar «entre dientes»: que cada sonido salga completo.",
    pasos:["Vibra los labios «brrr» 10 segundos.","Abre y cierra la mandíbula suave, como bostezando, 5 veces.","Con la punta de la lengua recorre el interior de los dientes en círculos, 5 por lado.","Repite «la-le-li-lo-lu» rápido."],
    ciclo:[["Labios «brrr»",10],["Mandíbula como bostezo (5 veces)",30],["Lengua en círculos (5 por lado)",30],["«La-le-li-lo-lu» rápido",20]], rep:1,
    fuente:"Libro «Locución y voz para redes», «Ejercicios de articulación: labios, lengua y mandíbula» (calentamiento de 3 a 5 minutos).",
    video:{t:"3 ejercicios de dicción y vocalización: lápiz, respiración y trabalenguas", u:"https://www.youtube.com/watch?v=cbaHSADZ0gQ"} },
  { id:"d2", cat:"Dicción", titulo:"Vocales claras",
    para:"Si las vocales suenan nítidas, se entiende todo aunque falle una consonante.",
    pasos:["Di «a-e-i-o-u» exagerando la forma de la boca: «a» bien abierta; «e» e «i» con labios estirados; «o» y «u» redondeados.","Luego dilas normal.","Lee una frase de tu discurso solo con sus vocales y después completa. Ejemplo: «Este logro también les pertenece» → «e-e o-o a-ié e e-e-e-e».","Cuidado con comerte vocales: «pa'» por «para»."],
    ciclo:[["A-E-I-O-U exagerado",30],["A-E-I-O-U normal",20],["Frase solo con vocales",30],["Frase completa",20]], rep:2,
    fuente:"Libro «Locución y voz para redes», «Vocales claras» (cita RAE y ASALE, Fonética y fonología, 2011)." },
  { id:"d3", cat:"Dicción", titulo:"Lápiz entre los dientes",
    para:"Obligar a labios y lengua a trabajar más; al quitar el lápiz notarás más precisión.",
    pasos:["Pon un lápiz atravesado entre los dientes, sin morder fuerte.","Lee en voz alta un párrafo de tu discurso, articulando lo más claro posible.","Retira el lápiz y lee el mismo párrafo: compara."],
    ciclo:[["Con lápiz: lee un párrafo",90],["Sin lápiz: repite el párrafo",60]], rep:2,
    fuente:"Libro «Locución y voz para redes» (leer con un lápiz entre los dientes, retirarlo y repetir).",
    video:{t:"Tutorial dicción con lápiz", u:"https://www.youtube.com/watch?v=oy49t4XCqlo"} },
  { id:"d4", cat:"Dicción", titulo:"Trabalenguas lento → normal → rápido",
    para:"Entrenar «rr», «tr», «pl/bl» y la «s» final, que son lo que más se pierde al hablar rápido.",
    pasos:["Primero sílaba por sílaba.","Luego a ritmo normal.","Solo al final rápido, sin perder sonidos.","Si te trabas, vuelve a lento."],
    lista:["Tres tristes tigres tragaban trigo en un trigal.","Erre con erre cigarro, erre con erre barril, rápido ruedan los carros cargados de azúcar del ferrocarril.","Pablito clavó un clavito. ¿Qué clavito clavó Pablito?","Pancha plancha con cuatro planchas. ¿Con cuántas planchas plancha Pancha?","El cielo está enladrillado, ¿quién lo desenladrillará? El desenladrillador que lo desenladrille, buen desenladrillador será.","Si Sansón no sazona su salsa con sal, le sale sosa."],
    ciclo:[["Sílaba por sílaba",30],["Ritmo normal",20],["Rápido sin perder sonidos",15]], rep:6,
    fuente:"Libro «Locución y voz para redes», «Consonantes difíciles y trabalenguas» (método lento-rápido). Trabalenguas tradicionales.",
    video:{t:"Trabalenguas para hablar mejor: mejora tu dicción y vocalización", u:"https://www.youtube.com/watch?v=9L9R-YULd2c"} },
  { id:"d5", cat:"Dicción", titulo:"Palabras difíciles de tu discurso",
    para:"Que las palabras largas de tu discurso salgan solas el día del acto.",
    pasos:["Di cada palabra o frase 3 veces: lenta, normal y en su frase.","Marca las que te cuestan y repítelas al día siguiente."],
    lista:["profesionalizando","independientemente","perseverancia","compaginar nuestras responsabilidades personales, laborales y académicas","Dirección de Asuntos Estudiantiles","la culminación de una etapa académica","transformar nuestras ideas en acciones","contribución positiva a la sociedad","desconocemos","significativo"],
    ciclo:[["Lenta",8],["Normal",5],["En su frase",8]], rep:10,
    fuente:"Palabras tomadas de tu discurso. Método lento-rápido del libro «Locución y voz para redes»." },

  { id:"d6", cat:"Dicción", titulo:"Frases que cambiaste al leer",
    para:"En tu grabación base cambiaste algunas palabras. Repasa las frases correctas hasta que salgan solas.",
    pasos:["Lee cada frase despacio, tal como está escrita.","Repítela a ritmo normal, sin mirar.","Si alguna se te sigue cambiando, márcala en tu discurso con una nota."],
    lista:["Algunos recién EGRESADOS de la enseñanza media","Compartí con compañeros de LAS JORNADAS diurna y vespertina","Todos COMPARTIMOS algo","Disciplina, renuncias y perseverancia (sin repetir)","Incluso cuando nosotros mismos todavía ESTÁBAMOS aprendiendo","Sé que DETRÁS de cada orientación","Una historia que cambia DE rumbo","Deseo que ESTE momento sea también…","Reflexionar SOBRE lo que significa","Desde la gastronomía INTERNACIONAL","Seguramente encontraremos DESAFÍOS","Ni el miedo nos impida reconocer","Lo que creemos que somos capaces de HACER"],
    ciclo:[["Lenta, como está escrita",8],["Ritmo normal, sin mirar",6]], rep:13,
    fuente:"Diagnóstico de tu grabación base del 21 de diciembre (comparación palabra por palabra con tu discurso)." },

  /* LECTURA Y ORATORIA */
  { id:"o1", cat:"Lectura", titulo:"Mide tu velocidad",
    para:"Saber si vas rápido por nervios. Meta para la ceremonia: 120 a 130 palabras por minuto.",
    pasos:["Lee tu discurso en voz alta durante 1 minuto.","Cuenta las palabras que alcanzaste a leer (o usa la grabadora de la app, que lo calcula sola).","Si pasas de 140, agrega pausas."],
    ciclo:[["Lee en voz alta",60]], rep:1,
    fuente:"Libro «Locución y voz para redes» (leer 1 minuto y contar palabras; 140-160 para clases y tutoriales). Bono 2 de ceremonial (discursos de acto calculados a 130 palabras por minuto). La meta de 120-130 para una ceremonia es la recomendación de tu coach." },
  { id:"o2", cat:"Lectura", titulo:"Leer sin que suene leído",
    para:"Hablarle a alguien, no recitar el papel.",
    pasos:["Antes de leer, cuenta la idea del bloque sin mirar el papel.","Mientras dices una frase, tus ojos ya van leyendo la siguiente.","Levanta la mirada en las barras //.","Graba y compara con la versión en que lo contaste sin papel."],
    ciclo:[["Cuenta la idea sin papel",60],["Léelo mirando adelante",120]], rep:1,
    fuente:"Libro «Locución y voz para redes», «Leer sin que suene leído»." },
  { id:"o3", cat:"Lectura", titulo:"Pausas que dan sentido",
    para:"Usar la pausa para destacar una idea y para separar bloques.",
    pasos:["Elige una frase clave de tu discurso.","Léela con la pausa en dos lugares distintos.","Quédate con la que conserve mejor el sentido.","Entre bloques: pausa breve y empieza el bloque nuevo con energía."],
    ciclo:[["Versión A",20],["Versión B",20],["Elige y repite",20]], rep:3,
    fuente:"«Oratoria en mapas», mapas 26 y 27 (estudio de 2005 sobre ubicación y duración de pausas; no fija una duración ideal)." },
  { id:"o4", cat:"Lectura", titulo:"Ensayo con tiempo real",
    para:"Comprobar que el discurso completo cabe en el tiempo.",
    pasos:["De pie, con el papel como lo tendrás en el acto.","Lee todo el discurso con la partitura.","Anota dónde te alargaste.","Meta: 7 a 9 minutos con pausas; máximo de la pauta: 10."],
    ciclo:[["Discurso completo",540]], rep:1,
    fuente:"«Oratoria en mapas», mapa 41. Duración máxima: pauta de AIEP." },
  { id:"o5", cat:"Lectura", titulo:"Prueba de voz al fondo de la sala",
    para:"Asegurar que te escuchan hasta el último asiento.",
    pasos:["Pídele a alguien que se ubique lejos de ti (otro extremo de la casa o de la sala).","Di una frase de prueba sin forzar la voz.","Pídele que la repita: si no la entendió, abre más la boca antes de subir el volumen."],
    ciclo:[["Frase de prueba",15],["Comprobación",30]], rep:3,
    fuente:"«Oratoria en mapas», mapa 29 (voz adaptada al entorno)." },

  { id:"o6", cat:"Lectura", titulo:"Contrastes: suave y fuerte",
    para:"Tu diagnóstico mostró un tono y un volumen parejos. Este ejercicio entrena la diferencia entre tus frases más suaves y las más fuertes.",
    pasos:["Di «Este logro también les pertenece» lento y cálido, en unos 4 segundos.","Di «Que nunca olvidemos a esa persona» lo más suave del discurso, sin susurrar; luego cuenta 3 segundos en silencio.","Di «Felicitaciones, queridos compañeros» con más volumen y una sonrisa.","Di la frase final creciendo: «acción… propósito… contribución positiva a la sociedad».","Grábate y escucha si se nota la diferencia."],
    ciclo:[["«Este logro…» lento y cálido",8],["«Que nunca olvidemos…» suave",8],["Silencio",3],["«Felicitaciones…» con energía",6],["Frase final, creciendo",12]], rep:3,
    fuente:"Diagnóstico de tu grabación base y partitura de tu discurso. Libro «Locución y voz para redes»: hablar con el mismo ritmo y volumen todo el tiempo es la señal más clara de que alguien está leyendo." },

  /* MENTE */
  { id:"m1", cat:"Mente", titulo:"Afirmaciones en voz alta",
    para:"Reescribir los mensajes negativos que te dices antes de hablar.",
    pasos:["De pie, postura abierta.","Di cada afirmación dos veces, despacio, sintiéndola.","Elige una para repetirte antes de subir al atril."],
    ciclo:[["Afirmaciones, despacio",120]], rep:1,
    fuente:"Audiolibro «Cómo ser más elocuente» (afirmaciones adaptadas a femenino)." },
  { id:"m2", cat:"Mente", titulo:"Cambia la etiqueta: nervios = energía",
    para:"Interpretar el corazón acelerado como preparación, no como amenaza.",
    pasos:["Cuando sientas el corazón rápido o las manos frías, no digas «estoy nerviosa».","Di en voz alta o en tu mente: «No estoy nerviosa, estoy encendida. Mi cuerpo se está preparando para dar lo mejor de mí».","Respira y sigue."],
    ciclo:[["Repite la frase",30],["Respira",30]], rep:1,
    fuente:"Audiolibro «Cómo ser más elocuente». Respaldo: Brooks, A. W. (2014), «Get excited: Reappraising pre-performance anxiety as excitement», Journal of Experimental Psychology: General." },
  { id:"m3", cat:"Mente", titulo:"Visualización del acto",
    para:"Ensayar en tu mente la ceremonia completa, incluso los imprevistos.",
    pasos:["Cierra los ojos.","Vive la escena: tu entrada, tu postura, tu respiración profunda.","Escucha tu voz clara, firme y pausada; ves a tu familia y compañeros conectados.","Incluye un imprevisto (te pierdes en una línea, el micrófono falla) y mírate resolverlo con calma.","3 a 5 minutos."],
    ciclo:[["Visualiza la ceremonia",240]], rep:1,
    fuente:"Audiolibro «Cómo ser más elocuente» (3 a 5 minutos diarios antes del evento)." },
  { id:"m4", cat:"Mente", titulo:"Diario de evidencias",
    para:"Juntar pruebas de que sí puedes: tu mente las va a necesitar el día del acto.",
    pasos:["Al terminar cada práctica, escribe en la app una cosa que te salió bien.","Léelas la noche anterior y la mañana del acto."],
    ciclo:[["Escribe tu evidencia",60]], rep:1,
    fuente:"Audiolibro «Cómo ser más elocuente» (registro de evidencia positiva)." }
];

/* ---------------------------------------------------------------------
   AFIRMACIONES (audiolibro, adaptadas a femenino)
   --------------------------------------------------------------------- */
window.AFIRMACIONES = [
  "No estoy nerviosa, estoy encendida.",
  "La pausa es poder, no debilidad.",
  "Respiro profundo, hablo con poder.",
  "Domino el contenido, no dependo del guion.",
  "La presión no me destruye, la presión me revela.",
  "El estrés es energía que puedo canalizar.",
  "Hablar bien no es suerte, es entrenamiento.",
  "Mi voz interior me impulsa, no me frena.",
  "Soy capaz de comunicar con poder y claridad.",
  "Mi voz es mi instrumento, lo afino cada día.",
  "Postura abierta, mente abierta.",
  "Estoy presente, estoy alineada, estoy en control."
];

/* ---------------------------------------------------------------------
   PLAN DE 17 DÍAS  (día 1 = 21 dic · día 17 = 6 ene · 7 ene = Día D)
   Cada tarea: [texto, idEjercicio opcional]
   --------------------------------------------------------------------- */
window.FASES = [
  { id:"f1", nombre:"Fase 1 · Base", dias:[1,5], meta:"Respiración, calentamiento y tu grabación de diagnóstico." },
  { id:"f2", nombre:"Fase 2 · Partitura y voz", dias:[6,11], meta:"Bloque por bloque con pausas, tono y volumen." },
  { id:"f3", nombre:"Fase 3 · Ensayo real", dias:[12,17], meta:"Ensayos completos, de pie, con público y cronómetro." }
];

window.DIAS = {
  1:{ titulo:"Bienvenida y diagnóstico", tareas:[
    ["Lee la guía de la app (pestaña Guía)"],
    ["Instala la app en tu pantalla de inicio"],
    ["Importa el calendario con tus recordatorios"],
    ["GRABA tu discurso completo, tal como lo lees hoy, y envíalo a Carlos","rec"],
    ["Respiración diafragmática (5 min)","r1"],
    ["Afirmaciones en voz alta","m1"] ]},
  2:{ titulo:"Entender antes de leer", tareas:[
    ["Cuida tu voz: agua a sorbos y nada de forzar. Si te duele o estás ronca, hoy solo respiración y lectura en voz suave"],
    ["Lee tu diagnóstico (arriba, en esta pestaña)"],
    ["Calentamiento vocal suave","v1"],
    ["Respiración diafragmática","r1"],
    ["«Sss» sostenida","r2"],
    ["Lee el discurso completo en voz alta y resume cada bloque en una frase (pestaña Discurso)","o2"],
    ["Frases que cambiaste al leer","d6"],
    ["Afirmaciones","m1"] ]},
  3:{ titulo:"Articulación y primeros bloques", tareas:[
    ["Calentamiento vocal","v1"],
    ["Labios, lengua y mandíbula","d1"],
    ["Vocales claras","d2"],
    ["Frases que cambiaste al leer","d6"],
    ["Lee con la partitura los bloques 1 y 2 (saludo y camino recorrido)"],
    ["Graba los bloques 1 y 2","rec"],
    ["Diario de evidencias","m4"] ]},
  4:{ titulo:"Día liviano · Nochebuena", liviano:true, tareas:[
    ["Respiración diafragmática","r1"],
    ["Afirmaciones","m1"],
    ["Visualización del acto (3 a 5 min)","m3"] ]},
  5:{ titulo:"Día liviano · Navidad", liviano:true, tareas:[
    ["Respiración 4-7-8","r3"],
    ["Escucha tu grabación del día 1: una vez para la claridad y otra para el ritmo; anota un ajuste"],
    ["Afirmaciones","m1"] ]},
  6:{ titulo:"Bloque 3: todos llegamos distintos", tareas:[
    ["Calentamiento vocal","v1"],
    ["Lápiz entre los dientes con el bloque 3","d3"],
    ["Trabalenguas lento → rápido","d4"],
    ["Lee con la partitura el bloque 3; ensaya la frase central «no cabe en una hoja de papel»"],
    ["Graba el bloque 3","rec"] ]},
  7:{ titulo:"Bloque 4: agradecimientos", tareas:[
    ["Calentamiento vocal","v1"],
    ["Palabras difíciles de tu discurso","d5"],
    ["Lee con la partitura el bloque 4; practica respirar antes de «Este logro también les pertenece»"],
    ["Pausas que dan sentido","o3"],
    ["Contrastes: suave y fuerte","o6"],
    ["Graba el bloque 4","rec"] ]},
  8:{ titulo:"Bloques 5 y 6: profesión, futuro y cierre", tareas:[
    ["Calentamiento vocal","v1"],
    ["Trabalenguas","d4"],
    ["Lee con la partitura los bloques 5 y 6; marca el crescendo final"],
    ["Contrastes: suave y fuerte","o6"],
    ["Graba los bloques 5 y 6","rec"],
    ["Diario de evidencias","m4"] ]},
  9:{ titulo:"Primer discurso completo con partitura", tareas:[
    ["Calentamiento vocal","v1"],
    ["Mide tu velocidad","o1"],
    ["Lee el discurso completo con la partitura, sentada"],
    ["GRABA el discurso completo (2.ª medición) y envíalo a Carlos","rec"] ]},
  10:{ titulo:"Leer sin que suene leído", tareas:[
    ["Calentamiento vocal","v1"],
    ["Leer sin que suene leído","o2"],
    ["Frases que cambiaste al leer (solo las que aún se te cambian)","d6"],
    ["Lápiz entre los dientes","d3"],
    ["Ensaya los momentos emotivos (líneas «Este logro…» y «seres queridos lejos») respirando antes de cada uno"],
    ["Visualización del acto","m3"] ]},
  11:{ titulo:"Día liviano · Fin de año", liviano:true, tareas:[
    ["Respiración diafragmática","r1"],
    ["Afirmaciones","m1"],
    ["Visualización del acto","m3"] ]},
  12:{ titulo:"Día liviano · Año nuevo", liviano:true, tareas:[
    ["Respiración 4-7-8","r3"],
    ["Escucha tu grabación del día 9 y anota un ajuste"],
    ["Diario de evidencias","m4"] ]},
  13:{ titulo:"Ensayo de pie", tareas:[
    ["Prepara tu versión impresa para el atril (pestaña Discurso → Imprimir)"],
    ["Calentamiento vocal","v1"],
    ["Ensayo con tiempo real, de pie","o4"],
    ["GRABA el discurso completo (3.ª medición) y envíalo a Carlos","rec"] ]},
  14:{ titulo:"Ensayo con público", tareas:[
    ["Calentamiento vocal","v1"],
    ["Prueba de voz al fondo de la sala","o5"],
    ["Ensaya el discurso completo frente a una persona y pídele un comentario concreto"],
    ["Anota en tu diario lo que te dijo","m4"] ]},
  15:{ titulo:"Ensayo general", tareas:[
    ["Calentamiento vocal","v1"],
    ["Ensayo con tiempo real","o4"],
    ["Sugerencia: ensaya con la ropa y los zapatos que usarás en el acto"],
    ["Graba el discurso completo","rec"] ]},
  16:{ titulo:"Imprevistos y medición final", tareas:[
    ["Calentamiento vocal","v1"],
    ["Ensaya retomar después de una interrupción: detente a mitad de un bloque, respira y sigue desde la barra siguiente"],
    ["Ensaya la espera del aplauso después de «Este logro también les pertenece»"],
    ["GRABA el discurso completo (medición final) y envíalo a Carlos","rec"] ]},
  17:{ titulo:"Víspera: cuidar la voz", liviano:true, tareas:[
    ["Un solo ensayo completo, suave"],
    ["Respiración diafragmática","r1"],
    ["Visualización del acto","m3"],
    ["Prepara tu carpeta con el discurso impreso"],
    ["Lee tu diario de evidencias y duerme bien"] ]}
};

/* Día D: 7 de enero */
window.DIA_D = [
  ["Come liviano y evita picos de azúcar.", "Audiolibro"],
  ["Llega temprano y familiarízate con el espacio y el atril.", "Audiolibro"],
  ["Calentamiento vocal de 10 minutos, suave.", "Libro de locución"],
  ["Lleva agua y bebe a sorbos.", "Libro de locución"],
  ["Si puedes, di una frase de prueba en el micrófono y pide que alguien del fondo te confirme que se escucha.", "Oratoria en mapas, mapa 29"],
  ["Micrófono fijo en el atril: antes del saludo, acomódalo a la altura de tu boca. Usa tu puño cerrado (unos 8 a 10 cm) como medida de distancia y mantenla todo el discurso: al alejarte o girar la cabeza, tu voz baja. Para mirar a los lados, gira el cuerpo, no solo la cabeza.", "Libro de locución (distancia constante y regla del puño), adaptado al atril"],
  ["Antes de subir: respiración 4-7-8 o cinco respiraciones profundas y tu afirmación elegida.", "Audiolibro"],
  ["Tu primera frase, lenta. El saludo marca el ritmo de todo lo demás.", "Partitura"],
  ["Si te pierdes: pausa, respira y busca la barra siguiente. El público no conoce tu texto.", "Partitura"],
  ["Después de «Este logro también les pertenece» y de «Muchas gracias», espera el aplauso.", "Partitura"]
];
