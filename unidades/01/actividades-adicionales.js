"use strict";
// Extensiones de Unit 1. Se conserva el catálogo editorial tal como está; no se introducen preguntas de unidades 2–12.
COURSE_DATA.tasks.push({
 id:'sb-196-collocation-revision-u1',lesson:'vocab',book:'SB',page:196,pages:[196],
 num:'Collocation Revision · Unit 1',title:'Collocation Revision: dos grupos de Unit 1',kind:'fields',
 instructions:'SB p. 189, ejercicio 1, solamente los apartados numerados 1 (Adjective + noun y Verb + noun). Escribe UNA palabra que complete las tres expresiones de cada grupo.',
 source:'original',notes:'Ejercicio del libro. Respuestas comprobadas por las combinaciones del SB; esta corrección no se presenta como transcripción de una clave editorial.',
 qs:[
  {prompt:'Adjective + noun · 1. a slight ___ / a fair ___ / a second ___',answer:'chance'},
  {prompt:'Verb + noun · 1. face a ___ / take up a ___ / rise to the ___',answer:'challenge'}
 ]
});
// Una única biblioteca de Unit 1: wordlist oficial WB + expresiones ya trabajadas en clases.
// Las coincidencias literales no se duplican.
const existing = new Set(ACADEMY_LEXICON.unit.map(item=>item.term.toLowerCase().replace(/\s+/g,' ').trim()));
for(const c of COURSE_DATA.cards){
 const term=String(c.front||'').trim();const key=term.toLowerCase().replace(/\s+/g,' ');
 if(!term||existing.has(key))continue;
 existing.add(key);
 ACADEMY_LEXICON.unit.push({id:'lesson-'+c.id,term,es:c.back,en:'Expresión trabajada en las lecciones de Unit 1',
  ref:'Unit 1 · vocabulario de las lecciones',kind:'lesson',usage:'Lección '+c.lesson,example:c.example||''});
}
