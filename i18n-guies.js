/* HorariaPro — traduccions de les guies i la crònica del seminari
 * (guia-cobertures-professorat.html, gestio-pati-absencia-mestre.html,
 *  presentacio-seminari-caps-estudis.html i la secció #seminari-caps-estudis de la landing).
 * Format: [català (clau), castellà, valencià?]. Si no hi ha tercer valor, el valencià
 * es manté igual que el català. Requereix /i18n.js carregat abans.
 * Cada fragment de text (entre etiquetes <strong>, <a>...) és una clau pròpia. */
(function () {
  'use strict';
  if (!window.HPI18N || !HPI18N.add) return;

  var ROWS = [
    // ── Comú ──
    ['HorariaPro', 'HorariaPro'],
    ['Guies', 'Guías'],
    ['Cobertures', 'Sustituciones'],
    ['Pati', 'Patio'],
    ['Relacionat', 'Relacionado'],
    ['Per saber-ne més', 'Para saber más'],
    ['Preguntes freqüents', 'Preguntas frecuentes'],
    ["Guia per a caps d'estudis", 'Guía para jefaturas de estudios'],
    ['Crònica', 'Crónica'],
    ['Octubre de 2026', 'Octubre de 2026'],
    ['Actualitzat: setembre de 2026', 'Actualizado: septiembre de 2026'],
    ['← Tornar a l\'inici', '← Volver al inicio'],
    ['Vols veure-ho amb el teu horari real?', '¿Quieres verlo con tu horario real?'],
    ['Prova gratuïta, configuració en minuts.', 'Prueba gratuita, configuración en minutos.'],
    ['Integra HorariaPro ara mateix', 'Integra HorariaPro ahora mismo'],
    ['Veure preus', 'Ver precios'],
    ['Avís legal', 'Aviso legal'],
    ['Política de privacitat', 'Política de privacidad'],
    ['Política de galetes', 'Política de cookies'],
    ['© 2026 HorariaPro. Tots els drets reservats.', '© 2026 HorariaPro. Todos los derechos reservados.'],

    // ── Guia de cobertures: meta i capçalera ──
    ["Gestió de cobertures del professorat: guia per a caps d'estudis — HorariaPro", 'Gestión de guardias y sustituciones del profesorado: guía para jefaturas de estudios — HorariaPro'],
    ["Com organitzar les cobertures i absències del professorat sense perdre hores cada matí: què fa malament l'Excel, com ho cobreixen Clickedu i Gescola, i com ho resol HorariaPro amb IA.", 'Cómo organizar las sustituciones y ausencias del profesorado sin perder horas cada mañana: qué hace mal el Excel, cómo lo cubren Clickedu y Gescola, y cómo lo resuelve HorariaPro con IA.'],
    ["Gestió de cobertures del professorat: guia per a caps d'estudis", 'Gestión de guardias y sustituciones del profesorado: guía para jefaturas de estudios'],
    ['Com organitzar les cobertures i absències del professorat sense perdre hores cada matí.', 'Cómo organizar las sustituciones y ausencias del profesorado sin perder horas cada mañana.'],
    ['Gestió de cobertures del professorat', 'Gestión de guardias y sustituciones del profesorado'],
    ['Qui vigila el pati si falta un mestre?', '¿Quién vigila el patio si falta un maestro?'],
    ['Gestió de cobertures del professorat: com deixar de perdre-hi el matí sencer', 'Gestión de guardias y sustituciones del profesorado: cómo dejar de perder la mañana entera'],

    // ── Guia de cobertures: cos ──
    ['El problema de cada matí', 'El problema de cada mañana'],
    ["Falta un mestre. Cal repassar qui té hores lliures o de suport en aquesta franja, comprovar que no coincideixi amb res més, avisar la persona, i fer-ho de nou si falta algú altre el mateix dia. En un centre de mida mitjana, aquest procés —fet a mà, amb l'horari en paper o en un Excel— es pot menjar fàcilment 30-60 minuts cada matí del cap d'estudis, just quan més falta fa aquest temps per a altres coses.",
     'Falta un maestro. Hay que repasar quién tiene horas libres o de apoyo en esa franja, comprobar que no coincida con nada más, avisar a la persona y volver a hacerlo si falta otra persona el mismo día. En un centro de tamaño medio, este proceso —hecho a mano, con el horario en papel o en un Excel— puede comerse fácilmente 30-60 minutos cada mañana del jefe de estudios, justo cuando más falta hace ese tiempo para otras cosas.'],
    ["No és un problema d'organització: és un problema d'eina. Repassar un horari sencer per trobar qui pot cobrir una franja és exactament el tipus de tasca que no hauria de fer una persona a mà cada dia.",
     'No es un problema de organización: es un problema de herramienta. Repasar un horario entero para encontrar quién puede cubrir una franja es exactamente el tipo de tarea que no debería hacer una persona a mano cada día.'],
    ['Com ho cobreixen les plataformes de gestió de centres', 'Cómo lo cubren las plataformas de gestión de centros'],
    ['La majoria de centres ja tenen contractada alguna plataforma de gestió acadèmica —', 'La mayoría de centros ya tienen contratada alguna plataforma de gestión académica —'],
    ['Clickedu', 'Clickedu'],
    ['o', 'o'],
    ['Gescola', 'Gescola'],
    ['són les més esteses a Catalunya— per a notes, comunicació amb famílies, facturació, etc. Totes dues incorporen un mòdul de "guàrdies i substitucions": el cap d\'estudis crea la incidència i assigna manualment qui cobreix.',
     'son las más extendidas en Cataluña— para notas, comunicación con familias, facturación, etc. Ambas incorporan un módulo de "guardias y sustituciones": el jefe de estudios crea la incidencia y asigna manualmente quién cubre.'],
    ["Funciona, però és un mòdul secundari dins d'una eina molt més gran pensada per a tot el centre. L'assignació continua sent manual: la plataforma et deixa registrar-ho i que el substitut ho vegi al seu horari, però no et diu",
     'Funciona, pero es un módulo secundario dentro de una herramienta mucho más grande pensada para todo el centro. La asignación sigue siendo manual: la plataforma te deja registrarlo y que el sustituto lo vea en su horario, pero no te dice'],
    ['qui', 'quién'],
    ['hauria de cobrir cada franja. Aquesta decisió —la part que realment consumeix temps— continua sent teva.',
     'debería cubrir cada franja. Esa decisión —la parte que realmente consume tiempo— sigue siendo tuya.'],
    ['Com ho fa HorariaPro', 'Cómo lo hace HorariaPro'],
    ["HorariaPro no substitueix la plataforma de gestió acadèmica del centre (notes, famílies...) — és una eina especialitzada només en absències i cobertures, i es pot fer servir en paral·lel amb el que ja tingueu. La diferència és que la",
     'HorariaPro no sustituye la plataforma de gestión académica del centro (notas, familias...) — es una herramienta especializada solo en ausencias y sustituciones, y se puede usar en paralelo con lo que ya tengáis. La diferencia es que la'],
    ['intel·ligència artificial proposa la cobertura en segons', 'inteligencia artificial propone la sustitución en segundos'],
    [", analitzant l'horari real de tots els docents: qui té hores lliures, de suport o de substitució en aquesta franja concreta, sense que ningú hagi de repassar-ho a mà.",
     ', analizando el horario real de todos los docentes: quién tiene horas libres, de apoyo o de sustitución en esa franja concreta, sin que nadie tenga que repasarlo a mano.'],
    ["El docent avisa de l'absència (des del mòbil o per WhatsApp) i la IA genera la proposta de cobertura a l'instant.", 'El docente avisa de la ausencia (desde el móvil o por WhatsApp) y la IA genera la propuesta de sustitución al instante.'],
    ["El cap d'estudis confirma amb un clic — o ajusta-la si cal.", 'El jefe de estudios confirma con un clic — o la ajusta si hace falta.'],
    ['Tothom afectat (el cobridor, el tutor, el coordinador de cicle) rep la notificació automàticament, sense haver d\'avisar un per un.',
     'Todas las personas afectadas (quien cubre, el tutor, el coordinador de ciclo) reciben la notificación automáticamente, sin tener que avisar una por una.'],
    ['En xifres:', 'En cifras:'],
    ["el que abans eren 30-60 minuts repassant l'horari, amb HorariaPro són minuts, no hores.", 'lo que antes eran 30-60 minutos repasando el horario, con HorariaPro son minutos, no horas.'],
    ['Qui vigila el pati si falta un mestre? →', '¿Quién vigila el patio si falta un maestro? →'],
    ['Qui organitza les cobertures quan falta un mestre a un centre educatiu?', '¿Quién organiza las sustituciones cuando falta un maestro en un centro educativo?'],
    ["Normalment el cap d'estudis, que revisa qui té hores lliures o de suport en aquesta franja i decideix qui cobreix el grup. En centres grans aquest procés es pot allargar bastant si es fa a mà.",
     'Normalmente el jefe de estudios, que revisa quién tiene horas libres o de apoyo en esa franja y decide quién cubre el grupo. En centros grandes este proceso se puede alargar bastante si se hace a mano.'],
    ['Es pot automatitzar la gestió de cobertures internes del professorat?', '¿Se puede automatizar la gestión de sustituciones internas del profesorado?'],
    ["Sí. Eines com HorariaPro fan servir intel·ligència artificial per proposar en segons qui pot cobrir cada franja, tenint en compte l'horari real de cada docent.",
     'Sí. Herramientas como HorariaPro usan inteligencia artificial para proponer en segundos quién puede cubrir cada franja, teniendo en cuenta el horario real de cada docente.'],
    ['Quina diferència hi ha entre HorariaPro i plataformes com Clickedu o Gescola?', '¿Qué diferencia hay entre HorariaPro y plataformas como Clickedu o Gescola?'],
    ["Clickedu i Gescola són plataformes de gestió acadèmica completes on les substitucions són un mòdul més, d'assignació manual. HorariaPro és una eina especialitzada només en absències i cobertures, amb IA que proposa la solució en minuts, i es pot fer servir juntament amb la plataforma que ja tingui el centre.",
     'Clickedu y Gescola son plataformas de gestión académica completas donde las sustituciones son un módulo más, de asignación manual. HorariaPro es una herramienta especializada solo en ausencias y sustituciones, con IA que propone la solución en minutos, y se puede usar junto con la plataforma que ya tenga el centro.'],
    ['Quant costa un programa de gestió de cobertures per a un centre educatiu?', '¿Cuánto cuesta un programa de gestión de sustituciones para un centro educativo?'],
    ['HorariaPro té plans des de', 'HorariaPro tiene planes desde'],
    ['59€/mes per centre', '59 €/mes por centro'],
    [', amb prova gratuïta inicial.', ', con prueba gratuita inicial.'],

    // ── Guia del pati ──
    ["Qui vigila el pati si falta un mestre? Guia per a caps d'estudis — HorariaPro", '¿Quién vigila el patio si falta un maestro? Guía para jefaturas de estudios — HorariaPro'],
    ["Com organitzar els torns de pati quan falta un mestre sense deixar el pati descobert ni recórrer a l'últim moment a qui passi pel passadís.", 'Cómo organizar los turnos de patio cuando falta un maestro sin dejar el patio descubierto ni recurrir en el último momento a quien pase por el pasillo.'],
    ["Qui vigila el pati si falta un mestre? Guia per a caps d'estudis", '¿Quién vigila el patio si falta un maestro? Guía para jefaturas de estudios'],
    ['Com organitzar els torns de pati quan falta un mestre sense deixar-lo descobert.', 'Cómo organizar los turnos de patio cuando falta un maestro sin dejarlo descubierto.'],
    ['El pati és el moment de més risc quan falta personal', 'El patio es el momento de más riesgo cuando falta personal'],
    ["A diferència d'una aula, el pati no té un horari de referència únic al qual mirar: hi ha diversos docents de torn alhora, cobrint diferents zones. Quan un d'ells falta, cal trobar de seguida algú altre disponible en aquesta franja — i si els torns es porten en paper o de memòria, és fàcil que aquest pas s'oblidi fins que algú se n'adona ja al pati, amb menys adults supervisant més alumnes dels previstos.",
     'A diferencia de un aula, el patio no tiene un horario de referencia único al que mirar: hay varios docentes de turno a la vez, cubriendo distintas zonas. Cuando uno de ellos falta, hay que encontrar enseguida a otra persona disponible en esa franja — y si los turnos se llevan en papel o de memoria, es fácil que ese paso se olvide hasta que alguien se da cuenta ya en el patio, con menos adultos supervisando a más alumnos de los previstos.'],
    ["No és un detall menor: és l'única estona del dia en un espai obert, sense les parets d'una aula, on qualsevol descobert es nota immediatament.",
     'No es un detalle menor: es el único rato del día en un espacio abierto, sin las paredes de un aula, donde cualquier descubierto se nota de inmediato.'],
    ['Com ho gestionen la majoria de centres', 'Cómo lo gestionan la mayoría de centros'],
    ["El més habitual és tindre els torns de pati fixats en un document a part (paper, PDF o full de càlcul), separat de l'horari lectiu i de la gestió d'absències. Quan falta un mestre amb torn de pati, el cap d'estudis ha de recordar consultar-lo específicament —a banda de cobrir les seves classes— i buscar manualment qui té disponibilitat en aquesta franja concreta.",
     'Lo más habitual es tener los turnos de patio fijados en un documento aparte (papel, PDF u hoja de cálculo), separado del horario lectivo y de la gestión de ausencias. Cuando falta un maestro con turno de patio, el jefe de estudios tiene que acordarse de consultarlo específicamente —además de cubrir sus clases— y buscar manualmente quién tiene disponibilidad en esa franja concreta.'],
    ["Els torns de pati viuen dins de la mateixa eina que la resta de l'horari, no en un document a part. Quan un docent amb torn de pati notifica una absència, HorariaPro ho detecta automàticament i proposa qui el pot cobrir, exactament igual que amb una cobertura d'aula — sense un pas manual addicional que es pugui oblidar.",
     'Los turnos de patio viven dentro de la misma herramienta que el resto del horario, no en un documento aparte. Cuando un docente con turno de patio notifica una ausencia, HorariaPro lo detecta automáticamente y propone quién puede cubrirlo, exactamente igual que con una sustitución de aula — sin un paso manual adicional que se pueda olvidar.'],
    ["Els torns de pati es configuren una vegada i queden vinculats a l'horari de cada docent.", 'Los turnos de patio se configuran una vez y quedan vinculados al horario de cada docente.'],
    ['Si algú amb torn de pati falta, la proposta de cobertura ho inclou automàticament.', 'Si alguien con turno de patio falta, la propuesta de sustitución lo incluye automáticamente.'],
    ["El registre queda desat igual que qualsevol altra cobertura, per a l'historial del centre.", 'El registro queda guardado igual que cualquier otra sustitución, para el historial del centro.'],
    ['El resultat:', 'El resultado:'],
    ["el pati mai depèn que algú se'n recorde a última hora.", 'el patio nunca depende de que alguien se acuerde a última hora.'],
    ['Gestió de cobertures del professorat: guia completa →', 'Gestión de guardias y sustituciones del profesorado: guía completa →'],
    ['Qui vigila el pati si falta el mestre que li tocava?', '¿Quién vigila el patio si falta el maestro al que le tocaba?'],
    ["El cap d'estudis ha de trobar un altre docent disponible en aquesta franja per cobrir el torn. Si els torns de pati es porten en paper o de memòria, és fàcil que aquest pas s'oblidi fins a l'últim moment.",
     'El jefe de estudios tiene que encontrar a otro docente disponible en esa franja para cubrir el turno. Si los turnos de patio se llevan en papel o de memoria, es fácil que ese paso se olvide hasta el último momento.'],
    ['Es poden organitzar els torns de pati de manera automàtica?', '¿Se pueden organizar los turnos de patio de forma automática?'],
    ["Sí. HorariaPro inclou la gestió de torns de pati integrada amb les absències: quan un docent que tenia pati falta, el sistema ho detecta i proposa qui el pot cobrir, igual que amb una cobertura d'aula.",
     'Sí. HorariaPro incluye la gestión de turnos de patio integrada con las ausencias: cuando un docente que tenía patio falta, el sistema lo detecta y propone quién puede cubrirlo, igual que con una sustitución de aula.'],
    ['Per què el pati és un dels moments amb més risc si falta personal?', '¿Por qué el patio es uno de los momentos con más riesgo si falta personal?'],
    ["Perquè és l'única estona del dia sense aula ni horari fix de referència: si el torn no es reassigna a temps, hi pot haver menys adults supervisant més alumnes dels previstos, just en un espai obert amb més marge per a incidències.",
     'Porque es el único rato del día sin aula ni horario fijo de referencia: si el turno no se reasigna a tiempo, puede haber menos adultos supervisando a más alumnos de los previstos, justo en un espacio abierto con más margen para incidencias.'],
    ['Vols veure com queden els torns de pati amb el teu horari?', '¿Quieres ver cómo quedan los turnos de patio con tu horario?'],

    // ── Crònica del seminari ──
    ["Vam presentar HorariaPro al seminari de caps d'estudis del Vallès Occidental — HorariaPro", 'Presentamos HorariaPro en el seminario de jefaturas de estudios del Vallès Occidental — HorariaPro'],
    ["Crònica de la presentació d'HorariaPro a la primera sessió del seminari de caps d'estudis de primària del Servei Educatiu Vallès Occidental III: què vam explicar, què en va sortir i què hem après.",
     'Crónica de la presentación de HorariaPro en la primera sesión del seminario de jefaturas de estudios de primaria del Servicio Educativo Vallès Occidental III: qué explicamos, qué salió de ello y qué hemos aprendido.'],
    ["Vam presentar HorariaPro al seminari de caps d'estudis del Vallès Occidental", 'Presentamos HorariaPro en el seminario de jefaturas de estudios del Vallès Occidental'],
    ["Crònica de la presentació a la primera sessió del seminari de caps d'estudis de primària del Servei Educatiu Vallès Occidental III.",
     'Crónica de la presentación en la primera sesión del seminario de jefaturas de estudios de primaria del Servicio Educativo Vallès Occidental III.'],
    ["Seminari de caps d'estudis, sessió 1 del 30/09/2026, Servei Educatiu Vallès Occidental III", 'Seminario de jefaturas de estudios, sesión 1 del 30/09/2026, Servicio Educativo Vallès Occidental III'],
    ['Imatge de la sessió: Servei Educatiu Vallès Occidental III.', 'Imagen de la sesión: Servicio Educativo Vallès Occidental III.'],
    ['Una invitació que no és gens habitual', 'Una invitación nada habitual'],
    ["El 30 de setembre de 2026 vaig tenir l'oportunitat de presentar HorariaPro a la primera sessió del seminari de caps d'estudis de primària del",
     'El 30 de septiembre de 2026 tuve la oportunidad de presentar HorariaPro en la primera sesión del seminario de jefaturas de estudios de primaria del'],
    ['Servei Educatiu Vallès Occidental III', 'Servicio Educativo Vallès Occidental III'],
    [". Per a una eina nascuda dins d'una escola, que unes quantes caps d'estudis de la comarca t'escoltin és un d'aquells moments que fan que valgui la pena tot el camí fet.",
     '. Para una herramienta nacida dentro de una escuela, que varias jefas de estudios de la comarca te escuchen es uno de esos momentos que hacen que valga la pena todo el camino hecho.'],
    ['El Servei Educatiu ho va recollir en', 'El Servicio Educativo lo recogió en'],
    ['una notícia al seu web', 'una noticia en su web'],
    [", on defineix HorariaPro com una eina «dissenyada per ajudar les caps d'estudis a millorar i agilitzar el seu dia a dia».",
     ', donde define HorariaPro como una herramienta «diseñada para ayudar a las jefas de estudios a mejorar y agilizar su día a día».'],
    ["Per què parlar-ne amb caps d'estudis", 'Por qué hablar de ello con jefaturas de estudios'],
    ["HorariaPro no neix d'una idea de despatx. Neix d'una escola, de veure com cada matí el cap d'estudis dedica un temps enorme a una tasca repetitiva: repassar l'horari per saber qui pot cobrir una absència, avisar tothom i refer-ho si en falta un altre.",
     'HorariaPro no nace de una idea de despacho. Nace de una escuela, de ver cómo cada mañana el jefe de estudios dedica un tiempo enorme a una tarea repetitiva: repasar el horario para saber quién puede cubrir una ausencia, avisar a todo el mundo y rehacerlo si falta otra persona.'],
    ["L'aplicació ha estat testejada durant el darrer curs juntament amb l'equip directiu de l'escola, amb el seu horari i les seves absències reals. Aquesta és la part que més interessa a una cap d'estudis: no una demostració de laboratori, sinó una eina que ja ha viscut un curs de substitucions, canvis d'última hora i imprevistos.",
     'La aplicación ha sido testeada durante el último curso junto con el equipo directivo de la escuela, con su horario y sus ausencias reales. Esta es la parte que más interesa a una jefa de estudios: no una demostración de laboratorio, sino una herramienta que ya ha vivido un curso de sustituciones, cambios de última hora e imprevistos.'],
    ['Què vam explicar', 'Qué explicamos'],
    ['Com es proposa una cobertura:', 'Cómo se propone una sustitución:'],
    ["l'aplicació analitza l'horari real de cada docent i proposa en segons qui pot cobrir cada franja.", 'la aplicación analiza el horario real de cada docente y propone en segundos quién puede cubrir cada franja.'],
    ['Qui decideix:', 'Quién decide:'],
    ['sempre la cap d\'estudis. La IA proposa, la persona confirma o ajusta.', 'siempre la jefa de estudios. La IA propone, la persona confirma o ajusta.'],
    ["Substitucions, horaris i canvis d'última hora:", 'Sustituciones, horarios y cambios de última hora:'],
    ['tot en un mateix lloc, amb avisos automàtics a les persones afectades.', 'todo en un mismo lugar, con avisos automáticos a las personas afectadas.'],
    ['Que es pot fer servir en paral·lel', 'Que se puede usar en paralelo'],
    ['amb la plataforma de gestió que ja tingui el centre.', 'con la plataforma de gestión que ya tenga el centro.'],
    ['El millor de la sessió: les converses', 'Lo mejor de la sesión: las conversaciones'],
    ["Després de la presentació, les assistents van compartir dubtes i preocupacions comunes. Aquesta part és, per a mi, la més valuosa: veure que els problemes de cada escola s'assemblen més del que sembla, i que hi ha molta feina de coordinació que una eina pot treure de les mans de la cap d'estudis.",
     'Después de la presentación, las asistentes compartieron dudas y preocupaciones comunes. Esta parte es, para mí, la más valiosa: ver que los problemas de cada escuela se parecen más de lo que parece, y que hay mucho trabajo de coordinación que una herramienta puede quitar de las manos de la jefa de estudios.'],
    ["Si ets cap d'estudis i vols veure com funcionaria amb l'horari del teu centre, pots fer una prova gratuïta o escriure'ns i t'ho ensenyem.",
     'Si eres jefe o jefa de estudios y quieres ver cómo funcionaría con el horario de tu centro, puedes hacer una prueba gratuita o escribirnos y te lo enseñamos.'],
    ["Gestió de cobertures del professorat: guia per a caps d'estudis →", 'Gestión de guardias y sustituciones del profesorado: guía para jefaturas de estudios →'],
    ['La notícia original al web del Servei Educatiu Vallès Occidental III →', 'La noticia original en la web del Servicio Educativo Vallès Occidental III →'],

    // ── Blog ──
    ['Blog — HorariaPro', 'Blog — HorariaPro'],
    ['Guies i cròniques per a equips directius', 'Guías y crónicas para equipos directivos'],
    ['El que anem aprenent amb els centres, explicat perquè et servisca encara que no faces servir HorariaPro.', 'Lo que vamos aprendiendo con los centros, explicado para que te sirva aunque no uses HorariaPro.'],
    ['Crònica · Octubre de 2026', 'Crónica · Octubre de 2026'],
    ['Guia · Setembre de 2026', 'Guía · Septiembre de 2026'],
    ["Què vam explicar a la primera sessió del seminari, què en va sortir i què hem après de les converses amb les caps d'estudis.", 'Qué explicamos en la primera sesión del seminario, qué salió de ella y qué hemos aprendido de las conversaciones con las jefas de estudios.'],
    ["Què fa malament l'Excel, com ho cobreixen Clickedu i Gescola, i com ho resol HorariaPro amb IA.", 'Qué hace mal el Excel, cómo lo cubren Clickedu y Gescola, y cómo lo resuelve HorariaPro con IA.'],
    ["Com organitzar els torns de pati quan falta un mestre sense deixar el pati descobert ni recórrer a l'últim moment a qui passi pel passadís.", 'Cómo organizar los turnos de patio cuando falta un maestro sin dejar el patio descubierto ni recurrir en el último momento a quien pase por el pasillo.'],
    ['Llegir la crònica →', 'Leer la crónica →'],
    ['Llegir la guia →', 'Leer la guía →'],
    ['Començant per on comença tot: a les 8:39, algú truca dient que no ve.', 'Empezando por donde empieza todo: a las 8:39, alguien llama diciendo que no viene.'],
    ['Una proposta de cobertura, en directe i raonada franja a franja.', 'Una propuesta de sustitución, en directo y razonada franja a franja.'],
    ["← Tornar a l'inici", '← Volver al inicio'],
    ['RGPD — HorariaPro', 'RGPD — HorariaPro'],

    // ── Secció de la landing (#seminari-caps-estudis) ──
    ["Presentat al seminari de caps d'estudis", 'Presentado en el seminario de jefaturas de estudios'],
    ["Les caps d'estudis del Vallès Occidental ja coneixen HorariaPro", 'Las jefas de estudios del Vallès Occidental ya conocen HorariaPro'],
    ["«Aquesta eina està dissenyada per ajudar les caps d'estudis a millorar i agilitzar el seu dia a dia.»", '«Esta herramienta está diseñada para ayudar a las jefas de estudios a mejorar y agilizar su día a día.»'],
    ["Notícia del Servei Educatiu Vallès Occidental III sobre la presentació d'HorariaPro a la primera sessió del seminari de caps d'estudis de primària (30 de setembre de 2026).",
     'Noticia del Servicio Educativo Vallès Occidental III sobre la presentación de HorariaPro en la primera sesión del seminario de jefaturas de estudios de primaria (30 de septiembre de 2026).'],
    ['Llegeix la notícia al web del Servei Educatiu →', 'Lee la noticia en la web del Servicio Educativo →'],
    ["Presentat al seminari de caps d'estudis del Vallès Occidental →", 'Presentado en el seminario de jefaturas de estudios del Vallès Occidental →'],
    ['Com va anar la presentació: la crònica →', 'Cómo fue la presentación: la crónica →'],

    // ── Blog: meta i textos alternatius de les imatges ──
    ["Guies i cròniques d'HorariaPro per a caps d'estudis i equips directius: cobertures, torns de pati i el que anem aprenent amb els centres.",
     'Guías y crónicas de HorariaPro para jefaturas de estudios y equipos directivos: guardias, sustituciones, turnos de patio y lo que vamos aprendiendo con los centros.',
     "Guies i cròniques d'HorariaPro per a caps d'estudis i equips directius: guàrdies, cobertures, torns de pati i el que anem aprenent amb els centres."],
    ["Guies i cròniques d'HorariaPro per a caps d'estudis i equips directius.", 'Guías y crónicas de HorariaPro para jefaturas de estudios y equipos directivos.'],
    ["Jorge Villalba presentant HorariaPro davant d'una pantalla al seminari de caps d'estudis", 'Jorge Villalba presentando HorariaPro delante de una pantalla en el seminario de jefaturas de estudios'],
    ["Jorge Villalba explicant HorariaPro al costat de la pantalla, al seminari de caps d'estudis", 'Jorge Villalba explicando HorariaPro junto a la pantalla, en el seminario de jefaturas de estudios'],
    ["Jorge Villalba mostrant en pantalla una proposta de cobertura d'HorariaPro durant la presentació", 'Jorge Villalba mostrando en pantalla una propuesta de sustitución de HorariaPro durante la presentación'],
    // Noms propis de plataformes: al País Valencià la de referència és ITACA
    ['Clickedu', 'Clickedu', 'ITACA'],
    ['Gescola', 'Gescola', 'Clickedu']
  ];

  // ── Variants valencianes ──
  // Només els textos que canvien respecte del català (la resta es manté igual).
  // Les fan servir les pàgines estàtiques de /va/ (generades amb `node build-idiomes.js`).
  var VA = {
    "Gestió de cobertures del professorat: guia per a caps d'estudis — HorariaPro": "Gestió de guàrdies i cobertures del professorat: guia per a caps d'estudis — HorariaPro",
    "Gestió de cobertures del professorat: guia per a caps d'estudis": "Gestió de guàrdies i cobertures del professorat: guia per a caps d'estudis",
    "Gestió de cobertures del professorat: guia per a caps d'estudis →": "Gestió de guàrdies i cobertures del professorat: guia per a caps d'estudis →",
    'Gestió de cobertures del professorat: com deixar de perdre-hi el matí sencer': 'Gestió de guàrdies i cobertures del professorat: com deixar de perdre-hi el matí sencer',
    'Gestió de cobertures del professorat': 'Gestió de guàrdies i cobertures',
    'Gestió de cobertures del professorat: guia completa →': 'Gestió de guàrdies i cobertures del professorat: guia completa →',
    "Com organitzar les cobertures i absències del professorat sense perdre hores cada matí: què fa malament l'Excel, com ho cobreixen Clickedu i Gescola, i com ho resol HorariaPro amb IA.":
      "Com organitzar les guàrdies i absències del professorat sense perdre hores cada matí: què fa malament l'Excel, què oferixen ITACA i les plataformes de gestió, i com ho resol HorariaPro amb IA.",
    'Com organitzar les cobertures i absències del professorat sense perdre hores cada matí.': 'Com organitzar les guàrdies i absències del professorat sense perdre hores cada matí.',
    "Falta un mestre. Cal repassar qui té hores lliures o de suport en aquesta franja, comprovar que no coincideixi amb res més, avisar la persona, i fer-ho de nou si falta algú altre el mateix dia. En un centre de mida mitjana, aquest procés —fet a mà, amb l'horari en paper o en un Excel— es pot menjar fàcilment 30-60 minuts cada matí del cap d'estudis, just quan més falta fa aquest temps per a altres coses.":
      "Falta un mestre. Cal repassar qui té hores lliures o de suport en esta franja, comprovar que no coincidisca amb res més, avisar la persona, i tornar a fer-ho si falta algú altre el mateix dia. En un centre de grandària mitjana, este procés —fet a mà, amb l'horari en paper o en un Excel— es pot menjar fàcilment 30-60 minuts cada matí del cap d'estudis, just quan més falta fa este temps per a altres coses.",
    "No és un problema d'organització: és un problema d'eina. Repassar un horari sencer per trobar qui pot cobrir una franja és exactament el tipus de tasca que no hauria de fer una persona a mà cada dia.":
      "No és un problema d'organització: és un problema d'eina. Repassar un horari sencer per a trobar qui pot cobrir una franja és exactament el tipus de tasca que no hauria de fer una persona a mà cada dia.",
    'Com ho cobreixen les plataformes de gestió de centres': 'Què oferixen les plataformes de gestió de centres',
    'La majoria de centres ja tenen contractada alguna plataforma de gestió acadèmica —': 'La majoria de centres ja treballen amb alguna plataforma de gestió acadèmica —',
    'són les més esteses a Catalunya— per a notes, comunicació amb famílies, facturació, etc. Totes dues incorporen un mòdul de "guàrdies i substitucions": el cap d\'estudis crea la incidència i assigna manualment qui cobreix.':
      "són les més esteses als centres valencians— per a la matrícula, les notes, la comunicació amb les famílies, etc. Permeten registrar les absències, però la decisió de qui fa cada guàrdia la continua prenent el cap d'estudis, a mà.",
    "Funciona, però és un mòdul secundari dins d'una eina molt més gran pensada per a tot el centre. L'assignació continua sent manual: la plataforma et deixa registrar-ho i que el substitut ho vegi al seu horari, però no et diu":
      "Funciona, però és una part secundària dins d'una eina molt més gran pensada per a tot el centre. L'assignació continua sent manual: la plataforma et deixa registrar-ho, però no et diu",
    'hauria de cobrir cada franja. Aquesta decisió —la part que realment consumeix temps— continua sent teva.': 'hauria de cobrir cada franja. Esta decisió —la part que realment consumix temps— continua sent teua.',
    "HorariaPro no substitueix la plataforma de gestió acadèmica del centre (notes, famílies...) — és una eina especialitzada només en absències i cobertures, i es pot fer servir en paral·lel amb el que ja tingueu. La diferència és que la":
      "HorariaPro no substituïx la plataforma de gestió acadèmica del centre (notes, famílies...): és una eina especialitzada només en absències i guàrdies, i es pot fer servir en paral·lel amb el que ja tingau. La diferència és que la",
    ", analitzant l'horari real de tots els docents: qui té hores lliures, de suport o de substitució en aquesta franja concreta, sense que ningú hagi de repassar-ho a mà.":
      ", analitzant l'horari real de tots els docents: qui té hores lliures, de suport o de guàrdia en esta franja concreta, sense que ningú haja de repassar-ho a mà.",
    "Tothom afectat (el cobridor, el tutor, el coordinador de cicle) rep la notificació automàticament, sense haver d'avisar un per un.":
      "Totes les persones afectades (qui cobrix, el tutor, el coordinador de cicle) reben l'avís automàticament, sense haver d'avisar una per una.",
    'Qui organitza les cobertures quan falta un mestre a un centre educatiu?': 'Qui organitza les guàrdies quan falta un mestre en un centre educatiu?',
    "Normalment el cap d'estudis, que revisa qui té hores lliures o de suport en aquesta franja i decideix qui cobreix el grup. En centres grans aquest procés es pot allargar bastant si es fa a mà.":
      "Normalment el cap d'estudis, que revisa qui té hores lliures o de suport en esta franja i decidix qui cobrix el grup. En centres grans este procés es pot allargar prou si es fa a mà.",
    'Es pot automatitzar la gestió de cobertures internes del professorat?': 'Es pot automatitzar la gestió de guàrdies del professorat?',
    'Quina diferència hi ha entre HorariaPro i plataformes com Clickedu o Gescola?': 'Quina diferència hi ha entre HorariaPro i plataformes com ITACA o Clickedu?',
    'Clickedu i Gescola són plataformes de gestió acadèmica completes on les substitucions són un mòdul més, d\'assignació manual. HorariaPro és una eina especialitzada només en absències i cobertures, amb IA que proposa la solució en minuts, i es pot fer servir juntament amb la plataforma que ja tingui el centre.':
      "ITACA i Clickedu són plataformes de gestió acadèmica completes on les absències són una part més i les guàrdies s'assignen a mà. HorariaPro és una eina especialitzada només en absències i guàrdies, amb IA que proposa la solució en minuts, i es pot fer servir juntament amb la plataforma que ja tinga el centre.",
    'Quant costa un programa de gestió de cobertures per a un centre educatiu?': 'Quant costa un programa de gestió de guàrdies per a un centre educatiu?',

    // Pati
    "A diferència d'una aula, el pati no té un horari de referència únic al qual mirar: hi ha diversos docents de torn alhora, cobrint diferents zones. Quan un d'ells falta, cal trobar de seguida algú altre disponible en aquesta franja — i si els torns es porten en paper o de memòria, és fàcil que aquest pas s'oblidi fins que algú se n'adona ja al pati, amb menys adults supervisant més alumnes dels previstos.":
      "A diferència d'una aula, el pati no té un horari de referència únic al qual mirar: hi ha diversos docents de torn alhora, cobrint zones diferents. Quan un d'ells falta, cal trobar de seguida algú altre disponible en esta franja, i si els torns es porten en paper o de memòria, és fàcil que este pas s'oblide fins que algú se n'adona ja al pati, amb menys adults vigilant més alumnes dels previstos.",
    "El més habitual és tindre els torns de pati fixats en un document a part (paper, PDF o full de càlcul), separat de l'horari lectiu i de la gestió d'absències. Quan falta un mestre amb torn de pati, el cap d'estudis ha de recordar consultar-lo específicament —a banda de cobrir les seves classes— i buscar manualment qui té disponibilitat en aquesta franja concreta.":
      "El més habitual és tindre els torns de pati fixats en un document a part (paper, PDF o full de càlcul), separat de l'horari lectiu i de la gestió d'absències. Quan falta un mestre amb torn de pati, el cap d'estudis ha de recordar consultar-lo específicament —a banda de cobrir les seues classes— i buscar manualment qui té disponibilitat en esta franja concreta.",
    "Els torns de pati viuen dins de la mateixa eina que la resta de l'horari, no en un document a part. Quan un docent amb torn de pati notifica una absència, HorariaPro ho detecta automàticament i proposa qui el pot cobrir, exactament igual que amb una cobertura d'aula — sense un pas manual addicional que es pugui oblidar.":
      "Els torns de pati viuen dins de la mateixa eina que la resta de l'horari, no en un document a part. Quan un docent amb torn de pati notifica una absència, HorariaPro ho detecta automàticament i proposa qui el pot cobrir, exactament igual que amb una guàrdia d'aula, sense un pas manual addicional que es puga oblidar.",
    "El cap d'estudis ha de trobar un altre docent disponible en aquesta franja per cobrir el torn. Si els torns de pati es porten en paper o de memòria, és fàcil que aquest pas s'oblidi fins a l'últim moment.":
      "El cap d'estudis ha de trobar un altre docent disponible en esta franja per a cobrir el torn. Si els torns de pati es porten en paper o de memòria, és fàcil que este pas s'oblide fins a l'últim moment.",
    "Com organitzar els torns de pati quan falta un mestre sense deixar el pati descobert ni recórrer a l'últim moment a qui passi pel passadís.":
      "Com organitzar els torns de pati quan falta un mestre sense deixar el pati descobert ni recórrer a l'últim moment a qui passe pel corredor.",

    // Crònica del seminari
    "El 30 de setembre de 2026 vaig tenir l'oportunitat de presentar HorariaPro a la primera sessió del seminari de caps d'estudis de primària del":
      "El 30 de setembre de 2026 vaig tindre l'oportunitat de presentar HorariaPro a la primera sessió del seminari de caps d'estudis de primària del",
    ". Per a una eina nascuda dins d'una escola, que unes quantes caps d'estudis de la comarca t'escoltin és un d'aquells moments que fan que valgui la pena tot el camí fet.":
      ". Per a una eina nascuda dins d'una escola, que unes quantes caps d'estudis de la comarca t'escolten és un d'eixos moments que fan que valga la pena tot el camí fet.",
    "HorariaPro no neix d'una idea de despatx. Neix d'una escola, de veure com cada matí el cap d'estudis dedica un temps enorme a una tasca repetitiva: repassar l'horari per saber qui pot cobrir una absència, avisar tothom i refer-ho si en falta un altre.":
      "HorariaPro no naix d'una idea de despatx. Naix d'una escola, de veure com cada matí el cap d'estudis dedica un temps enorme a una tasca repetitiva: repassar l'horari per a saber qui pot cobrir una absència, avisar tothom i refer-ho si en falta un altre.",
    "L'aplicació ha estat testejada durant el darrer curs juntament amb l'equip directiu de l'escola, amb el seu horari i les seves absències reals. Aquesta és la part que més interessa a una cap d'estudis: no una demostració de laboratori, sinó una eina que ja ha viscut un curs de substitucions, canvis d'última hora i imprevistos.":
      "L'aplicació s'ha provat durant l'últim curs juntament amb l'equip directiu de l'escola, amb el seu horari i les seues absències reals. Esta és la part que més interessa a una cap d'estudis: no una demostració de laboratori, sinó una eina que ja ha viscut un curs de substitucions, canvis d'última hora i imprevistos.",
    'amb la plataforma de gestió que ja tingui el centre.': 'amb la plataforma de gestió que ja tinga el centre.',
    "Després de la presentació, les assistents van compartir dubtes i preocupacions comunes. Aquesta part és, per a mi, la més valuosa: veure que els problemes de cada escola s'assemblen més del que sembla, i que hi ha molta feina de coordinació que una eina pot treure de les mans de la cap d'estudis.":
      "Després de la presentació, les assistents van compartir dubtes i preocupacions comunes. Esta part és, per a mi, la més valuosa: veure que els problemes de cada escola s'assemblen més del que pareix, i que hi ha molta faena de coordinació que una eina pot llevar de les mans de la cap d'estudis.",

    // Blog
    "Què fa malament l'Excel, com ho cobreixen Clickedu i Gescola, i com ho resol HorariaPro amb IA.":
      "Què fa malament l'Excel, què oferixen ITACA i les plataformes de gestió, i com ho resol HorariaPro amb IA."
  };
  var usats = {};
  ROWS.forEach(function (r) { if (VA[r[0]] && !r[2]) { r[2] = VA[r[0]]; usats[r[0]] = 1; } });
  // Si un text valencià no troba la seua fila (s'ha canviat el català), avisa a la consola
  var orfes = Object.keys(VA).filter(function (k) { return !usats[k]; });
  if (orfes.length && window.console) console.warn('[i18n-guies] variants valencianes sense fila:', orfes);
  HPI18N.add(ROWS);
})();
