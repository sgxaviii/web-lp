// Traducció del contingut que ve de Sanity (equips, esdeveniments, àlbums…), que al Studio només s'escriu en català.
// (Els textos fixos de cada pàgina no són aquí: són al mateix component, { ca, es, en }[idioma].)
//
// - tradueix(): frases i descripcions de la llista FRASES (mateix text en català → traducció) i textos amb un
//   format conegut: horaris, dates, preus, temporades i descripcions d'àlbums.
// - nomEquip(): noms i categories d'equip, paraula per paraula («Sènior A Masculí» → «Sénior A Masculino»), de
//   manera que els equips nous de cada temporada surten traduïts sense tocar res.
// - llistaNoms(): «Naia i Nora» → «Naia y Nora».
//
// Si un text no té traducció, surt en català. Per això, quan es canvia al Studio una descripció de la llista,
// cal posar-hi també el text nou en català i les seves traduccions. Els noms propis (clubs rivals, adreces de
// les pistes, persones) no es tradueixen.
import { IDIOMA_PER_DEFECTE, type Idioma } from "./index";

type Traduit = Exclude<Idioma, "ca">;
type Frase = { ca: string; es: string; en: string };

const FRASES: Frase[] = [
  // Descripcions dels equips
  {
    ca: "El Sènior Masculí A és el màxim exponent competitiu de l'AEB La Palma. Competint actualment a C.C. Segona Categoria Masculina, l'equip representa el nivell més alt del club i la referència per a totes les categories de formació.\n\nAmb un bloc solidificat, ambiciós i compromès, el gran objectiu de la temporada és lluitar a la part alta de la classificació, guanyar la lliga i aconseguir l'ascens de categoria. Cada entrenament i cada partit es viuen amb la màxima exigència per portar el nom de La Palma al capdamunt.\n\nUs esperem a tots els socis, familiars i aficionats al poliesportiu els diumenges per la tarda per empènyer l'equip des de la grada. El vostre caliu i suport seran clau per convertir la nostra pista en un fortí i assolir junts tots els reptes!",
    es: "El Sénior Masculino A es el máximo exponente competitivo del AEB La Palma. El equipo compite actualmente en la C.C. Segunda Categoría Masculina y representa el nivel más alto del club y la referencia para todas las categorías de formación.\n\nCon un bloque consolidado, ambicioso y comprometido, el gran objetivo de la temporada es luchar en la parte alta de la clasificación, ganar la liga y conseguir el ascenso de categoría. Cada entrenamiento y cada partido se viven con la máxima exigencia para llevar el nombre de La Palma a lo más alto.\n\nOs esperamos a todos los socios, familiares y aficionados en el polideportivo los domingos por la tarde para empujar al equipo desde la grada. ¡Vuestro calor y apoyo serán clave para convertir nuestra pista en un fortín y superar juntos todos los retos!",
    en: "Senior Men A is AEB La Palma's top competitive team. Currently playing in the C.C. Second Division Men, the team represents the highest level at the club and is the benchmark for all our youth teams.\n\nWith a settled, ambitious and committed squad, the big goal for the season is to fight at the top of the table, win the league and earn promotion. Every practice and every game is approached with the highest standards to take the name of La Palma to the very top.\n\nWe look forward to seeing all members, families and fans at the sports hall on Sunday afternoons to cheer the team on from the stands. Your warmth and support will be key to turning our court into a fortress and taking on every challenge together!",
  },
  {
    ca: "El Sènior B és un equip clau per a la transició dels nostres joves cap a les categories absolutes. Combinem jugadors de gran recorregut al club amb joves promeses que sumen minuts i experiència en una competició exigent.\n\nEl nostre objectiu principal aquesta temporada és consolidar el bloc humà, mantenir la categoria amb solvència i practicar un joc dinàmic basat en una defensa sòlida i contraatacs ràpids.",
    es: "El Sénior B es un equipo clave para la transición de nuestros jóvenes hacia las categorías absolutas. Combinamos jugadores de larga trayectoria en el club con jóvenes promesas que suman minutos y experiencia en una competición exigente.\n\nNuestro objetivo principal esta temporada es consolidar el bloque humano, mantener la categoría con solvencia y practicar un juego dinámico basado en una defensa sólida y contraataques rápidos.",
    en: "Senior B is a key team in our young players' transition to senior basketball. We combine players with a long history at the club with promising youngsters who are gaining minutes and experience in a demanding competition.\n\nOur main goal this season is to strengthen the group, comfortably keep our place in the division and play a dynamic game based on solid defence and fast breaks.",
  },
  {
    ca: "L'equip Sots 25 manté viua la flama de la competició per a aquells jugadors que, per estudis o feina, busquen un grup compromès però compatible amb el seu dia a dia. Amb una química d'equip excel·lent dins i fora de la pista, aquest conjunt destaca pel seu caràcter competitiu i el bon ambient.\n\nSi vols veure bàsquet intens, passió i un ritme de joc elèctric, no et pots perdre els seus partits de dissabte a la tarda!",
    es: "El equipo Sub-25 mantiene viva la llama de la competición para aquellos jugadores que, por estudios o trabajo, buscan un grupo comprometido pero compatible con su día a día. Con una química de equipo excelente dentro y fuera de la pista, este conjunto destaca por su carácter competitivo y su buen ambiente.\n\nSi quieres ver baloncesto intenso, pasión y un ritmo de juego eléctrico, ¡no te puedes perder sus partidos de los sábados por la tarde!",
    en: "The Under-25 team keeps the competitive flame alive for players who, because of studies or work, are looking for a group that is committed but fits in with their daily lives. With excellent team chemistry on and off the court, this side stands out for its competitive character and great atmosphere.\n\nIf you want to see intense basketball, passion and an electric pace, don't miss their Saturday afternoon games!",
  },
  {
    ca: "El Mini Blau representa un pas més en l'etapa de formació de l'AEB La Palma. Un any més grans que els seus companys del Premini Groc, aquests jugadors i jugadores continuen consolidant la seva evolució esportiva dins del club, fent el salt cap a un joc més dinàmic i estructurat.\n\nEn aquesta etapa Mini, el focus se centra a perfeccionar la tècnica individual, entendre millor la tàctica col·lectiva i reforçar el compromís i el treball en equip, tot sense perdre mai l'alegria i la diversió per jugar a bàsquet.\n\nUs convidem a tots els pares, mares i aficionats a omplir el poliesportiu els dissabtes pel matí per gaudir de la seva evolució i donar-los tot l'ànim des de la grada. L'empenta de l'afició és clau perquè continuïn creixent partit a partit!",
    es: "El Mini Azul representa un paso más en la etapa de formación del AEB La Palma. Un año mayores que sus compañeros del Premini Amarillo, estos jugadores y jugadoras siguen consolidando su evolución deportiva dentro del club y dan el salto a un juego más dinámico y estructurado.\n\nEn esta etapa Mini, el foco se centra en perfeccionar la técnica individual, entender mejor la táctica colectiva y reforzar el compromiso y el trabajo en equipo, todo ello sin perder nunca la alegría y la diversión de jugar a baloncesto.\n\nOs invitamos a todos los padres, madres y aficionados a llenar el polideportivo los sábados por la mañana para disfrutar de su evolución y darles todo el ánimo desde la grada. ¡El empuje de la afición es clave para que sigan creciendo partido a partido!",
    en: "Mini Blue is the next step in AEB La Palma's youth development. A year older than their Premini Yellow teammates, these players continue to build on their progress at the club, making the jump to a more dynamic and structured game.\n\nAt the Mini stage, the focus is on refining individual technique, understanding team tactics better and strengthening commitment and teamwork, without ever losing the joy and fun of playing basketball.\n\nWe invite all parents and fans to fill the sports hall on Saturday mornings to enjoy their progress and cheer them on from the stands. The fans' support is key to helping them keep growing game after game!",
  },
  {
    ca: "El Premini Groc és un dels equips de formació de l'AEB La Palma. Format per nens i nenes que estan fent els seus primers passos al club, aquest equip mixt representa la base del nostre projecte: l'entusiasme per aprendre, el treball en equip i la passió per començar a gaudir de la cistella.\n\nMés enllà dels resultats, en aquesta etapa l'objectiu principal és que es diverteixin, adquireixin els conceptes bàsics del joc i creixin com a esportistes i companys dins i fora de la pista.\n\nUs animem a tots els pares, mares, familiars i aficionats a venir a donar-los suport els dissabtes pel matí al poliesportiu. La vostra energia a la grada és el millor impuls perquè continuiïn aprenent i gaudint de cada partit. Us hi esperem!",
    es: "El Premini Amarillo es uno de los equipos de formación del AEB La Palma. Formado por niños y niñas que están dando sus primeros pasos en el club, este equipo mixto representa la base de nuestro proyecto: el entusiasmo por aprender, el trabajo en equipo y la pasión por empezar a disfrutar de la canasta.\n\nMás allá de los resultados, en esta etapa el objetivo principal es que se diviertan, adquieran los conceptos básicos del juego y crezcan como deportistas y compañeros dentro y fuera de la pista.\n\nOs animamos a todos los padres, madres, familiares y aficionados a venir a darles apoyo los sábados por la mañana en el polideportivo. Vuestra energía en la grada es el mejor impulso para que sigan aprendiendo y disfrutando de cada partido. ¡Os esperamos!",
    en: "Premini Yellow is one of AEB La Palma's youth development teams. Made up of boys and girls who are taking their first steps at the club, this mixed team represents the foundation of our project: enthusiasm for learning, teamwork and a passion for starting to enjoy the game.\n\nBeyond results, the main goal at this stage is for them to have fun, pick up the basics of the game and grow as athletes and teammates on and off the court.\n\nWe encourage all parents, relatives and fans to come and support them on Saturday mornings at the sports hall. Your energy in the stands is the best boost for them to keep learning and enjoying every game. We look forward to seeing you there!",
  },
  {
    ca: "El premini blau és un dels equips més joves de la família de l'AEB La Palma. Un any més petits que els seus companys del Premini Groc, aquest grup mixt està fent les seves primeres passes al club i descobrint per primera vegada la màgia del bàsquet.\n\nEn aquesta etapa inicial, prioritzem l'aprenentatge a través del joc, el descobriment dels valors de l'esport i, sobretot, que cada entrenament i partit sigui una experiència plena de somriures i noves amistats.\n\nConvidem a tots els pares, mares i famílies a omplir la grada del poliesportiu els dissabtes pel matí. Veure com creixen i gaudeixen a la pista és un espectacle únic, i el vostre suport és fonamental per acompanyar-los en aquest inici del seu viatge basquetbolístic!",
    es: "El Premini Azul es uno de los equipos más jóvenes de la familia del AEB La Palma. Un año más pequeños que sus compañeros del Premini Amarillo, este grupo mixto está dando sus primeros pasos en el club y descubriendo por primera vez la magia del baloncesto.\n\nEn esta etapa inicial, priorizamos el aprendizaje a través del juego, el descubrimiento de los valores del deporte y, sobre todo, que cada entrenamiento y cada partido sea una experiencia llena de sonrisas y nuevas amistades.\n\nInvitamos a todos los padres, madres y familias a llenar la grada del polideportivo los sábados por la mañana. Ver cómo crecen y disfrutan en la pista es un espectáculo único, ¡y vuestro apoyo es fundamental para acompañarlos en este inicio de su viaje en el baloncesto!",
    en: "Premini Blue is one of the youngest teams in the AEB La Palma family. A year younger than their Premini Yellow teammates, this mixed group is taking its first steps at the club and discovering the magic of basketball for the first time.\n\nAt this early stage we put learning through play first, along with discovering the values of sport and, above all, making every practice and every game an experience full of smiles and new friendships.\n\nWe invite all parents and families to fill the stands at the sports hall on Saturday mornings. Watching them grow and have fun on court is a unique sight, and your support is essential as they set out on their basketball journey!",
  },
  {
    ca: "L'Escola de Bàsquet de l'AEB La Palma és el cor i el futur del nostre club. Adreçada a nens i nenes que volen fer els seus primers passos en aquest esport, la nostra prioritat absoluta és l'aprenentatge a través del joc, el respecte i el companyerisme.\n\nAquí no mirem els marcadors; ens enfoquem a desenvolupar la coordinació, agafar el gust pel treball en equip i, sobretot, que cada infant torni a casa amb un somriure. \n\n*Nota: Els equips d'escola no juguen una lliga regular, sinó que participen en trobades quinzenals organitzades amb altres clubs de la comarca.*",
    es: "La Escuela de Baloncesto del AEB La Palma es el corazón y el futuro de nuestro club. Dirigida a niños y niñas que quieren dar sus primeros pasos en este deporte, nuestra prioridad absoluta es el aprendizaje a través del juego, el respeto y el compañerismo.\n\nAquí no miramos los marcadores; nos centramos en desarrollar la coordinación, coger el gusto por el trabajo en equipo y, sobre todo, en que cada niño y cada niña vuelva a casa con una sonrisa.\n\nNota: los equipos de la escuela no juegan una liga regular, sino que participan en encuentros quincenales organizados con otros clubes de la comarca.",
    en: "The AEB La Palma Basketball School is the heart and the future of our club. It is aimed at boys and girls who want to take their first steps in this sport, and our absolute priority is learning through play, respect and friendship.\n\nHere we don't look at the scoreboard; we focus on developing coordination, learning to enjoy teamwork and, above all, making sure every child goes home with a smile.\n\nNote: the school teams don't play in a regular league; instead, they take part in fortnightly get-togethers organised with other clubs in the area.",
  },
  {
    ca: "Els Veterans de l'AEB La Palma són el racó del club per a qui estima el bàsquet però ja no el viu de manera competitiva. Un grup obert a antics jugadors, pares, mares i aficionats que volen tornar a trepitjar la pista sense la pressió dels resultats.\n\nAquí el que compta és passar-ho bé: escalfar, fer uns quants tirs i acabar amb uns bons partidets entre companys. És l'excusa perfecta per mantenir-se en forma, desconnectar de la rutina i compartir una estona de pista amb un grup on sempre hi ha bon ambient.\n\nEns trobem els dilluns i els dijous de 18:45 a 19:45 al poliesportiu. No cal tenir un gran nivell ni haver jugat mai en un equip: només ganes de jugar i de formar part de la família de l'AEB La Palma. T'hi esperem!",
    es: "Los Veteranos del AEB La Palma son el rincón del club para quien ama el baloncesto pero ya no lo vive de manera competitiva. Un grupo abierto a antiguos jugadores, padres, madres y aficionados que quieren volver a pisar la pista sin la presión de los resultados.\n\nAquí lo que cuenta es pasarlo bien: calentar, hacer unos cuantos tiros y acabar con unos buenos partidillos entre compañeros. Es la excusa perfecta para mantenerse en forma, desconectar de la rutina y compartir un rato de pista con un grupo en el que siempre hay buen ambiente.\n\nNos encontramos los lunes y los jueves de 18:45 a 19:45 en el polideportivo. No hace falta tener un gran nivel ni haber jugado nunca en un equipo: solo ganas de jugar y de formar parte de la familia del AEB La Palma. ¡Te esperamos!",
    en: "The AEB La Palma Veterans are the club's corner for people who love basketball but no longer play it competitively. It's a group open to former players, parents and fans who want to get back on court without the pressure of results.\n\nHere, what matters is having a good time: warming up, taking a few shots and finishing with some friendly games among teammates. It's the perfect excuse to stay fit, switch off from the daily routine and share some court time with a group where there's always a great atmosphere.\n\nWe meet on Mondays and Thursdays from 18:45 to 19:45 at the sports hall. You don't need to be a great player or to have ever played on a team: all you need is the desire to play and be part of the AEB La Palma family. We look forward to seeing you!",
  },
  {
    ca: "Més que bàsquet és l'activitat de l'AEB La Palma pensada per a les famílies dels nostres jugadors i jugadores. Pares, mares o qualsevol persona que vulgui posar-se en forma té un lloc al club, mentre els fills i filles entrenen a la mateixa pista.\n\nSón classes dirigides per la Clàudia per exercitar tot el cos, adaptades al nivell de cadascú. Fem servir el material de gimnàs per a classes dirigides que té el club, així que només cal venir amb roba còmoda i ganes de moure's.\n\nEns trobem els dimecres de 19:00 a 20:00, a la mateixa hora que l'entrenament de tecnificació dels nens i nenes, i els dijous de 19:45 a 20:45. Una manera fantàstica de cuidar-se, conèixer altres famílies i viure el club des de dins. T'hi apuntes?",
    es: "Más que baloncesto es la actividad del AEB La Palma pensada para las familias de nuestros jugadores y jugadoras. Padres, madres o cualquier persona que quiera ponerse en forma tiene un sitio en el club, mientras los hijos e hijas entrenan en la misma pista.\n\nSon clases dirigidas por Clàudia para ejercitar todo el cuerpo, adaptadas al nivel de cada persona. Usamos el material de gimnasio para clases dirigidas que tiene el club, así que solo hace falta venir con ropa cómoda y ganas de moverse.\n\nNos encontramos los miércoles de 19:00 a 20:00, a la misma hora que el entrenamiento de tecnificación de los niños y niñas, y los jueves de 19:45 a 20:45. Una manera fantástica de cuidarse, conocer a otras familias y vivir el club desde dentro. ¿Te apuntas?",
    en: "More than basketball is AEB La Palma's activity for the families of our players. Mums, dads and anyone else who wants to get fit has a place at the club while their children train on the same court.\n\nThese are full-body classes led by Clàudia and adapted to each person's level. We use the club's own group fitness equipment, so all you need to bring is comfortable clothes and the desire to get moving.\n\nWe meet on Wednesdays from 19:00 to 20:00, at the same time as the children's skills training session, and on Thursdays from 19:45 to 20:45. It's a fantastic way to look after yourself, meet other families and experience the club from the inside. Will you join us?",
  },

  // Noms que no es tradueixen paraula per paraula
  { ca: "Més que bàsquet", es: "Más que baloncesto", en: "More than basketball" },

  // Llocs
  { ca: "Poliesportiu Municipal", es: "Polideportivo Municipal", en: "Municipal Sports Hall" },
  { ca: "Pavelló Municipal", es: "Pabellón Municipal", en: "Municipal Sports Hall" },
  { ca: "Pavelló AEB La Palma", es: "Pabellón AEB La Palma", en: "AEB La Palma Sports Hall" },
  { ca: "Pistes Exteriors i Pavelló AEB La Palma", es: "Pistas Exteriores y Pabellón AEB La Palma", en: "Outdoor Courts and AEB La Palma Sports Hall" },
  { ca: "Pistes Exteriors del Club (en cas de pluja, al Pavelló Cobert)", es: "Pistas Exteriores del Club (en caso de lluvia, en el Pabellón Cubierto)", en: "Club Outdoor Courts (if it rains, in the indoor Sports Hall)" },
  { ca: "Pati Escola Solell", es: "Patio de la Escuela Solell", en: "Solell School Playground" },

  // Esdeveniments: targetes i etiquetes
  { ca: "Esdeveniment club", es: "Evento del club", en: "Club event" },
  { ca: "Esdeveniment esportiu", es: "Evento deportivo", en: "Sports event" },
  { ca: "Us hi esperem!", es: "¡Os esperamos!", en: "See you there!" },
  { ca: "Inscripcions Obertes", es: "Inscripciones Abiertas", en: "Registration Open" },
  { ca: "Últimes Places", es: "Últimas Plazas", en: "Last Places" },
  { ca: "Complet", es: "Completo", en: "Full" },
  { ca: "Presentació Equips", es: "Presentación de Equipos", en: "Team Presentation" },
  { ca: "Sopar de Final de Temporada", es: "Cena de Final de Temporada", en: "End-of-Season Dinner" },
  { ca: "3x3 Benèfic Festa Major", es: "3x3 Benéfico Fiesta Mayor", en: "Festa Major Charity 3x3" },
  { ca: "Campus d'estiu", es: "Campus de verano", en: "Summer camp" },
  {
    ca: "Descobreix totes les plantilles que defensen els nostres colors aquesta temporada. Des de la base fins als equips sènior, passió, esforç i treball en equip en cada partit.",
    es: "Descubre todas las plantillas que defienden nuestros colores esta temporada. Desde la base hasta los equipos sénior: pasión, esfuerzo y trabajo en equipo en cada partido.",
    en: "Discover all the squads wearing our colours this season. From the youngest to the senior teams: passion, effort and teamwork in every game.",
  },
  {
    ca: "Arriba el moment més esperat per fer pinya i celebrar tots els èxits de l'any. Jugadors, entrenadors, famílies i afició ens unim en una nit plena de germanor, bon menjar i riures. No t'ho perdis!",
    es: "Llega el momento más esperado para hacer piña y celebrar todos los éxitos del año. Jugadores, entrenadores, familias y afición nos unimos en una noche llena de hermandad, buena comida y risas. ¡No te lo pierdas!",
    en: "The most awaited moment is here to come together and celebrate all of the year's successes. Players, coaches, families and fans join together for a night full of friendship, good food and laughter. Don't miss it!",
  },
  {
    ca: "Torna el clàssic de l'estiu a La Palma! Tres dies de bàsquet, música, servei de bar, grans premis i el millor ambient esportiu de la comarca. No et quedis sense la teva plaça!",
    es: "¡Vuelve el clásico del verano a La Palma! Tres días de baloncesto, música, servicio de bar, grandes premios y el mejor ambiente deportivo de la comarca. ¡No te quedes sin tu plaza!",
    en: "The summer classic is back in La Palma! Three days of basketball, music, a bar, great prizes and the best sporting atmosphere in the area. Don't miss your spot!",
  },
  {
    ca: "El millor estiu es viu a la pista! Un casal esportiu dissenyat per a nens i nenes de 4 a 16 anys que vulguin gaudir del bàsquet, fer amics, aprendre valors i passar-s'ho d'allò més bé amb activitats d'aigua i lleure.",
    es: "¡El mejor verano se vive en la pista! Un casal deportivo diseñado para niños y niñas de 4 a 16 años que quieran disfrutar del baloncesto, hacer amigos, aprender valores y pasárselo en grande con actividades de agua y ocio.",
    en: "The best summer is on court! A sports camp designed for boys and girls aged 4 to 16 who want to enjoy basketball, make friends, learn values and have a great time with water and leisure activities.",
  },

  // Casal d'estiu
  { ca: "Casal d'Estiu", es: "Casal de Verano", en: "Summer Camp" },
  {
    ca: "El millor estiu es viu a la pista! Un casal esportiu dissenyat per a nens i nenes de 4 a 16 anys que vulguin gaudir del bàsquet.",
    es: "¡El mejor verano se vive en la pista! Un casal deportivo diseñado para niños y niñas de 4 a 16 años que quieran disfrutar del baloncesto.",
    en: "The best summer is on court! A sports camp designed for boys and girls aged 4 to 16 who want to enjoy basketball.",
  },
  { ca: "Jocs d'aigua i piscina", es: "Juegos de agua y piscina", en: "Water games and pool" },
  {
    ca: "Per combatre la calor de l'estiu, gaudirem d'activitats lúdiques aquàtiques i visites programades a la piscina municipal.",
    es: "Para combatir el calor del verano, disfrutaremos de actividades lúdicas acuáticas y visitas programadas a la piscina municipal.",
    en: "To beat the summer heat, we'll enjoy fun water activities and scheduled visits to the municipal pool.",
  },
  { ca: "Bàsquet i tecnificació", es: "Baloncesto y tecnificación", en: "Basketball and skills training" },
  {
    ca: "Entrenaments adaptats per a tots els nivells. Des de la iniciació fins a la millora de la tècnica individual i tàctica col·lectiva.",
    es: "Entrenamientos adaptados a todos los niveles. Desde la iniciación hasta la mejora de la técnica individual y la táctica colectiva.",
    en: "Training sessions for every level, from beginners to improving individual technique and team tactics.",
  },
  { ca: "Valors i cohesió", es: "Valores y cohesión", en: "Values and team spirit" },
  {
    ca: "Treballem la convivència, el respecte, el treball en equip i la igualtat a través de tallers i jocs cooperatius.",
    es: "Trabajamos la convivencia, el respeto, el trabajo en equipo y la igualdad a través de talleres y juegos cooperativos.",
    en: "We work on getting along, respect, teamwork and equality through workshops and cooperative games.",
  },
  { ca: "Servei d'acollida", es: "Servicio de acogida", en: "Early drop-off service" },
  {
    ca: "Per facilitar la conciliació familiar, oferim servei d'acollida de matí a partir de les 8:00 h.",
    es: "Para facilitar la conciliación familiar, ofrecemos servicio de acogida por la mañana a partir de las 8:00 h.",
    en: "To help families balance work and home life, we offer a morning drop-off service from 8:00.",
  },
  { ca: "Entrenaments adaptats per a tots els nivells.", es: "Entrenamientos adaptados a todos los niveles.", en: "Training sessions for every level." },
  { ca: "Horari General (9:00 h a 13:30 h)", es: "Horario General (9:00 h a 13:30 h)", en: "Standard Hours (9:00 to 13:30)" },
  { ca: "10% de descompte a partir del segon germà/ana.", es: "10 % de descuento a partir del segundo hermano/a.", en: "10% discount from the second sibling onwards." },
  { ca: "5% de descompte per a socis i jugadors en actiu del club.", es: "5 % de descuento para socios y jugadores en activo del club.", en: "5% discount for members and current club players." },

  // Torneig 3x3 i sopar
  { ca: "Samarreta tècnica", es: "Camiseta técnica", en: "Performance T-shirt" },
  { ca: "Cantimplora del club", es: "Cantimplora del club", en: "Club water bottle" },
  { ca: "Plat 1", es: "Plato 1", en: "Dish 1" },
  { ca: "Plat 2", es: "Plato 2", en: "Dish 2" },
  { ca: "Postre", es: "Postre", en: "Dessert" },
  { ca: "12€ (fins a 12 anys)", es: "12€ (hasta 12 años)", en: "€12 (up to age 12)" },
  { ca: "Logo la palma", es: "Logo de La Palma", en: "La Palma logo" },
];

