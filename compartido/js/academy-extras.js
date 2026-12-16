"use strict";
/* Datos originales para la academia; no son ejercicios oficiales de Macmillan ni de la EOI. */
const C1_TEACHING_GUIDES={
 "speaking": {
  "heading": "Part 1 · entrevista natural",
  "steps": [
   "Responde directamente en una frase; no memorices un discurso largo.",
   "Amplía con una razón personal y un ejemplo específico.",
   "Concluye con un matiz o una comparación; evita respuestas de una palabra."
  ],
  "language": [
   "I would say that… — Diría que…",
   "One thing I have come to realise is… — Algo de lo que me he dado cuenta es…",
   "Having said that, … — Dicho esto…"
  ],
  "contrast": "No respondas únicamente “Yes, I do”; añade un motivo y una situación real."
 },
 "longturn": {
  "heading": "Part 2 · comparar, especular y responder",
  "steps": [
   "Elige dos fotos. Identifica una semejanza y una diferencia relevantes.",
   "Especula con may, might, could, seem to o appear to; no inventes certezas sobre las personas.",
   "Vincula ambas imágenes a las dos preguntas del enunciado y concluye sin describir cada detalle."
  ],
  "language": [
   "Both pictures depict…, but… — Ambas fotos muestran…, pero…",
   "They might be feeling… — Podrían sentirse…",
   "What sets these situations apart is… — Lo que distingue ambas situaciones es…"
  ],
  "contrast": "La tarea no es describirlo todo: compara y desarrolla posibilidades."
 },
 "vocab": {
  "heading": "Collocations · aprende combinaciones, no palabras sueltas",
  "steps": [
   "Identifica el núcleo del grupo: challenge, ambition, success, failure o chance.",
   "Aprende el verbo o adjetivo que suele acompañarlo: face a challenge, fulfil an ambition, a resounding success.",
   "Comprueba la estructura y crea una frase personal con la combinación completa."
  ],
  "language": [
   "rise to the challenge — estar a la altura del reto",
   "a burning ambition — un deseo muy intenso de lograr algo",
   "suffer a setback — sufrir un contratiempo"
  ],
  "contrast": "*do a challenge* no sustituye siempre a face/take up a challenge; el verbo depende del significado."
 },
 "reading": {
  "heading": "Lectura C1 · idea global, inferencias y evidencias",
  "steps": [
   "Antes de responder, lee el título, observa el contexto y recorre el artículo de principio a fin.",
   "Lee cada pregunta y localiza la parte del texto que aporta evidencia; distingue hechos y opiniones.",
   "Descarta distractores que reutilizan palabras del texto pero cambian el sentido."
  ],
  "language": [
   "the writer implies that… — el autor da a entender que…",
   "this suggests that… — esto sugiere que…",
   "contrary to expectations — contra lo que se esperaba"
  ],
  "contrast": "No elijas la respuesta solo porque repite palabras idénticas: comprueba la idea."
 },
 "modals": {
  "heading": "Might / could / may / can · tabla de significados",
  "steps": [
   "Posibilidad presente: may/might/could + infinitivo sin to.",
   "Posibilidad pasada: may/might/could have + participio.",
   "Prohibición, capacidad, crítica y deducción dependen de la construcción, la negación y el contexto."
  ],
  "language": [
   "She might be late. — Puede que llegue tarde.",
   "He cannot have forgotten. — No es posible que se haya olvidado.",
   "You might have called me! — ¡Podrías haberme llamado! (reproche)"
  ],
  "contrast": "Could have + participio puede expresar posibilidad o una oportunidad desaprovechada: atiende al contexto."
 },
 "listening": {
  "heading": "Listening C1 · prepara, escucha y contrasta",
  "steps": [
   "Antes: lee las opciones e identifica diferencias de intención, acuerdo y actitud.",
   "Primera escucha: capta quién opina qué y el tono general.",
   "Segunda escucha: busca matices, rectificaciones y expresiones equivalentes a las opciones."
  ],
  "language": [
   "I take your point, but… — Entiendo tu argumento, pero…",
   "That is beside the point. — Eso no viene al caso.",
   "I was rather taken aback. — Me sorprendió bastante."
  ],
  "contrast": "Una palabra mencionada en el audio puede ser un distractor; atiende a la afirmación completa."
 },
 "adverbs": {
  "heading": "Adverbios de grado · elige combinaciones naturales",
  "steps": [
   "Determina si el adjetivo admite grados: difficult/interesting frente a impossible/exhausted.",
   "Elige el intensificador adecuado: fairly/rather/very frente a absolutely/utterly/completely.",
   "Aprende las combinaciones fijas con la palabra: bitterly disappointed; highly motivated."
  ],
  "language": [
   "fairly demanding — bastante exigente",
   "utterly ridiculous — completamente ridículo",
   "highly unlikely — muy improbable"
  ],
  "contrast": "No todos los intensificadores combinan con todos los adjetivos. Aprende los pares en contexto."
 },
 "nouns": {
  "heading": "Word formation · sustantivos y cambios ortográficos",
  "steps": [
   "Averigua qué categoría gramatical requiere el hueco: noun, adjective, verb o adverb.",
   "Construye la familia léxica: achieve → achievement; decide → decision; able → ability.",
   "Comprueba prefijos negativos, plural y ortografía antes de escribir la respuesta."
  ],
  "language": [
   "succeed → success — triunfar → éxito",
   "rely → reliability — confiar → fiabilidad",
   "approve → disapproval — aprobar → desaprobación"
  ],
  "contrast": "No basta con añadir -tion a cualquier verbo; algunas familias sufren cambios de raíz o sufijo."
 },
 "writing": {
  "heading": "Writing C1 · planificar y escribir con intención",
  "steps": [
   "Lee el género y destinatario: un essay exige argumentación; un email personal permite mayor cercanía.",
   "En un ensayo, selecciona dos ideas, desarrolla ejemplos y justifica cuál es más relevante.",
   "Usa conectores con función real: enmarcar el tema, contrastar y sacar conclusiones.",
   "Revisa coherencia, registro, precisión y longitud antes de entregar."
  ],
  "language": [
   "One key consideration is… — Una cuestión esencial es…",
   "A further point worth considering is… — Otro aspecto a considerar es…",
   "On balance, I would argue that… — En conjunto, sostendría que…"
  ],
  "contrast": "No apiles conectores por aparentar nivel: una buena organización importa más que su cantidad."
 },
 "mediation": {
  "heading": "Mediación EOI · reformular para una persona concreta",
  "steps": [
   "Identifica destinatario y objetivo: no traduzcas literalmente todo el documento.",
   "Selecciona los hechos esenciales y explica las cifras o condiciones sin distorsionarlas.",
   "Adapta tono, vocabulario y formato (resumen, correo o explicación oral).",
   "Comprueba fidelidad y relevancia; puedes copiar tu respuesta y traerla al tutor."
  ],
  "language": [
   "The key point to bear in mind is… — Lo fundamental es…",
   "In practical terms, this means… — En la práctica, esto significa…",
   "To put it simply, … — Dicho sencillamente…"
  ],
  "contrast": "Mediar no es escribir tu opinión personal ni traducir palabra por palabra."
 },
 "review": {
  "heading": "Review final · estrategia de evaluación",
  "steps": [
   "Intenta responder sin abrir soluciones ni notas.",
   "Para respuestas cerradas, comprueba ortografía, forma gramatical y sentido.",
   "Para writing y pronunciación, guarda tu producción para revisión docente."
  ],
  "language": [
   "Use of English — uso del inglés",
   "word stress — acento léxico",
   "self-assessment — autoevaluación"
  ],
  "contrast": "La nota de los ítems autocorregibles no sustituye a la evaluación completa de la EOI."
 }
};
const C1_EXTERNAL_RESOURCES=[
 { "category":"Speaking", "title":"BBC Learning English · How to Discuss (sugerir, argumentar y discrepar)", "url":"https://www.bbc.co.uk/worldservice/learningenglish/radio/specials/1756_how_to_discuss/index.shtml" },
 { "category":"Práctica C1 Advanced", "title":"Engxam · ejercicios C1 Advanced por destreza", "url":"https://app.engxam.com/cae/" },
 { "category":"Exámenes y EOI", "title":"EOI English · modelos de examen C1 (varias comunidades)", "url":"https://eoienglish.es/contenidos/c1/modelos-examen-c1" },
 {
  "category": "Listening",
  "title": "British Council · C1 listening",
  "url": "https://learnenglish.britishcouncil.org/free-resources/listening/c1"
 },
 {
  "category": "Listening",
  "title": "ELLLO · C1 lessons",
  "url": "https://elllo.org/levels/C1-English-Lessons/index.html"
 },
 {
  "category": "Listening",
  "title": "Test-English · C1 listening",
  "url": "https://test-english.com/listening/c1/"
 },
 {
  "category": "Listening",
  "title": "MicroEnglish · listening C1",
  "url": "https://microenglish.com/es/c1-listening-advanced-english-practice/"
 },
 {
  "category": "Gramática",
  "title": "British Council · C1 grammar",
  "url": "https://learnenglish.britishcouncil.org/free-resources/grammar/c1"
 },
 {
  "category": "Gramática",
  "title": "Test-English · C1 grammar",
  "url": "https://test-english.com/grammar-points/c1/"
 },
 {
  "category": "Gramática",
  "title": "English Test Center",
  "url": "https://www.englishtestcenter.com/index.php/c1-grammar-exercises/"
 },
 {
  "category": "Lectura y actualidad",
  "title": "BBC Learning English · News Report",
  "url": "https://www.bbc.co.uk/learningenglish/english/features/news-report"
 },
 {
  "category": "Curso y vocabulario",
  "title": "BBC Learning English · cursos",
  "url": "https://www.bbc.co.uk/learningenglish/english/hygiene/course-information"
 },
 {
  "category": "Curso y vocabulario",
  "title": "CL Granada · C1 Advanced",
  "url": "https://www.clgranada.com/recursos-idiomas/c1-advanced/"
 },
 {
  "category": "Curso y vocabulario",
  "title": "Ejercicios Inglés Online · C1 vocabulary",
  "url": "https://www.ejerciciosinglesonline.com/vocabulary/c1/"
 },
 {
  "category": "Exámenes y EOI",
  "title": "EOI Aragón · Muestras de examen",
  "url": "https://eoisaragon.catedu.es/muestras-de-examenes/"
 },
 {
  "category": "Exámenes y EOI",
  "title": "EOI Aragón · Modelos C1",
  "url": "https://eoisaragon.catedu.es/modelos-de-ingles-c1/"
 },
 {
  "category": "Exámenes y EOI",
  "title": "Comunidad de Madrid · Certificación",
  "url": "https://www.comunidad.madrid/educacion/certificacion-nivel-idiomas"
 },
 {
  "category": "Exámenes y EOI",
  "title": "Exam English · C1",
  "url": "https://www.examenglish.com/CEFR/C1.htm"
 },
 {
  "category": "Speaking",
  "title": "Cambridge English · C1 Advanced speaking test (vídeo)",
  "url": "https://www.youtube.com/watch?v=5nGESyDgmdw"
 },
 {
  "category": "Speaking",
  "title": "Cambridge English · Partes 1–4: muestra real",
  "url": "https://www.youtube.com/watch?v=5nGESyDgmdw&t=140s"
 }
];
C1_EXTERNAL_RESOURCES.push(
 {category:'Gramática',title:'ESL Lounge · advanced',url:'https://www.esl-lounge.com/student/advanced.php'},
 {category:'Curso y vocabulario',title:'ESL Lounge · student practice',url:'https://www.esl-lounge.com/student/index.php'},
 {category:'Exámenes y EOI',title:'Grammazzle · EOI C1 Aragón',url:'https://grammazzle.com/eoi-c1-aragon'},
 {category:'Exámenes y EOI',title:'Vídeo de examen de muestra · YouTube',url:'https://www.youtube.com/watch?v=o6XDumD31Ps'},
 {category:'Listening',title:'CAE Listening · colección YouTube',url:'https://www.youtube.com/watch?v=8GlGrsO0cQE&list=PL1VgFeDQB-hCosQktH4m2KYV8GBszGRrg&index=67'}
);
const C1_MEDIATION_PRACTICE=[
 {
  "id": "u1-1",
  "unit": 1,
  "unitTitle": "Aiming High",
  "type": "written",
  "title": "Mediación escrita · Aiming High",
  "source": "Una ONG ofrece dos actividades para estudiantes: mentoría semanal gratuita y talleres de retos profesionales trimestrales. Inscripción gratuita; plazas limitadas a 25.",
  "task": "Tu compañera inglesa quiere participar. Redacta un mensaje claro que resuma las opciones, compare su frecuencia y destaque la limitación de plazas.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Entre 100 y 140 palabras; conserva todos los datos esenciales.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 },
 {
  "id": "u1-2",
  "unit": 1,
  "unitTitle": "Aiming High",
  "type": "oral",
  "title": "Mediación oral · Aiming High",
  "source": "Tu amigo se prepara para una entrevista en inglés. La academia aconseja practicar respuestas de 45–60 segundos, ofrecer ejemplos y reservar diez minutos diarios para vocabulario.",
  "task": "Explícale oralmente en inglés los consejos, con prioridades y un plan realista.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Prepara una intervención de 60–90 segundos; escribe aquí tu guion o resumen.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 },
 {
  "id": "u2-1",
  "unit": 2,
  "unitTitle": "Times Change",
  "type": "written",
  "title": "Mediación escrita · Times Change",
  "source": "El ayuntamiento sustituirá los bonos impresos por una tarjeta digital a partir de enero; las personas mayores podrán pedir ayuda presencial hasta marzo.",
  "task": "Explica los cambios a una estudiante recién llegada, mencionando las fechas y la ayuda disponible.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Entre 100 y 140 palabras; conserva todos los datos esenciales.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 },
 {
  "id": "u2-2",
  "unit": 2,
  "unitTitle": "Times Change",
  "type": "oral",
  "title": "Mediación oral · Times Change",
  "source": "Una exposición local compara un barrio de 1980 con el actual: antes había talleres familiares y pocos autobuses; ahora predominan los servicios y el transporte público.",
  "task": "Resume los cambios para un amigo visitante, sin copiar literalmente la descripción.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Prepara una intervención de 60–90 segundos; escribe aquí tu guion o resumen.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 },
 {
  "id": "u3-1",
  "unit": 3,
  "unitTitle": "Gathering Information",
  "type": "written",
  "title": "Mediación escrita · Gathering Information",
  "source": "La biblioteca ofrece acceso gratuito a revistas académicas, talleres de búsqueda fiable y asesoría de fuentes por cita previa.",
  "task": "Escribe un correo en inglés para un estudiante internacional que investiga un trabajo y desconoce estos servicios.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Entre 100 y 140 palabras; conserva todos los datos esenciales.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 },
 {
  "id": "u3-2",
  "unit": 3,
  "unitTitle": "Gathering Information",
  "type": "oral",
  "title": "Mediación oral · Gathering Information",
  "source": "Una encuesta escolar concluye que un 62 % contrasta varias fuentes, mientras un 21 % comparte titulares sin leer los artículos; el resto no responde.",
  "task": "Explica oralmente qué revela el estudio y qué precaución recomiendas para interpretar los datos.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Prepara una intervención de 60–90 segundos; escribe aquí tu guion o resumen.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 },
 {
  "id": "u4-1",
  "unit": 4,
  "unitTitle": "All in a Day’s Work",
  "type": "written",
  "title": "Mediación escrita · All in a Day’s Work",
  "source": "Una oferta de empleo anuncia 35 horas semanales, trabajo híbrido dos días y formación durante el primer mes; pide experiencia en atención al público.",
  "task": "Resume las condiciones importantes para un candidato extranjero que no domina el español.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Entre 100 y 140 palabras; conserva todos los datos esenciales.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 },
 {
  "id": "u4-2",
  "unit": 4,
  "unitTitle": "All in a Day’s Work",
  "type": "oral",
  "title": "Mediación oral · All in a Day’s Work",
  "source": "Una asociación ofrece prácticas voluntarias de tres meses con tutor, horario flexible y certificado final, sin salario.",
  "task": "Explica a un compañero inglés las ventajas y limitaciones antes de que decida participar.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Prepara una intervención de 60–90 segundos; escribe aquí tu guion o resumen.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 },
 {
  "id": "u5-1",
  "unit": 5,
  "unitTitle": "Getting On",
  "type": "written",
  "title": "Mediación escrita · Getting On",
  "source": "Un centro comunitario propone encuentros intergeneracionales cada sábado, abiertos a jóvenes y mayores; la inscripción se realiza en recepción.",
  "task": "Escribe un mensaje para un amigo que quiere conocer vecinos nuevos, destacando cómo participar.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Entre 100 y 140 palabras; conserva todos los datos esenciales.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 },
 {
  "id": "u5-2",
  "unit": 5,
  "unitTitle": "Getting On",
  "type": "oral",
  "title": "Mediación oral · Getting On",
  "source": "Una orientadora aconseja hablar de los desacuerdos en privado, escuchar sin interrumpir y pactar un momento para revisar la situación.",
  "task": "Explica oralmente a un compañero esos consejos y adapta el tono a una situación delicada.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Prepara una intervención de 60–90 segundos; escribe aquí tu guion o resumen.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 },
 {
  "id": "u6-1",
  "unit": 6,
  "unitTitle": "All in the Mind?",
  "type": "written",
  "title": "Mediación escrita · All in the Mind?",
  "source": "Una charla sobre aprendizaje propone espaciar repasos 1, 3 y 7 días, dormir regularmente y alternar tipos de tareas.",
  "task": "Prepara un resumen en inglés para un estudiante de intercambio que quiere mejorar sus hábitos de estudio.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Entre 100 y 140 palabras; conserva todos los datos esenciales.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 },
 {
  "id": "u6-2",
  "unit": 6,
  "unitTitle": "All in the Mind?",
  "type": "oral",
  "title": "Mediación oral · All in the Mind?",
  "source": "El museo de ciencias ofrece una exposición sobre sesgos cognitivos con visitas guiadas los miércoles y talleres familiares los sábados.",
  "task": "Explica las opciones a una familia angloparlante con niños y recomienda cuál puede encajarles.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Prepara una intervención de 60–90 segundos; escribe aquí tu guion o resumen.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 },
 {
  "id": "u7-1",
  "unit": 7,
  "unitTitle": "Feeling Good",
  "type": "written",
  "title": "Mediación escrita · Feeling Good",
  "source": "El centro deportivo ofrece clases de movilidad para todos los niveles, 50 minutos dos veces por semana; hay una sesión de prueba gratuita.",
  "task": "Escribe a una colega que quiere retomar actividad física, sin prometer beneficios médicos.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Entre 100 y 140 palabras; conserva todos los datos esenciales.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 },
 {
  "id": "u7-2",
  "unit": 7,
  "unitTitle": "Feeling Good",
  "type": "oral",
  "title": "Mediación oral · Feeling Good",
  "source": "Una guía municipal recomienda caminatas en parques, descansos durante jornadas largas y mantener relaciones sociales para el bienestar cotidiano.",
  "task": "Resume oralmente los consejos para un amigo que pasa muchas horas sentado.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Prepara una intervención de 60–90 segundos; escribe aquí tu guion o resumen.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 },
 {
  "id": "u8-1",
  "unit": 8,
  "unitTitle": "This Is the Modern World",
  "type": "written",
  "title": "Mediación escrita · This Is the Modern World",
  "source": "El ayuntamiento ofrece formación de seguridad digital: reconocer fraudes, contraseñas seguras y privacidad; hay dos horarios, mañana y tarde.",
  "task": "Resume la oferta a una persona angloparlante que quiere mejorar su seguridad online.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Entre 100 y 140 palabras; conserva todos los datos esenciales.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 },
 {
  "id": "u8-2",
  "unit": 8,
  "unitTitle": "This Is the Modern World",
  "type": "oral",
  "title": "Mediación oral · This Is the Modern World",
  "source": "Una biblioteca municipal presta tabletas durante 14 días, renovables si no hay lista de espera; el dispositivo debe recogerse y devolverse personalmente.",
  "task": "Explica las condiciones de préstamo a una estudiante visitante.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Prepara una intervención de 60–90 segundos; escribe aquí tu guion o resumen.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 },
 {
  "id": "u9-1",
  "unit": 9,
  "unitTitle": "Going Places",
  "type": "written",
  "title": "Mediación escrita · Going Places",
  "source": "Una ruta de senderismo es de dificultad media, dura tres horas y exige agua y calzado apropiado; se cancela con alerta meteorológica.",
  "task": "Escribe un aviso útil en inglés para un grupo visitante, sin ocultar las limitaciones.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Entre 100 y 140 palabras; conserva todos los datos esenciales.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 },
 {
  "id": "u9-2",
  "unit": 9,
  "unitTitle": "Going Places",
  "type": "oral",
  "title": "Mediación oral · Going Places",
  "source": "Un folleto turístico ofrece dos visitas: centro histórico con guía (90 minutos) o museo interactivo (dos horas); ambas requieren reserva previa.",
  "task": "Compara las opciones oralmente para un grupo que solo dispone de una tarde.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Prepara una intervención de 60–90 segundos; escribe aquí tu guion o resumen.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 },
 {
  "id": "u10-1",
  "unit": 10,
  "unitTitle": "Home Is Where the Heart Is",
  "type": "written",
  "title": "Mediación escrita · Home Is Where the Heart Is",
  "source": "Un anuncio de alquiler indica contrato mínimo de seis meses, gastos de electricidad aparte y depósito equivalente a un mes.",
  "task": "Explícale las condiciones por escrito a una compañera de prácticas angloparlante.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Entre 100 y 140 palabras; conserva todos los datos esenciales.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 },
 {
  "id": "u10-2",
  "unit": 10,
  "unitTitle": "Home Is Where the Heart Is",
  "type": "oral",
  "title": "Mediación oral · Home Is Where the Heart Is",
  "source": "El barrio organiza un servicio para compartir herramientas; cada préstamo dura siete días y es gratuito con inscripción vecinal.",
  "task": "Describe las normas a un nuevo vecino que habla inglés.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Prepara una intervención de 60–90 segundos; escribe aquí tu guion o resumen.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 },
 {
  "id": "u11-1",
  "unit": 11,
  "unitTitle": "Cultural Values",
  "type": "written",
  "title": "Mediación escrita · Cultural Values",
  "source": "Un festival local incluye muestras gastronómicas, talleres gratuitos y conciertos con entrada; las actividades infantiles requieren reserva.",
  "task": "Redacta una invitación informativa en inglés a una familia extranjera y distingue las condiciones.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Entre 100 y 140 palabras; conserva todos los datos esenciales.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 },
 {
  "id": "u11-2",
  "unit": 11,
  "unitTitle": "Cultural Values",
  "type": "oral",
  "title": "Mediación oral · Cultural Values",
  "source": "La exposición municipal pide no fotografiar algunas obras y permite audioguías gratuitas en varios idiomas.",
  "task": "Explica oralmente las normas a un visitante sin traducir literalmente cada frase.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Prepara una intervención de 60–90 segundos; escribe aquí tu guion o resumen.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 },
 {
  "id": "u12-1",
  "unit": 12,
  "unitTitle": "The World About Us",
  "type": "written",
  "title": "Mediación escrita · The World About Us",
  "source": "Un programa ambiental invita a vecinos a plantar árboles el primer domingo del mes; proporciona herramientas pero pide llevar agua y guantes.",
  "task": "Resume en inglés cómo participar, qué se aporta y qué debe traer la persona.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Entre 100 y 140 palabras; conserva todos los datos esenciales.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 },
 {
  "id": "u12-2",
  "unit": 12,
  "unitTitle": "The World About Us",
  "type": "oral",
  "title": "Mediación oral · The World About Us",
  "source": "Una campaña reduce el uso de plástico en mercados: ofrece bolsas reutilizables gratuitas al principio y descuentos por traer envases propios después.",
  "task": "Explica oralmente qué cambia y qué incentivo tiene para los usuarios.",
  "target": "Destinatario angloparlante, nivel C1",
  "limits": "Prepara una intervención de 60–90 segundos; escribe aquí tu guion o resumen.",
  "support": [
   "The key information is…",
   "What this means in practice is…",
   "It is worth bearing in mind that…"
  ]
 }
];

/* Recursos de consulta aportados por el estudiante (externos, no integrados). */
C1_EXTERNAL_RESOURCES.push({category:'Diccionarios y traductores',title:'WordReference · diccionarios y foros de uso',url:'https://www.wordreference.com/'},{category:'Diccionarios y traductores',title:'DeepL · traductor',url:'https://www.deepl.com/es/translator'});
