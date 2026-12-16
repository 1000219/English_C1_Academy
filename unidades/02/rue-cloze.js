"use strict";
/* Student's Book / Workbook p.16-17. Enunciados textuales proporcionados por el usuario como PDFs. No se anticipan soluciones. */
(()=>{
 const tasks=UNIT2_DATA.tasks;
 const p1=tasks.find(t=>t.id==='u2-wb-19-cloze-rue-part-1');
 if(p1){p1.layout='wb-choice-inline';p1.title='Reading and Use of English Part 1 · Nostalgia · multiple-choice cloze';p1.instructions='Lee el texto original del Workbook y selecciona una de las cuatro opciones para cada hueco (1–8). Puedes corregir solo los huecos contestados.';
 p1.inlineText=`Nostalgia is the feeling that things were better in the past. It's what makes us look back at our childhood and teenage years as “the best years of our lives”, while conveniently forgetting all the bad stuff that [[1]] on in those days. It makes us listen endlessly to the music from our [[2]] and re-watch old movies and TV shows. Nostalgia is behind the [[3]] irrational revival of vinyl LPs and even cassettes – technologies that really ought to have been consigned to the dustbin of history.

In the 17th century, nostalgia was [[4]] an illness, inflicting soldiers and others who spent extended periods away from home. As late as the 19th century, doctors believed nostalgia [[5]] from a so-called “pathological bone”, even though they were unable to locate such a bone anywhere in the human body.

Nowadays, we have a better understanding of nostalgia, which is no longer [[6]] as an infliction to be cured. In fact, it may even be good for you, in that it can make you more optimistic, inspired and creative, and it increases the desire to try new things. As long as we don't allow our memories of the past to [[7]] our view of the present, a few nostalgic reminiscences from time to time can do us a [[8]] of good.`;}
 const p2=tasks.find(t=>t.id==='u2-wb-20-cloze-rue-part-2');
 if(p2){p2.layout='inline-original-text';p2.inlineTitle='What was life like before luggage had wheels? · Open cloze';p2.title='Reading and Use of English Part 2 · Wheeled luggage · open cloze';p2.instructions='Escribe una palabra en cada hueco de la lectura, sin banco de soluciones. Puedes comprobar parcialmente las respuestas.';
 p2.inlineText=`Like many men of his generation, my father would always carry our cardboard suitcase on his left shoulder. I never managed that technique, arguing that the suitcase's handles were there to be used, though the real reason may have been that I simply wasn't strong (1) _____.

Wheeled contraptions for carrying suitcases existed in the 1960s, but it wasn't (2) _____ 1970 that Bernard D Sadow had his eureka moment. Struggling (3) _____ two heavy suitcases on his way home from a family holiday, he noticed an airport worker effortlessly moving heavy machinery on wheels. (4) _____ his return, he mounted four wheels on a big suitcase, with a pulling strap attached at the front.

Still, rolling luggage was slow (5) _____ catch on. Sadow's suitcase was rather clumsy and was eventually overwhelmed by the two-wheeler Rollaboard, devised in 1987. The sight of cabin staff marching them through airports established the Rollaboard as the suitcase that professionals used. As their popularity grew, far (6) _____ women began to travel alone on business trips.

Perhaps rolling luggage hasn't been an unalloyed good. It encourages people to take more than they need – more than they could ever (7) _____ carried in the unwheeled age. But outside the cheap flight, (8) _____ other modern development has made travel easier.`;}
})();
