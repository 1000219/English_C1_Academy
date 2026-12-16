"use strict";
/* Unit 1: original SB/WB task fidelity upgrade · supplied books. */
(() => {
const find=id=>COURSE_DATA.tasks.find(t=>t.id===id);
const a=find('sb-220-2');
if(a&&a.qs.length===7){
 const texts=[
  '1. It’s not my scarf – I think it might / could / can be Graham’s.',
  '2. It might / may / could not be warm enough to eat outside tonight, but we’ll keep our fingers crossed.',
  '3. He’s so lazy – he might / may / could at least offer to do the washing up!',
  '4. I know you didn’t want to come, but you might / may / could as well try and enjoy yourself now that you’re here.',
  '5. Don’t run across the road like that again – you might / may / could have been run over!',
  '6. It was a tough walk, but we could / were able to / managed to reach the end before it got dark.',
  '7. Police are now saying that the fire might / may / could not have been started deliberately, although they have refused to rule out the possibility of arson entirely.'
 ];
 a.qs.forEach((q,i)=>q.prompt=texts[i]);a.instructions='In 1–7, one of the three alternatives is incorrect. Cross it out. Elige la alternativa incorrecta directamente dentro de cada frase completa.';
}
const b=find('wb-11-3');if(b)b.instructions='Reading and Use of English Part 3 · The Price of Success (WB p. 8). Escribe el derivado de JEALOUS, ABLE, PURSUE, CHILD, PLEASE, RELENT, EXHAUST y ENVY directamente en los ocho huecos del texto.';
const m=find('sb-19-Review-modals');if(m)m.instructions='Complete the sentences with a modal form and another word from the box. Los once huecos aparecen en las seis oraciones originales (SB p. 12).';
})();