// Per comparar textos no compten les majúscules, els espais de més ni el tipus d'apòstrof
const clau = (text: string) => text.trim().replace(/\s+/g, " ").replace(/’/g, "'").toLowerCase();
const PER_CLAU = new Map(FRASES.map((frase) => [clau(frase.ca), frase]));

// Dona a la traducció les mateixes majúscules que l'original (TOT EN MAJÚSCULES, Inicial o minúscules)
function comLOriginal(original: string, traduccio: string) {
  if (original.length > 1 && original === original.toUpperCase() && original !== original.toLowerCase()) return traduccio.toUpperCase();
  const inicial = original.charAt(0);
  return inicial !== inicial.toLowerCase() ? traduccio.charAt(0).toUpperCase() + traduccio.slice(1) : traduccio;
}

function fraseExacta(idioma: Traduit, text: string) {
  const frase = PER_CLAU.get(clau(text));
  return frase && comLOriginal(text.trim(), frase[idioma]);
}

/* ── Textos amb un format conegut ─────────────────────────────────────────── */

const DIES: Record<string, Record<Traduit, string>> = {
  dilluns: { es: "Lunes", en: "Monday" }, dimarts: { es: "Martes", en: "Tuesday" }, dimecres: { es: "Miércoles", en: "Wednesday" },
  dijous: { es: "Jueves", en: "Thursday" }, divendres: { es: "Viernes", en: "Friday" }, dissabte: { es: "Sábado", en: "Saturday" },
  diumenge: { es: "Domingo", en: "Sunday" },
};
const MESOS: Record<string, Record<Traduit, string>> = {
  gener: { es: "enero", en: "January" }, febrer: { es: "febrero", en: "February" }, març: { es: "marzo", en: "March" },
  abril: { es: "abril", en: "April" }, maig: { es: "mayo", en: "May" }, juny: { es: "junio", en: "June" },
  juliol: { es: "julio", en: "July" }, agost: { es: "agosto", en: "August" }, setembre: { es: "septiembre", en: "September" },
  octubre: { es: "octubre", en: "October" }, novembre: { es: "noviembre", en: "November" }, desembre: { es: "diciembre", en: "December" },
};
const DIA = `(${Object.keys(DIES).join("|")})`;
const MES = `(${Object.keys(MESOS).join("|")})`;
const DE_MES = `(?:de |d')${MES}`;
const ANY = `(?: (?:de|del) (\\d{4}))?`;
const HORA = `(\\d{1,2}[:.]\\d{2}) ?h?`;

