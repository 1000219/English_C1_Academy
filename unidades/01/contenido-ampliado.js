/* V4.8 — fidelity pass on printed Unit 1, no fabricated answer keys. */
(function(){
  const find=id=>COURSE_DATA.tasks.find(t=>t.id===id);
  function prompts(id, data, note){const task=find(id);if(!task||task.qs.length!==data.length)throw Error('V4.8 source mapping differs: '+id);data.forEach((text,i)=>task.qs[i].prompt=text);if(note)task.instructions=note;task.sourceChecked=(task.sourceChecked||'')+' · V4.8: enunciados cotejados con el libro';}
  prompts('sb-10-4',[
   '1. fulfil a/an ___ ; realise ___',
   '2. end in ___ ; result in ___',
   '3. achieve ___ ; enjoy ___',
   '4. improve ___ ; lack ___',
   '5. stand a ___ ; jump at the ___',
   '6. take up a/an ___ ; rise to the ___'
  ],'SB p. 3 · Ejercicio 4. Elige UNO de los seis sustantivos del recuadro del ejercicio 1 que combine con ambos verbos del par.');
  prompts('sb-10-5',[
   '1. major / new / daunting + ___',
   '2. slight / fair / second + ___',
   '3. secret / lifelong / main + ___',
   '4. total / costly / dismal + ___',
   '5. huge / great / resounding + ___',
   '6. primary / strong / poor + ___'
  ],'SB p. 3 · Ejercicio 5. Asigna a cada trío de adjetivos el sustantivo original que combina con los tres.');
  prompts('sb-15-1',[
   '1. … we were on tour, and the travelling had been fairly/completely tough on us.',
   '2. Giving the novices a chance was a very/too poor decision on the part of the manager …',
   '3. … if these players are … going overseas for the big dollars, that’s totally/extremely disappointing.',
   '4. … I had to call it quits, because, you know, I was slightly/absolutely starving …'
  ],'SB p. 8 · Ejercicio 1. Elige el adverbio natural en cada extracto del Listening; las dos alternativas están tomadas del SB.');
  prompts('sb-13-6',[
   '1. «You seem annoyed with me.» / «Well, I do think you might have …»',
   '2. «I think it’s highly likely we’ll be late for the film.» / «I guess we may as well …»',
   '3. «That game looks really dangerous.» / «Yeah, I think there’s a real possibility that someone could …»',
   '4. «Karen’s not answering her phone!» / «She may have …»',
   '5. «Steve’s just bought a really expensive car.» / «He might have an expensive car, but …»',
   '6. «Do you feel like going out tonight?» / «No, I think I might just …»'
  ],'SB p. 6 · Ejercicio 6. Practica las seis respuestas orales completas; escribe una versión para autoevaluación posterior. Actividad abierta: requiere revisión docente.');
  // El ejercicio del Workbook está agrupado por TRES conceptos; cada hueco
  // conserva la solución correspondiente y acepta las variantes ya registradas.
  const synonyms=find('wb-14-3');
  if(synonyms?.qs.length===14){const groups=[['1. things (to be done)',4],['2. getting (things) done',3],['3. (very/most) important',7]];let i=0;for(const [title,n] of groups){for(let k=0;k<n;k++)synonyms.qs[i++].prompt=title+' · expresión '+(k+1)+' de '+n;}synonyms.sourceChecked='WB p. 11 · original: tres grupos y catorce soluciones; consulta ensayo modelo WB p. 10.';}
  // Review: cada pareja de respuestas tiene su oración completa a la vista.
  prompts('sb-19-Review-modals',[
   '1a. Sometimes you ___ be so uncaring! I do think you ___ sent me some flowers.',
   '1b. Sometimes you ___ be so uncaring! I do think you ___ sent me some flowers.',
   '2. She ___ only be a six-month-old baby, but she’s clearly very intelligent.',
   '3a. There’s a good ___ the bus will be late, so we ___ as well walk.',
   '3b. There’s a good ___ the bus will be late, so we ___ as well walk.',
   '4a. It seems highly ___ it’ll rain today, but we may ___ get showers tomorrow.',
   '4b. It seems highly ___ it’ll rain today, but we may ___ get showers tomorrow.',
   '5a. You could ___ have made the effort to get changed. You’re ___ likely to impress her.',
   '5b. You could ___ have made the effort to get changed. You’re ___ likely to impress her.',
   '6a. Our team ___ in getting through to the finals, but we didn’t ___ to retain the trophy.',
   '6b. Our team ___ in getting through to the finals, but we didn’t ___ to retain the trophy.'
  ],'Review SB p. 12. Hay dos huecos en las oraciones 1 y 3–6. Completa cada campo marcado 1a/1b, 3a/3b, etc., de izquierda a derecha. La oración se repite para conservar el contexto.');
})();
