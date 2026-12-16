"use strict";
/* Recursos explicativos específicos, URLs verificadas; si no consta un recurso específico, no se ofrece uno genérico engañoso. */
const C1_GRAMMAR_VERIFIED_LINKS = {
 "modals": ["Modals: probability · British Council", "https://learnenglish.britishcouncil.org/free-resources/grammar/c1/modals-probability"],
 "hypothetical": ["Unreal time · British Council", "https://learnenglish.britishcouncil.org/free-resources/grammar/c1/unreal-time"],
 "conditionals": ["Inversion and conditionals · British Council (ampliación)", "https://learnenglish.britishcouncil.org/free-resources/grammar/c1/inversion-conditionals"],
 "passives1": ["Advanced passives review · British Council", "https://learnenglish.britishcouncil.org/free-resources/grammar/c1/advanced-passives-review"],
 "passives2": ["Advanced passives review · British Council", "https://learnenglish.britishcouncil.org/free-resources/grammar/c1/advanced-passives-review"],
 "participles": ["Participle clauses · British Council", "https://learnenglish.britishcouncil.org/free-resources/grammar/c1/participle-clauses"],
 "inversion": ["Inversion: emphasis · British Council", "https://learnenglish.britishcouncil.org/free-resources/grammar/c1/emphasis-cleft-sentences-inversion-auxiliaries"],
 "emphasis": ["Emphasis, cleft sentences and inversion · British Council", "https://learnenglish.britishcouncil.org/free-resources/grammar/c1/emphasis-cleft-sentences-inversion-auxiliaries"],
 "reported": ["Patterns with reporting verbs · British Council", "https://learnenglish.britishcouncil.org/free-resources/grammar/c1/patterns-reporting-verbs"],
 "nounphrases": ["Possession and noun modifiers · British Council", "https://learnenglish.britishcouncil.org/free-resources/grammar/c1/possession-noun-modifiers"]
};
const C1_VIDEO_MICROQUIZ = {
 1: [
  {q:"¿Qué tipo de preguntas predomina en Speaking Part 1?",opts:["Datos personales, experiencias e intereses", "Interpretación de gráficos estadísticos", "Negociar una decisión con otro candidato"],a:0,why:"En Part 1 el interlocutor suele pedir información personal y experiencias cotidianas."},
  {q:"Según la clave del worksheet, ¿quién desarrolla mejor sus respuestas?",opts:["Ana", "Jan", "Ambos hacen exactamente lo mismo"],a:1,why:"El solucionario señala que Jan desarrolla sus ideas, usa más variedad y mantiene precisión."},
  {q:"¿Cómo puede mejorar Ana?",opts:["Responder únicamente yes/no", "Ampliar sus respuestas y mejorar variedad y precisión", "Aprender una respuesta larga de memoria para cualquier pregunta"],a:1,why:"El worksheet recomienda precisión y una mayor variedad de estructuras y vocabulario."}
 ],
 2: [
  {q:"¿Qué debe hacer el candidato en Part 2?",opts:["Describir todo detalle sin comparar", "Comparar, especular y responder a las dos partes de la tarea", "Leer el texto de la imagen"],a:1,why:"La tarea se centra en comparar dos imágenes y desarrollar hipótesis."},
  {q:"¿Qué problema indica la clave sobre la actuación de Jan?",opts:["No contestó a cuánto influía el tiempo", "No utilizó la palabra possible", "No mencionó ninguna fotografía"],a:0,why:"La clave señala que Jan deja sin responder la segunda parte de la consigna."},
  {q:"¿Qué se recomienda mejorar en Ana?",opts:["Solo hablar más rápido", "Variar estructuras y modales para especular", "Usar siempre la misma frase"],a:1,why:"Conviene no repetir la misma fórmula de especulación una y otra vez."}
 ],
 3: [
  {q:"¿Qué demuestra una buena interacción en Part 3?",opts:["Hablar sin dejar intervenir", "Preguntar, escuchar y reaccionar a la aportación del compañero", "Limitarse a afirmar yes"],a:1,why:"La comunicación interactiva exige turnos, escucha y referencia a ideas previas."},
  {q:"¿Qué estudiante necesita ampliar más su vocabulario según la clave?",opts:["Ana", "Jan", "Ninguno"],a:0,why:"El solucionario indica que ambos interactúan, pero Ana muestra menos variedad léxica."},
  {q:"¿Qué conviene hacer al buscar una decisión compartida?",opts:["Ignorar lo que dice el otro", "Retomar y extender las ideas del compañero", "Responder de manera monosilábica"],a:1,why:"Se valora construir una decisión a partir de las intervenciones de ambos."}
 ],
 4: [
  {q:"¿Cuál es la función principal de Part 4?",opts:["Expresar y justificar opiniones sobre cuestiones generales", "Leer una lista de palabras", "Describir dibujos sin profundizar"],a:0,why:"Es una discusión que requiere elaborar y fundamentar opiniones."},
  {q:"¿Qué limitación señala el solucionario en ambos estudiantes?",opts:["No entienden al interlocutor", "No aprovechan suficientes ocasiones para reaccionar entre sí", "No conocen las palabras del ejercicio 3"],a:1,why:"Pueden comentar las respuestas del compañero sin esperar otra pregunta del interlocutor."},
  {q:"¿Qué mejora permite ganar interacción?",opts:["Relacionar lo dicho por el compañero con tu propia opinión", "Hablar solo cuando se te nombra", "Ignorar los argumentos contrarios"],a:0,why:"Retomar y contrastar las ideas del compañero favorece la interacción."}
 ]
};