// Cada regla: format en català (text sencer) i com queda en cada idioma
type Regla = [RegExp, Record<Traduit, (...parts: string[]) => string>];
const regla = (format: string, es: (...p: string[]) => string, en: (...p: string[]) => string): Regla => [new RegExp(`^${format}$`, "i"), { es, en }];
const dia = (nom: string, idioma: Traduit) => DIES[nom.toLowerCase()][idioma];
const mes = (nom: string, idioma: Traduit) => MESOS[nom.toLowerCase()][idioma];
const si = (valor: string | undefined, text: string) => (valor ? text : "");

const REGLES: Regla[] = [
  // «Dilluns de 19:45 a 21:15 - Pavelló Municipal»
  regla(`${DIA} de ${HORA} a ${HORA}(?: - (.+))?`,
    (d, inici, fi, lloc) => `${dia(d, "es")} de ${inici} a ${fi}${si(lloc, ` - ${tradueix("es", lloc)}`)}`,
    (d, inici, fi, lloc) => `${dia(d, "en")} ${inici} to ${fi}${si(lloc, ` - ${tradueix("en", lloc)}`)}`),
  // «Dissabte, 20 de Juny de 2026», «15 d'Agost de 2026»
  regla(`(?:${DIA},? )?(\\d{1,2}) ${DE_MES}${ANY}`,
    (d, n, m, any) => `${si(d, d && `${dia(d, "es")}, `)}${n} de ${mes(m, "es")}${si(any, ` de ${any}`)}`,
    (d, n, m, any) => `${si(d, d && `${dia(d, "en")}, `)}${n} ${mes(m, "en")}${si(any, ` ${any}`)}`),
  // «Del 22 al 26 de Juny»
  regla(`Del (\\d{1,2}) al (\\d{1,2}) ${DE_MES}${ANY}`,
    (a, b, m, any) => `Del ${a} al ${b} de ${mes(m, "es")}${si(any, ` de ${any}`)}`,
    (a, b, m, any) => `${a} to ${b} ${mes(m, "en")}${si(any, ` ${any}`)}`),
  // «Del 29 de Juny al 3 de Juliol»
  regla(`Del (\\d{1,2}) ${DE_MES} al (\\d{1,2}) ${DE_MES}${ANY}`,
    (a, m1, b, m2, any) => `Del ${a} de ${mes(m1, "es")} al ${b} de ${mes(m2, "es")}${si(any, ` de ${any}`)}`,
    (a, m1, b, m2, any) => `${a} ${mes(m1, "en")} to ${b} ${mes(m2, "en")}${si(any, ` ${any}`)}`),
  // «Agost 2025»
  regla(`${MES}(?: de)? (\\d{4})`,
    (m, any) => `${comLOriginal("A", mes(m, "es"))} ${any}`,
    (m, any) => `${mes(m, "en")} ${any}`),
  regla(`A partir de les ${HORA}`, (h) => `A partir de las ${h} h`, (h) => `From ${h}`),
  regla(`Setmana (\\d+)`, (n) => `Semana ${n}`, (n) => `Week ${n}`),
  regla(`Temporada (\\d{2}/\\d{2})`, (t) => `Temporada ${t}`, (t) => `${t} season`),
  // Preus: «15€», «20€ per equip», «85€ / setmana»
  regla(`(\\d+(?:[.,]\\d+)?) ?€`, (n) => `${n}€`, (n) => `€${n}`),
  regla(`(\\d+(?:[.,]\\d+)?) ?€ per equip`, (n) => `${n}€ por equipo`, (n) => `€${n} per team`),
  regla(`(\\d+(?:[.,]\\d+)?) ?€ ?/ ?setmana`, (n) => `${n}€ / semana`, (n) => `€${n} / week`),
  regla(`Nascuts a partir del? (\\d{4})`, (any) => `Nacidos a partir de ${any}`, (any) => `Born in ${any} or later`),
  // Descripcions dels àlbums de fotos
  regla(`Recull de fotografies dels partits del (.+) durant la temporada (\\d{2}/\\d{2})`,
    (equip, t) => `Recopilación de fotografías de los partidos del ${nomEquip("es", equip)} durante la temporada ${t}`,
    (equip, t) => `Photos from the ${nomEquip("en", equip)} games in the ${t} season`),
  regla(`Recull de fotografies del torneig de 3x3 de (.+) de (\\d{4})`,
    (lloc, any) => `Recopilación de fotografías del torneo de 3x3 de ${lloc} de ${any}`,
    (lloc, any) => `Photos from the ${any} 3x3 tournament in ${lloc}`),
];

