/* UNIT 1 fidelity pass 2026-10-17.
   Text compared with the user-provided Ready for C1 Advanced 4th ed. SB/WB PDFs.
   Existing answer keys are unchanged unless the interface converts an open question
   to a self-checkable item with a clear textbook-based answer.
*/
(function(){
 const find=id=>COURSE_DATA.tasks.find(x=>x.id===id);
 const prompts=(id,items)=>{const t=find(id);if(!t||t.qs.length!==items.length)throw new Error('Source fidelity: '+id+' question count mismatch');items.forEach((q,i)=>t.qs[i].prompt=q);t.sourceChecked='SB/WB Unit 1 PDF · literal question/context checked';};
 const context=(id,title,text,tip)=>{const t=find(id);if(!t)throw new Error('Missing '+id);t.contextSource={title,text,tip:tip||'Este es el texto original. Léelo antes de contestar los huecos.'};};
 prompts('sb-10-1',[
  '1. The film was an overnight ___, despite its low budget.',
  '2. I have a burning ___ to travel to Australia.',
  '3. When pupils tire of studying, a system of rewards can help increase student ___.',
  '4. Sadly, my attempts to learn Japanese met with complete ___.',
  '5. The government faces the formidable ___ of reducing unemployment.',
  '6. He leaves nothing to ___ and plans everything before a trip.'
 ]);
 prompts('wb-10-Verb-+-noun',[
  '1. The organisers said I could use their computer for my presentation, but I decided to ___ nothing to chance and took my laptop just in case.',
  '2. At first, we thought you wouldn’t cope with all your new responsibilities, but we’re delighted with the way you’ve ___ to the challenge.',
  '3. Helen decided to enter the race, even though she didn’t ___ a chance of winning.',
  '4. At one point, I was tempted to close my business because of all the formidable challenges I ___, but somehow I made it through.',
  '5. I’ve fulfilled most of my ambitions, but there’s one that I’ll probably never ___: to become an internet influencer.',
  '6. Bryan’s attempts at humour were ___ with complete failure – he just came across as rude.',
  '7. When I was a singer, I ___ limited success for a few years, but it didn’t last long.',
  '8. The problem with most entrepreneurs is not that they ___ motivation, but rather that they don’t know how to turn that motivation into concrete results.',
  '9. I’d always dreamt of living abroad, so when I was offered an opportunity to work in our global HQ, I ___ at the chance.'
 ]);
 find('wb-10-Verb-+-noun').instructions='Complete each sentence with the correct form of a verb from the original box: enjoy · face · jump · lack · leave · meet · realise · rise · stand. Write the required form, not necessarily the infinitive.';
 context('wb-10-Adjective-+-noun','Grace Under Fire · Workbook p. 7',[
  'Grace Spellacy always enjoyed cooking, but it wasn’t enough just to cook for her friends and family. Since early childhood, she’d always had a (1) ___ ambition to open her own restaurant one day. Of course, Grace realised that she couldn’t simply open a restaurant and expect to be (2) ___ success, but on the other hand, she thought she stood a (3) ___ chance of success.',
  'Grace certainly never imagined all the (4) ___ challenges she would face, especially staff management and marketing. The problem was that her (5) ___ motivation had always been to cook great food rather than to make money – and, as a result, her first restaurant was an extremely (6) ___ failure.',
  'For a while, it looked as if Grace would never fulfil her (7) ___ ambition, but then she was given a (8) ___ chance when a group of investors offered to go into business with her. Fortunately, they knew a lot more about management and marketing, allowing Grace to focus on the food. Second time round, Grace’s Place has been a (9) ___ success.'
 ],'Texto del ejercicio WB p. 7. Las alternativas aparecen debajo y no se adelantan las respuestas.');
 prompts('wb-10-Adjective-+-noun',[
  '1. …she’d always had a ___ ambition to open her own restaurant one day.',
  '2. …expect to be ___ success…',
  '3. …she stood a ___ chance of success.',
  '4. …all the ___ challenges she would face…',
  '5. …her ___ motivation had always been to cook great food…',
  '6. …her first restaurant was an extremely ___ failure.',
  '7. …fulfil her ___ ambition…',
  '8. …she was given a ___ chance…',
  '9. …Grace’s Place has been a ___ success.'
 ]);
 prompts('wb-9-Adverbs-of-degree',[
  '1. Her behaviour was ___ disgraceful. / By the time I arrived, I was ___ exhausted.',
  '2. As a child, she was ___ gifted. / You’ll only succeed if you’re ___ motivated.',
  '3. I’m afraid we’re ___ booked on those dates. / All our consultants are ___ qualified.',
  '4. This service is ___ free of charge to our existing customers. / I’m not ___ sure what to do next.',
  '5. Don’t worry. It’s ___ normal to be nervous. / Stop telling me what to do! I’m ___ capable of making my own decisions.',
  '6. I ___ resented my colleague for landing the promotion that I wanted. / I was ___ disappointed by my results.',
  '7. He’s always been ___ ambitious – he won’t let anything stand in his way. / They are all ___ loyal to their old boss.',
  '8. Tom is ___ angry with Maria. / Winning a gold medal at her age is ___ remarkable.',
  '9. That kind of behaviour at work is ___ unacceptable. / The mayor wasn’t ___ to blame for the crisis.'
 ]);
 find('wb-9-Adverbs-of-degree').instructions='Workbook p. 6: escribe UN MISMO adverbio en los dos huecos de cada pareja. Banco original: bitterly · entirely · fiercely · fully · highly · perfectly · quite · utterly · wholly.';
 prompts('wb-11-2',[
  '1. We made limited progress because Rebecca wasn’t willing to cooperate. [DUE] ___ cooperate, we hardly made any progress.',
  '2. Richard said he wasn’t pleased with the way we had performed. [EXPRESSED] Richard ___ with the way we had performed.',
  '3. I don’t see how my age is relevant to whether I’m suitable for the job or not. [FAIL] I ___ my age to my suitability for the job.',
  '4. Annoyingly, Fiona tends to underestimate how much work I do for her. [AN] Fiona ___ to underestimate how much work I do for her.',
  '5. It wasn’t convenient to have to go by bus, but I became accustomed to it eventually. [USED] It took me a long time to ___ of having to go by bus.'
 ]);
 find('wb-11-2').instructions='Workbook p. 8, ejercicio 2. Completa la segunda oración con entre tres y seis palabras, incluida la palabra en MAYÚSCULAS; no alteres la palabra proporcionada.';
 context('wb-11-3','The Price of Success · Workbook p. 8',[
  'When you witness the incredible (0) ACHIEVEMENTS of young athletes, it’s tempting to feel a pang of (1) ___ at their success – and their sheer luck in having been born with such amazing talents and (2) ___.',
  'However, it’s important to realise that this success is the result of years of continuous efforts in (3) ___ of their goals. For many athletes, the price of success has been the sacrifice of anything resembling a normal (4) ___, such as time spent playing games for fun, hanging out with friends or simply relaxing for (5) ___.',
  'Instead, they are likely to have spent every waking hour training (6) ___ for their big moment. They have probably endured years of dieting, injuries and mental and physical (7) ___, all for the remote chance of representing their country and even winning a medal.',
  'So next time you feel jealous of a “lucky” athlete competing for glory, remember that he or she might be feeling just as (8) ___ of you and the “normal” life you have lived.'
 ],'Raíces del libro por orden: JEALOUS · ABLE · PURSUE · CHILD · PLEASE · RELENT · EXHAUST · ENVY.');
 context('sb-20-Review-word-formation','Rewarding Children · Student’s Book p. 13',[
  'Cash rewards are a common form of (0) MOTIVATION used by parents with high (1) ___ to encourage their children to work hard at exam time. Some youngsters receive (2) ___ of as much as £100 for each A grade they obtain.',
  'But should such “bribes” be based on exam (3) ___ or should they, as many parents and teachers feel, be offered in (4) ___ of a child’s effort, regardless of results? The latter approach would solve the problem of how parents reward children with different levels of (5) ___; imagine, for example, a family with one child who is academically gifted and another who has learning (6) ___.',
  'The dangers of result-related incentives for the second child are clear; with little hope of obtaining the higher grades, the withholding of promised financial rewards would only compound the child’s feeling of (7) ___. However, some leading educational psychologists believe that parents should rely on their own (8) ___ in such matters. They maintain that if parents know that money will motivate their child, then they should not be condemned for operating a system of cash pay-outs.'
 ],'Raíces impresas: EXPECT · PAY · PERFORM · RECOGNISE · ABLE · DIFFICULT · FAIL · JUDGE.');
 const a=find('wb-14-4');a.qs.forEach((q,i)=>q.prompt=`${i+1}. Look at the underlined sentence (${i+1}) in the essay and the alternative below. Is the alternative more formal and therefore preferable?`);
 a.instructions='WB p. 11, ejercicio 4: lee primero el ensayo original completo de la página 10 y compara las cinco frases numeradas con las alternativas impresas. Selecciona la MÁS FORMAL en cada caso.';
 // An open-text textbook question has exactly two objectively teachable contrasts.
 const quite=find('sb-15-4');quite.kind='choices';quite.instructions='El ejercicio original pregunta qué significa quite en estas dos oraciones. Elige su significado contextual; las alternativas son una ayuda interactiva añadida por la academia.';
 quite.qs=[
  {prompt:'1. His test results were quite good. ¿Qué significa aquí quite?',options:['fairly / rather (bastante)','completely (completamente)'],answer:'fairly / rather (bastante)',why:'Good es gradable; quite good suele significar fairly good en inglés británico.'},
  {prompt:'2. His test results were quite fantastic. ¿Qué significa aquí quite?',options:['fairly / rather (bastante)','completely (completamente)'],answer:'completely (completamente)',why:'Fantastic es un adjetivo extremo: quite fantastic se interpreta como absolutely fantastic.'}
 ];
 const referenceIds=['sb-21-Pronunciation-2','sb-21-Pronunciation-5'];
 referenceIds.forEach((id,i)=>{const t=find(id);t.title='Listen to original SB audio '+(i?'1.3':'1.2');t.instructions='Escucha la pista original del Student’s Book desde la subcarpeta Ready_for_C1_Advanced_4ed_SB_Audio. No se corrige automáticamente la pronunciación; escucha y practica.';});
 find('sb-14-1').instructions='Listening SB 1.1: escucha tres extractos y responde las seis preguntas originales A–C. El reproductor busca automáticamente RfC1A_SB_Track 1.1.mp3 en la carpeta multimedia compartida.';
})();
