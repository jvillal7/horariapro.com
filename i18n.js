/* HorariaPro — selector d'idioma (ca / va / es)
 * El HTML està escrit en català (idioma base). Aquest script tradueix en viu
 * els textos, atributs i metadades cap a valencià (va) o castellà (es).
 *
 * Prioritat per triar idioma:
 *   1) ?lang=ca|va|es a l'URL (per als enllaços de captació)
 *   2) elecció guardada pel visitant (localStorage)
 *   3) idioma del navegador (ca-valencia → va, es → es, ca → ca)
 *   4) català per defecte
 *
 * Per afegir/corregir una traducció: edita la taula T (ca, es, va).
 */
(function () {
  'use strict';

  // [català (clau), castellà, valencià]
  var T = [
    // ── Meta / capçalera ──
    ['HorariaPro — Gestió intel·ligent de cobertures per a centres educatius', 'HorariaPro — Gestión inteligente de sustituciones para centros educativos', 'HorariaPro — Gestió intel·ligent de cobertures per a centres educatius'],
    ["Cobertures i substitucions del professorat en minuts. Per a caps d'estudis de Catalunya: avís d'absència des del mòbil, proposta amb IA i correu a tothom.", "Sustituciones del profesorado en minutos. Para jefaturas de estudios: aviso de ausencia desde el móvil, propuesta con IA y correo a todo el equipo afectado.", "Cobertures i substitucions del professorat en minuts. Per a caps d'estudis: avís d'absència des del mòbil, proposta amb IA i correu a tot el personal afectat."],
    ['Automatitza la proposta de cobertures del professorat amb IA, notifica tothom afectat i elimina el caos de les substitucions.', 'Automatiza la propuesta de sustituciones del profesorado con IA, notifica a todos los afectados y elimina el caos de las sustituciones.', 'Automatitza la proposta de cobertures del professorat amb IA, notifica tothom afectat i elimina el caos de les substitucions.'],
    ['HorariaPro — Gestiona absències i cobertures en minuts', 'HorariaPro — Gestiona ausencias y sustituciones en minutos', 'HorariaPro — Gestiona absències i cobertures en minuts'],

    // ── Navegació ──
    ['Veure demo', 'Ver demo', 'Veure demo'],
    ['Prova gratuïta', 'Prueba gratuita', 'Prova gratuïta'],
    ['Funcionalitats', 'Funcionalidades', 'Funcionalitats'],
    ['Per què HorariaPro?', '¿Por qué HorariaPro?', 'Per què HorariaPro?'],
    // ── Prova social (xifres) ──
    ['cobertures resoltes', 'sustituciones resueltas', 'cobertures resoltes'],
    ["propostes d'Horaria", 'propuestas de Horaria', "propostes d'Horaria"],
    ["de l'avís a la cobertura", 'del aviso a la sustitución', "de l'avís a la cobertura"],
    ["Dades reals dels centres que ja fan servir HorariaPro · s'actualitza cada setmana", 'Datos reales de los centros que ya usan HorariaPro · se actualiza cada semana', "Dades reals dels centres que ja utilitzen HorariaPro · s'actualitza cada setmana"],
    ['Preus', 'Precios', 'Preus'],
    ['FAQ', 'FAQ', 'FAQ'],
    ['Privacitat', 'Privacidad', 'Privacitat'],
    ['Contacte', 'Contacto', 'Contacte'],
    ["Accedir a l'app →", 'Acceder a la app →', "Accedir a l'app →"],
    ["Accedir", 'Acceder', 'Accedir'],
    ["Tornar a l'inici", 'Volver al inicio', "Tornar a l'inici"],
    ['Obrir menú', 'Abrir menú', 'Obrir menú'],
    ['Idioma', 'Idioma', 'Idioma'],

    // ── Hero ──
    ['Gestiona absències i cobertures', 'Gestiona ausencias y sustituciones', 'Gestiona absències i cobertures'],
    ['en minuts,', 'en minutos,', 'en minuts,'],
    ['no en hores', 'no en horas', 'no en hores'],
    ["proposa cobertures, notifica tothom afectat i elimina l'estrès de cada matí.", 'propone sustituciones, notifica a todos los afectados y elimina el estrés de cada mañana.', "proposa cobertures, notifica tothom afectat i elimina l'estrès de cada matí."],
    ['Prova-ho gratis al teu centre', 'Pruébalo gratis en tu centro', 'Prova-ho gratis al teu centre'],
    ['Implantació gratuïta', 'Implantación gratuita', 'Implantació gratuïta'],
    ['Implantació gratuïta, en parlem?', 'Implantación gratuita, ¿hablamos?', 'Implantació gratuïta, en parlem?'],
    ["Vídeo: un dia de la Laura, cap d'estudis, amb HorariaPro", 'Vídeo: un día de Laura, jefa de estudios, con HorariaPro', "Vídeo: un dia de la Laura, cap d'estudis, amb HorariaPro"],
    ["Vídeo: com gestiona HorariaPro una absència, de l'avís a la cobertura", 'Vídeo: cómo gestiona HorariaPro una ausencia, del aviso a la sustitución', "Vídeo: com gestiona HorariaPro una absència, de l'avís a la cobertura"],
    ['Pausar el vídeo', 'Pausar el vídeo', 'Pausar el vídeo'],
    ['Pausa', 'Pausa', 'Pausa'],
    ['Activar el so', 'Activar el sonido', 'Activar el so'],
    ['So', 'Sonido', 'So'],
    ['Obrir el vídeo a pantalla completa', 'Abrir el vídeo a pantalla completa', 'Obrir el vídeo a pantalla completa'],
    ['Pantalla completa', 'Pantalla completa', 'Pantalla completa'],

    // ── Com funciona ──
    ['Com funciona', 'Cómo funciona', 'Com funciona'],
    ["De l'avís a la cobertura en minuts", 'Del aviso a la sustitución en minutos', "De l'avís a la cobertura en minuts"],
    ["Prova l'aplicació real aquí baix — pas a pas, des de l'avís del docent fins a la confirmació per correu dels canvis d'horari als afectats. El mateix producte que ja fan servir els centres, amb dades fictícies.", 'Prueba la aplicación real aquí abajo — paso a paso, desde el aviso del docente hasta la confirmación por correo de los cambios de horario a los afectados. El mismo producto que ya usan los centros, con datos ficticios.', "Prova l'aplicació real ací baix — pas a pas, des de l'avís del docent fins a la confirmació per correu dels canvis d'horari als afectats. El mateix producte que ja fan servir els centres, amb dades fictícies."],
    ["⏱️ Comprova tu mateix quant de temps passa des de l'avís fins a la confirmació i gestió finalitzada, amb el cronòmetre de dalt a l'esquerra.", '⏱️ Comprueba tú mismo cuánto tiempo pasa desde el aviso hasta la confirmación y la gestión finalizada, con el cronómetro de arriba a la izquierda.', "⏱️ Comprova tu mateix quant de temps passa des de l'avís fins a la confirmació i gestió finalitzada, amb el cronòmetre de dalt a l'esquerra."],
    ['📱 En mòbil, toca ⛶ per veure-la en pantalla completa, o', '📱 En el móvil, toca ⛶ para verla a pantalla completa, o', '📱 En mòbil, toca ⛶ per veure-la en pantalla completa, o'],
    ['obre-la en una pestanya nova →', 'ábrela en una pestaña nueva →', 'obri-la en una pestanya nova →'],
    ['▶ Entrar al simulador', '▶ Entrar al simulador', '▶ Entrar al simulador'],
    ["S'obre a pantalla completa · pots tancar-lo quan vulguis", 'Se abre a pantalla completa · puedes cerrarlo cuando quieras', "S'obri a pantalla completa · pots tancar-lo quan vulgues"],
    ['Carregant la demo interactiva…', 'Cargando la demo interactiva…', 'Carregant la demo interactiva…'],
    ["Demo interactiva d'HorariaPro", 'Demo interactiva de HorariaPro', "Demo interactiva d'HorariaPro"],
    ['Dilluns, 8:47', 'Lunes, 8:47', 'Dilluns, 8:47'],
    ['La Marta es lleva amb febre.', 'Marta se levanta con fiebre.', "La Marta s'alça amb febre."],
    ['El seu grup entra a les 9.', 'Su grupo entra a las 9.', 'El seu grup entra a les 9.'],
    ['1 · El docent avisa', '1 · El docente avisa', '1 · El docent avisa'],
    ['Un toc des del mòbil.', 'Un toque desde el móvil.', 'Un toc des del mòbil.'],
    ["Per l'app, per WhatsApp o des de direcció.", 'Por la app, por WhatsApp o desde dirección.', "Per l'app, per WhatsApp o des de direcció."],
    ["2 · La cap d'estudis ho veu", '2 · La jefa de estudios lo ve', "2 · La cap d'estudis ho veu"],
    ["L'avís arriba a l'instant.", 'El aviso llega al instante.', "L'avís arriba a l'instant."],
    ['Amb les franges afectades i el motiu.', 'Con las franjas afectadas y el motivo.', 'Amb les franges afectades i el motiu.'],
    ['3 · Horaria proposa', '3 · Horaria propone', '3 · Horaria proposa'],
    ['La millor cobertura, raonada.', 'La mejor sustitución, razonada.', 'La millor cobertura, raonada.'],
    ['Creua horaris, deutes de TP i normes del centre.', 'Cruza horarios, deudas de TP y normas del centro.', 'Creua horaris, deutes de TP i normes del centre.'],
    ["L'horari del dia s'actualitza.", 'El horario del día se actualiza.', "L'horari del dia s'actualitza."],
    ["I queda registrat a l'historial.", 'Y queda registrado en el historial.', "I queda registrat en l'historial."],
    ['5 · Tothom notificat', '5 · Todos notificados', '5 · Tothom notificat'],
    ['Cada persona rep el seu correu.', 'Cada persona recibe su correo.', 'Cada persona rep el seu correu.'],
    ['Qui cobreix, la coordinació i la mateixa Marta.', 'Quien sustituye, la coordinación y la propia Marta.', 'Qui cobreix, la coordinació i la mateixa Marta.'],
    ["De l'avís a la cobertura", 'Del aviso a la sustitución', "De l'avís a la cobertura"],
    // ── Demo cinemàtica: dins de les pantalles ──
    ["4 · Un clic", "4 · Un clic", "4 · Un clic"],
    ["Avisa la teva absència", "Avisa de tu ausencia", "Avisa de la teua absència"],
    ["Rebràs confirmació quan estigui organitzat.", "Recibirás confirmación cuando esté organizado.", "Rebràs confirmació quan estiga organitzat."],
    ["Franges afectades", "Franjas afectadas", "Franges afectades"],
    ["1a hora", "1.ª hora", "1a hora"],
    ["2a hora", "2.ª hora", "2a hora"],
    ["3a hora", "3.ª hora", "3a hora"],
    ["4a hora", "4.ª hora", "4a hora"],
    ["Tarda", "Tarde", "Vesprada"],
    ["Motiu", "Motivo", "Motiu"],
    ["Malaltia", "Enfermedad", "Malaltia"],
    ["Falto avui tot el dia", "Falto hoy todo el día", "Falte hui tot el dia"],
    ["Avís enviat", "Aviso enviado", "Avís enviat"],
    ["La cap d'estudis ja ho sap.", "La jefa de estudios ya lo sabe.", "La cap d'estudis ja ho sap."],
    ["Ara descansa.", "Ahora descansa.", "Ara descansa."],
    ["Avui", "Hoy", "Hui"],
    ["Avisos rebuts", "Avisos recibidos", "Avisos rebuts"],
    ["Treball personal", "Trabajo personal", "Treball personal"],
    ["Escola El Pinar / Avisos rebuts", "Escola El Pinar / Avisos recibidos", "Escola El Pinar / Avisos rebuts"],
    ["Nou avís · ara mateix", "Nuevo aviso · ahora mismo", "Nou avís · ara mateix"],
    ["Marta Puig no vindrà avui", "Marta Puig no vendrá hoy", "Marta Puig no vindrà hui"],
    ["Tot el dia · Malaltia · 1r A", "Todo el día · Enfermedad · 1.º A", "Tot el dia · Malaltia · 1r A"],
    ["Nou", "Nuevo", "Nou"],
    ["DL", "LU", "DL"],
    ["✦ Proposa cobertura amb Horaria", "✦ Proponer sustitución con Horaria", "✦ Proposa cobertura amb Horaria"],
    ["Visita mèdica · 11:30–12:30", "Visita médica · 11:30–12:30", "Visita mèdica · 11:30–12:30"],
    ["Cobert", "Cubierto", "Cobert"],
    ["Escola El Pinar / Avui", "Escola El Pinar / Hoy", "Escola El Pinar / Hui"],
    ["Avui · dilluns 15", "Hoy · lunes 15", "Hui · dilluns 15"],
    ["1r A", "1.º A", "1r A"],
    ["1r B", "1.º B", "1r B"],
    ["2n A", "2.º A", "2n A"],
    ["2n B", "2.º B", "2n B"],
    ["3r A", "3.º A", "3r A"],
    ["✓ Cobertura aplicada i registrada", "✓ Sustitución aplicada y registrada", "✓ Cobertura aplicada i registrada"],
    ["Marta Puig · avui", "Marta Puig · hoy", "Marta Puig · hui"],
    ["He revisat", "He revisado", "He revisat"],
    ["24 horaris", "24 horarios", "24 horaris"],
    [", els", ", las", ", els"],
    ["deutes de TP", "deudas de TP", "deutes de TP"],
    ["i les", "y las", "i les"],
    ["normes del centre", "normas del centro", "normes del centre"],
    ["Proposta IA", "Propuesta IA", "Proposta IA"],
    ['2 minuts.', '2 minutos.', '2 minuts.'],
    ['Ara ja et pots dedicar al que realment importa.', 'Ahora ya puedes dedicarte a lo que de verdad importa.', 'Ara ja et pots dedicar al que realment importa.'],
    ['Cap tutor amb grup es mou. Reparteixo el dia entre ', 'Ningún tutor con grupo se mueve. Reparto el día entre ', 'Cap tutor amb grup es mou. Repartisc el dia entre '],
    ['4 docents', '4 docentes', '4 docents'],
    [' per no carregar ningú.', ' para no cargar a nadie.', ' per a no carregar ningú.'],
    ['6 franges · ', '6 franjas · ', '6 franges · '],
    ['Cap grup sense cobrir ✓', 'Ningún grupo sin cubrir ✓', 'Cap grup sense cobrir ✓'],
    ["Proposta d'Horaria", 'Propuesta de Horaria', "Proposta d'Horaria"],
    ['Marta Puig · 1r A · Tot el dia', 'Marta Puig · 1.º A · Todo el día', 'Marta Puig · 1r A · Tot el dia'],
    ['6 franges cobertes', '6 franjas cubiertas', '6 franges cobertes'],
    ['Carles Mas · Pati', 'Carles Mas · Patio', 'Carles Mas · Pati'],
    ['Feia suport a 3r, que es pot ajornar. No genera deute de TP.', 'Hacía apoyo en 3.º, que se puede aplazar. No genera deuda de TP.', 'Feia suport a 3r, que es pot ajornar. No genera deute de TP.'],
    ["Agafa el torn de la Marta. Aquesta setmana encara no n'ha fet cap d'extra.", 'Coge el turno de Marta. Esta semana aún no ha hecho ninguno extra.', "Agafa el torn de la Marta. Esta setmana encara no n'ha fet cap d'extra."],
    ['Tenia TP, però és qui menys ha cobert aquest mes.', 'Tenía TP, pero es quien menos ha cubierto este mes.', 'Tenia TP, però és qui menys ha cobert este mes.'],
    ['El suport a 2n es pot moure sense deixar ningú sol.', 'El apoyo en 2.º se puede mover sin dejar a nadie solo.', 'El suport a 2n es pot moure sense deixar ningú a soles.'],
    ['Què canvia', 'Qué cambia', 'Què canvia'],
    ['El suport de 3r passa a dimecres, 10:00.', 'El apoyo de 3.º pasa al miércoles, 10:00.', 'El suport de 3r passa a dimecres, 10:00.'],
    ['La Núria suma 1 h de TP a recuperar.', 'Núria suma 1 h de TP a recuperar.', 'La Núria suma 1 h de TP a recuperar.'],
    ['Descartats', 'Descartados', 'Descartats'],
    ['Laia Vidal: tutora, amb el seu grup.', 'Laia Vidal: tutora, con su grupo.', 'Laia Vidal: tutora, amb el seu grup.'],
    ['Joan Rius: anglès a 1r B a les 11:30.', 'Joan Rius: inglés en 1.º B a las 11:30.', 'Joan Rius: anglés a 1r B a les 11:30.'],
    ['Anna Torres: ja ha cobert 2 cops aquesta setmana.', 'Anna Torres: ya ha cubierto 2 veces esta semana.', 'Anna Torres: ja ha cobert 2 vegades esta setmana.'],
    ["Pots canviar qualsevol franja abans d'aplicar-la.", 'Puedes cambiar cualquier franja antes de aplicarla.', "Pots canviar qualsevol franja abans d'aplicar-la."],
    ['✓ Aplicar proposta', '✓ Aplicar propuesta', '✓ Aplicar proposta'],
    ['Per a Jordi Camps', 'Para Jordi Camps', 'Per a Jordi Camps'],
    ['Per a Núria Pons', 'Para Núria Pons', 'Per a Núria Pons'],
    ['Per a Elena Ribes', 'Para Elena Ribes', 'Per a Elena Ribes'],
    ['Per a Carles Mas', 'Para Carles Mas', 'Per a Carles Mas'],
    ['Per a la coordinació', 'Para la coordinación', 'Per a la coordinació'],
    ['Per a Marta Puig', 'Para Marta Puig', 'Per a Marta Puig'],
    ['Cobertura assignada', 'Sustitución asignada', 'Cobertura assignada'],
    ['Torn de pati', 'Turno de patio', 'Torn de pati'],
    ['Avui fas el pati de les 11:00', 'Hoy haces el patio de las 11:00', 'Hui fas el pati de les 11:00'],
    ['Cobreixes 1r A · 9:00–11:00', 'Sustituyes en 1.º A · 9:00–11:00', 'Cobreixes 1r A · 9:00–11:00'],
    ['Cobreixes 1r A · 11:30–12:30', 'Sustituyes en 1.º A · 11:30–12:30', 'Cobreixes 1r A · 11:30–12:30'],
    ['Cobreixes 1r A · 15:00–16:30', 'Sustituyes en 1.º A · 15:00–16:30', 'Cobreixes 1r A · 15:00–16:30'],
    ["Canvi d'organització", 'Cambio de organización', "Canvi d'organització"],
    ['La Marta no vindrà avui. Tot cobert.', 'Marta no vendrá hoy. Todo cubierto.', 'La Marta no vindrà hui. Tot cobert.'],
    ['Ja està tot organitzat', 'Ya está todo organizado', 'Ja està tot organitzat'],
    ['Que et milloris!', '¡Que te mejores!', 'Que et milloris!'],
    ['Sense trucades, sense graelles, sense ningú sol amb el grup.', 'Sin llamadas, sin cuadrantes, sin nadie solo con el grupo.', 'Sense telefonades, sense graelles, sense ningú a soles amb el grup.'],
    ['Saltar ↓', 'Saltar ↓', 'Saltar ↓'],
    ['Fes scroll ↓', 'Haz scroll ↓', 'Fes scroll ↓'],
    ['▶ Prova-ho tu mateix', '▶ Pruébalo tú mismo', '▶ Prova-ho tu mateix'],
    ["⏱️ Cronometra't des de l'avís fins a la confirmació i gestió finalitzada.", '⏱️ Cronométrate desde el aviso hasta la confirmación y gestión finalizada.', "⏱️ Cronometra't des de l'avís fins a la confirmació i gestió finalitzada."],

    // ── Demo guiada (clic a clic) ──
    ["Vols canviar alguna franja? Demana-ho a Horaria pel xat.", "¿Quieres cambiar alguna franja? Pídeselo a Horaria por el chat.", "Vols canviar alguna franja? Demana-ho a Horaria pel xat."],
    ["Horaria", "Horaria", "Horaria"],
    ["En segons revisa tots els horaris, totes les normes del vostre centre, el context de cada dia i les baixes, entre altres factors.", "En segundos revisa todos los horarios, todas las normas de vuestro centro, el contexto de cada día y las bajas, entre otros factores.", "En segons revisa tots els horaris, totes les normes del vostre centre, el context de cada dia i les baixes, entre altres factors."],
    ["Qui cobreix cada franja i per què, què canvia i qui s'ha descartat. Pots canviar qualsevol franja abans d'aplicar-la, simplement parlant pel xat amb Horaria i suggerint-li el canvi que vulguis.", "Quién sustituye en cada franja y por qué, qué cambia y a quién se ha descartado. Puedes cambiar cualquier franja antes de aplicarla, simplemente hablando por el chat con Horaria y sugiriéndole el cambio que quieras.", "Qui cobrix cada franja i per què, què canvia i qui s'ha descartat. Pots canviar qualsevol franja abans d'aplicar-la, simplement parlant pel xat amb Horaria i suggerint-li el canvi que vulgues."],
    ["Qui cobreix, el torn de pati, la coordinadora de la Marta i la mateixa Marta. Cadascú sap què ha de fer, i la Vero només ha fet 1 clic per enviar-los tots.", "Quien sustituye, el turno de patio, la coordinadora de Marta y la propia Marta. Cada uno sabe qué tiene que hacer, y Vero solo ha hecho 1 clic para enviarlos todos.", "Qui cobrix, el torn de pati, la coordinadora de la Marta i la mateixa Marta. Cadascú sap què ha de fer, i la Vero només ha fet 1 clic per a enviar-los tots."],
    ["Proposta d'Horaria · 1r A", "Propuesta de Horaria · 1.º A", "Proposta d'Horaria · 1r A"],
    ["pati", "patio", "pati"],
    ["6 franges ·", "6 franjas ·", "6 franges ·"],
    ["· Cap grup sense cobrir ✓", "· Ningún grupo sin cubrir ✓", "· Cap grup sense cobrir ✓"],
    ["Per a", "Para", "Per a"],
    ["· coordinadora", "· coordinadora", "· coordinadora"],
    ["La Marta, tutora de 1r A, es lleva amb febre.", "Marta, tutora de 1.º A, se levanta con fiebre.", "La Marta, tutora de 1r A, s'alça amb febre."],
    ["7 passos guiats", "7 pasos guiados", "7 passos guiats"],
    ["Mòbil de la Marta · tutora de 1r A", "Móvil de Marta · tutora de 1.º A", "Mòbil de la Marta · tutora de 1r A"],
    ["La Vero el rep a Avisos rebuts, amb les franges, el motiu i el grup. Just davall, Horaria li ofereix buscar la millor cobertura.", "Vero lo recibe en Avisos recibidos, con las franjas, el motivo y el grupo. Justo debajo, Horaria le ofrece buscar la mejor sustitución.", "La Vero el rep en Avisos rebuts, amb les franges, el motiu i el grup. Just davall, Horaria li oferix buscar la millor cobertura."],
    ["Arriba l'avís de la Marta…", "Llega el aviso de Marta…", "Arriba l'avís de la Marta…"],
    ["Les 6 franges del grup de la Marta, 1r A, ja tenen docent. El canvi queda registrat a l'historial i els deutes de TP es recalculen sols.", "Las 6 franjas del grupo de Marta, 1.º A, ya tienen docente. El cambio queda registrado en el historial y las deudas de TP se recalculan solas.", "Les 6 franges del grup de la Marta, 1r A, ja tenen docent. El canvi queda registrat en l'historial i els deutes de TP es recalculen sols."],
    ["Una demo guiada: tu fas els clics i nosaltres t'expliquem què passa a cada pas.", "Una demo guiada: tú haces los clics y nosotros te explicamos qué pasa en cada paso.", "Una demo guiada: tu fas els clics i nosaltres t'expliquem què passa en cada pas."],
    ["Viu-ho des dels dos costats: el mòbil de la Marta i l'ordinador de la Vero, la cap d'estudis. A cada pas et direm on has de prémer.", "Vívelo desde los dos lados: el móvil de Marta y el ordenador de Vero, la jefa de estudios. En cada paso te diremos dónde tienes que pulsar.", "Viu-ho des dels dos costats: el mòbil de la Marta i l'ordinador de la Vero, la cap d'estudis. En cada pas et direm on has de prémer."],
    ["Comença la demo", "Empieza la demo", "Comença la demo"],
    ["Uns 2 minuts", "Unos 2 minutos", "Uns 2 minuts"],
    ["8 passos guiats", "8 pasos guiados", "8 passos guiats"],
    ["Dades fictícies", "Datos ficticios", "Dades fictícies"],
    ["↺ Torna-la a veure", "↺ Vuelve a verla", "↺ Torna-la a veure"],
    ["o explora el simulador complet, com tu vulguis, lliurement →", "o explora el simulador completo, como tú quieras, libremente →", "o explora el simulador complet, com tu vulgues, lliurement →"],
    ["← Enrere", "← Atrás", "← Arrere"],
    ["Següent →", "Siguiente →", "Següent →"],
    ["Finalitzar ✓", "Finalizar ✓", "Finalitzar ✓"],
    ["Prem aquí", "Pulsa aquí", "Prem ací"],
    ["Progrés de la demo", "Progreso de la demo", "Progrés de la demo"],
    ["Tornar a començar", "Volver a empezar", "Tornar a començar"],
    ["Pas {n} de {t}", "Paso {n} de {t}", "Pas {n} de {t}"],
    ["Tu ho acabes de fer en {t}, llegint-ho tot.", "Tú lo acabas de hacer en {t}, leyéndolo todo.", "Tu ho acabes de fer en {t}, llegint-ho tot."],
    ["Mòbil de la Marta · docent", "Móvil de Marta · docente", "Mòbil de la Marta · docent"],
    ["La Marta avisa des del mòbil", "Marta avisa desde el móvil", "La Marta avisa des del mòbil"],
    ["No ha de trucar ni escriure a ningú. Obre l'app i marca les franges que no podrà fer.", "No tiene que llamar ni escribir a nadie. Abre la app y marca las franjas en las que no podrá estar.", "No ha de telefonar ni escriure a ningú. Obri l'app i marca les franges que no podrà fer."],
    ["Prem les franges per marcar-les", "Pulsa las franjas para marcarlas", "Prem les franges per a marcar-les"],
    ["Un toc i l'avís ja és enviat", "Un toque y el aviso ya está enviado", "Un toc i l'avís ja és enviat"],
    ["També pot avisar per WhatsApp, o ho pot fer direcció per ella. Tot arriba al mateix lloc.", "También puede avisar por WhatsApp, o puede hacerlo dirección por ella. Todo llega al mismo sitio.", "També pot avisar per WhatsApp, o ho pot fer direcció per ella. Tot arriba al mateix lloc."],
    ["Prem «Falto avui tot el dia»", "Pulsa «Falto hoy todo el día»", "Prem «Falte hui tot el dia»"],
    ["Ordinador de la Vero · cap d'estudis", "Ordenador de Vero · jefa de estudios", "Ordinador de la Vero · cap d'estudis"],
    ["L'avís arriba a l'instant", "El aviso llega al instante", "L'avís arriba a l'instant"],
    ["La Vero el rep a Avisos rebuts, amb les franges, el motiu i el grup. No ha de buscar res al WhatsApp.", "Vero lo recibe en Avisos recibidos, con las franjas, el motivo y el grupo. No tiene que buscar nada en WhatsApp.", "La Vero el rep en Avisos rebuts, amb les franges, el motiu i el grup. No ha de buscar res en el WhatsApp."],
    ["Prem l'avís de la Marta per obrir-lo", "Pulsa el aviso de Marta para abrirlo", "Prem l'avís de la Marta per a obrir-lo"],
    ["Demana una proposta a Horaria", "Pide una propuesta a Horaria", "Demana una proposta a Horaria"],
    ["Horaria creua els horaris de tot el claustre, els deutes de Treball Personal i les normes del vostre centre.", "Horaria cruza los horarios de todo el claustro, las deudas de Trabajo Personal y las normas de vuestro centro.", "Horaria creua els horaris de tot el claustre, els deutes de Treball Personal i les normes del vostre centre."],
    ["Prem «Proposa cobertura amb Horaria»", "Pulsa «Proponer sustitución con Horaria»", "Prem «Proposa cobertura amb Horaria»"],
    ["Horaria", "Horaria", "Horaria"],
    ["Horaria t'explica què ha fet", "Horaria te explica qué ha hecho", "Horaria t'explica què ha fet"],
    ["En segons revisa 24 horaris. Cap tutor amb grup es mou i la feina es reparteix perquè no la facin sempre els mateixos.", "En segundos revisa 24 horarios. Ningún tutor con grupo se mueve y el trabajo se reparte para que no lo hagan siempre los mismos.", "En segons revisa 24 horaris. Cap tutor amb grup es mou i la faena es repartix perquè no la facen sempre els mateixos."],
    ["Prem la proposta per veure-la en detall", "Pulsa la propuesta para verla en detalle", "Prem la proposta per a veure-la en detall"],
    ["Horaria està preparant la proposta…", "Horaria está preparando la propuesta…", "Horaria està preparant la proposta…"],
    ["Cada franja, amb el seu perquè", "Cada franja, con su porqué", "Cada franja, amb el seu perquè"],
    ["Qui cobreix cada franja i per què, què canvia i qui s'ha descartat. Pots canviar qualsevol franja abans d'aplicar-la.", "Quién sustituye en cada franja y por qué, qué cambia y a quién se ha descartado. Puedes cambiar cualquier franja antes de aplicarla.", "Qui cobrix cada franja i per què, què canvia i qui s'ha descartat. Pots canviar qualsevol franja abans d'aplicar-la."],
    ["Prem «Aplicar proposta»", "Pulsa «Aplicar propuesta»", "Prem «Aplicar proposta»"],
    ["Llegeix la proposta…", "Lee la propuesta…", "Llig la proposta…"],
    ["Avui · horari del dia", "Hoy · horario del día", "Hui · horari del dia"],
    ["L'horari del dia, actualitzat", "El horario del día, actualizado", "L'horari del dia, actualitzat"],
    ["Les 6 franges de 1r A ja tenen docent. El canvi queda registrat a l'historial i els deutes de TP es recalculen sols.", "Las 6 franjas de 1.º A ya tienen docente. El cambio queda registrado en el historial y las deudas de TP se recalculan solas.", "Les 6 franges de 1r A ja tenen docent. El canvi queda registrat en l'historial i els deutes de TP es recalculen sols."],
    ["Prem «Següent» per veure qui rep l'avís", "Pulsa «Siguiente» para ver quién recibe el aviso", "Prem «Següent» per a veure qui rep l'avís"],
    ["Aplicant la proposta…", "Aplicando la propuesta…", "Aplicant la proposta…"],
    ["Correus automàtics", "Correos automáticos", "Correus automàtics"],
    ["Tothom rep el seu correu", "Todos reciben su correo", "Tothom rep el seu correu"],
    ["Qui cobreix, el torn de pati, la coordinació i la mateixa Marta. Cadascú sap què ha de fer, i la Vero no ha escrit cap missatge.", "Quien sustituye, el turno de patio, la coordinación y la propia Marta. Cada uno sabe qué tiene que hacer, y Vero no ha escrito ningún mensaje.", "Qui cobrix, el torn de pati, la coordinació i la mateixa Marta. Cadascú sap què ha de fer, i la Vero no ha escrit cap missatge."],
    ["Prem «Finalitzar» per acabar", "Pulsa «Finalizar» para terminar", "Prem «Finalitzar» per a acabar"],
    ["Enviant els correus…", "Enviando los correos…", "Enviant els correus…"],

    // ── Funcionalitats ──
    ['Les 10 funcionalitats que necessita el teu centre', 'Las 10 funcionalidades que necesita tu centro', 'Les 10 funcionalitats que necessita el teu centre'],
    ["Una sola eina per a tota la gestió d'absències, cobertures i horaris de tot el claustre.", 'Una sola herramienta para toda la gestión de ausencias, sustituciones y horarios de todo el claustro.', "Una sola eina per a tota la gestió d'absències, cobertures i horaris de tot el claustre."],

    ["Avís d'absència des del mòbil", 'Aviso de ausencia desde el móvil', "Avís d'absència des del mòbil"],
    ["Senzill i ràpid — els docents ho adopten sense formació. Centralitza tots els avisos (WhatsApp, correu electrònic, trucades) en un sol canal per a la cap d'estudis.", 'Sencillo y rápido — los docentes lo adoptan sin formación. Centraliza todos los avisos (WhatsApp, correo electrónico, llamadas) en un único canal para la jefatura de estudios.', "Senzill i ràpid — els docents ho adopten sense formació. Centralitza tots els avisos (WhatsApp, correu electrònic, trucades) en un sol canal per a la cap d'estudis."],
    ["La cap d'estudis també pot avisar i gestionar l'absència directament des d'Horaria, de dues maneres: amb", 'La jefatura de estudios también puede avisar y gestionar la ausencia directamente desde Horaria, de dos maneras: con', "La cap d'estudis també pot avisar i gestionar l'absència directament des d'Horaria, de dues maneres: amb"],
    ['Informació extra del dia', 'Información extra del día', 'Informació extra del dia'],
    [', afegint context sense registrar encara la cobertura, o amb', ', añadiendo contexto sin registrar todavía la sustitución, o con', ', afegint context sense registrar encara la cobertura, o amb'],
    ['Cobertura manual', 'Sustitución manual', 'Cobertura manual'],
    [', registrant-la ella mateixa des del primer moment.', ', registrándola ella misma desde el primer momento.', ', registrant-la ella mateixa des del primer moment.'],
    ['Docent avisa', 'El docente avisa', 'Docent avisa'],
    ["Des de l'app", 'Desde la app', "Des de l'app"],
    ['Per WhatsApp', 'Por WhatsApp', 'Per WhatsApp'],
    ["Cap d'estudis avisa", 'La jefatura de estudios avisa', "Cap d'estudis avisa"],
    ["Avís d'absència des de l'app", 'Aviso de ausencia desde la app', "Avís d'absència des de l'app"],
    ["Avís d'absència per WhatsApp", 'Aviso de ausencia por WhatsApp', "Avís d'absència per WhatsApp"],
    ["Informació extra del dia registrada per la cap d'estudis", 'Información extra del día registrada por la jefatura de estudios', "Informació extra del dia registrada per la cap d'estudis"],
    ["Cobertura manual registrada per la cap d'estudis", 'Sustitución manual registrada por la jefatura de estudios', "Cobertura manual registrada per la cap d'estudis"],

    ['Proposta de cobertures amb IA', 'Propuesta de sustituciones con IA', 'Proposta de cobertures amb IA'],
    ["La IA fa el 90 % de la feina intel·lectual. Analitza horaris, deutes de TP i normes del centre per proposar qui cobreix cada franja. El 10 % restant és la teva confirmació.", "La IA hace el 90 % del trabajo intelectual. Analiza horarios, deudas de CO/COMP y normas del centro para proponer quién cubre cada franja. El 10 % restante es tu confirmación.", "La IA fa el 90 % de la feina intel·lectual. Analitza horaris, deutes de CO/COMP i normes del centre per a proposar qui cobreix cada franja. El 10 % restant és la teua confirmació."],
    ["Amb el Chat Horaria, l'assistent expert en cobertures, explica-li qui s'absenta i la IA raona en veu alta: consulta els horaris, comprova els deutes de TP i proposa qui cobreix cada franja.", "Con el Chat Horaria, el asistente experto en sustituciones, cuéntale quién se ausenta y la IA razona en voz alta: consulta los horarios, comprueba las deudas de CO/COMP y propone quién cubre cada franja.", "Amb el Chat Horaria, l'assistent expert en cobertures, explica-li qui s'absenta i la IA raona en veu alta: consulta els horaris, comprova els deutes de CO/COMP i proposa qui cobreix cada franja."],
    ['Conversa natural:', 'Conversación natural:', 'Conversa natural:'],
    ['"i si en Carles no pot?" — la IA respon i recalcula.', '"¿y si Carlos no puede?" — la IA responde y recalcula.', '"i si en Carles no pot?" — la IA respon i recalcula.'],
    ['Un clic per aplicar:', 'Un clic para aplicar:', 'Un clic per a aplicar:'],
    ["la proposta es registra directament a l'app.", 'la propuesta se registra directamente en la app.', "la proposta es registra directament a l'app."],
    ['Notificació automàtica:', 'Notificación automática:', 'Notificació automàtica:'],
    ['les persones afectades pels canvis queden notificades per correu electrònic, amb els canvis i el que han de fer.', 'las personas afectadas por los cambios quedan notificadas por correo electrónico, con los cambios y lo que deben hacer.', 'les persones afectades pels canvis queden notificades per correu electrònic, amb els canvis i el que han de fer.'],
    ['Chat Horaria — proposta de cobertures amb IA', 'Chat Horaria — propuesta de sustituciones con IA', 'Chat Horaria — proposta de cobertures amb IA'],

    ['Graella grups × franges', 'Cuadrícula grupos × franjas', 'Graella grups × franges'],
    ["La visió exacta que necessita la cap d'estudis a primera hora del matí: tots els grups, totes les franges, d'un cop d'ull. Veus immediatament quins grups queden sense cobrir.", 'La visión exacta que necesita la jefatura de estudios a primera hora de la mañana: todos los grupos, todas las franjas, de un vistazo. Ves de inmediato qué grupos quedan sin cubrir.', "La visió exacta que necessita la cap d'estudis a primera hora del matí: tots els grups, totes les franges, d'un colp d'ull. Veus immediatament quins grups queden sense cobrir."],
    ['Graella amb tots els grups resolts', 'Cuadrícula con todos los grupos resueltos', 'Graella amb tots els grups resolts'],
    ['Graella amb els grups per resoldre', 'Cuadrícula con los grupos por resolver', 'Graella amb els grups per resoldre'],

    ["Registre d'absències i informes", 'Registro de ausencias e informes', "Registre d'absències i informes"],
    ["Classificació per criteris ATRI. Genera registre automàtic mensual i anual en format visual, amb taules i gràfiques. També es pot descarregar en format PDF o Excel per a la PGA, presa de decisions i inspeccions.", "Clasificación por criterios del Portal virtual de gestiones docentes. Genera registro automático mensual y anual en formato visual, con tablas y gráficos. También se puede descargar en formato PDF o Excel para la PGA, la toma de decisiones e inspecciones.", "Classificació per criteris OVIDOC. Genera registre automàtic mensual i anual en format visual, amb taules i gràfiques. També es pot descarregar en format PDF o Excel per a la PGA, presa de decisions i inspeccions."],
    ["📄 Veure PDF d'exemple", '📄 Ver PDF de ejemplo', "📄 Veure PDF d'exemple"],
    ["📊 Descarregar Excel d'exemple", '📊 Descargar Excel de ejemplo', "📊 Descarregar Excel d'exemple"],
    ["Historial d'absències i informes", 'Historial de ausencias e informes', "Historial d'absències i informes"],

    ['Gestió del personal substitut', 'Gestión del personal sustituto', 'Gestió del personal substitut'],
    ["HorariaPro digitalitza l'horari diari i setmanal, sempre a mà per a tot el claustre. La cap d'estudis edita els horaris i els canvis s'actualitzen a l'instant, de manera que qualsevol membre interí o substitut té accés al seu horari actualitzat des del primer minut a l'escola. Així, tot el claustre disposa sempre de la versió més recent, des de qualsevol dispositiu.", 'HorariaPro digitaliza el horario diario y semanal, siempre a mano para todo el claustro. La jefatura de estudios edita los horarios y los cambios se actualizan al instante, de modo que cualquier miembro interino o sustituto tiene acceso a su horario actualizado desde el primer minuto en el centro. Así, todo el claustro dispone siempre de la versión más reciente, desde cualquier dispositivo.', "HorariaPro digitalitza l'horari diari i setmanal, sempre a mà per a tot el claustre. La cap d'estudis edita els horaris i els canvis s'actualitzen a l'instant, de manera que qualsevol membre interí o substitut té accés al seu horari actualitzat des del primer minut a l'escola. Així, tot el claustre disposa sempre de la versió més recent, des de qualsevol dispositiu."],
    ["També es pot descarregar en format PDF per tenir l'última versió del teu horari enganxada a la teva aula.", 'También se puede descargar en formato PDF para tener la última versión de tu horario pegada en tu aula.', "També es pot descarregar en format PDF per a tindre l'última versió del teu horari penjada a la teua aula."],
    ['Horari del personal substitut', 'Horario del personal sustituto', 'Horari del personal substitut'],

    ["Seguiment de deutes de TP", "Seguimiento de deudas de CO/COMP", "Seguiment de deutes de CO/COMP"],
    ["Tant la cap d'estudis com cada docent tenen control total sobre el Treball Personal acumulat. Horaria el té en compte per repartir cobertures de forma equitativa.", "Tanto la jefatura de estudios como cada docente tienen control total sobre las horas complementarias (CO/COMP) acumuladas. Horaria lo tiene en cuenta para repartir las sustituciones de forma equitativa.", "Tant la cap d'estudis com cada docent tenen control total sobre les hores complementàries (CO/COMP) acumulades. Horaria el té en compte per a repartir cobertures de forma equitativa."],
    ['Com ho veu la docent', 'Cómo lo ve el docente', 'Com ho veu la docent'],
    ["Com ho veu la cap d'estudis", 'Cómo lo ve la jefatura de estudios', "Com ho veu la cap d'estudis"],
    ["Deutes de TP vistos pel docent", "Deudas de CO/COMP vistas por el docente", "Deutes de CO/COMP vistos pel docent"],
    ["Deutes de TP vistos per la cap d'estudis", "Deudas de CO/COMP vistas por la jefatura de estudios", "Deutes de CO/COMP vistos per la cap d'estudis"],

    ['Gestió de sortides i acompanyants', 'Gestión de salidas y acompañantes', 'Gestió de sortides i acompanyants'],
    ["Organitza qui acompanya una sortida i gestiona automàticament les cobertures dels mestres que aquella sortida genera al centre.", 'Organiza quién acompaña una salida y gestiona automáticamente las sustituciones de los maestros que esa salida genera en el centro.', "Organitza qui acompanya una eixida i gestiona automàticament les cobertures dels mestres que aquella eixida genera al centre."],
    ['Hi ha dues categories d\'acompanyants a les sortides:', 'Hay dos categorías de acompañantes en las salidas:', "Hi ha dues categories d'acompanyants a les eixides:"],
    ['Millor opció:', 'Mejor opción:', 'Millor opció:'],
    ['docents que estan amb el grup durant el dia de la sortida.', 'docentes que están con el grupo durante el día de la salida.', "docents que estan amb el grup durant el dia de l'eixida."],
    ['Per afinitat setmanal:', 'Por afinidad semanal:', 'Per afinitat setmanal:'],
    ['docents que al llarg de la setmana entren i treballen amb el grup.', 'docentes que a lo largo de la semana entran y trabajan con el grupo.', 'docents que al llarg de la setmana entren i treballen amb el grup.'],
    ['Gestió de sortides i acompanyants', 'Gestión de salidas y acompañantes', 'Gestió d\'eixides i acompanyants'],

    ['Torns de pati', 'Turnos de patio', 'Torns de pati'],
    ["Cada docent veu els seus torns de pati de la setmana des del mòbil. Com a cap d'estudis pots configurar l'assignació setmanal en un sol lloc amb ajuda de la IA. Els torns s'actualitzen per cada baixa/substitut que entra a l'escola automàticament.", 'Cada docente ve sus turnos de patio de la semana desde el móvil. Como jefatura de estudios puedes configurar la asignación semanal en un solo lugar con ayuda de la IA. Los turnos se actualizan automáticamente por cada baja/sustituto que entra en el centro.', "Cada docent veu els seus torns de pati de la setmana des del mòbil. Com a cap d'estudis pots configurar l'assignació setmanal en un sol lloc amb ajuda de la IA. Els torns s'actualitzen per cada baixa/substitut que entra a l'escola automàticament."],
    ['Vista de la docent', 'Vista del docente', 'Vista de la docent'],
    ["Vista de la cap d'estudis", 'Vista de la jefatura de estudios', "Vista de la cap d'estudis"],
    ['Torns de pati vistos per la docent', 'Turnos de patio vistos por el docente', 'Torns de pati vistos per la docent'],
    ["Torns de pati vistos per la cap d'estudis", 'Turnos de patio vistos por la jefatura de estudios', "Torns de pati vistos per la cap d'estudis"],

    ['Compactació per jornada intensiva', 'Compactación por jornada intensiva', 'Compactació per jornada intensiva'],
    ['Beta', 'Beta', 'Beta'],
    ["Genera automàticament els horaris compactats per a les jornades intensives d'inici i fi de curs, sense haver-los de recalcular manualment. Permet establir normes, pautes i regles noves personalitzades.", 'Genera automáticamente los horarios compactados para las jornadas intensivas de inicio y fin de curso, sin tener que recalcularlos manualmente. Permite establecer normas, pautas y reglas nuevas personalizadas.', "Genera automàticament els horaris compactats per a les jornades intensives d'inici i fi de curs, sense haver-los de recalcular manualment. Permet establir normes, pautes i regles noves personalitzades."],
    ['Regles i normes', 'Reglas y normas', 'Regles i normes'],
    ['Generació IA', 'Generación IA', 'Generació IA'],
    ['Regles de compactació per jornada intensiva', 'Reglas de compactación por jornada intensiva', 'Regles de compactació per jornada intensiva'],

    ['Gestió de baixes, curtes i llargues', 'Gestión de bajas, cortas y largas', 'Gestió de baixes, curtes i llargues'],
    ["Registra qui està de baixa —d'un dia o de mesos— amb data d'inici i data de fi prevista. Assigna un substitut o substituta i la IA li genera l'horari i les cobertures com si fos el titular o la titular, des del primer dia.", 'Registra quién está de baja —de un día o de meses— con fecha de inicio y fecha de fin prevista. Asigna un sustituto o sustituta y la IA le genera el horario y las sustituciones como si fuera el titular, desde el primer día.', "Registra qui està de baixa —d'un dia o de mesos— amb data d'inici i data de fi prevista. Assigna un substitut o substituta i la IA li genera l'horari i les cobertures com si fos el titular o la titular, des del primer dia."],
    ["El substitut o substituta accedeix a l'aplicació amb el seu propi correu XTEC des del moment en què es dona d'alta la baixa, sense cap gestió manual addicional. Quan el titular es reincorpora, tanques la baixa i tot queda registrat automàticament a l'apartat d'Historial.", 'El sustituto o sustituta accede a la aplicación con su propio correo corporativo desde el momento en que se da de alta la baja, sin ninguna gestión manual adicional. Cuando el titular se reincorpora, cierras la baja y todo queda registrado automáticamente en el apartado de Historial.', "El substitut o substituta accedeix a l'aplicació amb el seu propi correu corporatiu des del moment en què es dona d'alta la baixa, sense cap gestió manual addicional. Quan el titular es reincorpora, tanques la baixa i tot queda registrat automàticament a l'apartat d'Historial."],
    ['Panell de registre i gestió', 'Panel de registro y gestión', 'Panell de registre i gestió'],
    ['Sistema de nova baixa', 'Sistema de nueva baja', 'Sistema de nova baixa'],
    ['Panell de registre i gestió de baixes', 'Panel de registro y gestión de bajas', 'Panell de registre i gestió de baixes'],

    // ── Perfils ──
    ['Equip directiu', 'Equipo directivo', 'Equip directiu'],
    ['Docents', 'Docentes', 'Docents'],
    ['2 clics', '2 clics', '2 clics'],
    ['per confirmar una cobertura', 'para confirmar una sustitución', 'per a confirmar una cobertura'],
    ['PDF i Excel', 'PDF y Excel', 'PDF i Excel'],
    ['per a la inspecció i la memòria del curs', 'para la inspección y la memoria del curso', 'per a la inspecció i la memòria del curs'],
    ['30 s', '30 s', '30 s'],
    ['per avisar una absència', 'para avisar de una ausencia', "per a avisar d'una absència"],
    ['Presentat al Servei Educatiu Vallès Occidental III', 'Presentado en el Servicio Educativo Vallès Occidental III', 'Presentat al Servei Educatiu Vallès Occidental III'],
    ["Seminari de caps d'estudis · setembre de 2026 →", 'Seminario de jefaturas de estudios · septiembre de 2026 →', "Seminari de caps d'estudis · setembre de 2026 →"],
    ['Crònica del seminari', 'Crónica del seminario', 'Crònica del seminari'],
    ['Tria el teu perfil', 'Elige tu perfil', 'Tria el teu perfil'],
    ["Descobreix en un clic com t'ajuda HorariaPro segons el teu rol al centre.", 'Descubre en un clic cómo te ayuda HorariaPro según tu rol en el centro.', "Descobreix en un clic com t'ajuda HorariaPro segons el teu rol al centre."],
    ["Com a cap d'estudis...", 'Como jefatura de estudios...', "Com a cap d'estudis..."],
    ['Com a equip directiu...', 'Como equipo directivo...', 'Com a equip directiu...'],
    ['Com a docent...', 'Como docente...', 'Com a docent...'],
    ["Com a cap d'estudis", 'Como jefatura de estudios', "Com a cap d'estudis"],
    ["Oblida't dels papers i les trucades", 'Olvídate de los papeles y las llamadas', "Oblida't dels papers i les trucades"],
    ["L'app que organitza les cobertures i et retorna les tardes lliures.", 'La app que organiza las sustituciones y te devuelve las tardes libres.', "L'app que organitza les cobertures i et retorna les vesprades lliures."],
    ["Rep l'avís, consulta la proposta de la IA i confirma la cobertura en dos clics. HorariaPro fa la feina administrativa perquè tu et puguis centrar en la pedagògica.", 'Recibe el aviso, consulta la propuesta de la IA y confirma la sustitución en dos clics. HorariaPro hace el trabajo administrativo para que tú puedas centrarte en el pedagógico.', "Rep l'avís, consulta la proposta de la IA i confirma la cobertura en dos clics. HorariaPro fa la feina administrativa perquè tu et pugues centrar en la pedagògica."],
    ["Rep el correu d'avís en el moment que el docent envia l'absència", 'Recibe el correo de aviso en el momento en que el docente envía la ausencia', "Rep el correu d'avís en el moment que el docent envia l'absència"],
    ['La IA proposa qui cobreix cada franja segons les normes del centre', 'La IA propone quién cubre cada franja según las normas del centro', 'La IA proposa qui cobreix cada franja segons les normes del centre'],
    ['Confirma o modifica la proposta amb un sol clic', 'Confirma o modifica la propuesta con un solo clic', 'Confirma o modifica la proposta amb un sol clic'],
    ['Els docents afectats reben la notificació automàticament', 'Los docentes afectados reciben la notificación automáticamente', 'Els docents afectats reben la notificació automàticament'],
    ['Defineix les teves pròpies normes de cobertura per a la IA', 'Define tus propias normas de sustitución para la IA', 'Defineix les teues pròpies normes de cobertura per a la IA'],
    ['Gestiona horaris i altes/baixes de personal des de l\'app', 'Gestiona horarios y altas/bajas de personal desde la app', "Gestiona horaris i altes/baixes de personal des de l'app"],
    ["100 % al navegador — ni tu ni cap docent heu d'instal·lar res. Funciona des del mòbil, la tauleta o l'ordinador, en línia.", '100 % en el navegador — ni tú ni ningún docente tenéis que instalar nada. Funciona desde el móvil, la tableta o el ordenador, en línea.', "100 % al navegador — ni tu ni cap docent heu d'instal·lar res. Funciona des del mòbil, la tauleta o l'ordinador, en línia."],
    ['Guia HorariaPro', 'Guía HorariaPro', 'Guia HorariaPro'],
    ['Com organitzar les cobertures del professorat — guia completa', 'Cómo organizar las sustituciones del profesorado — guía completa', 'Com organitzar les cobertures del professorat — guia completa'],

    ['Com a equip directiu', 'Como equipo directivo', 'Com a equip directiu'],
    ['Visibilitat total del centre en temps real', 'Visibilidad total del centro en tiempo real', 'Visibilitat total del centre en temps real'],
    ["Director/a i secretaria tenen accés als informes d'absències, el registre de cobertures i els deutes de TP de tot el claustre.", "Dirección y secretaría tienen acceso a los informes de ausencias, el registro de sustituciones y las deudas de CO/COMP de todo el claustro.", "Director/a i secretaria tenen accés als informes d'absències, el registre de cobertures i els deutes de CO/COMP de tot el claustre."],
    ["Resum diari, setmanal, mensual i anual de l'estat del centre", 'Resumen diario, semanal, mensual y anual del estado del centro', "Resum diari, setmanal, mensual i anual de l'estat del centre"],
    ['Historial complet per docent, motiu i data', 'Historial completo por docente, motivo y fecha', 'Historial complet per docent, motiu i data'],
    ["Control de permisos ATRI amb avís integrat al formulari", "Control de permisos del Portal virtual de gestiones docentes con aviso integrado en el formulario", "Control de permisos OVIDOC amb avís integrat al formulari"],
    ['Registre de justificants mèdics requerits', 'Registro de justificantes médicos requeridos', 'Registre de justificants mèdics requerits'],
    ["Accés al panell d'administració de normes de la IA", 'Acceso al panel de administración de normas de la IA', "Accés al panell d'administració de normes de la IA"],
    ["Tot en un mateix lloc, en format PDF o Excel per complementar les dades per a la inspecció o per elaborar la memòria del curs", 'Todo en un mismo lugar, en formato PDF o Excel para complementar los datos para la inspección o para elaborar la memoria del curso', "Tot en un mateix lloc, en format PDF o Excel per a complementar les dades per a la inspecció o per a elaborar la memòria del curs"],

    ['Com a docent', 'Como docente', 'Com a docent'],
    ['Avisar una absència: 30 segons des del mòbil', 'Avisar de una ausencia: 30 segundos desde el móvil', 'Avisar una absència: 30 segons des del mòbil'],
    ["Sense trucades, sense paper, sense esperar. El docent selecciona les franges, el motiu i envia. Punt.", 'Sin llamadas, sin papel, sin esperar. El docente selecciona las franjas, el motivo y envía. Punto.', "Sense trucades, sense paper, sense esperar. El docent selecciona les franges, el motiu i envia. Punt."],
    ['Formulari simplificat, accessible des de qualsevol dispositiu', 'Formulario simplificado, accesible desde cualquier dispositivo', 'Formulari simplificat, accessible des de qualsevol dispositiu'],
    ['Consulta les teves cobertures del dia en temps real', 'Consulta tus sustituciones del día en tiempo real', 'Consulta les teues cobertures del dia en temps real'],
    ["Historial de les teves absències i deutes de TP", "Historial de tus ausencias y deudas de CO/COMP", "Historial de les teues absències i deutes de CO/COMP"],
    ["Avís automàtic si el motiu requereix gestió per ATRI", "Aviso automático si el motivo requiere gestión por el Portal virtual de gestiones docentes", "Avís automàtic si el motiu requereix gestió per OVIDOC"],
    ['Accés directe amb enllaç personalitzat per escola', 'Acceso directo con enlace personalizado por centro', 'Accés directe amb enllaç personalitzat per escola'],

    // ── Preus ──
    ['Sense permanència. Sense sorpreses.', 'Sin permanencia. Sin sorpresas.', 'Sense permanència. Sense sorpreses.'],
    ['Paga 10 mesos · Juliol i agost, gratis · Suport directe inclòs · Cancel·la quan vulguis.', 'Paga 10 meses · Julio y agosto, gratis · Soporte directo incluido · Cancela cuando quieras.', 'Paga 10 mesos · Juliol i agost, gratis · Suport directe inclòs · Cancel·la quan vulgues.'],
    ['Període de facturació', 'Período de facturación', 'Període de facturació'],
    ['Mensual', 'Mensual', 'Mensual'],
    ['Anual', 'Anual', 'Anual'],
    ['1 sola factura', '1 sola factura', '1 sola factura'],
    ['Gratuït', 'Gratuito', 'Gratuït'],
    ['3 mesos o 90 propostes IA — el que arribi primer', '3 meses o 90 propuestas IA — lo que llegue primero', '3 mesos o 90 propostes IA — el que arribe primer'],
    ['✓ Sense introduir la targeta de crèdit', '✓ Sin introducir la tarjeta de crédito', '✓ Sense introduir la targeta de crèdit'],
    ['Proposta de cobertures amb IA (90 u.)', 'Propuesta de sustituciones con IA (90 u.)', 'Proposta de cobertures amb IA (90 u.)'],
    ['Notificacions automàtiques amb Gmail (XTEC)', 'Notificaciones automáticas con Gmail', 'Notificacions automàtiques amb Gmail'],
    ['Normes i context IA personalitzat', 'Normas y contexto IA personalizado', 'Normes i context IA personalitzat'],
    ["Historial i informes d'absències (ATRI)", "Historial e informes de ausencias (Portal virtual de gestiones docentes)", "Historial i informes d'absències (OVIDOC)"],
    ['Suport 24 h', 'Soporte 24 h', 'Suport 24 h'],
    ['Gestió dels torns del pati (3 u.)', 'Gestión de los turnos de patio (3 u.)', 'Gestió dels torns del pati (3 u.)'],
    ['Gestió de sortides amb acompanyants (10 u.)', 'Gestión de salidas con acompañantes (10 u.)', "Gestió d'eixides amb acompanyants (10 u.)"],
    ["Gestió del Treball Personal (10 u.)", "Gestión de las horas complementarias CO/COMP (10 u.)", "Gestió de les hores complementàries CO/COMP (10 u.)"],
    ['⚡ Integra HorariaPro ara mateix', '⚡ Integra HorariaPro ahora mismo', '⚡ Integra HorariaPro ara mateix'],
    ["El pla s'adapta a la teva plantilla", 'El plan se adapta a tu plantilla', "El pla s'adapta a la teua plantilla"],
    ["Calcula l'estalvi de fer servir HorariaPro al teu centre", 'Calcula el ahorro de usar HorariaPro en tu centro', "Calcula l'estalvi de fer servir HorariaPro al teu centre"],
    ['Tornar a la pàgina principal', 'Volver a la página principal', 'Tornar a la pàgina principal'],
    ['Estàndard', 'Estándar', 'Estàndard'],
    ['/mes + IVA', '/mes + IVA', '/mes + IVA'],
    ['/any + IVA', '/año + IVA', '/any + IVA'],
    ["Es cobra 10 mesos a l'any · juliol i agost, gratis", 'Se cobra 10 meses al año · julio y agosto, gratis', "Es cobra 10 mesos a l'any · juliol i agost, gratis"],
    ['Un sol pagament i una sola factura · juliol i agost inclosos', 'Un solo pago y una sola factura · julio y agosto incluidos', 'Un sol pagament i una sola factura · juliol i agost inclosos'],
    ['€/professional de mitjana', '€/profesional de media', '€/professional de mitjana'],
    ['€/professional i any', '€/profesional y año', '€/professional i any'],
    ['professionals', 'profesionales', 'professionals'],
    ['Fins a 25', 'Hasta 25', 'Fins a 25'],
    ['Gestió dels torns del pati', 'Gestión de los turnos de patio', 'Gestió dels torns del pati'],
    ['Gestió de sortides amb acompanyants', 'Gestión de salidas con acompañantes', "Gestió d'eixides amb acompanyants"],
    ["Gestió del Treball Personal", "Gestión de las horas complementarias CO/COMP", "Gestió de les hores complementàries CO/COMP"],
    ["Gestió d'horaris de jornada intensiva", 'Gestión de horarios de jornada intensiva', "Gestió d'horaris de jornada intensiva"],
    ['Chat Horaria per WhatsApp', 'Chat Horaria por WhatsApp', 'Chat Horaria per WhatsApp'],
    ['Sol·licitar demo →', 'Solicitar demo →', 'Sol·licitar demo →'],
    ['⚡ Integra ara', '⚡ Integra ahora', '⚡ Integra ara'],
    ['Preguntes freqüents', 'Preguntas frecuentes', 'Preguntes freqüents'],
    ['Resolem els teus dubtes', 'Resolvemos tus dudas', 'Resolem els teus dubtes'],
    ['Si en tens més, escriu-nos — responem en menys de 24 h.', 'Si tienes más, escríbenos — respondemos en menos de 24 h.', 'Si en tens més, escriu-nos — responem en menys de 24 h.'],

    // ── FAQ ──
    ['Cal instal·lar alguna cosa?', '¿Hay que instalar algo?', 'Cal instal·lar alguna cosa?'],
    ["No. Funciona 100 % al navegador, des del mòbil, la tauleta o l'ordinador. Ni la cap d'estudis ni el professorat han d'instal·lar res.", 'No. Funciona 100 % en el navegador, desde el móvil, la tableta o el ordenador. Ni la jefatura de estudios ni el profesorado tienen que instalar nada.', "No. Funciona 100 % al navegador, des del mòbil, la tauleta o l'ordinador. Ni la cap d'estudis ni el professorat han d'instal·lar res."],
    ['Com accedeixen els docents? Necessiten contrasenya?', '¿Cómo acceden los docentes? ¿Necesitan contraseña?', 'Com accedeixen els docents? Necessiten contrasenya?'],
    ["Cada docent entra amb el seu correu XTEC o corporatiu del centre (si en teniu). Sense comptes externs ni contrasenyes innecessàries.", "Cada docente entra con su correo corporativo del centro (o el correo educativo de su administración). Sin cuentas externas ni contraseñas innecesarias.", "Cada docent entra amb el seu correu corporatiu del centre (o el correu educatiu de la Conselleria). Sense comptes externs ni contrasenyes innecessàries."],
    ['Què passa amb les nostres dades si deixem d\'utilitzar HorariaPro?', '¿Qué pasa con nuestros datos si dejamos de utilizar HorariaPro?', "Què passa amb les nostres dades si deixem d'utilitzar HorariaPro?"],
    ["Tens dret a l'oblit: pots sol·licitar l'eliminació completa de totes les dades del centre en qualsevol moment.", 'Tienes derecho al olvido: puedes solicitar la eliminación completa de todos los datos del centro en cualquier momento.', "Tens dret a l'oblit: pots sol·licitar l'eliminació completa de totes les dades del centre en qualsevol moment."],
    ["On s'emmagatzemen les dades?", '¿Dónde se almacenan los datos?', "On s'emmagatzemen les dades?"],
    ["A servidors europeus (EU-West), seguint el RGPD i el reglament del Departament d'Educació. Cap dada surt de la Unió Europea.", "En servidores europeos (EU-West), siguiendo el RGPD y la normativa de la administración educativa. Ningún dato sale de la Unión Europea.", "A servidors europeus (EU-West), seguint el RGPD i la normativa de la Conselleria d'Educació. Cap dada ix de la Unió Europea."],
    ['Quant triga la implantació?', '¿Cuánto tarda la implantación?', 'Quant tarda la implantació?'],
    ["Entre uns dies i una setmana com a màxim, depenent de la mida del claustre (docents, educadors i altre personal). La implantació és gratuïta i inclou suport directe per configurar horaris i normes de cobertura.", 'Entre unos días y una semana como máximo, dependiendo del tamaño del claustro (docentes, educadores y otro personal). La implantación es gratuita e incluye soporte directo para configurar horarios y normas de sustitución.', "Entre uns dies i una setmana com a màxim, depenent de la mida del claustre (docents, educadors i altre personal). La implantació és gratuïta i inclou suport directe per a configurar horaris i normes de cobertura."],
    ['És compatible amb altres eines que ja utilitzem al centre?', '¿Es compatible con otras herramientas que ya utilizamos en el centro?', 'És compatible amb altres eines que ja utilitzem al centre?'],
    ["Sí. HorariaPro funciona de manera complementària a l'ecosistema de Google Workspace for Education (Gmail, Calendar) que ja fan servir la majoria de centres: les notificacions arriben directament al vostre correu, sense duplicar informació ni canviar cap altra eina.", 'Sí. HorariaPro funciona de manera complementaria al ecosistema de Google Workspace for Education (Gmail, Calendar) que ya usan la mayoría de centros: las notificaciones llegan directamente a vuestro correo, sin duplicar información ni cambiar ninguna otra herramienta.', "Sí. HorariaPro funciona de manera complementària a l'ecosistema de Google Workspace for Education (Gmail, Calendar) que ja fan servir la majoria de centres: les notificacions arriben directament al vostre correu, sense duplicar informació ni canviar cap altra eina."],
    ['Com decideix la IA qui cobreix cada franja?', '¿Cómo decide la IA quién cubre cada franja?', 'Com decideix la IA qui cobreix cada franja?'],
    ["Analitza horaris disponibles i deutes de Treball Personal (TP) acumulats, combinant-ho amb les normes de cobertura i el context personalitzat que cada centre defineix per a la IA — sempre repartint les cobertures de manera equitativa.", "Analiza los horarios disponibles y las deudas de horas complementarias presenciales (CO/COMP) acumuladas, combinándolo con las normas de sustitución y el contexto personalizado que cada centro define para la IA — siempre repartiendo las sustituciones de manera equitativa.", "Analitza horaris disponibles i deutes d'hores complementàries presencials (CO/COMP) acumulades, combinant-ho amb les normes de cobertura i el context personalitzat que cada centre defineix per a la IA — sempre repartint les cobertures de manera equitativa."],
    ['I si la proposta de la IA no és la que voldríem?', '¿Y si la propuesta de la IA no es la que querríamos?', 'I si la proposta de la IA no és la que voldríem?'],
    ['La cap d\'estudis pot editar-la abans de confirmar-la — és una proposta, no una decisió automàtica. A més, amb el Chat Horaria pots conversar directament amb la IA per afinar-la o corregir-la ("i si en Carles no pot?"), d\'una manera senzilla i intuïtiva.', 'La jefatura de estudios puede editarla antes de confirmarla — es una propuesta, no una decisión automática. Además, con el Chat Horaria puedes conversar directamente con la IA para afinarla o corregirla ("¿y si Carlos no puede?"), de una manera sencilla e intuitiva.', 'La cap d\'estudis pot editar-la abans de confirmar-la — és una proposta, no una decisió automàtica. A més, amb el Chat Horaria pots conversar directament amb la IA per a afinar-la o corregir-la ("i si en Carles no pot?"), d\'una manera senzilla i intuïtiva.'],
    ['Hi ha permanència o costos ocults?', '¿Hay permanencia o costes ocultos?', 'Hi ha permanència o costos ocults?'],
    ["No. Sense permanència, sense cost d'implantació, i es pot cancel·lar quan es vulgui.", 'No. Sin permanencia, sin coste de implantación, y se puede cancelar cuando se quiera.', "No. Sense permanència, sense cost d'implantació, i es pot cancel·lar quan es vulga."],
    ['Funciona per a instituts, o només per a primària?', '¿Funciona para institutos, o solo para primaria?', 'Funciona per a instituts, o només per a primària?'],
    ["Funciona per a qualsevol centre educatiu, sigui quin sigui el nivell: escoles d'educació infantil, CEIP o instituts.", 'Funciona para cualquier centro educativo, sea cual sea el nivel: escuelas de educación infantil, CEIP o institutos.', "Funciona per a qualsevol centre educatiu, siga quin siga el nivell: escoles d'educació infantil, CEIP o instituts."],

    // ── Tipus de centre (escola · CEE · institut escola · institut) ──
    ['Per a:', 'Para:', 'Per a:'],
    ['HorariaPro segons el tipus de centre', 'HorariaPro según el tipo de centro', 'HorariaPro segons el tipus de centre'],
    ['Tipus de centre', 'Tipo de centro', 'Tipus de centre'],
    ['Escoles', 'Escuelas', 'Escoles'],
    ['Educació especial', 'Educación especial', 'Educació especial'],
    ['Instituts escola', 'Institutos escuela', 'Instituts escola'],
    ['Instituts', 'Institutos', 'Instituts'],
    ['Per a tots els centres', 'Para todos los centros', 'Per a tots els centres'],
    ['Cada centre cobreix a la seva manera', 'Cada centro cubre a su manera', 'Cada centre cobreix a la seua manera'],
    ["A l'escola es tira de TP i de suports; a l'institut, del professorat de guàrdia; a l'institut escola, de totes dues coses alhora. HorariaPro aplica les normes del teu centre, no unes de genèriques.", 'En la escuela se tira de TP y de apoyos; en el instituto, del profesorado de guardia; en el instituto escuela, de las dos cosas a la vez. HorariaPro aplica las normas de tu centro, no unas genéricas.', "A l'escola es tira de TP i de suports; a l'institut, del professorat de guàrdia; a l'institut escola, de totes dues coses alhora. HorariaPro aplica les normes del teu centre, no unes de genèriques."],
    ["Escoles d'infantil i primària", 'Escuelas de infantil y primaria', "Escoles d'infantil i primària"],
    ["CEIP, escoles d'infantil i ZER", 'CEIP, escuelas infantiles y CRA', "CEIP, escoles d'infantil i CRA"],
    ['Primer qui ja és al grup o fa suport; el TP, només quan no hi ha res més, i amb el deute anotat perquè es retorni.', 'Primero quien ya está en el grupo o hace apoyo; el TP, solo cuando no hay nada más, y con la deuda anotada para que se devuelva.', 'Primer qui ja és al grup o fa suport; el TP, només quan no hi ha res més, i amb el deute anotat perquè es retorne.'],
    ['TP i deute de TP', 'TP y deuda de TP', 'TP i deute de TP'],
    ['Suports i desdoblaments', 'Apoyos y desdobles', 'Suports i desdoblaments'],
    ['Pati per cicles', 'Patio por ciclos', 'Pati per cicles'],
    ['Dimarts, 9:00', 'Martes, 9:00', 'Dimarts, 9:00'],
    ['Falta la tutora de 3r A.', 'Falta la tutora de 3.º A.', 'Falta la tutora de 3r A.'],
    ['Horaria:', 'Horaria:', 'Horaria:'],
    ['la mestra de suport del cicle ja és a 3r A. Ningú perd el TP.', 'la maestra de apoyo del ciclo ya está en 3.º A. Nadie pierde el TP.', 'la mestra de suport del cicle ja és a 3r A. Ningú perd el TP.'],
    ["Centres d'educació especial", 'Centros de educación especial', "Centres d'educació especial"],
    ['CEE, SIEI i escolaritat compartida', 'CEE, aulas específicas y escolaridad combinada', 'CEE, UECO i escolaritat compartida'],
    ["Grups petits que no es poden quedar sense un adult de referència. Horaria prioritza qui coneix els alumnes: educadores, vetlladores, PAE i especialistes.", 'Grupos pequeños que no se pueden quedar sin un adulto de referencia. Horaria prioriza a quien conoce al alumnado: educadoras, monitoras, auxiliares y especialistas.', "Grups xicotets que no es poden quedar sense un adult de referència. Horaria prioritza qui coneix l'alumnat: educadores, vetlladores, auxiliars i especialistes."],
    ['Educadores i PAE', 'Educadoras y auxiliares', 'Educadores i auxiliars'],
    ['Adult de referència', 'Adulto de referencia', 'Adult de referència'],
    ['Escolaritat compartida', 'Escolaridad combinada', 'Escolaritat compartida'],
    ['Dijous, 11:30', 'Jueves, 11:30', 'Dijous, 11:30'],
    ["Falta el tutor d'un grup de 6 alumnes.", 'Falta el tutor de un grupo de 6 alumnos.', "Falta el tutor d'un grup de 6 alumnes."],
    ["l'educadora del grup s'hi queda i la mestra d'audició i llenguatge hi fa la sessió.", 'la educadora del grupo se queda y la maestra de audición y lenguaje hace la sesión.', "l'educadora del grup s'hi queda i la mestra d'audició i llenguatge hi fa la sessió."],
    ["De P3 a 4t d'ESO, en un sol claustre", 'De 3 años a 4.º de ESO, en un solo claustro', "De 3 anys a 4t d'ESO, en un sol claustre"],
    ['Dues etapes amb normes diferents: TP a primària, guàrdies a secundària, i especialistes que fan classe a totes dues. Horaria aplica la norma que toca a cada grup.', 'Dos etapas con normas distintas: TP en primaria, guardias en secundaria, y especialistas que dan clase en las dos. Horaria aplica la norma que toca a cada grupo.', 'Dues etapes amb normes diferents: TP a primària, guàrdies a secundària, i especialistes que fan classe a totes dues. Horaria aplica la norma que toca a cada grup.'],
    ['TP a primària', 'TP en primaria', 'TP a primària'],
    ["Guàrdies a l'ESO", 'Guardias en la ESO', "Guàrdies a l'ESO"],
    ['Docents de les dues etapes', 'Docentes de las dos etapas', 'Docents de les dues etapes'],
    ['Dilluns, 10:00', 'Lunes, 10:00', 'Dilluns, 10:00'],
    ["Falten la tutora de 2n i el professor de Matemàtiques de 1r d'ESO.", 'Faltan la tutora de 2.º y el profesor de Matemáticas de 1.º de ESO.', "Falten la tutora de 2n i el professor de Matemàtiques de 1r d'ESO."],
    ["a 2n, el mestre de suport de cicle inicial; a 1r d'ESO, la professora que fa guàrdia a aquesta hora.", 'en 2.º, el maestro de apoyo del primer ciclo; en 1.º de ESO, la profesora que está de guardia a esa hora.', "a 2n, el mestre de suport de cicle inicial; a 1r d'ESO, la professora que fa guàrdia a aquesta hora."],
    ['ESO, batxillerat i formació professional', 'ESO, bachillerato y formación profesional', 'ESO, batxillerat i formació professional'],
    ["Cada hora hi ha professorat de guàrdia. Horaria reparteix les guàrdies perquè no les facin sempre els mateixos i avisa qui entra a l'aula amb les tasques que ha deixat el docent absent.", 'Cada hora hay profesorado de guardia. Horaria reparte las guardias para que no las hagan siempre los mismos y avisa a quien entra en el aula con las tareas que ha dejado el docente ausente.', "Cada hora hi ha professorat de guàrdia. Horaria reparteix les guàrdies perquè no les facen sempre els mateixos i avisa qui entra a l'aula amb les tasques que ha deixat el docent absent."],
    ['Professorat de guàrdia', 'Profesorado de guardia', 'Professorat de guàrdia'],
    ['Guàrdies equilibrades', 'Guardias equilibradas', 'Guàrdies equilibrades'],
    ['Guàrdies de pati', 'Guardias de patio', 'Guàrdies de pati'],
    ['Tasques per al grup', 'Tareas para el grupo', 'Tasques per al grup'],
    ['Dimecres, 3a hora', 'Miércoles, 3.ª hora', 'Dimecres, 3a hora'],
    ["Falta la professora d'Anglès de 4t d'ESO B.", 'Falta la profesora de Inglés de 4.º de ESO B.', "Falta la professora d'Anglés de 4t d'ESO B."],
    ["en Pau, que fa guàrdia a 3a hora i en porta menys aquest mes. Li arriba el correu amb l'aula i les tasques.", 'Pau, que está de guardia a 3.ª hora y es quien menos lleva este mes. Le llega el correo con el aula y las tareas.', "Pau, que fa guàrdia a 3a hora i és qui menys en porta este mes. Li arriba el correu amb l'aula i les tasques."],
    ['Les normes les escrius tu, en paraules teves.', 'Las normas las escribes tú, con tus palabras.', 'Les normes les escrius tu, amb les teues paraules.'],
    ["Si al teu centre primer cobreix algú del mateix cicle, o es prioritza desfer els desdoblaments i els suports, Horaria ho té en compte.", "Si en tu centro primero cubre alguien del mismo ciclo, o se prioriza deshacer los desdobles y los apoyos, Horaria lo tiene en cuenta.", "Si al teu centre primer cobreix algú del mateix cicle, o es prioritza desfer els desdoblaments i els suports, Horaria ho té en compte."],
    ["Si al teu centre un grup no pot canviar d'adult de referència, o la vetlladora no es pot quedar sola amb el grup, Horaria ho té en compte.", "Si en tu centro un grupo no puede cambiar de adulto de referencia, o la monitora no se puede quedar sola con el grupo, Horaria lo tiene en cuenta.", "Si al teu centre un grup no pot canviar d'adult de referència, o l'educadora no es pot quedar sola amb el grup, Horaria ho té en compte."],
    ["Si al teu centre els desdoblaments de primària es desfan abans de tocar un TP, o a l'ESO entra primer qui fa guàrdia i qui ja dona classe a aquell grup, Horaria ho té en compte.", "Si en tu centro los desdobles de primaria se deshacen antes de tocar un TP, o en la ESO entra primero quien está de guardia y quien ya da clase a ese grupo, Horaria lo tiene en cuenta.", "Si al teu centre els desdoblaments de primària es desfan abans de tocar un TP, o a l'ESO entra primer qui fa guàrdia i qui ja dona classe a aquell grup, Horaria ho té en compte."],
    ["Si al teu centre la guàrdia de batxillerat va abans que la d'ESO, o ningú fa més de dues guàrdies el mateix dia, Horaria ho té en compte.", "Si en tu centro la guardia de bachillerato va antes que la de ESO, o nadie hace más de dos guardias el mismo día, Horaria lo tiene en cuenta.", "Si al teu centre la guàrdia de batxillerat va abans que la d'ESO, o ningú fa més de dues guàrdies el mateix dia, Horaria ho té en compte."],
    ["Desdoblaments a primària", "Desdobles en primaria", "Desdoblaments a primària"],
    ["Sí. Funciona a escoles d'infantil i primària, centres d'educació especial, instituts escola i instituts d'ESO, batxillerat i FP. A primària treballa amb el TP i els suports; a secundària, amb el professorat de guàrdia, i a l'institut escola, amb totes dues coses.", 'Sí. Funciona en escuelas de infantil y primaria, centros de educación especial, institutos escuela e institutos de ESO, bachillerato y FP. En primaria trabaja con el TP y los apoyos; en secundaria, con el profesorado de guardia, y en el instituto escuela, con las dos cosas.', "Sí. Funciona en escoles d'infantil i primària, centres d'educació especial, instituts escola i instituts d'ESO, batxillerat i FP. A primària treballa amb el TP i els suports; a secundària, amb el professorat de guàrdia, i a l'institut escola, amb totes dues coses."],

    // ── Privacitat ──
    ['Privacitat i compliment legal', 'Privacidad y cumplimiento legal', 'Privacitat i compliment legal'],
    ['Dissenyat per complir el RGPD', 'Diseñado para cumplir el RGPD', 'Dissenyat per a complir el RGPD'],
    ['Les dades dels teus docents estan protegides i gestionades d\'acord amb la normativa europea de protecció de dades.', 'Los datos de tus docentes están protegidos y gestionados de acuerdo con la normativa europea de protección de datos.', "Les dades dels teus docents estan protegides i gestionades d'acord amb la normativa europea de protecció de dades."],
    ['El', 'El', 'El'],
    ['RGPD (Reglament General de Protecció de Dades)', 'RGPD (Reglamento General de Protección de Datos)', 'RGPD (Reglament General de Protecció de Dades)'],
    ["és la llei europea que obliga qualsevol servei que tracti dades personals —com els noms, horaris o correus dels docents— a protegir-les, a explicar clarament per a què s'utilitzen i a garantir que el centre en manté sempre el control: pot consultar-les, corregir-les o demanar-ne l'eliminació en qualsevol moment. HorariaPro compleix aquesta llei des del disseny, no com un afegit.", 'es la ley europea que obliga a cualquier servicio que trate datos personales —como los nombres, horarios o correos de los docentes— a protegerlos, a explicar claramente para qué se utilizan y a garantizar que el centro mantiene siempre el control: puede consultarlos, corregirlos o pedir su eliminación en cualquier momento. HorariaPro cumple esta ley desde el diseño, no como un añadido.', "és la llei europea que obliga qualsevol servei que tracte dades personals —com els noms, horaris o correus dels docents— a protegir-les, a explicar clarament per a què s'utilitzen i a garantir que el centre en manté sempre el control: pot consultar-les, corregir-les o demanar-ne l'eliminació en qualsevol moment. HorariaPro compleix aquesta llei des del disseny, no com un afegit."],
    ['🇪🇺 Dades a Europa', '🇪🇺 Datos en Europa', '🇪🇺 Dades a Europa'],
    ['Tota la informació s\'emmagatzema a servidors europeus (EU-West). Cap dada surt de la Unió Europea.', 'Toda la información se almacena en servidores europeos (EU-West). Ningún dato sale de la Unión Europea.', "Tota la informació s'emmagatzema a servidors europeus (EU-West). Cap dada ix de la Unió Europea."],
    ['🔑 Accés amb Google (XTEC)', '🔑 Acceso con Google', '🔑 Accés amb Google'],
    ['Cada docent hi accedeix amb el seu compte corporatiu de Google del centre o el correu XTEC. Sense contrasenyes noves ni comptes externs.', 'Cada docente accede con la cuenta corporativa de Google del centro o su correo educativo. Sin contraseñas nuevas ni cuentas externas.', 'Cada docent hi accedeix amb el seu compte corporatiu de Google del centre o el seu correu educatiu. Sense contrasenyes noves ni comptes externs.'],
    ['🏫 Aïllament per centre', '🏫 Aislamiento por centro', '🏫 Aïllament per centre'],
    ["Les dades de cada escola estan completament separades. Cap centre pot accedir a la informació d'un altre.", 'Los datos de cada centro están completamente separados. Ningún centro puede acceder a la información de otro.', "Les dades de cada escola estan completament separades. Cap centre pot accedir a la informació d'un altre."],
    ['📄 Dades mínimes', '📄 Datos mínimos', '📄 Dades mínimes'],
    ['Només es recullen les dades estrictament necessàries: nom, horari i correu electrònic dels docents.', 'Solo se recogen los datos estrictamente necesarios: nombre, horario y correo electrónico de los docentes.', 'Només es recullen les dades estrictament necessàries: nom, horari i correu electrònic dels docents.'],
    ["🗑️ Dret a l'oblit", '🗑️ Derecho al olvido', "🗑️ Dret a l'oblit"],
    ["Qualsevol centre pot sol·licitar l'eliminació completa de les seves dades en qualsevol moment.", 'Cualquier centro puede solicitar la eliminación completa de sus datos en cualquier momento.', "Qualsevol centre pot sol·licitar l'eliminació completa de les seues dades en qualsevol moment."],
    ['🔐 Connexions xifrades', '🔐 Conexiones cifradas', '🔐 Connexions xifrades'],
    ['Totes les comunicacions van per HTTPS. Les dades en repòs estan xifrades a la base de dades.', 'Todas las comunicaciones van por HTTPS. Los datos en reposo están cifrados en la base de datos.', 'Totes les comunicacions van per HTTPS. Les dades en repòs estan xifrades a la base de dades.'],

    // ── Contacte ──
    ['Porta HorariaPro al teu centre', 'Lleva HorariaPro a tu centro', 'Porta HorariaPro al teu centre'],
    ["Escriu-me i t'explico com adaptar l'app al teu centre. La implantació és gratuïta i el suport és directe.", 'Escríbeme y te explico cómo adaptar la app a tu centro. La implantación es gratuita y el soporte es directo.', "Escriu-me i t'explique com adaptar l'app al teu centre. La implantació és gratuïta i el suport és directe."],
    ['Nom i cognoms', 'Nombre y apellidos', 'Nom i cognoms'],
    ['Correu electrònic', 'Correo electrónico', 'Correu electrònic'],
    ['Nom del centre', 'Nombre del centro', 'Nom del centre'],
    ['Rol al centre (opcional)', 'Rol en el centro (opcional)', 'Rol al centre (opcional)'],
    ['Selecciona el teu rol', 'Selecciona tu rol', 'Selecciona el teu rol'],
    ['Director/a', 'Director/a', 'Director/a'],
    ["Cap d'estudis", 'Jefe/a de estudios', "Cap d'estudis"],
    ['Secretari/a', 'Secretario/a', 'Secretari/a'],
    ['Altre', 'Otro', 'Altre'],
    ['Missatge (opcional)', 'Mensaje (opcional)', 'Missatge (opcional)'],
    ['Tenim 30 docents i busquem una solució per gestionar les cobertures...', 'Tenemos 30 docentes y buscamos una solución para gestionar las sustituciones...', 'Tenim 30 docents i busquem una solució per a gestionar les cobertures...'],
    ['Enviar sol·licitud →', 'Enviar solicitud →', 'Enviar sol·licitud →'],
    ['✓ Sol·licitud enviada!', '✓ ¡Solicitud enviada!', '✓ Sol·licitud enviada!'],
    ["Les teves dades s'utilitzen únicament per respondre la teva consulta. Mai es comparteixen amb tercers.", 'Tus datos se utilizan únicamente para responder a tu consulta. Nunca se comparten con terceros.', "Les teues dades s'utilitzen únicament per a respondre a la teua consulta. Mai es comparteixen amb tercers."],
    ['Contacta per WhatsApp', 'Contacta por WhatsApp', 'Contacta per WhatsApp'],
    ['Segueix-nos a Instagram', 'Síguenos en Instagram', 'Segueix-nos a Instagram'],

    // ── Peu ──
    ['Guia: gestió de cobertures', 'Guía: gestión de sustituciones', 'Guia: gestió de cobertures'],
    ['Avís legal', 'Aviso legal', 'Avís legal'],
    ['Política de privacitat', 'Política de privacidad', 'Política de privacitat'],
    ['Política de galetes', 'Política de cookies', 'Política de galetes'],
    ['Desenvolupat per Jorge Villalba ·', 'Desarrollado por Jorge Villalba ·', 'Desenvolupat per Jorge Villalba ·'],
    ['© 2026 HorariaPro. Tots els drets reservats.', '© 2026 HorariaPro. Todos los derechos reservados.', '© 2026 HorariaPro. Tots els drets reservats.'],
    ['Simulador HorariaPro', 'Simulador HorariaPro', 'Simulador HorariaPro'],
    ['✕ Tancar', '✕ Cerrar', '✕ Tancar'],
    ['Tancar', 'Cerrar', 'Tancar'],
    ['Anterior', 'Anterior', 'Anterior'],
    ['Següent', 'Siguiente', 'Següent'],
    ["Simulador d'HorariaPro", 'Simulador de HorariaPro', "Simulador d'HorariaPro"],
    ['Utilitzem galetes pròpies i de tercers (com les de Calendly, per a la reserva de demos) per millorar la teva experiència.', 'Utilizamos cookies propias y de terceros (como las de Calendly, para la reserva de demos) para mejorar tu experiencia.', 'Utilitzem galetes pròpies i de tercers (com les de Calendly, per a la reserva de demos) per a millorar la teua experiència.'],
    ['Més informació', 'Más información', 'Més informació'],
    ['Rebutjar', 'Rechazar', 'Rebutjar'],
    ["D'acord", 'De acuerdo', "D'acord"],
    ['Comença amb HorariaPro', 'Empieza con HorariaPro', 'Comença amb HorariaPro'],
    ['Tria com vols fer-ho', 'Elige cómo quieres hacerlo', 'Tria com vols fer-ho'],
    ['Integra HorariaPro ara mateix', 'Integra HorariaPro ahora mismo', 'Integra HorariaPro ara mateix'],
    ['Alta immediata, sense esperar — configures el teu centre en uns minuts, amb prova gratuïta', 'Alta inmediata, sin esperar — configuras tu centro en unos minutos, con prueba gratuita', 'Alta immediata, sense esperar — configures el teu centre en uns minuts, amb prova gratuïta'],
    ['o', 'o', 'o'],
    ['Reserva una demo en directe', 'Reserva una demo en directo', 'Reserva una demo en directe'],
    ["Videotrucada de 30 min · Et mostro l'app en acció i responc tots els dubtes", 'Videollamada de 30 min · Te enseño la app en acción y respondo todas tus dudas', "Videotrucada de 30 min · Et mostre l'app en acció i responc tots els dubtes"],
    ["Envia'm un missatge", 'Envíame un mensaje', "Envia'm un missatge"],
    ['Omple el formulari i et contacto en menys de 24 h', 'Rellena el formulario y te contacto en menos de 24 h', 'Omple el formulari i et contacte en menys de 24 h'],

    // ── Mòdul de resum / accessibilitat dinàmica ──
    ['Ampliar:', 'Ampliar:', 'Ampliar:'],
    ['contingut multimèdia', 'contenido multimedia', 'contingut multimèdia'],
    ['Reprodueix', 'Reproducir', 'Reprodueix'],
    ['Reproduir el vídeo', 'Reproducir el vídeo', 'Reproduir el vídeo'],
    ['Sortir de la pantalla completa', 'Salir de la pantalla completa', 'Eixir de la pantalla completa'],
    ['Silenciar', 'Silenciar', 'Silenciar'],
    // ── Calculadora ROI ──
    ["Calcula l'estalvi", "Calcula el ahorro", "Calcula l'estalvi"],
    ["Quant temps dedica ara el teu centre a les cobertures?", "¿Cuánto tiempo dedica ahora tu centro a las sustituciones?", "Quant temps dedica ara el teu centre a les cobertures?"],
    ["Estimació amb xifres editables. Canvia-les amb les dades del teu centre.", "Estimación con cifras editables. Cámbialas por los datos de tu centro.", "Estimació amb xifres editables. Canvia-les amb les dades del teu centre."],
    ["Professionals del centre", "Profesionales del centro", "Professionals del centre"],
    ["Cobertures per setmana", "Sustituciones por semana", "Cobertures per setmana"],
    ["Minuts per cobertura (ara, a mà)", "Minutos por sustitución (ahora, a mano)", "Minuts per cobertura (ara, a mà)"],
    ["Cost per hora de direcció", "Coste por hora de dirección", "Cost per hora de direcció"],
    ["d'estalvi de temps de direcció", "de ahorro de tiempo de dirección", "d'estalvi de temps de direcció"],
    ["Pla recomanat", "Plan recomendado", "Pla recomanat"],
    ["El pla es paga amb {h} h d'estalvi al mes.", "El plan se paga con {h} h de ahorro al mes.", "El pla es paga amb {h} h d'estalvi al mes."],
    ["Amb aquestes xifres, el temps per si sol no cobreix el pla. El valor és un repartiment més just i menys errors.", "Con estas cifras, el tiempo por sí solo no cubre el plan. El valor está en un reparto más justo y menos errores.", "Amb aquestes xifres, el temps per si sol no cobreix el pla. El valor és un repartiment més just i menys errors."],
    ["Veure el pla ↓", "Ver el plan ↓", "Veure el pla ↓"],
    ["I el que no es pot posar en euros", "Y lo que no se puede poner en euros", "I el que no es pot posar en euros"],
    ["Cobertures repartides amb criteri, amb menys queixes al claustre", "Sustituciones repartidas con criterio, con menos quejas en el claustro", "Cobertures repartides amb criteri, amb menys queixes al claustre"],
    ["Menys errors de planificació (docents ja ocupats, grups sense acompanyant)", "Menos errores de planificación (docentes ya ocupados, grupos sin acompañante)", "Menys errors de planificació (docents ja ocupats, grups sense acompanyant)"],
    ["Menys càrrega mental a primera hora, quan arriben els avisos", "Menos carga mental a primera hora, cuando llegan los avisos", "Menys càrrega mental a primera hora, quan arriben els avisos"],
    ["Com ho calculem", "Cómo lo calculamos", "Com ho calculem"],
    ["Hores al mes = cobertures per setmana × (minuts actuals − 2 min amb HorariaPro) × 4,3 setmanes ÷ 60. Valor = hores × cost per hora. Els 2 minuts amb HorariaPro i les 4,3 setmanes són estimacions, i els quatre camps són editables. El cost per hora és el valor del temps de direcció (cost d'oportunitat), no una despesa que es facture. És una orientació, no una garantia d'estalvi.", "Horas al mes = sustituciones por semana × (minutos actuales − 2 min con HorariaPro) × 4,3 semanas ÷ 60. Valor = horas × coste por hora. Los 2 minutos con HorariaPro y las 4,3 semanas son estimaciones, y los cuatro campos son editables. El coste por hora es el valor del tiempo de dirección (coste de oportunidad), no un gasto que se facture. Es una orientación, no una garantía de ahorro.", "Hores al mes = cobertures per setmana × (minuts actuals − 2 min amb HorariaPro) × 4,3 setmanes ÷ 60. Valor = hores × cost per hora. Els 2 minuts amb HorariaPro i les 4,3 setmanes són estimacions, i els quatre camps són editables. El cost per hora és el valor del temps de direcció (cost d'oportunitat), no una despesa que es facture. És una orientació, no una garantia d'estalvi."],
    ["Prova-ho amb el teu centre, gratis", "Pruébalo con tu centro, gratis", "Prova-ho amb el teu centre, gratis"],
    ["Cost per hora orientatiu, basat en el cost laboral per hora efectiva de l'INE per al sector Educació (27,67 €/h a l'1T 2026 i 30,39 €/h al 2T 2026; mitjana de tots els sectors: 24,88 i 26,18 €/h). Canvia'l pel del teu centre.", "Coste por hora orientativo, basado en el coste laboral por hora efectiva del INE para el sector Educación (27,67 €/h en el 1T 2026 y 30,39 €/h en el 2T 2026; media de todos los sectores: 24,88 y 26,18 €/h). Cámbialo por el de tu centro.", "Cost per hora orientatiu, basat en el cost laboral per hora efectiva de l'INE per al sector Educació (27,67 €/h a l'1T 2026 i 30,39 €/h al 2T 2026; mitjana de tots els sectors: 24,88 i 26,18 €/h). Canvia'l pel del teu centre."],
    ["Font: INE, Encuesta Trimestral de Coste Laboral", "Fuente: INE, Encuesta Trimestral de Coste Laboral", "Font: INE, Encuesta Trimestral de Coste Laboral"],
    ["Més informació sobre el cost per hora", "Más información sobre el coste por hora", "Més informació sobre el cost per hora"],
    ["direccio@escola.cat", "direccion@escuela.com", "direccio@escola.gva.es"],
    ["Ara,", "Ahora,", "Ara,"],
    ["Amb HorariaPro,", "Con HorariaPro,", "Amb HorariaPro,"],
    ["la cap d'estudis perd {h} h al mes en cobertures que podria dedicar als aspectes pedagògics del centre, el que és realment important.", "la jefa de estudios pierde {h} h al mes en sustituciones que podría dedicar a los aspectos pedagógicos del centro, lo que realmente importa.", "la cap d'estudis perd {h} h al mes en cobertures que podria dedicar als aspectes pedagògics del centre, el que és realment important."],
    ["la cap d'estudis guanya {h} h al mes per dedicar-les als aspectes pedagògics del centre, el que és realment important.", "la jefa de estudios gana {h} h al mes para dedicarlas a los aspectos pedagógicos del centro, lo que realmente importa.", "la cap d'estudis guanya {h} h al mes per dedicar-les als aspectes pedagògics del centre, el que és realment important."],
  ];

  var LANGS = ['ca', 'va', 'es'];
  var HTML_LANG = { ca: 'ca', va: 'ca-ES-valencia', es: 'es' };
  var OG_LOCALE = { ca: 'ca_ES', va: 'ca_ES', es: 'es_ES' };
  var IDX = { ca: 0, es: 1, va: 2 };

  function norm(s) {
    return String(s).replace(/[  ]/g, ' ').replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
  }

  // Taula de cerca: clau normalitzada → [ca, es, va]
  var MAP = {};
  T.forEach(function (row) { MAP[norm(row[0])] = row; });

  var current = 'ca';
  var explicitChoice = false;

  function translateString(ca, lang) {
    var row = MAP[norm(ca)];
    if (!row || lang === 'ca') return null;
    var out = row[IDX[lang]];
    if (out === undefined || out === null) out = row[0]; // sense variant: es manté el català
    // Manté l'espai dur davant del símbol de percentatge i de l'abreviatura "u."
    return out.replace(/ %/g, ' %').replace(/ u\.\)/g, ' u.)');
  }

  // API pública per al JS de la pàgina (calculadora de preus, formulari...).
  // t('text en català') → text a l'idioma actual (o el mateix si no hi ha traducció).
  function t(ca, vars) {
    var r = translateString(ca, current);
    var s = r === null ? ca : r;
    if (vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] !== undefined ? vars[k] : m; });
    return s;
  }
  function add(rows) { rows.forEach(function (row) { MAP[norm(row[0])] = row; }); }

  var ATTRS = ['alt', 'title', 'aria-label', 'placeholder'];

  function applyText(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p) return NodeFilter.FILTER_REJECT;
        var tag = p.nodeName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') return NodeFilter.FILTER_REJECT;
        return /\S/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var node;
    while ((node = walker.nextNode())) {
      if (node.__ca === undefined) node.__ca = node.nodeValue;
      var src = node.__ca;
      var tr = translateString(src, current);
      if (tr === null) {
        if (node.nodeValue !== src) node.nodeValue = src;
        continue;
      }
      var lead = (src.match(/^\s*/) || [''])[0];
      var trail = (src.match(/\s*$/) || [''])[0];
      node.nodeValue = lead + tr + trail;
    }
  }

  function applyAttrs(root) {
    var sel = ATTRS.map(function (a) { return '[' + a + ']'; }).join(',');
    var els = root.querySelectorAll(sel);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el.__caAttrs) el.__caAttrs = {};
      ATTRS.forEach(function (a) {
        if (!el.hasAttribute(a)) return;
        if (el.__caAttrs[a] === undefined) el.__caAttrs[a] = el.getAttribute(a);
        var src = el.__caAttrs[a];
        var tr = translateString(src, current);
        el.setAttribute(a, tr === null ? src : tr);
      });
    }
  }

  var META_SEL = 'meta[name="description"],meta[property="og:title"],meta[property="og:description"],meta[property="og:image:alt"],meta[name="twitter:title"],meta[name="twitter:description"]';
  function applyMeta() {
    var metas = document.querySelectorAll(META_SEL);
    for (var i = 0; i < metas.length; i++) {
      var m = metas[i];
      if (m.__ca === undefined) m.__ca = m.getAttribute('content');
      var tr = translateString(m.__ca, current);
      m.setAttribute('content', tr === null ? m.__ca : tr);
    }
    if (document.__caTitle === undefined) document.__caTitle = document.title;
    var tt = translateString(document.__caTitle, current);
    document.title = tt === null ? document.__caTitle : tt;
    var loc = document.querySelector('meta[property="og:locale"]');
    if (loc) loc.setAttribute('content', OG_LOCALE[current]);
  }

  function detect() {
    var q = null;
    try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
    if (q) { q = q.toLowerCase(); if (q === 'val' || q === 'ca-valencia') q = 'va'; if (LANGS.indexOf(q) > -1) return { lang: q, explicit: true }; }
    try {
      var saved = localStorage.getItem('hp_lang');
      if (saved && LANGS.indexOf(saved) > -1) return { lang: saved, explicit: true };
    } catch (e) {}
    var prefs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']);
    for (var i = 0; i < prefs.length; i++) {
      var l = String(prefs[i]).toLowerCase();
      if (/^ca(-|_).*valencia/.test(l) || l === 'val' || /^ca-es-valencia/.test(l)) return { lang: 'va' };
      if (l.indexOf('ca') === 0) return { lang: 'ca' };
      if (l.indexOf('es') === 0) return { lang: 'es' };
      if (l.indexOf('en') === 0 || l.indexOf('fr') === 0) break; // idiomes sense versió: català per defecte
    }
    return { lang: 'ca' };
  }

  function syncSelectors() {
    var cur = document.querySelectorAll('[data-lang-current]');
    for (var i = 0; i < cur.length; i++) cur[i].textContent = current.toUpperCase();
    var opts = document.querySelectorAll('[data-set-lang]');
    for (var k = 0; k < opts.length; k++) {
      var on = opts[k].getAttribute('data-set-lang') === current;
      opts[k].classList.toggle('is-active', on);
      opts[k].setAttribute('aria-selected', on ? 'true' : 'false');
    }
  }

  // Desplegable: obri/tanca amb el botó, tanca en triar, fora o Esc
  function initSwitch() {
    var sw = document.getElementById('langSwitch');
    if (!sw) return;
    var trigger = sw.querySelector('.lang-switch__trigger');
    function setOpen(o) {
      if (o) sw.setAttribute('data-open', ''); else sw.removeAttribute('data-open');
      trigger.setAttribute('aria-expanded', o ? 'true' : 'false');
    }
    trigger.addEventListener('click', function (e) { e.stopPropagation(); setOpen(!sw.hasAttribute('data-open')); });
    sw.addEventListener('click', function (e) {
      var b = e.target.closest('[data-set-lang]');
      if (b) {
        var to = b.getAttribute('data-set-lang');
        if (goAlternate(to, true)) return;
        setLang(to, true); setOpen(false);
      }
    });
    document.addEventListener('click', function (e) { if (!sw.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setOpen(false); trigger.focus(); } });
  }

  function setLang(lang, persist) {
    if (LANGS.indexOf(lang) === -1) lang = 'ca';
    current = lang;
    document.documentElement.setAttribute('lang', HTML_LANG[lang]);
    applyText(document.body);
    applyAttrs(document);
    applyMeta();
    syncSelectors();
    if (persist) { explicitChoice = true; try { localStorage.setItem('hp_lang', lang); } catch (e) {} }
    // La calculadora de preus escriu textos dinàmics: es refresquen en l'idioma nou
    try {
      var slider = document.getElementById('calcSlider');
      if (slider && typeof window.updateCalculadora === 'function') window.updateCalculadora(slider.value);
    } catch (e) {}
    tagLinks();
    try { document.dispatchEvent(new CustomEvent('hp:langchange', { detail: { lang: lang } })); } catch (e) {}
  }

  // Enllaços cap a l'app i a les pàgines d'alta: porten ?lang= perquè hi continue l'idioma triat.
  var LINK_SEL = 'a[href^="https://app.horariapro.com"],a[href*="incorporacio.html"],a[href*="onboarding-escola.html"],a[href*="accedir.html"],a[href*="guia-cobertures-professorat.html"],a[href*="gestio-pati-absencia-mestre.html"],a[href*="presentacio-seminari-caps-estudis.html"]';
  function tagLinks() {
    var links = document.querySelectorAll(LINK_SEL);
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var base = a.getAttribute('data-href-base');
      if (base === null) { base = a.getAttribute('href'); a.setAttribute('data-href-base', base); }
      try {
        var u = new URL(base, location.href);
        if (current === 'ca' && !explicitChoice) { a.setAttribute('href', base); continue; }
        u.searchParams.set('lang', current);
        var rel = base.split('#')[0].split('?')[0];
        var hash = base.indexOf('#') > -1 ? '#' + base.split('#')[1] : '';
        a.setAttribute('href', /^https?:/i.test(base) ? u.toString() : rel + u.search + hash);
      } catch (e) {}
    }
  }

  window.HPI18N = { t: t, add: add, setLang: function (l) { setLang(l, true); }, get lang() { return current; } };

  // Pàgines amb versió estàtica per idioma (guies i blog: /es/..., /va/...).
  // Cada versió té la seua URL perquè Google les indexe; el selector navega entre elles.
  function alternates() {
    var out = {};
    var links = document.querySelectorAll('link[rel="alternate"][data-hp-lang]');
    for (var i = 0; i < links.length; i++) {
      var l = links[i].getAttribute('data-hp-lang');
      if (l) { try { out[l] = new URL(links[i].getAttribute('href')).pathname; } catch (e) {} }
    }
    return out;
  }
  function goAlternate(lang, persist) {
    var alt = alternates()[lang];
    if (!alt) return false;
    if (persist) { try { localStorage.setItem('hp_lang', lang); } catch (e) {} }
    if (alt === location.pathname) return false;
    location.href = alt + location.hash;
    return true;
  }

  function init() {
    var pageLang = document.documentElement.getAttribute('data-hp-page-lang');
    if (pageLang && LANGS.indexOf(pageLang) > -1) {
      // Versió estàtica: el text ja està en l'idioma de la pàgina
      current = pageLang;
      explicitChoice = true;
      initSwitch(); syncSelectors(); tagLinks();
      return;
    }
    var d = detect();
    explicitChoice = !!d.explicit;
    if (d.lang !== 'ca') {
      var alt = alternates()[d.lang];
      if (alt && alt !== location.pathname) { location.replace(alt + location.hash); return; }
    }
    initSwitch();
    if (d.lang !== 'ca' || d.explicit) setLang(d.lang, false);
    else { syncSelectors(); tagLinks(); }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