export function tradueix(idioma: Idioma, text: string): string;
export function tradueix(idioma: Idioma, text: string | null | undefined): string | null | undefined;
export function tradueix(idioma: Idioma, text: string | null | undefined) {
  if (!text || idioma === IDIOMA_PER_DEFECTE) return text;
  const exacta = fraseExacta(idioma as Traduit, text);
  if (exacta) return exacta;
  const net = text.trim().replace(/\s+/g, " ").replace(/’/g, "'");
  for (const [format, sortida] of REGLES) {
    const parts = net.match(format);
    if (parts) return sortida[idioma as Traduit](...parts.slice(1));
  }
  return text;
}

/* ── Noms i categories d'equip ────────────────────────────────────────────── */

// [paraula en català, castellà, anglès]
const PARAULES: [string, string, string][] = [
  ["sènior", "sénior", "senior"], ["júnior", "júnior", "junior"], ["cadet", "cadete", "cadet"],
  ["escola", "escuela", "school"], ["veterans", "veteranos", "veterans"],
  ["masculí", "masculino", "men"], ["masculina", "masculina", "men"],
  ["femení", "femenino", "women"], ["femenina", "femenina", "women"], ["mixte?", "mixto", "mixed"],
  ["blau", "azul", "blue"], ["groc", "amarillo", "yellow"], ["blanc", "blanco", "white"], ["taronja", "naranja", "orange"],
  ["primera", "primera", "first"], ["segona", "segunda", "second"], ["tercera", "tercera", "third"],
  ["categoria", "categoría", "division"], ["nivell", "nivel", "level"], ["any", "año", "year"],
  ["1r\\.?", "1.er", "1st"], ["2n\\.?", "2.º", "2nd"], ["1a\\.?", "1.ª", "1st"], ["2a\\.?", "2.ª", "2nd"], ["3a\\.?", "3.ª", "3rd"],
];
// Paraula sencera (\b no serveix amb lletres accentuades)
const REGLES_EQUIP = PARAULES.map(([ca, es, en]) => ({ cerca: new RegExp(`(?<![\\p{L}\\d])${ca}(?![\\p{L}\\d])`, "giu"), es, en }));

