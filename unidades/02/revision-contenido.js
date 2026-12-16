'use strict';
/* Correcciones contrastadas con SB Unit 2 pp. 20, 23, 25, 27 y 28 y su answer key pp. 255–257.
   Conservan los ID de tarea y las claves de progreso. Las tareas abiertas siguen siendo docentes. */
(()=>{
const tasks=UNIT2_DATA.tasks;
const set=(id,props)=>{const t=tasks.find(x=>x.id===id);if(!t)throw Error('V4.23: tarea ausente '+id);Object.assign(t,props);t.fidelity423=true;};
const mc=(prompt,options,correct,explanation='')=>({prompt,options,answer:correct,explanation});

set('u2-sb-27-past-2',{
 kind:'choices',layout:'multiple-answers',
 title:'Further ways of talking about the past · alternativas válidas',
 instructions:'Elige todas las alternativas correctas (puede haber una, dos o tres), tal y como pide SB p. 20, ejercicio 2. Las opciones se muestran en el orden del libro; hay que marcar todas las válidas para acertar.',
 qs:[
 mc('When I was thirteen, I … the words to all their songs.', ['used to know','would know','knew'],'A,C','Would no expresa un estado habitual con know.'),
 mc('It’s years since … a skateboard. I’m not sure if I could do it now.', ["I’ve ridden","I haven’t ridden","I rode"],'A,C','I haven’t ridden expresa otro significado e introduce doble negación temporal.'),
 mc('I’d like to … more before settling into a full-time job.', ['have travelled','have liked to travel','have liked to have travelled'],'A,B,C','Las tres formas son aceptadas por el solucionario.'),
 mc('I remember that concert. It was the first time … the band play live.', ["I’ve seen","I’d seen","I was seeing"],'B','Con it was the first time se emplea past perfect.'),
 mc('I’d rather my parents … me go to piano lessons when I was little.', ["didn’t make","wouldn’t have made","hadn’t made"],'C','La preferencia contrafactual sobre el pasado lleva past perfect.'),
 mc('She was … in her mother’s business, but decided instead to continue her studies.', ['going to work','thinking to work','to have worked'],'A,C','Thinking to work no es correcta; thinking of/about working sí.'),
 mc('… it once, he was happy to give another presentation.', ["After he’d done","Having done","Being done"],'A,B','La pasiva Being done es incorrecta en este contexto.'),
 mc('It hasn’t rained once since …', ["I’ve been here","I got here","my arrival"],'A,B,C','Las tres construcciones son posibles con since.')
 ]
});

const verbPairData=[
 ['The story ____ with hero Vikesh fighting his arch-rival, Ajay. What ____ is a series of flashbacks that reveal the reason for their mutual hatred.','opens; follows'],
 ['It was interesting to ____ more about Aisha’s motives. As the story unfolds, you begin to ____ why she regarded everyone as a threat.',['discover; appreciate','appreciate; discover']],
 ['Unfortunately, the film ____ too heavily on special effects rather than character development, so I would probably ____ viewers to give it a miss.','relies; advise'],
 ['____ through the eyes of a young soldier named Jamie, the story is ____ during the civil war.','Told; set'],
 ['Tom’s attempt at an Australian accent was laughable. It would have been far better to ____ a genuine Australian actor to ____ on the lead role.','hire; take'],
 ['The show is definitely worth ____ for the acting alone. Like most viewers, you will probably ____ yourself binge watching the whole series.','watching; find'],
 ['It is possible to ____ a deeper understanding of what it was like to ____ prejudice in those times.','gain; face'],
 ['It is hard to ____ the holes in the plot; if the writers had ____ more thought to story development, perhaps viewers would have been more convinced.','overlook; given']
];
set('u2-sb-32-writing-8',{
 kind:'fields',title:'Review language · 8 parejas de frases completas',
 instructions:'Completa los dos huecos de cada una de las ocho parejas de frases. Utiliza el verbo del banco en la forma correcta. Cada espacio se responde dentro de la oración y se corrige según el solucionario del SB.',
 wordBank:['advise','appreciate','discover','face','find','follow','gain','give','hire','open','overlook','rely','set','take','tell','watch'],
 qs:verbPairData.map(([prompt,answer])=>({prompt,answer}))
});

const sameDifferent=[
 ['adjust to university life / adapt to university life','Similar','Ambos aluden a acostumbrarse a una situación mediante cambios en el comportamiento o las ideas.'],
 ['adjust a piece of clothing / alter a piece of clothing','Different','Adjust es recolocar; alter es modificar la prenda, a menudo para que siente mejor.'],
 ['convert the whole top floor into a studio flat / transform our old garage into a lovely studio flat','Different','Convert indica cambio de uso; transform destaca una transformación importante o mejora.'],
 ['change your ways / modify your behaviour','Similar','Ambos suponen cambiar el comportamiento, aunque modify suele implicar cambios menores.'],
 ['change your ways / change your tune','Different','Change your tune es cambiar de opinión o actitud según las circunstancias; change your ways es cambiar la conducta.'],
 ['vary the menu / adapt the menu','Different','Vary es cambiar frecuentemente; adapt es ajustar a necesidades concretas.'],
 ['change sides / switch sides','Similar','Ambos pueden expresar pasar a apoyar al bando contrario.'],
 ['switch to the euro / convert into euros','Different','Switch to es adoptar una moneda; convert into es cambiar una cantidad de dinero.']
];
set('u2-sb-34-review-vocabulary-1',{
 kind:'choices',title:'Review · Comparing eight pairs of verbs',
 instructions:'Lee las ocho parejas completas del SB p. 27 y decide si los significados son similares o diferentes. Tras corregir se explica el matiz; esas explicaciones son parte del aprendizaje.',
 qs:sameDifferent.map(([prompt,answer,explanation])=>({prompt,answer,options:['Similar','Different'],explanation}))
});

const pastCompound=[
 ['It was the first time I ____ ____ abroad.', ['had; been','had; gone','had; travelled','had; worked','had; lived']],
 ['____ ____ his ambition, he promised to spend more time with his family in the future.', ['Having; achieved','Having; fulfilled','Having; realised']],
 ['Since I’ve known him, he ____ ____ that suit only twice.','has; worn'],
 ['He was to ____ ____ in the final, but he was injured in a league match.','have; played'],
 ['It has been two years since I ____ last ____ out to dinner by my partner.','was; taken'],
 ['When we were little, my dad ____ often ____ us a story at bedtime.', ['would; read','would; tell']],
 ['I’d like to ____ ____ a second chance, but it wasn’t possible.', ['have; been given','have; been granted']],
 ['I wasn’t allowed to see the film, but they ____ ____ me read the book.','did; let']
];
set('u2-sb-34-review-language-focus',{
 kind:'fields',title:'Review · Talking about the past · ocho construcciones',
 instructions:'Escribe el auxiliar del recuadro en el primer hueco y el verbo adecuado en el segundo. La primera forma del libro es el ejemplo (were leaving); los 8 ítems se corrigen según la clave del SB. Cada auxiliar se usa una vez.',
 wordBank:['did','has','had','have','have been','having','was','were','would'],
 qs:pastCompound.map(([prompt,answer])=>({prompt,answer}))
});

const sounds=[['A','/tʃ/'],['B','/dʒ/'],['C','/ʃ/'],['D','/ʒ/']];
const pronunciation=(word,letters)=>({prompt:word,options:sounds.map(x=>x[1]),answer:letters,explanation:'Selecciona las categorías fonéticas pertinentes. Si hay dos sonidos en la palabra, selecciona ambos.'});
const mapSound=(arr)=>arr.map(([word,letters])=>pronunciation(word,letters));
set('u2-sb-35-review-pronunciation-4',{
 kind:'choices',layout:'multiple-answers',title:'Pronunciation 4 · Clasificación de sonidos (12 palabras)',
 instructions:'Clasifica las doce palabras que aparecen en las frases del ejercicio 2. Algunas pertenecen a dos columnas. La clave de referencia es el SB p. 28; escucha Track 2.3 antes de corregir, si ya has añadido tu MP3.',
 qs:mapSound([['detached','A'],['range','B'],['usually','D'],['suggestions','A,B'],['decisions','D'],['research','A'],['knowledge','B'],['socialise','C'],['pleasure','D'],['shopping','C'],['issues','C'],['change','A,B']])
});
set('u2-sb-35-review-pronunciation-6',{
 kind:'choices',layout:'multiple-answers',title:'Pronunciation 6 · Doce palabras adicionales',
 instructions:'Coloca las doce palabras del ejercicio 6 en su columna fonética. Algunas contienen más de uno de los sonidos objetivo. Selecciona todas las columnas que correspondan a cada palabra.',
 qs:mapSound([['challenge','A'],['cheeky','A'],['generous','B'],['impartial','C'],['major','B'],['occasionally','D'],['patience','C'],['population','C'],['pushchair','A,C'],['Russian','C'],['social','C'],['special','C']])
});

// Cuestionario de 11 huecos: se conserva en la web el texto continuo del SB Review p. 28.
set('u2-sb-35-review-pronunciation-2',{
 layout:'inline-original-text',inlineTitle:'Generations and buying habits · SB p. 28',
 inlineText:`Most Baby boomers are detached from social media. People in this age (1) ____ are (2) ____ very careful with money.
Generation X consumers are more open to (3) ____ from online sources and will make buying (4) ____ only after doing some (5) ____.
Millennials get most of their (6) ____ about products from social media. They will (7) ____ with friends in a particular coffee bar because that is the place to be seen, not because the coffee there gives them more (8) ____ than elsewhere.
Gen Zs are completely at ease with online (9) ____. They are very aware of environmental (10) ____ such as climate (11) ____ and are influenced by good causes in marketing campaigns.`,
 wordBank:['change','decisions','detached (ejemplo)','issues','knowledge','pleasure','range','research','shopping','socialise','suggestions','usually'],
 instructions:'Completa los once huecos directamente en las cuatro descripciones de generaciones. El ejemplo detached ya está resuelto, como en el libro. Después puedes utilizar Track 2.3 para revisar pronunciación.'
});
set('u2-wb-20-listen2-listening-part-2',{
 layout:'inline-original-text',inlineTitle:'How photography has changed · WB p. 17',
 inlineText:`In the 1850s, “wet collodion” photography showed (1) ____ for the first time.
“Pictorialist” photographers manipulated images, for example by giving them (2) ____.
In the 1920s, photographs of California’s (3) ____ became world-famous.
At the same time, photography was used to reject (4) ____ in Europe.
Between the two World Wars, the work of “humanist” photographers appeared in (5) ____.
In the 1960s, photographers wanted people to have a strong (6) ____ when they saw their photos.
The (7) ____ of photographs changed dramatically around the year 2000.
Nowadays, (8) ____ is nearly always accompanied by photography of some kind.`,
 instructions:'Escucha el Workbook Track 2 y rellena en pantalla las ocho frases originales. Se utiliza el MP3 local cuando está disponible; puedes consultar la transcripción bilingüe después de intentarlo.'
});
// Esta palabra aparece clasificada entre las negativas en el solucionario del SB.
set('u2-sb-32-writing-7', {qs:UNIT2_DATA.tasks.find(t=>t.id==='u2-sb-32-writing-7').qs.map(q=>q.prompt==='sentimental'?{...q,answer:'-'}:q)});
// El sustantivo challenge también contiene /dʒ/ al final; admitimos ambas selecciones.
set('u2-sb-35-review-pronunciation-6',{
 qs:UNIT2_DATA.tasks.find(t=>t.id==='u2-sb-35-review-pronunciation-6').qs.map(q=>q.prompt==='challenge'?{...q,answer:['A','A,B']}:q)
});

set('u2-sb-35-review-pronunciation-7',{
 kind:'open',title:'Pronunciation 7 · Cinco trabalenguas originales',
 instructions:'Practica los cinco trabalenguas del SB p. 28. Lee en voz alta usando tu audio de referencia si lo tienes; anota una observación sobre la pronunciación de cada frase.',
 qs:[
 'Which shirt should Churchill wear and should he change his shoes?',
 'Shaun pushed his cheeky children in their special pushchair.',
 'The judge is occasionally generous, and she’s generally impartial and just.',
 'The ageing population is a major social challenge.',
 'Our Russian teacher Sasha shows no patience and she shouts.'
 ].map(prompt=>({prompt}))
});
set('u2-sb-30-formal-5',{
 kind:'open',title:'Nouns in formal English · seis situaciones para hablar',
 instructions:'Habla de las seis situaciones del ejercicio 5, empleando la nominalización correspondiente y aportando un ejemplo personal. Es una actividad de producción libre: revisión docente.',
 qs:[
 'A time when you expressed your dissatisfaction with a service or product.',
 'A time when you had to conceal your disappointment about a gift you received.',
 'A time when your failure to recognise someone or remember their name caused embarrassment.',
 'A time when you should have taken more responsibility for something.',
 'A time when you noticed a big improvement in your English.',
 'A time when you started gaining independence.'
 ].map(prompt=>({prompt}))
});
set('u2-sb-29-changes-1',{
 kind:'open',title:'Change + noun · nueve collocations',
 instructions:'Para cada expresión del SB p. 22, escribe una circunstancia en la que realizarías ese cambio. Practica speaking después y compara con el ejemplo del libro.',
 qs:['your doctor','gear','your name','places','sides','the subject','your tune','a tyre','your ways'].map(w=>({prompt:`When or why might you change ${w}?`}))
});

// SB p.22, ejercicio 2: cuatro oraciones y los cuatro GRUPOS de adjetivos completos.
const changeGroups=['economic / political / social','dramatic / sudden / considerable','pleasant / refreshing / welcome','far-reaching / significant / sweeping'];
set('u2-sb-29-changes-2',{
 kind:'choices',title:'Adjective + change · four complete sentences',
 instructions:'Selecciona en cada una de las cuatro frases el grupo de tres adjetivos a–d cuyos miembros pueden acompañar change. Todos los adjetivos del grupo deben servir; SB p. 22.',
 qs:[
 ['It made a/an ____ change to see Alex in a suit. He looked very smart for once.',2],
 ['The government has announced plans to make ____ changes to the tax system next year.',3],
 ['The pace of ____ change has been rather slow in this country recently.',0],
 ['The lottery win brought about a/an ____ change in her circumstances, which she is finding it difficult to cope with.',1]
 ].map(([prompt,i])=>({prompt,options:changeGroups,answer:changeGroups[i]}))
});
// Workbook p.14, Nouns in formal English: el artículo entero con los 12 huecos y sus raíces.
set('u2-wb-17-formal-nouns-in-formal-english-1',{
 layout:'inline-original-text',inlineTitle:'The Modern Age · Nouns in formal English (WB p. 14)',
 inlineText:`Among the wide array of trends that are associated with the processes of (1) ____ (modern) and economic development, one in particular stands out: the rapid (2) ____ (age) of the population. In the days before widespread (3) ____ (provide) of pensions, the only guarantee of having a decent (4) ____ (retire) was to have plenty of grown-up children to look after you.
At the same time, infant (5) ____ (mortal) rates in the days before mass (6) ____ (immune) programmes and modern (7) ____ (hygienic) standards were considerably higher than today, so parents typically had as many children as possible. In the modern world, however, children are no longer a means of (8) ____ (survive) but rather a matter of (9) ____ (choose), leading to a sharp (10) ____ (reduce) in the number of births.
Simultaneously, dramatic (11) ____ (improve) in healthcare have caused the average (12) ____ (long) of one’s lifespan to increase, with the result that over-64s will soon outnumber under-18s in many parts of the world.`,
 instructions:'Lee The Modern Age completo y escribe la forma nominal de cada palabra base exactamente dentro de su contexto. Se aceptan las variantes de ortografía que figuran en la clave.'
});
set('u2-wb-18-changes-collocations',{
 wordBank:['dramatic','gear','places','refreshing','sides','social','subject','sweeping','tune','ways']
});
set('u2-wb-22-writing-5',{
 wordBank:['cockroaches','grudge','guilt','hard','massive','message','perfectly','progress','surrounding','warm']
});
})();
