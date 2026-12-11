/* ============================================================
   RakinMath — Historia, Geografía y Ciencias Sociales
   3° a 8° Básico · Currículum MINEDUC Chile
   ------------------------------------------------------------
   Fuente: archivos "Temas 3 basico.md" a "Temas 8 basico.md".
   Los contenidos se transcriben sin agregar materia externa.
   Las referencias a juegos no incluidos en el repositorio quedan
   marcadas con `pending` o `adaptedFrom` y se muestran en la UI.
   ============================================================ */

(function () {
  'use strict';

  var GRADES = [
    { id: '3ro', name: '3° Básico', short: '3°', emoji: '🌱', color: 'green' },
    { id: '4to', name: '4° Básico', short: '4°', emoji: '🧭', color: 'blue' },
    { id: '5to', name: '5° Básico', short: '5°', emoji: '🏛️', color: 'orange' },
    { id: '6to', name: '6° Básico', short: '6°', emoji: '⚖️', color: 'purple' },
    { id: '7to', name: '7° Básico', short: '7°', emoji: '🗿', color: 'teal' },
    { id: '8to', name: '8° Básico', short: '8°', emoji: '💡', color: 'pink' }
  ];

  var RULES = {
    lives: 5,
    pointsPerHit: 10,
    perfectBonus: 20,
    stars: [
      { minErrors: 0, stars: 3 },
      { minErrors: 2, stars: 2 },
      { minErrors: 999, stars: 1 }
    ],
    note: 'Juegos Historia 3 a 8 basico.md no está en el repositorio. Se usan reglas locales equivalentes al módulo de Matemáticas: 5 vidas, 10 puntos por acierto, bonus perfecto y 3 estrellas según errores.'
  };

  var PENDING_REFERENCES = [
    {
      id: 'juegos-historia',
      file: 'Juegos Historia 3 a 8 basico.md',
      detail: 'El archivo fuente define puntos, vidas y estrellas. No existe en el repositorio. Se aplicaron reglas locales equivalentes (ver README del módulo).'
    },
    {
      id: 'seleccion-tema',
      file: 'Seleccion por tema Historia.md',
      detail: 'Contiene los temas de 4°: Mayas, Aztecas, Incas y Reto mixto. No existe en el repositorio, por lo que 4° muestra solo los temas 4-4 a 4-7 y un aviso de contenido pendiente.'
    },
    {
      id: 'juegos-referenciados',
      file: 'Juegos 5.1 a 8.6, MY-1 e I-4',
      detail: 'Varios temas remiten a juegos externos (por ejemplo 5.6 Rumbo al parlamento, 6.2, 6.3, 6.4, 6.5, 6.6, 7.1, 7.2, MY-1, I-4, 8.1, 8.3, 8.5 y 8.6). Esos archivos no están en el repositorio. Cada actividad afectada muestra un aviso explícito y, cuando fue posible, una adaptación construida solo con datos del mismo tema.'
    }
  ];

  var themes = {};

  /* ============================================================
     3° BÁSICO
     ============================================================ */

  themes['3-1'] = {
    id: '3-1', grade: '3ro', title: 'Grecia', oa: 'OA 3, 4, 5', icon: '🏺', color: 'blue',
    learn: [
      { icon: '🏙️', text: 'Grecia tenía ciudades independientes, como Atenas y Esparta.' },
      { icon: '🏅', text: 'Los griegos hacían Juegos Olímpicos en honor a Zeus y creaban teatro.' },
      { icon: '🗳️', text: 'En Atenas, algunos hombres votaban en una asamblea. El ágora era la plaza.' }
    ],
    j1: {
      kind: 'pairs', title: 'Parejas de la Grecia antigua',
      prompt: 'Une cada personaje o lugar con su significado.',
      items: [
        { term: 'Zeus', def: 'rey de los dioses' },
        { term: 'Atenea', def: 'diosa de la sabiduría' },
        { term: 'Poseidón', def: 'dios del mar' },
        { term: 'Ágora', def: 'plaza pública' }
      ]
    },
    j2: {
      prompt: 'Un día de votación en Atenas',
      items: ['Salir de casa', 'Llegar a la asamblea', 'Escuchar las propuestas', 'Votar levantando la mano']
    },
    j3: {
      prompt: 'Clasifica estos elementos de la cultura griega.',
      categories: [
        { name: 'Cultura', icon: '🎭', cards: ['teatro', 'mitos'] },
        { name: 'Deporte', icon: '🏃', cards: ['carrera', 'lanzamiento de disco'] },
        { name: 'Ciudades', icon: '🏛️', cards: ['Atenas', 'Esparta'] }
      ]
    },
    j4: {
      scenario: 'Visitas la antigua Atenas.',
      indicators: ['Aprender', 'Convivencia', 'Cuidado'],
      turns: [
        {
          prompt: 'Quieres saber de los griegos.',
          options: { O: 'observar objetos y preguntar', P: 'mirar una sola imagen', R: 'inventar la respuesta' },
          porque: 'las fuentes nos cuentan el pasado.'
        },
        {
          prompt: 'Hay dos opiniones en la plaza.',
          options: { O: 'escuchar ambas', P: 'callar', R: 'gritar' },
          porque: 'escuchar ayuda a decidir.'
        },
        {
          prompt: 'Encuentras una estatua antigua.',
          options: { O: 'mirarla sin tocar', P: 'tocarla con cuidado', R: 'rayarla' },
          porque: 'el patrimonio es de todos.'
        }
      ]
    },
    logro: '¡Conoces la vida en la antigua Grecia!'
  };

  themes['3-2'] = {
    id: '3-2', grade: '3ro', title: 'Roma', oa: 'OA 3, 4, 5', icon: '🏛️', color: 'orange',
    learn: [
      { icon: '🌊', text: 'Roma nació en Italia, junto al río Tíber.' },
      { icon: '👑', text: 'Tuvo reyes, luego república y después emperadores.' },
      { icon: '🛣️', text: 'Construyó caminos, acueductos y el Coliseo. Hablaban latín.' }
    ],
    j1: {
      kind: 'pairs', title: 'Construcciones y usos romanos',
      prompt: 'Relaciona cada construcción con su función.',
      items: [
        { term: 'Acueducto', def: 'llevar agua' },
        { term: 'Calzada', def: 'viajar' },
        { term: 'Coliseo', def: 'espectáculos' },
        { term: 'Termas', def: 'bañarse' }
      ]
    },
    j2: {
      prompt: 'La historia política de Roma',
      items: ['Gobiernan reyes', 'Comienza la República', 'Comienza el Imperio']
    },
    j3: {
      prompt: 'Clasifica el legado de Roma.',
      categories: [
        { name: 'Construcciones', icon: '🏗️', cards: ['acueducto', 'Coliseo'] },
        { name: 'Personas', icon: '🧑‍⚖️', cards: ['senador', 'soldado'] },
        { name: 'Herencia actual', icon: '🔤', cards: ['letras latinas', 'palabras del latín'] }
      ]
    },
    j4: {
      scenario: 'Ayudas a mejorar una ciudad romana.',
      indicators: ['Agua', 'Caminos', 'Cuidado'],
      turns: [
        {
          prompt: 'Falta agua.',
          options: { O: 'construir un acueducto', P: 'cargar cántaros', R: 'no hacer nada' },
          porque: 'el acueducto trae agua desde lejos.'
        },
        {
          prompt: 'Hay barro en la ruta.',
          options: { O: 'hacer una calzada de piedra', P: 'poner unas tablas', R: 'cerrar el paso' },
          porque: 'los caminos unían lugares.'
        },
        {
          prompt: 'La fuente está sucia.',
          options: { O: 'limpiarla entre todos', P: 'limpiar una parte', R: 'botar más basura' },
          porque: 'lo público se cuida.'
        }
      ]
    },
    logro: '¡Roma dejó huellas que aún vemos!'
  };

  themes['3-3'] = {
    id: '3-3', grade: '3ro', title: 'Continentes y océanos', oa: 'OA 7', icon: '🌍', color: 'teal',
    learn: [
      { icon: '🌎', text: 'Los continentes son grandes tierras: América, Europa, África, Asia, Oceanía y Antártica.' },
      { icon: '🌊', text: 'Los océanos son grandes masas de agua: Pacífico, Atlántico e Índico, entre otros.' },
      { icon: '🧭', text: 'El Ecuador divide la Tierra en hemisferio norte y sur.' }
    ],
    j1: {
      kind: 'map', variant: 'world', title: 'Ubica los continentes',
      prompt: 'Selecciona un continente y toca su lugar en el mapamundi.',
      items: [
        { term: 'América', target: 'América', x: 20, y: 43 },
        { term: 'África', target: 'África', x: 52, y: 52 },
        { term: 'Asia', target: 'Asia', x: 72, y: 36 },
        { term: 'Oceanía', target: 'Oceanía', x: 84, y: 72 },
        { term: 'Antártica', target: 'Antártica', x: 50, y: 91 }
      ]
    },
    j2: {
      prompt: 'Cómo ubicar Chile',
      items: ['Mirar el planisferio', 'Encontrar América', 'Buscar el sur de América', 'Señalar Chile junto al Pacífico']
    },
    j3: {
      prompt: 'Separa continentes y océanos.',
      categories: [
        { name: 'Continentes', icon: '🏔️', cards: ['Europa', 'Asia', 'África'] },
        { name: 'Océanos', icon: '🌊', cards: ['Pacífico', 'Atlántico', 'Índico'] }
      ]
    },
    j4: {
      scenario: 'Eres capitán de un barco.',
      indicators: ['Orientación', 'Mapa', 'Planeta'],
      turns: [
        {
          prompt: 'Partes de Chile hacia el oeste.',
          options: { O: 'revisar que navegas por el Pacífico', P: 'preguntar después', R: 'avanzar hacia la cordillera' },
          porque: 'el Pacífico está al oeste de Chile.'
        },
        {
          prompt: 'No sabes dónde estás.',
          options: { O: 'usar mapa y puntos cardinales', P: 'seguir a otro barco', R: 'adivinar' },
          porque: 'el mapa orienta.'
        },
        {
          prompt: 'Tienes basura a bordo.',
          options: { O: 'guardarla hasta el puerto', P: 'guardar solo plásticos', R: 'lanzarla al mar' },
          porque: 'los océanos están conectados.'
        }
      ]
    },
    logro: '¡Gran navegación!'
  };

  themes['3-4'] = {
    id: '3-4', grade: '3ro', title: 'Zonas climáticas', oa: 'OA 8', icon: '🌡️', color: 'orange',
    learn: [
      { icon: '☀️', text: 'La zona cálida está cerca del Ecuador.' },
      { icon: '🍂', text: 'Las zonas templadas tienen estaciones más marcadas.' },
      { icon: '❄️', text: 'Las zonas frías están cerca de los polos.' }
    ],
    j1: {
      kind: 'map', variant: 'climate', title: 'Ubica las zonas climáticas',
      prompt: 'Selecciona una zona y toca la franja que le corresponde.',
      items: [
        { term: 'Zona cálida', target: 'Entre los trópicos', x: 50, y: 50 },
        { term: 'Zona templada', target: 'Entre trópico y círculo polar', x: 50, y: 72 },
        { term: 'Zona fría', target: 'Junto a los polos', x: 50, y: 91 }
      ]
    },
    j2: {
      prompt: 'De más calor a más frío',
      items: ['Selva junto al Ecuador', 'Campo de clima templado', 'Hielos cerca del polo']
    },
    j3: {
      prompt: 'Clasifica las características del clima.',
      categories: [
        { name: 'Cálida', icon: '🌴', cards: ['selva tropical', 'ropa ligera todo el año'] },
        { name: 'Templada', icon: '🍁', cards: ['cuatro estaciones', 'hojas que caen en otoño'] },
        { name: 'Fría', icon: '🧊', cards: ['hielo', 'abrigo grueso'] }
      ]
    },
    j4: {
      scenario: 'Viajas por el mundo.',
      indicators: ['Abrigo', 'Casa', 'Agua'],
      turns: [
        {
          prompt: 'Vas a una zona fría.',
          options: { O: 'ropa en capas', P: 'un chaleco', R: 'traje de baño' },
          porque: 'las capas guardan calor.'
        },
        {
          prompt: 'Vives donde la selva se inunda.',
          options: { O: 'casa sobre pilotes', P: 'casa en un borde alto cercano al agua', R: 'casa a ras de suelo' },
          porque: 'los pilotes la elevan.'
        },
        {
          prompt: 'Llega un verano seco.',
          options: { O: 'ahorrar agua', P: 'usar igual que siempre', R: 'dejar la llave abierta' },
          porque: 'el agua puede faltar.'
        }
      ]
    },
    logro: '¡Te adaptas a todos los climas!'
  };

  themes['3-5'] = {
    id: '3-5', grade: '3ro', title: 'Derechos de la niñez', oa: 'OA 14', icon: '🧒', color: 'purple',
    learn: [
      { icon: '👧', text: 'Todos los niños y niñas tienen derechos.' },
      { icon: '📚', text: 'Tienen derecho a educación, salud, protección, juego y a ser escuchados.' },
      { icon: '🛡️', text: 'Los adultos y las instituciones deben protegerlos.' }
    ],
    j1: {
      kind: 'pairs', title: 'Derecho y lugar',
      prompt: 'Une cada derecho con el lugar donde se ejerce.',
      items: [
        { term: 'Educación', def: 'escuela' },
        { term: 'Salud', def: 'consultorio' },
        { term: 'Juego', def: 'plaza' },
        { term: 'Identidad', def: 'nombre y nacionalidad' }
      ]
    },
    j2: {
      prompt: 'Pedir ayuda',
      items: ['Notar que algo está mal', 'Buscar a un adulto de confianza', 'Contar lo que pasa', 'Recibir ayuda']
    },
    j3: {
      prompt: '¿Respeta o no respeta un derecho?',
      categories: [
        { name: 'Respeta un derecho', icon: '✅', cards: ['dejar jugar', 'escuchar una opinión', 'llevar al médico'] },
        { name: 'No lo respeta', icon: '🚫', cards: ['burlarse', 'impedir ir a clases', 'dejar sin comida'] }
      ]
    },
    j4: {
      indicators: ['Inclusión', 'Voz', 'Protección'],
      turns: [
        {
          prompt: 'Un compañero nuevo está solo.',
          options: { O: 'invitarlo a jugar', P: 'saludarlo y seguir', R: 'reírte' },
          porque: 'todos merecen un buen trato.'
        },
        {
          prompt: 'El curso elige un juego.',
          options: { O: 'dar tu idea y escuchar otras', P: 'no opinar', R: 'no dejar hablar' },
          porque: 'cada voz importa.'
        },
        {
          prompt: 'Alguien te hace sentir miedo.',
          options: { O: 'contarlo a un adulto de confianza', P: 'contarlo solo a un amigo', R: 'guardarlo en secreto' },
          porque: 'mereces protección y no es tu culpa.'
        }
      ]
    },
    logro: '¡Conoces tus derechos!'
  };

  themes['3-6'] = {
    id: '3-6', grade: '3ro', title: 'Deberes y participación', oa: 'OA 11, 15, 16', icon: '🤝', color: 'green',
    learn: [
      { icon: '🏠', text: 'Tenemos responsabilidades en casa y en la escuela.' },
      { icon: '🏢', text: 'Hay instituciones que sirven a la comunidad.' },
      { icon: '🤲', text: 'Participar es colaborar y cumplir lo que prometes.' }
    ],
    j1: {
      kind: 'pairs', title: 'Instituciones y su aporte',
      prompt: 'Relaciona cada institución con lo que hace.',
      items: [
        { term: 'Junaeb', def: 'apoyo y alimentación escolar' },
        { term: 'Universidad', def: 'estudios superiores' },
        { term: 'BancoEstado', def: 'guardar y manejar dinero' },
        { term: 'Hogar de Cristo', def: 'ayuda a personas vulnerables' }
      ]
    },
    j2: {
      prompt: 'Campaña solidaria',
      items: ['Saber qué se necesita', 'Organizar tareas', 'Reunir aportes', 'Entregarlos']
    },
    j3: {
      prompt: 'Clasifica los deberes según el lugar.',
      categories: [
        { name: 'En casa', icon: '🏠', cards: ['ordenar tu cama', 'ayudar a poner la mesa'] },
        { name: 'En la escuela', icon: '🏫', cards: ['cumplir tareas', 'cuidar la sala'] },
        { name: 'En el barrio', icon: '🌳', cards: ['cuidar la plaza', 'usar basureros'] }
      ]
    },
    j4: {
      indicators: ['Responsabilidad', 'Colaboración', 'Confianza'],
      turns: [
        {
          prompt: 'Tienes una tarea.',
          options: { O: 'hacerla a tiempo', P: 'hacerla a medias', R: 'ignorarla' },
          porque: 'es tu responsabilidad.'
        },
        {
          prompt: 'Tu equipo necesita ayuda.',
          options: { O: 'ofrecerte', P: 'ayudar si insisten', R: 'irte' },
          porque: 'juntos se logra más.'
        },
        {
          prompt: 'Prometiste llevar materiales.',
          options: { O: 'llevarlos', P: 'avisar que faltarán', R: 'no llevar ni avisar' },
          porque: 'cumplir genera confianza.'
        }
      ]
    },
    logro: '¡Eres parte activa de tu comunidad!'
  };

  /* ============================================================
     4° BÁSICO — el archivo parte en 4-4.
     Mayas, aztecas, incas y reto mixto están en el archivo faltante.
     ============================================================ */

  themes['4-4'] = {
    id: '4-4', grade: '4to', title: 'Paisajes de América', oa: 'OA 8, 10', icon: '🏔️', color: 'blue',
    learn: [
      { icon: '⛰️', text: 'La cordillera de los Andes recorre Sudamérica.' },
      { icon: '🌳', text: 'El Amazonas atraviesa una enorme selva.' },
      { icon: '🗣️', text: 'En América se hablan, entre otros, español, portugués, inglés y lenguas indígenas.' },
      { icon: '🏘️', text: 'Las personas se adaptan al paisaje y lo transforman.' }
    ],
    j1: {
      kind: 'map', variant: 'america', title: 'Paisajes de América',
      prompt: 'Selecciona un paisaje y ubícalo en el mapa esquemático de América.',
      items: [
        { term: 'Andes', target: 'Cordillera de los Andes', x: 36, y: 61 },
        { term: 'Amazonía', target: 'Amazonía', x: 50, y: 53 },
        { term: 'Atacama', target: 'Desierto de Atacama', x: 34, y: 72 },
        { term: 'Pampa', target: 'Pampa', x: 44, y: 83 },
        { term: 'Grandes Llanuras de Norteamérica', target: 'Grandes Llanuras', x: 24, y: 27 }
      ]
    },
    j2: {
      prompt: 'Viaje de norte a sur',
      items: ['Canadá', 'México', 'Perú', 'Chile']
    },
    j3: {
      prompt: '¿Adaptación o transformación del paisaje?',
      categories: [
        { name: 'Adaptación', icon: '🧥', cards: ['usar ropa abrigada en la altura', 'levantar casas sobre pilotes'] },
        { name: 'Transformación', icon: '🚧', cards: ['construir una represa', 'abrir una carretera', 'hacer terrazas'] }
      ]
    },
    j4: {
      indicators: ['Seguridad', 'Agua', 'Naturaleza'],
      turns: [
        {
          prompt: 'Vivirás cerca de un río que crece.',
          options: { O: 'casa elevada', P: 'sacos de arena', R: 'casa en la orilla baja' },
          porque: 'hay que prevenir inundaciones.'
        },
        {
          prompt: 'Llegas a un desierto.',
          options: { O: 'planificar y ahorrar agua', P: 'llevar poca reserva', R: 'regar sin límite' },
          porque: 'el agua es escasa.'
        },
        {
          prompt: 'Se construirá un camino por la selva.',
          options: { O: 'estudiar la ruta de menor daño', P: 'plantar algunos árboles después', R: 'talar sin control' },
          porque: 'transformar tiene efectos.'
        }
      ]
    },
    logro: '¡Recorriste América!'
  };

  themes['4-5'] = {
    id: '4-5', grade: '4to', title: 'Recursos naturales de América', oa: 'OA 9', icon: '⛏️', color: 'green',
    learn: [
      { icon: '🌱', text: 'Un recurso natural es algo de la naturaleza que usamos.' },
      { icon: '♻️', text: 'Los renovables pueden reponerse si se cuidan.' },
      { icon: '🛢️', text: 'Los no renovables se agotan.' },
      { icon: '🌎', text: 'Desarrollo sostenible: usar hoy pensando en el futuro.' }
    ],
    j1: {
      kind: 'map', variant: 'america', title: 'Recursos de América',
      prompt: 'Selecciona un recurso y ubica el lugar de América donde se destaca.',
      items: [
        { term: 'Cobre', target: 'Chile', x: 33, y: 79 },
        { term: 'Selva y madera', target: 'Brasil amazónico', x: 51, y: 54 },
        { term: 'Petróleo', target: 'Venezuela', x: 37, y: 31 },
        { term: 'Trigo y ganado', target: 'Pampa argentina', x: 45, y: 84 }
      ]
    },
    j2: {
      prompt: 'Reciclar una lata',
      items: ['Usar la lata', 'Separarla', 'Llevarla al punto limpio', 'Fundirla', 'Fabricar un objeto nuevo']
    },
    j3: {
      prompt: 'Clasifica los recursos naturales.',
      categories: [
        { name: 'Renovables', icon: '🌬️', cards: ['viento', 'sol', 'bosques cuidados'] },
        { name: 'No renovables', icon: '🪨', cards: ['petróleo', 'cobre', 'carbón'] }
      ]
    },
    j4: {
      indicators: ['Agua', 'Energía', 'Bosque'],
      turns: [
        {
          prompt: 'Hay sequía.',
          options: { O: 'reparar fugas y ahorrar', P: 'ahorrar un día', R: 'regar al mediodía sin límite' },
          porque: 'el agua dulce es limitada.'
        },
        {
          prompt: 'La escuela necesita energía.',
          options: { O: 'paneles solares y apagar luces', P: 'solo apagar algunas', R: 'dejar todo encendido' },
          porque: 'ahorrar protege recursos.'
        },
        {
          prompt: 'Se necesita madera.',
          options: { O: 'cortar con plan y reforestar', P: 'plantar menos de lo cortado', R: 'cortar todo' },
          porque: 'el bosque necesita tiempo.'
        }
      ]
    },
    logro: '¡Eres guardián de los recursos!'
  };

  themes['4-6'] = {
    id: '4-6', grade: '4to', title: 'Derechos', oa: 'OA 12, 17', icon: '🕊️', color: 'purple',
    learn: [
      { icon: '🏠', text: 'Tienes derecho a educación, alimentación, vivienda, recreación y salud.' },
      { icon: '💬', text: 'Tienes derecho a expresarte.' },
      { icon: '🛡️', text: 'Debes ser protegido contra el abandono y el maltrato.' },
      { icon: '🚫', text: 'No debes trabajar antes de la edad apropiada.' }
    ],
    j1: {
      kind: 'pairs', title: 'Derechos y acciones',
      prompt: 'Une cada derecho con una acción que lo ejerce.',
      items: [
        { term: 'Educación', def: 'ir a clases' },
        { term: 'Salud', def: 'vacunarse' },
        { term: 'Recreación', def: 'jugar en el recreo' },
        { term: 'Expresión', def: 'dar tu opinión' },
        { term: 'Vivienda', def: 'tener un hogar' }
      ]
    },
    j2: {
      prompt: 'Resolver un problema del curso',
      items: ['Detectarlo', 'Conversar ideas', 'Elegir un plan', 'Actuar', 'Revisar resultados']
    },
    j3: {
      prompt: '¿Se respeta o no se respeta?',
      categories: [
        { name: 'Se respeta', icon: '✅', cards: ['ser escuchado', 'recibir atención médica'] },
        { name: 'No se respeta', icon: '🚫', cards: ['ser maltratado', 'trabajar en vez de estudiar', 'no poder jugar nunca'] }
      ]
    },
    j4: {
      indicators: ['Respeto', 'Participación', 'Protección'],
      turns: [
        {
          prompt: 'Se burlan de un compañero.',
          options: { O: 'apoyarlo y avisar a un adulto', P: 'apartarte', R: 'reírte' },
          porque: 'nadie debe ser maltratado.'
        },
        {
          prompt: 'Quieren mejorar el recreo.',
          options: { O: 'encuestar al curso', P: 'preguntar a tus amigos', R: 'decidir solo' },
          porque: 'todos pueden opinar.'
        },
        {
          prompt: 'Un desconocido en internet te pide un secreto.',
          options: { O: 'no responder y avisar a un adulto', P: 'dejar de responder sin contar', R: 'seguir conversando' },
          porque: 'contarlo te protege.'
        }
      ]
    },
    logro: '¡Sabes ejercer y proteger derechos!'
  };

  themes['4-7'] = {
    id: '4-7', grade: '4to', title: 'Autoridades de Chile', oa: 'OA 11', icon: '🏛️', color: 'orange',
    learn: [
      { icon: '🇨🇱', text: 'La Presidencia encabeza el Gobierno.' },
      { icon: '👥', text: 'Los ministros son nombrados por quien ocupa la Presidencia.' },
      { icon: '📜', text: 'El Congreso (Senado y Cámara) hace las leyes.' },
      { icon: '🏘️', text: 'Alcaldes y concejales trabajan en la comuna. Presidencia, parlamentarios, alcaldes y concejales se eligen por votación.' }
    ],
    j1: {
      kind: 'pairs', title: 'Autoridad y lugar',
      prompt: 'Relaciona cada autoridad con el lugar donde trabaja.',
      items: [
        { term: 'Presidente o Presidenta', def: 'La Moneda' },
        { term: 'Parlamentarios', def: 'Congreso' },
        { term: 'Alcaldesa o alcalde', def: 'municipalidad' },
        { term: 'Ministro de Educación', def: 'Ministerio de Educación' }
      ]
    },
    j2: {
      prompt: 'Una elección',
      items: ['Se presentan candidaturas', 'Hacen campaña', 'La gente vota', 'Se cuentan los votos', 'Asume la autoridad']
    },
    j3: {
      prompt: '¿Elegidos por votación o nombrados?',
      categories: [
        { name: 'Elegidos por votación', icon: '🗳️', cards: ['alcalde', 'senadora', 'diputado', 'Presidenta'] },
        { name: 'Nombrados', icon: '📋', cards: ['ministra de Salud', 'ministro de Educación'] }
      ]
    },
    j4: {
      scenario: 'Eligen presidencia de curso.',
      indicators: ['Información', 'Participación', 'Respeto'],
      turns: [
        {
          prompt: 'Hay tres candidaturas.',
          options: { O: 'conocer sus propuestas', P: 'preguntar a un amigo', R: 'elegir por un regalo' },
          porque: 'votar informado es mejor.'
        },
        {
          prompt: 'Llega el día.',
          options: { O: 'votar en secreto', P: 'no votar', R: 'obligar a otro a votar como tú' },
          porque: 'el voto es personal.'
        },
        {
          prompt: 'Tu candidato pierde.',
          options: { O: 'aceptar y colaborar', P: 'no participar más', R: 'romper los votos' },
          porque: 'la democracia respeta resultados.'
        }
      ]
    },
    logro: '¡Conoces nuestra democracia!'
  };

  /* ============================================================
     5° BÁSICO
     ============================================================ */

  themes['5-1'] = {
    id: '5-1', grade: '5to', title: 'Conquista', oa: 'OA 2, 3, 4', icon: '⛵', color: 'orange',
    learn: [
      { icon: '🧭', text: 'Colón llegó a América en 1492.' },
      { icon: '⚔️', text: 'Cortés avanzó sobre los aztecas y Pizarro sobre los incas.' },
      { icon: '🏙️', text: 'Almagro llegó a Chile en 1536 y Valdivia fundó Santiago en 1541.' },
      { icon: '🌽', text: 'La Conquista trajo guerra, enfermedades, mestizaje e intercambio de productos.' }
    ],
    j1: {
      kind: 'pairs', title: 'Personajes de la Conquista',
      prompt: 'Relaciona cada personaje con su hecho.',
      items: [
        { term: 'Colón', def: 'viaje de 1492' },
        { term: 'Cortés', def: 'México' },
        { term: 'Pizarro', def: 'Perú' },
        { term: 'Almagro', def: 'primera expedición española a Chile' },
        { term: 'Valdivia', def: 'fundación de Santiago' }
      ]
    },
    j2: {
      prompt: 'Línea de tiempo de la Conquista',
      items: ['Llegada de Colón', 'Caída de Tenochtitlán (1521)', 'Captura de Atahualpa (1532)', 'Fundación de Santiago (1541)']
    },
    j3: {
      prompt: 'Productos que cruzaron el océano',
      categories: [
        { name: 'De América a Europa', icon: '🌽', cards: ['papa', 'maíz', 'cacao'] },
        { name: 'De Europa a América', icon: '🐴', cards: ['trigo', 'caballo', 'viruela'] }
      ]
    },
    j4: {
      scenario: 'Una expedición llega a un valle habitado.',
      indicators: ['Alimento', 'Confianza', 'Seguridad'],
      turns: [
        {
          prompt: 'Falta comida.',
          options: { O: 'acordar un intercambio justo', P: 'racionar', R: 'saquear' },
          porque: 'el saqueo provocó graves conflictos.'
        },
        {
          prompt: 'No se entienden las lenguas.',
          options: { O: 'buscar intérpretes', P: 'usar señas', R: 'imponer órdenes' },
          porque: 'comunicarse reduce errores.'
        },
        {
          prompt: 'Hay enfermos en la expedición.',
          options: { O: 'aislarlos', P: 'esperar', R: 'mezclarlos con la población' },
          porque: 'las enfermedades causaron enorme mortalidad indígena.'
        }
      ],
      closing: 'En la historia real hubo violencia y abusos; no siempre se eligió el diálogo.'
    },
    logro: '¡Comprendes la Conquista y sus efectos!'
  };

  themes['5-2'] = {
    id: '5-2', grade: '5to', title: 'Colonia', oa: 'OA 6', icon: '⛪', color: 'yellow',
    learn: [
      { icon: '👑', text: 'Las colonias dependían del rey de España.' },
      { icon: '⚖️', text: 'En Chile gobernaba un gobernador y la Real Audiencia impartía justicia.' },
      { icon: '✝️', text: 'La Iglesia evangelizaba y educaba.' },
      { icon: '🧬', text: 'Surgió una sociedad mestiza.' }
    ],
    j1: {
      kind: 'pairs', title: 'Autoridades coloniales',
      prompt: 'Relaciona cada institución o autoridad con su función.',
      items: [
        { term: 'Rey', def: 'máxima autoridad' },
        { term: 'Gobernador', def: 'dirigía el territorio' },
        { term: 'Cabildo', def: 'asuntos de la ciudad' },
        { term: 'Real Audiencia', def: 'justicia' }
      ]
    },
    j2: {
      prompt: 'Una mercancía bajo monopolio',
      items: ['Se carga en España', 'Cruza el océano', 'Llega a un puerto autorizado', 'Se traslada a Chile', 'Se vende']
    },
    j3: {
      prompt: 'Herencia colonial',
      categories: [
        { name: 'Española', icon: '🇪🇸', cards: ['idioma castellano', 'trigo'] },
        { name: 'Indígena', icon: '🌿', cards: ['papa', 'palabras como guagua'] },
        { name: 'Mestiza (mezcla)', icon: '🍲', cards: ['pastel de choclo', 'familias mestizas'] }
      ]
    },
    j4: {
      scenario: 'Eres parte del cabildo.',
      indicators: ['Abastecimiento', 'Comunidad', 'Orden'],
      turns: [
        {
          prompt: 'Escasea el pan.',
          options: { O: 'regular peso y precio', P: 'esperar la cosecha', R: 'dejar que uno acapare' },
          porque: 'el cabildo velaba por la ciudad.'
        },
        {
          prompt: 'Un temblor daña casas.',
          options: { O: 'organizar reparaciones', P: 'reparar solo la plaza', R: 'no actuar' },
          porque: 'la colaboración era vital.'
        },
        {
          prompt: 'La acequia está tapada.',
          options: { O: 'limpiarla y fijar turnos', P: 'limpiarla una vez', R: 'botar desechos' },
          porque: 'las acequias llevaban agua.'
        }
      ]
    },
    logro: '¡Viajaste a la Colonia!'
  };

  themes['5-3'] = {
    id: '5-3', grade: '5to', title: 'Españoles y mapuches', oa: 'OA 7', icon: '🛡️', color: 'teal',
    learn: [
      { icon: '⚔️', text: 'Hubo resistencia mapuche y guerra de Arauco.' },
      { icon: '🌊', text: 'El Biobío funcionó como frontera.' },
      { icon: '🤝', text: 'También hubo comercio y mestizaje.' },
      { icon: '📜', text: 'Existieron la encomienda, la esclavitud, la evangelización y los parlamentos.' }
    ],
    j1: {
      kind: 'pairs', title: 'Conceptos de la frontera',
      prompt: 'Relaciona cada concepto con su significado.',
      items: [
        { term: 'Parlamento', def: 'reunión para negociar' },
        { term: 'Encomienda', def: 'indígenas obligados a trabajar o tributar a un español' },
        { term: 'Frontera', def: 'zona de contacto' },
        { term: 'Malón', def: 'incursión armada' },
        { term: 'Misión', def: 'evangelización' }
      ]
    },
    j2: {
      prompt: 'Línea de tiempo del conflicto y los acuerdos',
      items: ['Fundación de Santiago (1541)', 'Triunfo mapuche en Tucapel (1553)', 'Curalaba (1598)', 'Parlamento de Quilín (1641)']
    },
    j3: {
      prompt: 'Conflicto, intercambio y acuerdo',
      categories: [
        { name: 'Conflicto', icon: '⚔️', cards: ['batallas', 'capturas'] },
        { name: 'Intercambio', icon: '🔄', cards: ['trueque de ponchos', 'venta de ganado'] },
        { name: 'Acuerdo', icon: '🤝', cards: ['parlamentos', 'paces pactadas'] }
      ]
    },
    j4: {
      pending: {
        ref: 'juego 5.6 «Rumbo al parlamento»',
        note: 'El J4 de este tema remite a un juego que no está en el repositorio. No se inventan turnos ni indicadores. Puedes completar Aprende, J1, J2 y J3; el logro del tema quedará disponible y el J4 se mostrará como contenido pendiente.'
      }
    },
    logro: 'La relación tuvo conflicto, intercambio y acuerdos.'
  };

  themes['5-4'] = {
    id: '5-4', grade: '5to', title: 'Zonas naturales de Chile', oa: 'OA 9', icon: '🇨🇱', color: 'green',
    learn: [
      { icon: '🗺️', text: 'Chile se divide en Norte Grande, Norte Chico, Zona Central, Zona Sur y Zona Austral.' },
      { icon: '🌧️', text: 'En general, las lluvias aumentan hacia el sur.' },
      { icon: '⛰️', text: 'Los relieves principales son la cordillera de los Andes, la de la Costa, la depresión intermedia y las planicies litorales.' }
    ],
    j1: {
      kind: 'pairs', title: 'Zonas naturales de Chile',
      prompt: 'Actividad adaptada desde el J3 del tema. El juego de mapa 5.2 no está en el repositorio.',
      adaptedFrom: 'El archivo remite al juego 5.2, que no está en el repositorio. Esta actividad usa solo los datos del J3 del mismo tema.',
      items: [
        { term: 'desierto de Atacama', def: 'Norte Grande' },
        { term: 'salares', def: 'Norte Grande' },
        { term: 'clima mediterráneo', def: 'Zona Central' },
        { term: 'Santiago', def: 'Zona Central' },
        { term: 'fiordos', def: 'Zona Austral' },
        { term: 'campos de hielo', def: 'Zona Austral' }
      ]
    },
    j2: {
      prompt: 'Chile de norte a sur',
      items: ['Norte Grande', 'Norte Chico', 'Zona Central', 'Zona Sur', 'Zona Austral']
    },
    j3: {
      prompt: 'Clasifica los rasgos de las zonas naturales.',
      categories: [
        { name: 'Norte Grande', icon: '🏜️', cards: ['desierto de Atacama', 'salares'] },
        { name: 'Zona Central', icon: '🍇', cards: ['clima mediterráneo', 'Santiago'] },
        { name: 'Zona Austral', icon: '🧊', cards: ['fiordos', 'campos de hielo'] }
      ]
    },
    j4: {
      scenario: 'Cruzas Chile.',
      indicators: ['Agua', 'Abrigo', 'Ruta'],
      turns: [
        {
          prompt: 'Entras al desierto.',
          options: { O: 'llevar reserva de agua', P: 'una botella', R: 'partir sin agua' },
          porque: 'casi no llueve.'
        },
        {
          prompt: 'Llegas al sur.',
          options: { O: 'ropa impermeable', P: 'un polerón', R: 'ropa ligera' },
          porque: 'llueve mucho.'
        },
        {
          prompt: 'Quieres seguir en la zona austral.',
          options: { O: 'combinar caminos y transbordadores', P: 'esperar sin informarte', R: 'insistir solo por tierra' },
          porque: 'el territorio está fragmentado.'
        }
      ]
    },
    logro: '¡Conoces Chile de norte a sur!'
  };

  themes['5-5'] = {
    id: '5-5', grade: '5to', title: 'Recursos y riesgos naturales', oa: 'OA 10, 12', icon: '🌋', color: 'red',
    learn: [
      { icon: '🪨', text: 'El cobre y el hierro no se renuevan.' },
      { icon: '🐟', text: 'Bosques y peces pueden renovarse si se cuidan.' },
      { icon: '🌋', text: 'En Chile hay sismos, tsunamis, volcanes, inundaciones y aluviones.' },
      { icon: '🧯', text: 'Prepararse reduce daños.' }
    ],
    j1: {
      kind: 'pairs', title: 'Riesgo y medida',
      prompt: 'Relaciona cada riesgo con la medida de preparación.',
      items: [
        { term: 'Sismo', def: 'construcción antisísmica' },
        { term: 'Tsunami', def: 'evacuar a zona alta' },
        { term: 'Volcán', def: 'seguir el plan de evacuación' },
        { term: 'Inundación', def: 'alejarse de cauces' }
      ]
    },
    j2: {
      prompt: 'Sismo fuerte en la costa',
      items: ['Protegerse durante el movimiento', 'Esperar que pare', 'Evacuar a la zona segura alta', 'Permanecer hasta aviso oficial']
    },
    j3: {
      prompt: 'Recursos renovables y no renovables',
      categories: [
        { name: 'Renovable', icon: '🌳', cards: ['bosque', 'recursos marinos', 'sol'] },
        { name: 'No renovable', icon: '⛏️', cards: ['cobre', 'hierro', 'carbón'] }
      ]
    },
    j4: {
      scenario: 'Debes preparar a tu comunidad.',
      indicators: ['Preparación', 'Seguridad', 'Ambiente'],
      turns: [
        {
          prompt: 'Tu familia arma un plan.',
          options: { O: 'kit y punto de encuentro', P: 'solo una linterna', R: 'improvisar' },
          porque: 'planificar protege.'
        },
        {
          prompt: 'Estás en la playa y un sismo no te deja mantenerte en pie.',
          options: { O: 'ir de inmediato a zona alta', P: 'esperar la alarma', R: 'mirar el mar' },
          porque: 'el sismo ya es la señal.'
        },
        {
          prompt: 'Hay una quebrada.',
          options: { O: 'mantenerla limpia y no construir en ella', P: 'limpiarla a veces', R: 'usarla de basural' },
          porque: 'puede bajar un aluvión.'
        }
      ]
    },
    logro: '¡Estás preparado!'
  };

  themes['5-6'] = {
    id: '5-6', grade: '5to', title: 'Derechos y deberes', oa: 'OA 13, 14, 18, 22', icon: '⚖️', color: 'purple',
    learn: [
      { icon: '🫶', text: 'Toda persona es sujeto de derechos.' },
      { icon: '🌍', text: 'Los derechos no dependen de origen, sexo u otra característica.' },
      { icon: '🤝', text: 'Los derechos generan deberes.' },
      { icon: '🏛️', text: 'El Estado debe garantizarlos.' }
    ],
    j1: {
      kind: 'pairs', title: 'Derechos y su ejercicio',
      prompt: 'Relaciona cada derecho con una forma de ejercerlo.',
      items: [
        { term: 'Educación', def: 'ir a la escuela' },
        { term: 'Salud', def: 'recibir atención' },
        { term: 'Libertad de expresión', def: 'opinar' },
        { term: 'Igualdad ante la ley', def: 'las mismas reglas para todos' }
      ]
    },
    j2: {
      prompt: 'Proyecto escolar',
      items: ['Diagnosticar', 'Hacer un presupuesto', 'Repartir tareas', 'Ejecutar', 'Evaluar']
    },
    j3: {
      prompt: 'Derechos y deberes',
      categories: [
        { name: 'Derecho', icon: '🫶', cards: ['asociarse', 'expresarse'] },
        { name: 'Deber de las personas', icon: '🙋', cards: ['respetar las leyes', 'no discriminar'] },
        { name: 'Deber del Estado', icon: '🏛️', cards: ['asegurar educación', 'proteger la salud'] }
      ]
    },
    j4: {
      scenario: 'La escuela quiere mejorar su comunidad.',
      indicators: ['Ahorro', 'Participación', 'Información'],
      turns: [
        {
          prompt: 'La escuela gasta mucha luz.',
          options: { O: 'medir y hacer un plan', P: 'apagar una vez', R: 'ignorarlo' },
          porque: 'medir permite mejorar.'
        },
        {
          prompt: 'Pocos colaboran.',
          options: { O: 'asignar roles según intereses', P: 'hacerlo tú', R: 'obligar con burlas' },
          porque: 'participar con respeto funciona.'
        },
        {
          prompt: 'Circula una noticia sobre cortes de agua.',
          options: { O: 'revisar la fuente oficial', P: 'preguntar a un amigo', R: 'reenviarla' },
          porque: 'informarse bien evita errores.'
        }
      ]
    },
    logro: '¡Derechos y deberes van juntos!'
  };

  /* ============================================================
     6° BÁSICO
     ============================================================ */

  themes['6-1'] = {
    id: '6-1', grade: '6to', title: 'Independencia', oa: 'OA 1, 2', icon: '🇨🇱', color: 'blue',
    learn: [
      { icon: '💡', text: 'Influyeron las ideas ilustradas, otras revoluciones y la crisis de la monarquía española en 1808.' },
      { icon: '📅', text: 'Patria Vieja (1810-1814), Reconquista (1814-1817) y Patria Nueva (desde 1817).' },
      { icon: '🧑‍✈️', text: 'Destacaron José Miguel Carrera, Bernardo O\'Higgins, José de San Martín, Manuel Rodríguez y Javiera Carrera.' }
    ],
    j1: {
      kind: 'pairs', title: 'Patriotas y su papel',
      prompt: 'Relaciona cada personaje con su rol.',
      items: [
        { term: 'O\'Higgins', def: 'Director Supremo' },
        { term: 'San Martín', def: 'Ejército de los Andes' },
        { term: 'Manuel Rodríguez', def: 'guerrilla en la Reconquista' },
        { term: 'J. M. Carrera', def: 'líder de la Patria Vieja' }
      ]
    },
    j2: {
      prompt: 'Etapas de la Independencia',
      adaptedFrom: 'El archivo remite al juego 6.2, que no está en el repositorio. La secuencia se construyó con las etapas escritas en Aprende.',
      items: ['Patria Vieja (1810-1814)', 'Reconquista (1814-1817)', 'Patria Nueva (desde 1817)']
    },
    j3: {
      prompt: 'Antecedentes y etapas',
      categories: [
        { name: 'Antecedente externo', icon: '🌍', cards: ['Revolución Francesa', 'invasión napoleónica a España'] },
        { name: 'Patria Vieja', icon: '📜', cards: ['Primera Junta', 'primer Congreso'] },
        { name: 'Patria Nueva', icon: '🏇', cards: ['Declaración de Independencia', 'Maipú'] }
      ]
    },
    j4: {
      scenario: 'Eres patriota.',
      indicators: ['Unidad', 'Apoyo', 'Estrategia'],
      turns: [
        {
          prompt: 'Los líderes discuten.',
          options: { O: 'acordar un mando común', P: 'actuar por separado coordinándose poco', R: 'pelear entre sí' },
          porque: 'la división debilitó a los patriotas.'
        },
        {
          prompt: 'Muchos dudan.',
          options: { O: 'difundir ideas y escuchar', P: 'hablar solo con convencidos', R: 'amenazar' },
          porque: 'el apoyo importaba.'
        },
        {
          prompt: 'Hay que cruzar la cordillera.',
          options: { O: 'preparar víveres y rutas', P: 'partir con poco', R: 'cruzar sin plan' },
          porque: 'el Ejército de los Andes se preparó con cuidado.'
        }
      ]
    },
    logro: '¡Chile fue parte de un proceso continental!'
  };

  themes['6-2'] = {
    id: '6-2', grade: '6to', title: 'Organización de la República', oa: 'OA 3, 9', icon: '📜', color: 'yellow',
    learn: [
      { icon: '🏛️', text: 'Tras la Independencia hubo ensayos de gobierno.' },
      { icon: '⚖️', text: 'Los conservadores querían orden y autoridad fuerte; los liberales, más libertades y límites al poder.' },
      { icon: '📕', text: 'La Constitución de 1833 dio gran poder al Presidente.' },
      { icon: '🕊️', text: 'Reformas liberales redujeron ese poder en la segunda mitad del siglo.' }
    ],
    j1: {
      kind: 'pairs', title: 'Grupos y principios',
      prompt: 'Relaciona cada concepto con su idea principal.',
      items: [
        { term: 'Conservadores', def: 'autoridad fuerte' },
        { term: 'Liberales', def: 'ampliar libertades' },
        { term: 'Constitución de 1833', def: 'presidencialismo fuerte' },
        { term: 'Diego Portales', def: 'influyente figura conservadora' }
      ]
    },
    j2: {
      prompt: 'Línea de tiempo de la organización republicana',
      items: ['Abdicación de O\'Higgins (1823)', 'Batalla de Lircay (1830)', 'Constitución de 1833', 'Prohibición de reelección inmediata (1871)']
    },
    j3: {
      prompt: 'Conservadores y liberales',
      categories: [
        { name: 'Conservador', icon: '⛪', cards: ['defender el papel de la Iglesia', 'priorizar el orden'] },
        { name: 'Liberal', icon: '🕊️', cards: ['ampliar libertad de culto', 'limitar al Presidente'] }
      ]
    },
    j4: {
      scenario: 'Redactas reglas para un país nuevo.',
      indicators: ['Acuerdo', 'Estabilidad', 'Libertades'],
      turns: [
        {
          prompt: 'Hay dos grupos.',
          options: { O: 'escuchar a ambos', P: 'consultar a uno y dar espacio al otro', R: 'excluir a uno' },
          porque: 'excluir alimenta conflictos.'
        },
        {
          prompt: 'Se define el gobierno.',
          options: { O: 'reglas claras para todos', P: 'reglas generales ambiguas', R: 'sin reglas' },
          porque: 'las normas dan estabilidad.'
        },
        {
          prompt: 'Hay críticas en la prensa.',
          options: { O: 'permitirlas y responder', P: 'ignorarlas', R: 'cerrar los periódicos' },
          porque: 'la expresión limita abusos.'
        }
      ],
      closing: 'Es un ejercicio actual de reflexión; en el siglo XIX la participación era muy restringida.'
    },
    logro: '¡Entiendes cómo se organizó la República!'
  };

  themes['6-3'] = {
    id: '6-3', grade: '6to', title: 'Territorio en el siglo XIX', oa: 'OA 5', icon: '🗺️', color: 'green',
    learn: [
      { icon: '🚢', text: 'En 1843 Chile se instaló en el Estrecho de Magallanes.' },
      { icon: '🏡', text: 'Colonos alemanes llegaron al sur.' },
      { icon: '⚔️', text: 'La Guerra del Pacífico (1879-1884) incorporó territorios del norte.' },
      { icon: '🌄', text: 'La ocupación de la Araucanía despojó de tierras al pueblo mapuche. En 1888 se incorporó Rapa Nui.' }
    ],
    j1: {
      kind: 'pairs', title: 'Territorio y proceso',
      prompt: 'Actividad adaptada desde el J3 del tema. El juego de mapa 6.3 no está en el repositorio.',
      adaptedFrom: 'El archivo remite al juego 6.3, que no está en el repositorio. Esta actividad usa solo los datos del J3 del mismo tema.',
      items: [
        { term: 'salitre', def: 'Norte' },
        { term: 'Guerra del Pacífico', def: 'Norte' },
        { term: 'colonos alemanes', def: 'Sur' },
        { term: 'ocupación de la Araucanía', def: 'Sur' },
        { term: 'Fuerte Bulnes', def: 'Extremo sur o Pacífico' },
        { term: 'Rapa Nui', def: 'Extremo sur o Pacífico' }
      ]
    },
    j2: {
      prompt: 'Hitos del territorio',
      items: ['Fuerte Bulnes (1843)', 'Inicio de la Guerra del Pacífico (1879)', 'Fin de la ocupación de la Araucanía (1883)', 'Incorporación de Rapa Nui (1888)']
    },
    j3: {
      prompt: 'Clasifica los hitos del territorio',
      categories: [
        { name: 'Norte', icon: '🏜️', cards: ['salitre', 'Guerra del Pacífico'] },
        { name: 'Sur', icon: '🌲', cards: ['colonos alemanes', 'ocupación de la Araucanía'] },
        { name: 'Extremo sur o Pacífico', icon: '🗿', cards: ['Fuerte Bulnes', 'Rapa Nui'] }
      ]
    },
    j4: {
      scenario: 'Analizas una ocupación de territorio.',
      indicators: ['Información', 'Diálogo', 'Justicia'],
      turns: [
        {
          prompt: 'Tienes un informe del gobierno.',
          options: { O: 'contrastarlo con otras fuentes', P: 'leerlo con atención', R: 'asumir que lo dice todo' },
          porque: 'cada fuente tiene un punto de vista.'
        },
        {
          prompt: 'Quieres otra mirada.',
          options: { O: 'buscar testimonios mapuche', P: 'buscar un resumen', R: 'descartarlos' },
          porque: 'los afectados aportan evidencia.'
        },
        {
          prompt: 'Expones conclusiones.',
          options: { O: 'explicar causas y consecuencias para cada grupo', P: 'contar solo fechas', R: 'omitir el daño causado' },
          porque: 'la ocupación tuvo graves efectos.'
        }
      ]
    },
    logro: '¡Analizas cómo se formó el territorio!'
  };

  themes['6-4'] = {
    id: '6-4', grade: '6to', title: 'Siglo XX: democratización', oa: 'OA 7, 9', icon: '🗳️', color: 'purple',
    learn: [
      { icon: '📚', text: 'En 1920 se hizo obligatoria la instrucción primaria.' },
      { icon: '👩', text: 'Las mujeres votaron en municipales desde 1934 y obtuvieron el voto presidencial en 1949.' },
      { icon: '🗳️', text: 'En 1970 se aprobó el voto desde los 18 años.' },
      { icon: '🎭', text: 'Crecieron el acceso a la educación y la cultura.' }
    ],
    j1: {
      kind: 'pairs', title: 'Personajes y aportes',
      prompt: 'Relaciona cada persona con su aporte.',
      items: [
        { term: 'Elena Caffarena', def: 'lucha por el sufragio femenino' },
        { term: 'Amanda Labarca', def: 'educación y derechos de las mujeres' },
        { term: 'Gabriela Mistral', def: 'Nobel de Literatura 1945' },
        { term: 'Pedro Aguirre Cerda', def: '«Gobernar es educar»' }
      ]
    },
    j2: {
      prompt: 'Ampliación de derechos en el siglo XX',
      adaptedFrom: 'El archivo remite al juego 6.5, que no está en el repositorio. La secuencia se construyó con los hitos escritos en Aprende.',
      items: ['Instrucción primaria obligatoria (1920)', 'Voto municipal femenino (1934)', 'Voto presidencial femenino (1949)', 'Voto desde los 18 años (1970)']
    },
    j3: {
      prompt: 'Clasifica los cambios del siglo XX',
      categories: [
        { name: 'Voto', icon: '🗳️', cards: ['sufragio femenino', 'voto a los 18'] },
        { name: 'Educación', icon: '📚', cards: ['instrucción obligatoria', 'más escuelas'] },
        { name: 'Cultura y comunicación', icon: '📻', cards: ['radio', 'televisión'] }
      ]
    },
    j4: {
      scenario: 'Promueves el voto femenino.',
      indicators: ['Participación', 'Argumentos', 'Apoyo'],
      turns: [
        {
          prompt: 'Pocas conocen la causa.',
          options: { O: 'organizar reuniones', P: 'conversar con una amiga', R: 'guardar silencio' },
          porque: 'organizarse dio fuerza.'
        },
        {
          prompt: 'Alguien se opone.',
          options: { O: 'argumentar con respeto', P: 'cambiar de tema', R: 'insultar' },
          porque: 'los argumentos persuaden.'
        },
        {
          prompt: 'El Congreso discute.',
          options: { O: 'presentar peticiones', P: 'esperar', R: 'abandonar' },
          porque: 'la presión organizada influyó.'
        }
      ]
    },
    logro: '¡La democracia se fue ampliando!'
  };

  themes['6-5'] = {
    id: '6-5', grade: '6to', title: 'Quiebre y recuperación de la democracia', oa: 'OA 8', icon: '🕊️', color: 'red',
    teacherNotice: 'Requiere revisión docente antes de publicar. Se evalúa comprensión, nunca la opinión del estudiante.',
    learn: [
      { icon: '🗳️', text: 'Salvador Allende fue elegido en 1970. Hubo gran polarización, crisis económica y violencia política.' },
      { icon: '📅', text: 'El 11 de septiembre de 1973 un golpe de Estado instauró una dictadura militar: se cerró el Congreso y se restringieron libertades.' },
      { icon: '⚖️', text: 'Comisiones oficiales documentaron graves violaciones a los derechos humanos.' },
      { icon: '🕊️', text: 'En 1988 ganó el «No» en un plebiscito y en 1990 asumió Patricio Aylwin.' },
      { icon: '🔎', text: 'Existen distintas miradas sobre las causas del golpe.' }
    ],
    j1: {
      kind: 'perspectives', title: 'Reconoce la mirada',
      prompt: 'Dos grupos de interpretaciones, sin ganador. Identifica qué enfatiza cada mirada.',
      note: 'Este juego no evalúa tu opinión: busca reconocer que existen distintas interpretaciones sobre un mismo proceso.',
      groups: [
        {
          name: 'Mirada que enfatiza la crisis bajo el gobierno',
          short: 'Crisis bajo el gobierno',
          icon: '📉',
          cards: [
            'La inflación y el desabastecimiento hicieron insostenible la situación.',
            'La Cámara de Diputados acusó al gobierno de quebrantar la Constitución.',
            'Las Fuerzas Armadas actuaron ante un quiebre ya en marcha.'
          ]
        },
        {
          name: 'Mirada que enfatiza la responsabilidad de quienes impulsaron el golpe',
          short: 'Responsabilidad del golpe',
          icon: '⚖️',
          cards: [
            'Sectores opositores y Estados Unidos contribuyeron a desestabilizar al gobierno.',
            'Aún había salidas democráticas posibles.',
            'Quienes dieron el golpe rompieron el orden constitucional.'
          ]
        }
      ]
    },
    j2: {
      prompt: 'Línea de tiempo del período',
      items: ['Elección de Allende (1970)', 'Golpe de Estado (1973)', 'Nueva Constitución (1980)', 'Plebiscito (1988)', 'Asume Aylwin (1990)']
    },
    j3: {
      prompt: 'Democracia y dictadura',
      categories: [
        { name: 'Democracia', icon: '🗳️', cards: ['Congreso en funciones', 'partidos legales', 'prensa libre'] },
        { name: 'Dictadura', icon: '🚫', cards: ['Congreso cerrado', 'partidos prohibidos o en receso', 'censura'] }
      ]
    },
    j4: {
      scenario: 'Tu curso investiga el período.',
      indicators: ['Evidencia', 'Respeto', 'Convivencia'],
      turns: [
        {
          prompt: 'Encuentras un relato.',
          options: { O: 'contrastarlo con varias fuentes', P: 'revisar su autor', R: 'darlo por completo' },
          porque: 'hay distintas experiencias.'
        },
        {
          prompt: 'Un compañero cuenta lo que vivió su familia.',
          options: { O: 'escuchar y preguntar con respeto', P: 'escuchar sin comentar', R: 'burlarte' },
          porque: 'la memoria merece respeto.'
        },
        {
          prompt: 'Hay desacuerdo.',
          options: { O: 'argumentar y reafirmar el respeto a los derechos humanos', P: 'terminar la conversación', R: 'descalificar' },
          porque: 'la democracia permite discrepar sin violencia.'
        }
      ],
      comprehensionNote: 'Este juego evalúa comprensión histórica y respeto por los derechos humanos, no la opinión política del estudiante.'
    },
    logro: 'Comparaste miradas y valoraste la democracia.'
  };

  themes['6-6'] = {
    id: '6-6', grade: '6to', title: 'Regiones y ambientes de Chile', oa: 'OA 11, 12', icon: '🌄', color: 'orange',
    learn: [
      { icon: '🗺️', text: 'Chile tiene 16 regiones.' },
      { icon: '🏞️', text: 'Cada una combina rasgos físicos (clima, relieve) y humanos (población, actividades).' },
      { icon: '🏜️', text: 'Hay ambientes desérticos, altiplánicos, mediterráneos, lluviosos, patagónicos y polares.' }
    ],
    j1: {
      kind: 'pairs', title: 'Rasgos físicos y humanos',
      prompt: 'Actividad adaptada desde el J3 del tema. El juego de mapa 6.4 no está en el repositorio.',
      adaptedFrom: 'El archivo remite al juego 6.4, que no está en el repositorio. Esta actividad usa solo los datos del J3 del mismo tema.',
      items: [
        { term: 'relieve', def: 'Rasgo físico' },
        { term: 'clima', def: 'Rasgo físico' },
        { term: 'ríos', def: 'Rasgo físico' },
        { term: 'población', def: 'Rasgo humano' },
        { term: 'agricultura', def: 'Rasgo humano' },
        { term: 'puertos', def: 'Rasgo humano' }
      ]
    },
    j2: {
      prompt: 'Regiones de norte a sur',
      items: ['Arica y Parinacota', 'Coquimbo', 'Maule', 'Los Ríos', 'Magallanes']
    },
    j3: {
      prompt: 'Clasifica los rasgos de una región',
      categories: [
        { name: 'Rasgo físico', icon: '⛰️', cards: ['relieve', 'clima', 'ríos'] },
        { name: 'Rasgo humano', icon: '👥', cards: ['población', 'agricultura', 'puertos'] }
      ]
    },
    j4: {
      scenario: 'Planificas soluciones para distintos ambientes.',
      indicators: ['Agua', 'Energía', 'Conectividad'],
      turns: [
        {
          prompt: 'Un pueblo del desierto necesita agua.',
          options: { O: 'ahorrar y reutilizar', P: 'traer camiones', R: 'usar sin límite' },
          porque: 'es un ambiente árido.'
        },
        {
          prompt: 'Una zona ventosa necesita energía.',
          options: { O: 'estudiar energía eólica', P: 'usar generadores', R: 'no planificar' },
          porque: 'el ambiente ofrece oportunidades.'
        },
        {
          prompt: 'Una isla está aislada.',
          options: { O: 'mejorar transporte e internet', P: 'sumar un viaje al mes', R: 'no hacer nada' },
          porque: 'la conexión da acceso a servicios.'
        }
      ]
    },
    logro: '¡Conoces tus regiones!'
  };

  themes['6-7'] = {
    id: '6-7', grade: '6to', title: 'Democracia, Constitución y derechos', oa: 'OA 15, 16, 17, 18, 23', icon: '📕', color: 'indigo',
    learn: [
      { icon: '🏛️', text: 'El poder se divide en Ejecutivo, Legislativo y Judicial.' },
      { icon: '📜', text: 'La Constitución organiza el país y garantiza derechos y libertades.' },
      { icon: '🌍', text: 'Chile suscribe la Declaración Universal de Derechos Humanos.' },
      { icon: '🤝', text: 'Los derechos implican deberes.' }
    ],
    j1: {
      kind: 'pairs', title: 'Derechos, deberes y participación',
      prompt: 'Actividad adaptada desde el J3 del tema. El juego 6.1 «tres pilares» no está en el repositorio.',
      adaptedFrom: 'El archivo remite al juego 6.1 (tres pilares), que no está en el repositorio. Esta actividad usa solo los datos del J3 del mismo tema.',
      items: [
        { term: 'educación', def: 'Derecho' },
        { term: 'libertad de expresión', def: 'Derecho' },
        { term: 'respetar las leyes', def: 'Deber' },
        { term: 'respetar derechos ajenos', def: 'Deber' },
        { term: 'votar', def: 'Participación' },
        { term: 'integrar una junta de vecinos', def: 'Participación' }
      ]
    },
    j2: {
      prompt: 'Cómo se hace una ley (simplificado)',
      items: ['Se presenta un proyecto', 'El Congreso lo discute', 'El Congreso lo aprueba', 'La Presidencia lo promulga', 'Se publica']
    },
    j3: {
      prompt: 'Derechos, deberes y participación',
      categories: [
        { name: 'Derecho', icon: '🫶', cards: ['educación', 'libertad de expresión'] },
        { name: 'Deber', icon: '🙋', cards: ['respetar las leyes', 'respetar derechos ajenos'] },
        { name: 'Participación', icon: '🗳️', cards: ['votar', 'integrar una junta de vecinos'] }
      ]
    },
    j4: {
      pending: {
        ref: 'juego 6.6 «Un problema del barrio»',
        note: 'El J4 de este tema remite a un juego que no está en el repositorio. No se inventan turnos ni indicadores. Puedes completar Aprende, J1, J2 y J3; el logro del tema quedará disponible y el J4 se mostrará como contenido pendiente.'
      }
    },
    logro: '¡Construyes democracia!'
  };

  /* ============================================================
     7° BÁSICO
     ============================================================ */

  themes['7-1'] = {
    id: '7-1', grade: '7to', title: 'Neolítico y primeras civilizaciones', oa: 'OA 2, 3', icon: '🌾', color: 'green',
    learn: [
      { icon: '🌾', text: 'En el Neolítico surgieron agricultura y ganadería, de forma gradual.' },
      { icon: '🏘️', text: 'Aparecieron aldeas y excedentes.' },
      { icon: '🏙️', text: 'Las primeras civilizaciones tuvieron ciudades, Estado, jerarquías sociales, religión y registros escritos o contables.' }
    ],
    j1: {
      kind: 'pairs', title: 'Etapas de la prehistoria',
      prompt: 'Actividad adaptada desde el J3 del tema. El juego de mapa 7.2 no está en el repositorio.',
      adaptedFrom: 'El archivo remite al juego 7.2, que no está en el repositorio. Esta actividad usa solo los datos del J3 del mismo tema.',
      items: [
        { term: 'nomadismo', def: 'Paleolítico' },
        { term: 'caza y recolección', def: 'Paleolítico' },
        { term: 'agricultura', def: 'Neolítico' },
        { term: 'domesticación', def: 'Neolítico' },
        { term: 'Estado', def: 'Civilización' },
        { term: 'escritura', def: 'Civilización' }
      ]
    },
    j2: {
      prompt: 'De la aldea a la ciudad',
      items: ['Caza y recolección', 'Primeros cultivos', 'Aldeas con excedentes', 'Primeras ciudades y Estados']
    },
    j3: {
      prompt: 'Paleolítico, Neolítico y civilización',
      categories: [
        { name: 'Paleolítico', icon: '🪨', cards: ['nomadismo', 'caza y recolección'] },
        { name: 'Neolítico', icon: '🌾', cards: ['agricultura', 'domesticación'] },
        { name: 'Civilización', icon: '🏙️', cards: ['Estado', 'escritura'] }
      ]
    },
    j4: {
      pending: {
        ref: 'juego 7.1 «Consejo de la Aldea»',
        note: 'El J4 de este tema remite a un juego que no está en el repositorio. No se inventan turnos ni indicadores. Puedes completar Aprende, J1, J2 y J3; el logro del tema quedará disponible y el J4 se mostrará como contenido pendiente.'
      }
    },
    logro: '¡De la aldea a la ciudad!'
  };

  themes['7-2'] = {
    id: '7-2', grade: '7to', title: 'Grecia', oa: 'OA 5, 6', icon: '🏛️', color: 'blue',
    learn: [
      { icon: '🌊', text: 'El Mediterráneo permitía comunicarse y comerciar.' },
      { icon: '⛰️', text: 'El relieve montañoso favoreció ciudades-Estado independientes.' },
      { icon: '🗳️', text: 'En Atenas la democracia era directa y excluía a mujeres, esclavos y extranjeros.' }
    ],
    j1: {
      kind: 'pairs', title: 'Instituciones atenienses',
      prompt: 'Relaciona cada institución con su función.',
      items: [
        { term: 'Asamblea', def: 'votaba leyes' },
        { term: 'Consejo de los 500', def: 'preparaba asuntos' },
        { term: 'Estrategos', def: 'mando militar' },
        { term: 'Ostracismo', def: 'destierro temporal por votación' }
      ]
    },
    j2: {
      prompt: 'Reformas de la democracia ateniense',
      items: ['Reformas de Solón', 'Reformas de Clístenes', 'Gobierno influyente de Pericles']
    },
    j3: {
      prompt: 'Formas de gobierno',
      categories: [
        { name: 'Democracia', icon: '🗳️', cards: ['decide la asamblea de ciudadanos'] },
        { name: 'Monarquía', icon: '👑', cards: ['decide un rey'] },
        { name: 'Oligarquía', icon: '👥', cards: ['deciden unos pocos'] }
      ]
    },
    j4: {
      scenario: 'Eres ciudadano ateniense.',
      indicators: ['Participación', 'Información', 'Límites'],
      turns: [
        {
          prompt: 'Hay asamblea.',
          options: { O: 'asistir', P: 'enviar tu opinión con un vecino', R: 'desentenderte' },
          porque: 'la democracia directa exigía asistir.'
        },
        {
          prompt: 'Un orador promete maravillas.',
          options: { O: 'pedir razones', P: 'observar a los demás', R: 'aplaudir sin pensar' },
          porque: 'la persuasión podía engañar.'
        },
        {
          prompt: 'Un dirigente acumula poder.',
          options: { O: 'usar las instituciones para controlarlo', P: 'esperar', R: 'entregarle todo' },
          porque: 'existían mecanismos de control.'
        }
      ]
    },
    logro: '¡Entiendes la polis!'
  };

  themes['7-3'] = {
    id: '7-3', grade: '7to', title: 'Roma', oa: 'OA 7, 18', icon: '🏛️', color: 'orange',
    learn: [
      { icon: '🏛️', text: 'La República tuvo cónsules, Senado y asambleas.' },
      { icon: '🛡️', text: 'Los tribunos defendían a los plebeyos.' },
      { icon: '🌍', text: 'Roma se expandió y romanizó pueblos.' },
      { icon: '✝️', text: 'El cristianismo se difundió por el Imperio.' }
    ],
    j1: {
      kind: 'pairs', title: 'Instituciones romanas',
      prompt: 'Relaciona cada institución con su función.',
      items: [
        { term: 'Cónsules', def: 'dos magistrados principales' },
        { term: 'Senado', def: 'gran poder consultivo y político' },
        { term: 'Tribuno de la plebe', def: 'defensa de plebeyos' },
        { term: 'Legión', def: 'unidad militar' }
      ]
    },
    j2: {
      prompt: 'Etapas de Roma',
      items: ['Monarquía', 'República', 'Imperio con Augusto (27 a. C.)', 'Caída de Occidente (476)']
    },
    j3: {
      prompt: 'Grupos sociales de Roma',
      categories: [
        { name: 'Patricios', icon: '🏛️', cards: ['linaje antiguo', 'control inicial del Senado'] },
        { name: 'Plebeyos', icon: '🧑‍🌾', cards: ['campesinos libres', 'eligen tribunos'] },
        { name: 'Esclavos', icon: '⛓️', cards: ['considerados propiedad', 'sin derechos ciudadanos'] }
      ]
    },
    j4: {
      scenario: 'Eres magistrado.',
      indicators: ['Cohesión', 'Orden', 'Integración'],
      turns: [
        {
          prompt: 'Los plebeyos reclaman.',
          options: { O: 'negociar leyes', P: 'prometer revisar', R: 'reprimir' },
          porque: 'sus luchas ampliaron derechos.'
        },
        {
          prompt: 'Hay disputas por normas orales.',
          options: { O: 'escribir las leyes', P: 'consultar a ancianos', R: 'decidir a capricho' },
          porque: 'la ley escrita da certeza.'
        },
        {
          prompt: 'Se incorpora un pueblo.',
          options: { O: 'ofrecer gradualmente ciudadanía', P: 'permitir costumbres sin derechos', R: 'esclavizar a todos' },
          porque: 'la ciudadanía ayudó a integrar.'
        }
      ]
    },
    logro: '¡Roma y su legado!'
  };

  themes['7-4'] = {
    id: '7-4', grade: '7to', title: 'Edad Media', oa: 'OA 9, 12, 19', icon: '🏰', color: 'purple',
    learn: [
      { icon: '📚', text: 'Europa combinó herencias grecorromana, judeocristiana y germana.' },
      { icon: '⛪', text: 'La Iglesia articuló y legitimó el poder.' },
      { icon: '🏰', text: 'El feudalismo organizó relaciones de dependencia.' },
      { icon: '🏙️', text: 'Desde el siglo XII crecieron ciudades, comercio, gremios y universidades.' }
    ],
    j1: {
      kind: 'pairs', title: 'Sociedad medieval',
      prompt: 'Relaciona cada concepto con su significado.',
      items: [
        { term: 'Señor feudal', def: 'dominaba tierras' },
        { term: 'Siervo', def: 'trabajaba atado a la tierra' },
        { term: 'Gremio', def: 'organización de un oficio' },
        { term: 'Burgo', def: 'ciudad' }
      ]
    },
    j2: {
      prompt: 'Hitos de la Edad Media',
      items: ['Caída de Roma de Occidente (476)', 'Coronación de Carlomagno (800)', 'Primera Cruzada (1096)', 'Peste Negra (1347)']
    },
    j3: {
      prompt: 'Herencias de la Edad Media',
      categories: [
        { name: 'Grecorromana', icon: '🏛️', cards: ['latín', 'derecho romano'] },
        { name: 'Judeocristiana', icon: '✡️', cards: ['monoteísmo', 'la Biblia'] },
        { name: 'Germana', icon: '🛡️', cards: ['lealtad personal al jefe', 'reinos germánicos'] }
      ]
    },
    j4: {
      scenario: 'Diriges un burgo.',
      indicators: ['Producción', 'Comercio', 'Saber'],
      turns: [
        {
          prompt: 'Los artesanos compiten sin reglas.',
          options: { O: 'acordar normas gremiales', P: 'fijar un solo precio', R: 'expulsarlos' },
          porque: 'los gremios regulaban oficios.'
        },
        {
          prompt: 'Llegan mercaderes.',
          options: { O: 'abrir un mercado seguro', P: 'permitirles un día', R: 'cerrar las puertas' },
          porque: 'el comercio impulsó las ciudades.'
        },
        {
          prompt: 'Maestros y estudiantes quieren organizarse.',
          options: { O: 'reconocer una universidad', P: 'prestar una sala', R: 'prohibirlo' },
          porque: 'así crecieron los estudios.'
        }
      ]
    },
    logro: '¡La Edad Media fue dinámica!'
  };

  themes['7-5'] = {
    id: '7-5', grade: '7to', title: 'Mayas, aztecas e incas', oa: 'OA 13, 14, 16', icon: '🗿', color: 'teal',
    learn: [
      { icon: '🏙️', text: 'Los mayas tenían ciudades-Estado.' },
      { icon: '🦅', text: 'Los aztecas dominaban desde Tenochtitlán con tributos.' },
      { icon: '🦙', text: 'Los incas administraban un gran imperio andino con caminos y quechua.' },
      { icon: '🛶', text: 'Mayas y aztecas participaban de redes comerciales mesoamericanas.' }
    ],
    j1: {
      kind: 'pairs', title: 'Civilizaciones americanas',
      prompt: 'Actividad adaptada desde el J3 del tema. Los juegos MY-1 y la ubicación de Tenochtitlán y Cusco no están en el repositorio.',
      adaptedFrom: 'El archivo remite al juego MY-1 y a un mapa de Tenochtitlán y Cusco, que no están en el repositorio. Esta actividad usa solo los datos del J3 del mismo tema.',
      items: [
        { term: 'ciudades-Estado', def: 'Maya' },
        { term: 'escritura de glifos', def: 'Maya' },
        { term: 'chinampas', def: 'Azteca' },
        { term: 'tlatoani', def: 'Azteca' },
        { term: 'quipu', def: 'Inca' },
        { term: 'mita', def: 'Inca' }
      ]
    },
    j2: {
      prompt: 'Línea de tiempo americana',
      items: ['Esplendor maya clásico', 'Fundación de Tenochtitlán (1325)', 'Expansión inca de Pachacútec (hacia 1438)', 'Caída de Tenochtitlán (1521)']
    },
    j3: {
      prompt: 'Mayas, aztecas e incas',
      categories: [
        { name: 'Maya', icon: '📜', cards: ['ciudades-Estado', 'escritura de glifos'] },
        { name: 'Azteca', icon: '🌽', cards: ['chinampas', 'tlatoani'] },
        { name: 'Inca', icon: '🦙', cards: ['quipu', 'mita'] }
      ]
    },
    j4: {
      pending: {
        ref: 'juego I-4 «Gobierna en los Andes»',
        note: 'El J4 de este tema remite a un juego que no está en el repositorio. No se inventan turnos ni indicadores. Puedes completar Aprende, J1, J2 y J3; el logro del tema quedará disponible y el J4 se mostrará como contenido pendiente.'
      }
    },
    logro: '¡Comparas civilizaciones americanas!'
  };

  themes['7-6'] = {
    id: '7-6', grade: '7to', title: 'Ser humano, medio y convivencia', oa: 'OA 20, 21, 22', icon: '🌱', color: 'green',
    learn: [
      { icon: '🏞️', text: 'Las sociedades se asientan donde hay recursos.' },
      { icon: '🔄', text: 'Transforman el medio y el medio las afecta.' },
      { icon: '🛠️', text: 'Podemos mitigar daños.' },
      { icon: '💬', text: 'El diálogo ayuda a resolver conflictos entre culturas.' }
    ],
    j1: {
      kind: 'pairs', title: 'Medio y actividad',
      prompt: 'Relaciona cada ambiente con la actividad que favorece.',
      items: [
        { term: 'Río fértil', def: 'agricultura' },
        { term: 'Costa protegida', def: 'puerto' },
        { term: 'Montaña con minerales', def: 'minería' },
        { term: 'Pradera', def: 'ganadería' }
      ]
    },
    j2: {
      prompt: 'Proceso de deforestación',
      items: ['Se tala el bosque', 'El suelo queda expuesto', 'La lluvia lo erosiona', 'Bajan las cosechas']
    },
    j3: {
      prompt: 'Efectos, amenazas y mitigación',
      categories: [
        { name: 'Efecto de la acción humana', icon: '🏭', cards: ['contaminación', 'deforestación'] },
        { name: 'Amenaza del medio', icon: '🌋', cards: ['terremoto', 'erupción'] },
        { name: 'Medida de mitigación', icon: '🛠️', cards: ['reforestar', 'construir con normas'] }
      ]
    },
    j4: {
      scenario: 'Dos pueblos comparten un territorio.',
      indicators: ['Ambiente', 'Convivencia', 'Seguridad'],
      turns: [
        {
          prompt: 'Dos pueblos comparten un río.',
          options: { O: 'medir el caudal y acordar uso', P: 'turnos sin datos', R: 'desviarlo en secreto' },
          porque: 'los recursos compartidos exigen acuerdos.'
        },
        {
          prompt: 'Tienen costumbres distintas.',
          options: { O: 'aprender del otro', P: 'evitarse', R: 'imponer las propias' },
          porque: 'la diversidad enriquece.'
        },
        {
          prompt: 'Quieren construir en zona inundable.',
          options: { O: 'elegir otro sitio', P: 'poner defensas', R: 'ignorar el riesgo' },
          porque: 'prevenir reduce daños.'
        }
      ]
    },
    logro: '¡Equilibras sociedad y medio!'
  };

  /* ============================================================
     8° BÁSICO
     ============================================================ */

  themes['8-1'] = {
    id: '8-1', grade: '8to', title: 'Inicios de la modernidad', oa: 'OA 2, 3, 4', icon: '🖨️', color: 'blue',
    learn: [
      { icon: '🧠', text: 'El humanismo puso énfasis en el ser humano y la razón.' },
      { icon: '✝️', text: 'La Reforma rompió la unidad religiosa.' },
      { icon: '👑', text: 'El Estado moderno concentró poder con burocracia, impuestos y ejércitos.' },
      { icon: '⚖️', text: 'El mercantilismo buscaba acumular metales y vender más de lo que se compraba.' }
    ],
    j1: {
      kind: 'pairs', title: 'Personajes de la modernidad',
      prompt: 'Relaciona cada personaje con su aporte.',
      items: [
        { term: 'Gutenberg', def: 'imprenta' },
        { term: 'Lutero', def: 'Reforma' },
        { term: 'Copérnico', def: 'teoría heliocéntrica' },
        { term: 'Maquiavelo', def: 'análisis del poder' }
      ]
    },
    j2: {
      prompt: 'Hitos de la modernidad',
      items: ['Imprenta (hacia 1450)', 'Tesis de Lutero (1517)', 'Obra de Copérnico (1543)', 'Obra de Galileo sobre los dos sistemas del mundo (1632)']
    },
    j3: {
      prompt: 'Estado, economía y cultura',
      categories: [
        { name: 'Estado moderno', icon: '👑', cards: ['ejército permanente', 'burocracia'] },
        { name: 'Mercantilismo', icon: '🪙', cards: ['acumular metales', 'proteger el comercio'] },
        { name: 'Humanismo', icon: '📚', cards: ['estudiar a los clásicos', 'valorar la razón'] }
      ]
    },
    j4: {
      scenario: 'Asesoras a una monarquía del siglo XVI.',
      indicators: ['Recursos', 'Autoridad', 'Conocimiento'],
      turns: [
        {
          prompt: 'Faltan fondos.',
          options: { O: 'ordenar la recaudación', P: 'pedir préstamos', R: 'gastar sin registro' },
          porque: 'el sistema fiscal sostuvo al Estado.'
        },
        {
          prompt: 'Los nobles actúan por su cuenta.',
          options: { O: 'crear funcionarios dependientes de la Corona', P: 'negociar caso a caso', R: 'ceder el ejército' },
          porque: 'así se centralizaba el poder.'
        },
        {
          prompt: 'Un sabio contradice ideas aceptadas.',
          options: { O: 'examinar su evidencia', P: 'archivar el escrito', R: 'quemarlo' },
          porque: 'la ciencia avanza contrastando.'
        }
      ]
    },
    logro: '¡Comprendes el paso a la modernidad!'
  };

  themes['8-2'] = {
    id: '8-2', grade: '8to', title: 'Conquista de América y su impacto en Europa', oa: 'OA 7', icon: '🧭', color: 'orange',
    learn: [
      { icon: '🌎', text: 'Europa amplió el mundo que conocía.' },
      { icon: '🗺️', text: 'Mapas y relatos intentaron representar una realidad nueva.' },
      { icon: '⚖️', text: 'Se debatió la condición de los indígenas; Las Casas denunció abusos y Sepúlveda justificó la guerra.' }
    ],
    j1: {
      kind: 'pairs', title: 'Miradas y representaciones',
      prompt: 'Relaciona cada personaje con su aporte.',
      items: [
        { term: 'Colón', def: 'llegada de 1492' },
        { term: 'Américo Vespucio', def: 'idea de un continente nuevo' },
        { term: 'Waldseemüller', def: 'mapa que usa «América» (1507)' },
        { term: 'Las Casas', def: 'defensa de los indígenas' }
      ]
    },
    j2: {
      prompt: 'Hitos del impacto en Europa',
      items: ['Viaje de Colón (1492)', 'Mapa con el nombre América (1507)', 'Leyes Nuevas (1542)', 'Debate de Valladolid (1550)']
    },
    j3: {
      pending: {
        ref: 'juego 8.3 (Las Casas / Sepúlveda)',
        note: 'El J3 de este tema remite al juego 8.3, que no está en el repositorio. No se inventan tarjetas ni categorías. Puedes completar Aprende, J1, J2 y J4; el logro del tema quedará disponible y el J3 se mostrará como contenido pendiente.'
      }
    },
    j4: {
      scenario: 'Eres cronista.',
      indicators: ['Evidencia', 'Comprensión', 'Dignidad'],
      turns: [
        {
          prompt: 'Oyes que hay monstruos.',
          options: { O: 'verificar con testigos', P: 'anotarlo como rumor', R: 'afirmarlo' },
          porque: 'muchos relatos mezclaban mito y observación.'
        },
        {
          prompt: 'Describes un pueblo.',
          options: { O: 'preguntar por sus costumbres con intérpretes', P: 'observar desde lejos', R: 'compararlo con animales' },
          porque: 'la mirada europea tenía prejuicios.'
        },
        {
          prompt: 'Presencias abusos.',
          options: { O: 'denunciarlos', P: 'anotarlos en privado', R: 'justificarlos' },
          porque: 'hubo denuncias en la propia época.'
        }
      ]
    },
    logro: '¡Analizas miradas sobre la Conquista!'
  };

  themes['8-3'] = {
    id: '8-3', grade: '8to', title: 'Sociedad colonial y frontera', oa: 'OA 11, 12', icon: '⛓️', color: 'purple',
    learn: [
      { icon: '🏛️', text: 'La sociedad era jerárquica: peninsulares, criollos, mestizos, indígenas y africanos esclavizados.' },
      { icon: '⛏️', text: 'Hubo encomienda, mita y esclavitud.' },
      { icon: '🔄', text: 'Hubo evangelización, mestizaje y transculturación.' },
      { icon: '🌊', text: 'En Chile se formó una sociedad de frontera.' }
    ],
    j1: {
      kind: 'pairs', title: 'Trabajo y cultura colonial',
      prompt: 'Relaciona cada concepto con su significado.',
      items: [
        { term: 'Encomienda', def: 'indígenas asignados a un español para tributar o trabajar' },
        { term: 'Mita', def: 'trabajo por turnos obligatorio' },
        { term: 'Esclavitud', def: 'persona tratada como propiedad' },
        { term: 'Transculturación', def: 'intercambio y transformación de culturas' }
      ]
    },
    j2: {
      prompt: 'La frontera en Chile',
      items: ['Guerra de conquista', 'Curalaba (1598)', 'Frontera en el Biobío', 'Parlamento de Quilín (1641)']
    },
    j3: {
      prompt: 'Trabajo, cultura y frontera',
      categories: [
        { name: 'Trabajo no libre', icon: '⛓️', cards: ['encomienda', 'mita', 'esclavitud'] },
        { name: 'Cultura', icon: '🎭', cards: ['sincretismo religioso', 'mestizaje'] },
        { name: 'Frontera', icon: '🤝', cards: ['parlamentos', 'comercio'] }
      ]
    },
    j4: {
      pending: {
        ref: 'juego 8.5 «Vida en la frontera»',
        note: 'El J4 de este tema remite a un juego que no está en el repositorio. No se inventan turnos ni indicadores. Puedes completar Aprende, J1, J2 y J3; el logro del tema quedará disponible y el J4 se mostrará como contenido pendiente.'
      }
    },
    logro: '¡Comprendes la sociedad colonial!'
  };

  themes['8-4'] = {
    id: '8-4', grade: '8to', title: 'Ilustración y derechos', oa: 'OA 14, 18', icon: '💡', color: 'yellow',
    learn: [
      { icon: '🧠', text: 'La Ilustración confiaba en la razón.' },
      { icon: '⚖️', text: 'Montesquieu propuso separar poderes; Rousseau, la soberanía popular; Voltaire defendió la tolerancia.' },
      { icon: '📜', text: 'En 1789 se proclamó la Declaración de los Derechos del Hombre y del Ciudadano.' },
      { icon: '🌍', text: 'En 1948, la Declaración Universal de Derechos Humanos.' }
    ],
    j1: {
      kind: 'pairs', title: 'Pensadores ilustrados',
      prompt: 'Relaciona cada pensador con su idea.',
      items: [
        { term: 'Montesquieu', def: 'separación de poderes' },
        { term: 'Rousseau', def: 'soberanía popular' },
        { term: 'Voltaire', def: 'tolerancia' },
        { term: 'Olympe de Gouges', def: 'derechos de las mujeres' }
      ]
    },
    j2: {
      prompt: 'De la razón a los derechos',
      items: ['El espíritu de las leyes (1748)', 'Independencia de Estados Unidos (1776)', 'Declaración francesa (1789)', 'Declaración Universal (1948)']
    },
    j3: {
      prompt: 'Absolutismo e ideas ilustradas',
      categories: [
        { name: 'Absolutismo', icon: '👑', cards: ['poder concentrado en el rey', 'derecho divino'] },
        { name: 'Ideas ilustradas', icon: '💡', cards: ['soberanía popular', 'separación de poderes', 'libertad de expresión'] }
      ]
    },
    j4: {
      scenario: 'Redactas una constitución.',
      indicators: ['Libertad', 'Igualdad', 'Equilibrio'],
      turns: [
        {
          prompt: 'Hay opiniones críticas.',
          options: { O: 'protegerlas', P: 'permitirlas en privado', R: 'censurarlas' },
          porque: 'la libertad de expresión es un principio ilustrado.'
        },
        {
          prompt: '¿Quién tendrá derechos?',
          options: { O: 'todas las personas', P: 'ampliar de a poco', R: 'solo los nobles' },
          porque: 'en 1789 aún quedaron excluidos, como las mujeres.'
        },
        {
          prompt: '¿Quién hace y aplica las leyes?',
          options: { O: 'poderes separados', P: 'un consejo asesor al rey', R: 'el rey todo' },
          porque: 'dividir evita abusos.'
        }
      ]
    },
    logro: '¡De la razón a los derechos!'
  };

  themes['8-5'] = {
    id: '8-5', grade: '8to', title: 'Independencia', oa: 'OA 16', icon: '🌎', color: 'green',
    learn: [
      { icon: '🌎', text: 'Fue un proceso continental.' },
      { icon: '💡', text: 'Influyeron la crisis colonial, las ideas ilustradas y la invasión de España en 1808.' },
      { icon: '🏛️', text: 'Predominó el modelo republicano.' },
      { icon: '🧑‍✈️', text: 'Destacaron Bolívar, San Martín y O\'Higgins.' }
    ],
    j1: {
      kind: 'map', variant: 'america', title: 'Líderes de la Independencia',
      prompt: 'Selecciona un líder y ubica el territorio donde actuó.',
      items: [
        { term: 'Bolívar', target: 'Norte de Sudamérica', x: 38, y: 40 },
        { term: 'San Martín', target: 'Argentina, Chile y Perú', x: 40, y: 70 },
        { term: 'Hidalgo', target: 'México', x: 23, y: 25 },
        { term: 'O\'Higgins', target: 'Chile', x: 33, y: 82 }
      ]
    },
    j2: {
      pending: {
        ref: 'juego 8.1 «Cadena de Causas»',
        note: 'El J2 de este tema remite al juego 8.1, que no está en el repositorio. No se inventa una secuencia. Puedes completar Aprende, J1, J3 y J4; el logro del tema quedará disponible y el J2 se mostrará como contenido pendiente.'
      }
    },
    j3: {
      prompt: 'Causas y consecuencias',
      categories: [
        { name: 'Causa externa', icon: '🌍', cards: ['invasión napoleónica', 'Revolución Francesa'] },
        { name: 'Causa interna', icon: '🇨🇱', cards: ['malestar criollo', 'restricciones comerciales'] },
        { name: 'Consecuencia', icon: '📜', cards: ['repúblicas', 'nuevas constituciones'] }
      ]
    },
    j4: {
      scenario: 'Eres criollo en 1810.',
      indicators: ['Legitimidad', 'Unidad', 'Apoyo'],
      turns: [
        {
          prompt: 'El rey está cautivo.',
          options: { O: 'debatir en cabildo', P: 'esperar noticias', R: 'tomar el poder por tu cuenta' },
          porque: 'se discutió quién debía gobernar.'
        },
        {
          prompt: 'Hay moderados e independentistas.',
          options: { O: 'acordar pasos comunes', P: 'actuar por separado', R: 'perseguirse' },
          porque: 'la división pesó en la derrota de 1814.'
        },
        {
          prompt: 'Se necesitan aliados.',
          options: { O: 'coordinar con otros territorios', P: 'solo intercambiar cartas', R: 'aislarse' },
          porque: 'la lucha fue continental.'
        }
      ]
    },
    logro: '¡La Independencia fue continental!'
  };

  themes['8-6'] = {
    id: '8-6', grade: '8to', title: 'Regiones y desarrollo', oa: 'OA 20, 21, 22', icon: '🗺️', color: 'teal',
    learn: [
      { icon: '🌎', text: 'Una región comparte criterios físicos o humanos.' },
      { icon: '🔀', text: 'Los tipos de región pueden superponerse.' },
      { icon: '📡', text: 'Hay brechas de conexión y acceso a servicios.' },
      { icon: '📊', text: 'El Índice de Desarrollo Humano considera salud, educación e ingreso.' }
    ],
    j1: {
      kind: 'map', variant: 'america', title: 'Tipos de región',
      prompt: 'Selecciona una región y ubica su zona en el mapa esquemático.',
      items: [
        { term: 'Región andina', target: 'Cordillera de los Andes', x: 35, y: 60 },
        { term: 'Mesoamérica', target: 'México y Centroamérica', x: 24, y: 32 },
        { term: 'Caribe', target: 'Islas y costas del mar Caribe', x: 32, y: 24 },
        { term: 'Amazonía', target: 'Cuenca del Amazonas', x: 51, y: 55 }
      ]
    },
    j2: {
      prompt: 'Planificar en una región',
      items: ['Definir el problema', 'Reunir datos', 'Consultar a la comunidad', 'Ejecutar', 'Evaluar']
    },
    j3: {
      prompt: 'Criterios para definir regiones',
      categories: [
        { name: 'Criterio físico', icon: '⛰️', cards: ['clima', 'relieve'] },
        { name: 'Criterio cultural', icon: '🎭', cards: ['lengua', 'religión'] },
        { name: 'Criterio político-administrativo', icon: '🏛️', cards: ['capital regional', 'límites legales'] }
      ]
    },
    j4: {
      pending: {
        ref: 'juego 8.6 «Plan para una región»',
        note: 'El J4 de este tema remite a un juego que no está en el repositorio. No se inventan turnos ni indicadores. Puedes completar Aprende, J1, J2 y J3; el logro del tema quedará disponible y el J4 se mostrará como contenido pendiente.'
      }
    },
    logro: '¡Analizas territorios!'
  };

  /* ============================================================
     Metadatos de apoyo para la interfaz
     ============================================================ */

  var gradeNotes = {
    '4to': 'Faltan los temas de Mayas, Aztecas, Incas y el Reto mixto: están en «Seleccion por tema Historia.md», que no existe en el repositorio. No se inventó su contenido. El banco de preguntas de Mayas (4-1), Aztecas (4-2) e Incas (4-3) ya está cargado y se activará cuando se incorporen esos temas.'
  };

  var refsByTheme = {};
  Object.keys(themes).forEach(function (id) {
    var t = themes[id];
    var refs = [];
    if (t.j1 && t.j1.pending) refs.push({ act: 'J1', ref: t.j1.pending.ref });
    if (t.j2 && t.j2.pending) refs.push({ act: 'J2', ref: t.j2.pending.ref });
    if (t.j3 && t.j3.pending) refs.push({ act: 'J3', ref: t.j3.pending.ref });
    if (t.j4 && t.j4.pending) refs.push({ act: 'J4', ref: t.j4.pending.ref });
    if (refs.length) refsByTheme[id] = refs;
  });

  window.HISTORIA = {
    version: 1,
    subject: 'Historia, Geografía y Ciencias Sociales',
    grades: GRADES,
    themes: themes,
    rules: RULES,
    pendingReferences: PENDING_REFERENCES,
    gradeNotes: gradeNotes,
    refsByTheme: refsByTheme
  };
})();