export function nomEquip(idioma: Idioma, text: string): string;
export function nomEquip(idioma: Idioma, text: string | null | undefined): string | null | undefined;
export function nomEquip(idioma: Idioma, text: string | null | undefined) {
  if (!text || idioma === IDIOMA_PER_DEFECTE) return text;
  const cap = idioma as Traduit;
  const exacta = fraseExacta(cap, text);
  if (exacta) return exacta;
  // «Sots 25» / «SOTS-25» → «Sub-25» / «Under-25»
  let nom = text.replace(/(?<!\p{L})(sots)[- ]?(\d+)/giu, (_, sots, n) => `${comLOriginal(sots, cap === "es" ? "sub" : "under")}-${n}`);
  for (const { cerca, ...trad } of REGLES_EQUIP) nom = nom.replace(cerca, (paraula) => comLOriginal(paraula, trad[cap]));
  // En anglès, els equips de formació són «boys» i «girls», no «men» i «women»
  if (cap === "en" && /mini|infantil|cadet/i.test(nom)) {
    nom = nom.replace(/\bwomen\b/gi, (p) => comLOriginal(p, "girls")).replace(/\bmen\b/gi, (p) => comLOriginal(p, "boys"));
  }
  return nom;
}

/* ── Llistes de persones ──────────────────────────────────────────────────── */

// Entrenadors d'un equip: «Naia i Nora» → «Naia y Nora» / «Naia and Nora» (en castellà, «e» davant del so i)
export function llistaNoms(idioma: Idioma, text: string | null | undefined) {
  if (!text || idioma === IDIOMA_PER_DEFECTE) return text;
  if (idioma === "en") return text.replace(/ i /g, " and ");
  return text.replace(/ i (?=h?[ií](?![aeou]))/gi, " e ").replace(/ i /g, " y ");
}
