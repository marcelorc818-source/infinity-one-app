import {
  AgeStage,
  ExperienceLevel,
  LabMyth,
  LabSupplement,
  LifeArticle,
  MealIdea,
  MindHabit,
  ModuleId,
  TrainingPlace,
  UserPreferences,
  WorkoutRoutine,
} from '../types/infinity';

export const ATMOSPHERIC_IMAGES = [
  {
    src: '/src/assets/images/bg_home_training_40plus_1796003331495.jpg',
    alt: 'Adulto entrenando fuerza funcional con pesa rusa en casa',
  },
  {
    src: '/src/assets/images/bg_gym_training_40plus_1796003330602.jpg',
    alt: 'Adulta entrenando con mancuernas en gimnasio',
  },
  {
    src: '/src/assets/images/bg_running_40plus_1796003332768.jpg',
    alt: 'Corredor adulto avanzando por un sendero arbolado al amanecer',
  },
];

export const STAGE_OPTIONS: {
  id: Exclude<AgeStage, null>;
  label: string;
  subtitle: string;
  focus: string;
}[] = [
  {
    id: '18-29',
    label: '18–29 años',
    subtitle: 'Construye tu base metabólica y técnica',
    focus: 'Hábitos sólidos desde temprano',
  },
  {
    id: '30-39',
    label: '30–39 años',
    subtitle: 'Sostén fuerza, foco y energía en semanas intensas',
    focus: 'Eficiencia y constancia real',
  },
  {
    id: '40-49',
    label: '40–49 años',
    subtitle: 'Protege masa muscular, movilidad y descanso profundo',
    focus: 'Fuerza inteligente y longevidad activa',
  },
  {
    id: '50-59',
    label: '50–59 años',
    subtitle: 'Preserva potencia, densidad ósea y vitalidad hormonal',
    focus: 'Autonomía física a largo plazo',
  },
  {
    id: '60+',
    label: '60+ años',
    subtitle: 'Equilibrio, agilidad articular y fuerza para disfrutar cada día',
    focus: 'Movimiento pleno sin impacto innecesario',
  },
];

export const GOAL_OPTIONS = [
  'Ganar fuerza y tono',
  'Más energía diaria',
  'Movilidad y menos rigidez',
  'Dormir y recuperar mejor',
  'Longevidad integral',
];

export const LEVEL_OPTIONS: ExperienceLevel[] = ['Principiante', 'Intermedio', 'Avanzado'];

export const TIME_OPTIONS = [10, 20, 30, 45, 60];

export const PLACE_OPTIONS: TrainingPlace[] = ['Casa', 'Gimnasio', 'Aire libre'];

export const EQUIPMENT_OPTIONS = [
  'Sin equipo',
  'Mancuernas',
  'Bandas elásticas',
  'Pesa rusa',
  'Colchoneta',
  'Gimnasio completo',
];

export const DEFAULT_PREFERENCES: UserPreferences = {
  name: '',
  email: '',
  isRegistered: false,
  stage: null,
  goal: 'Longevidad integral',
  level: 'Intermedio',
  durationMin: 20,
  place: 'Casa',
  equipment: ['Sin equipo', 'Mancuernas'],
  onboarded: false,
};

export const MODULE_CARDS: {
  id: ModuleId;
  name: string;
  tagline: string;
  accent: string;
  targetTab: 'explorar' | 'aprender';
}[] = [
  {
    id: 'move',
    name: 'Infinity Move',
    tagline: 'Fuerza, movilidad y cardio guiado',
    accent: '#B9F58F',
    targetTab: 'explorar',
  },
  {
    id: 'fuel',
    name: 'Infinity Fuel',
    tagline: 'Platos reales de Latinoamérica e hidratación',
    accent: '#F4BA68',
    targetTab: 'explorar',
  },
  {
    id: 'life',
    name: 'Infinity Life',
    tagline: 'Lecturas breves de longevidad práctica',
    accent: '#35C8C1',
    targetTab: 'aprender',
  },
  {
    id: 'mind',
    name: 'Infinity Mind',
    tagline: 'Respiración con VITA y hábitos diarios',
    accent: '#B0A6F0',
    targetTab: 'explorar',
  },
  {
    id: 'lab',
    name: 'Infinity Lab',
    tagline: 'Mitos en 60s y guía de suplementos',
    accent: '#C4CDD0',
    targetTab: 'aprender',
  },
];

export const WORKOUT_ROUTINES: WorkoutRoutine[] = [
  {
    id: 'move-home-fuerza-1',
    title: 'Fuerza funcional esencial',
    place: 'Casa',
    category: 'Fuerza',
    durationMin: 20,
    level: 'Intermedio',
    equipment: 'Mancuernas o peso corporal',
    summary:
      'Circuito controlado de piernas, empuje y core diseñado para proteger articulaciones y elevar tu fuerza útil.',
    imagePath: '/src/assets/images/bg_home_training_40plus_1796003331495.jpg',
    steps: [
      {
        name: 'Movilidad articular de cadera y hombros',
        durationSec: 120,
        cue: 'Círculos lentos y respiración nasal amplia para lubricar articulaciones.',
      },
      {
        name: 'Sentadilla goblet controlada',
        durationSec: 180,
        cue: 'Desciende en 3 segundos, pecho erguido, empuja firme desde talones.',
      },
      {
        name: 'Flexiones inclinadas o en suelo',
        durationSec: 180,
        cue: 'Codos a 45° del torso, abdomen activo como una sola línea.',
      },
      {
        name: 'Bisagra de cadera / Peso muerto rumano',
        durationSec: 180,
        cue: 'Lleva la cadera atrás manteniendo columna neutra y glúteos firmes.',
      },
      {
        name: 'Plancha frontal con respiración lenta',
        durationSec: 120,
        cue: 'Empuja el suelo con antebrazos y exhala largo sin hundir la zona lumbar.',
      },
    ],
  },
  {
    id: 'move-home-movilidad-1',
    title: 'Descompresión lumbar y cadera',
    place: 'Casa',
    category: 'Movilidad',
    durationMin: 15,
    level: 'Principiante',
    equipment: 'Colchoneta',
    summary:
      'Secuencia fluida para liberar tensión tras horas sentado y recuperar amplitud torácica.',
    imagePath: '/src/assets/images/pillar_longevidad_preview_1796002810207.jpg',
    steps: [
      {
        name: 'Gato-vaca segmentado',
        durationSec: 120,
        cue: 'Articula vértebra por vértebra sincronizando inhalación y exhalación.',
      },
      {
        name: 'Apertura torácica en libro abierto',
        durationSec: 180,
        cue: 'Sigue tu mano con la mirada mientras exhalas hacia el lado opuesto.',
      },
      {
        name: 'Rotación 90/90 de cadera',
        durationSec: 180,
        cue: 'Cambia de lado con control sin forzar rodillas.',
      },
      {
        name: 'Estocada baja con extensión suave',
        durationSec: 150,
        cue: 'Activa el glúteo trasero para abrir el flexor de cadera con seguridad.',
      },
    ],
  },
  {
    id: 'move-home-cardio-1',
    title: 'Cardio Zona 2 sin impacto',
    place: 'Casa',
    category: 'Cardio',
    durationMin: 25,
    level: 'Principiante',
    equipment: 'Sin equipo',
    summary:
      'Bloques rítmicos de marcha activa, step-touch y desplazamientos laterales que fortalecen tu corazón sin castigar rodillas.',
    imagePath: '/src/assets/images/bg_running_40plus_1796003332768.jpg',
    steps: [
      {
        name: 'Marcha activa con braceo amplio',
        durationSec: 180,
        cue: 'Mantén ritmo conversacional y postura alta.',
      },
      {
        name: 'Pasos laterales con sentadilla corta',
        durationSec: 240,
        cue: 'Aterriza suave y controla la alineación de rodillas.',
      },
      {
        name: 'Rodillas alternas y alcance diagonal',
        durationSec: 240,
        cue: 'Activa oblicuos y respira por la nariz de forma continua.',
      },
      {
        name: 'Vuelta a la calma y respiración nasal',
        durationSec: 120,
        cue: 'Reduce pulsaciones caminando suave en el lugar.',
      },
    ],
  },
  {
    id: 'move-home-equilibrio-1',
    title: 'Estabilidad unilateral y postura',
    place: 'Casa',
    category: 'Equilibrio',
    durationMin: 15,
    level: 'Principiante',
    equipment: 'Sin equipo',
    summary:
      'Entrena propiocepción de tobillos, estabilidad pélvica y control neuromuscular para moverte con seguridad.',
    imagePath: '/src/assets/images/pillar_fuerza_preview_1796002809371.jpg',
    steps: [
      {
        name: 'Apoyo monopodal con mirada fija',
        durationSec: 150,
        cue: 'Distribuye el peso en tres puntos del pie: talón, base del pulgar y meñique.',
      },
      {
        name: 'Peso muerto a una pierna asistido',
        durationSec: 180,
        cue: 'Cadera paralela al suelo, movimiento lento y estable.',
      },
      {
        name: 'Caminata talón-punta en línea',
        durationSec: 150,
        cue: 'Hombros relajados y abdomen levemente conectado.',
      },
      {
        name: 'Elevaciones de talón con pausa arriba',
        durationSec: 120,
        cue: 'Sostén 2 segundos arriba y baja despacio.',
      },
    ],
  },
  {
    id: 'move-gym-fuerza-1',
    title: 'Fuerza total con mancuernas y poleas',
    place: 'Gimnasio',
    category: 'Fuerza',
    durationMin: 35,
    level: 'Intermedio',
    equipment: 'Mancuernas, banco y polea',
    summary:
      'Sesión estructurada para preservar masa muscular magra, postura erguida y potencia de tren inferior.',
    imagePath: '/src/assets/images/bg_gym_training_40plus_1796003330602.jpg',
    steps: [
      {
        name: 'Calentamiento en remo o bicicleta suave',
        durationSec: 240,
        cue: 'Eleva temperatura corporal con cadencia cómoda.',
      },
      {
        name: 'Prensa de piernas o sentadilla con mancuerna',
        durationSec: 300,
        cue: '3 series de 10 repeticiones dejando 2 repeticiones en reserva.',
      },
      {
        name: 'Remo en polea sentado',
        durationSec: 300,
        cue: 'Junta escápulas al final del jalón sin balancear la espalda.',
      },
      {
        name: 'Press inclinado con mancuernas',
        durationSec: 240,
        cue: 'Recorrido limpio y controlado protegiendo hombros.',
      },
      {
        name: 'Transporte del granjero (Farmer Carry)',
        durationSec: 180,
        cue: 'Camina erguido sosteniendo peso firme para fuerza de agarre y core.',
      },
    ],
  },
  {
    id: 'move-gym-cardio-1',
    title: 'Base aeróbica en cinta inclinada',
    place: 'Gimnasio',
    category: 'Cardio',
    durationMin: 30,
    level: 'Intermedio',
    equipment: 'Cinta o elíptica',
    summary:
      'Caminata vigorosa en inclinación progresiva para potenciar mitocondrias y capacidad cardiorrespiratoria.',
    imagePath: '/src/assets/images/bg_running_40plus_1796003332768.jpg',
    steps: [
      {
        name: 'Inicio progresivo al 3% de inclinación',
        durationSec: 300,
        cue: 'Encuentra una zancada natural sin sujetarte de las barras.',
      },
      {
        name: 'Bloque principal Zona 2 (6–8% inclinación)',
        durationSec: 900,
        cue: 'Debes poder pronunciar frases cortas sin jadeo excesivo.',
      },
      {
        name: 'Descenso gradual al 1%',
        durationSec: 300,
        cue: 'Respiración profunda nasal para recuperar frecuencia cardíaca.',
      },
    ],
  },
  {
    id: 'move-gym-movilidad-1',
    title: 'Movilidad asistida y recuperación',
    place: 'Gimnasio',
    category: 'Movilidad',
    durationMin: 20,
    level: 'Principiante',
    equipment: 'Bandas y barra ligera',
    summary:
      'Desbloquea hombros, espalda alta y tobillos aprovechando anclajes y bandas de gimnasio.',
    imagePath: '/src/assets/images/pillar_longevidad_preview_1796002810207.jpg',
    steps: [
      {
        name: 'Dislocaciones suaves con banda elástica',
        durationSec: 180,
        cue: 'Agarre ancho, movimiento fluido sin encoger trapecios.',
      },
      {
        name: 'Estiramiento dorsal colgado asistido',
        durationSec: 180,
        cue: 'Deja los pies apoyados parcialmente para descomprimir columna.',
      },
      {
        name: 'Sentadilla profunda con contrapeso ligero',
        durationSec: 180,
        cue: 'Sostén un disco liviano al frente para abrir cadera y tobillos.',
      },
    ],
  },
  {
    id: 'move-gym-equilibrio-1',
    title: 'Core antirrotación y estabilidad',
    place: 'Gimnasio',
    category: 'Equilibrio',
    durationMin: 20,
    level: 'Avanzado',
    equipment: 'Polea y mancuerna',
    summary:
      'Entrenamiento inteligente de zona media sin abdominales agresivos para la columna.',
    imagePath: '/src/assets/images/bg_gym_training_40plus_1796003330602.jpg',
    steps: [
      {
        name: 'Press Pallof en polea',
        durationSec: 240,
        cue: 'Resiste la rotación lateral con exhalación firme al extender brazos.',
      },
      {
        name: 'Zancada atrás con mancuerna contralateral',
        durationSec: 240,
        cue: 'Mantén pelvis nivelada durante toda la repetición.',
      },
      {
        name: 'Dead bug controlado con peso ligero',
        durationSec: 180,
        cue: 'Espalda baja en contacto constante con la colchoneta.',
      },
    ],
  },
];

export const MEAL_IDEAS: MealIdea[] = [
  {
    id: 'fuel-des-1',
    category: 'Desayunos',
    title: 'Gallo pinto equilibrado con huevo y aguacate',
    regionTag: 'Centroamérica · Alta saciedad',
    prepTime: '12 min',
    focusHighlight: 'Proteína completa + fibra prebiótica',
    description:
      'Versión balanceada del clásico matutino: porción moderada de arroz y frijoles negros con doble huevo tibio y aguacate fresco para energía estable toda la mañana.',
    ingredients: [
      '1 taza de gallo pinto (mayor proporción de frijol negro y chile dulce)',
      '2 huevos de pastoreo tibios o revueltos en aceite de oliva',
      '1/3 de aguacate maduro en láminas',
      'Cilantro fresco, limón y pico de gallo natural',
    ],
    preparation:
      'Saltea el arroz y los frijoles con cebolla, chile dulce y cilantro fresco. Sirve en plato hondo con los huevos recién hechos y el aguacate al final.',
    imagePath: '/src/assets/images/meal_gallopinto_bowl_1796003334258.jpg',
  },
  {
    id: 'fuel-des-2',
    category: 'Desayunos',
    title: 'Arepa de avena y maíz con queso fresco y tomate',
    regionTag: 'Andina / Caribe · Energía sostenida',
    prepTime: '15 min',
    focusHighlight: 'Carbohidrato lento + proteína ligera',
    description:
      'Arepa delgada enriquecida con avena molida y semillas de chía, rellena de queso blanco fresco, huevo revuelto y tomate criollo.',
    ingredients: [
      '3 cdas de harina de maíz + 2 cdas de avena molida',
      '1 huevo + 2 claras o 60 g de queso fresco bajo en sal',
      'Tomate picado con orégano y aceite de oliva extra virgen',
    ],
    preparation:
      'Mezcla las harinas con agua tibia y una pizca de sal, asa a la plancha hasta dorar y rellena tibia.',
  },
  {
    id: 'fuel-des-3',
    category: 'Desayunos',
    title: 'Bowl cremoso de yogurt griego, papaya y nueces',
    regionTag: 'Tropical · Digestión amable',
    prepTime: '5 min',
    focusHighlight: 'Probióticos + grasas saludables',
    description:
      'Desayuno fresco y rápido ideal para días de entrenamiento temprano o mañanas cálidas.',
    ingredients: [
      '1 taza de yogurt griego natural sin azúcar añadida',
      '1 taza de papaya madura o mango en cubos',
      '2 cdas de nueces troceadas y 1 cda de linaza molida',
      'Toque de canela ceilán',
    ],
    preparation:
      'Combina el yogurt con la canela, agrega la fruta fresca y termina con semillas y nueces para textura crujiente.',
  },
  {
    id: 'fuel-alm-1',
    category: 'Almuerzos',
    title: 'Bowl de pollo a las hierbas, frijoles negros y maduro',
    regionTag: 'Latinoamérica · Plato completo',
    prepTime: '20 min',
    focusHighlight: 'Recuperación muscular + micronutrientes',
    description:
      'Pechuga sellada con ajo y culantro acompañada de frijoles tiernos, hojas verdes crujientes, aguacate y unas rebanadas de plátano maduro asado.',
    ingredients: [
      'Pechuga de pollo marinada en limón, ajo, comino y cilantro',
      '3/4 taza de frijoles negros cocidos en su caldo',
      'Base generosa de espinaca, rúcula y rábanos frescos',
      '3–4 rodajas de plátano maduro al horno + 1/4 aguacate',
    ],
    preparation:
      'Sella el pollo 4 min por lado en sartén caliente. Monta el bowl empezando por las hojas verdes, suma los frijoles tibios, el pollo laminado y el toque de limón.',
    imagePath: '/src/assets/images/meal_pollo_frijoles_1796003334466.jpg',
  },
  {
    id: 'fuel-alm-2',
    category: 'Almuerzos',
    title: 'Casado consciente de pescado a la plancha',
    regionTag: 'Costa · Ligero y nutritivo',
    prepTime: '18 min',
    focusHighlight: 'Omega-3 natural + fibra',
    description:
      'Filete de corvina o tilapia con ensalada abundante de repollo morado, zanahoria, lentejas tibias y una porción justa de arroz integral.',
    ingredients: [
      'Filete de pescado blanco a la plancha con limón y pimienta',
      'Ensalada fresca de repollo, pepino y tomate con oliva',
      '1/2 taza de lentejas o frijoles + 1/2 taza de arroz integral',
    ],
    preparation:
      'Asa el pescado 3 minutos por lado y sirve priorizando la mitad del plato con vegetales frescos.',
  },
  {
    id: 'fuel-cen-1',
    category: 'Cenas',
    title: 'Salmón sellado con hojas verdes y fermentados',
    regionTag: 'Longevidad · Antiinflamatorio',
    prepTime: '15 min',
    focusHighlight: 'Descanso reparador + Omega-3',
    description:
      'Cena ligera de digestión serena pensada para tomar al menos 2–3 horas antes de dormir y proteger la calidad del sueño.',
    ingredients: [
      'Filete de salmón sellado con piel crujiente',
      'Kale o espinaca salteada suavemente en aceite de oliva',
      '2 cdas de repollo fermentado o encurtido natural',
      '1/3 de aguacate y quinua tibia',
    ],
    preparation:
      'Cocina el salmón a fuego medio-alto 4 minutos por lado y acompaña con las hojas salteadas y el aguacate.',
    imagePath: '/src/assets/images/pillar_nutricion_preview_1796002809136.jpg',
  },
  {
    id: 'fuel-cen-2',
    category: 'Cenas',
    title: 'Crema tibia de ayote (calabaza) con pollo desmenuzado',
    regionTag: 'Hogar · Reconfortante',
    prepTime: '20 min',
    focusHighlight: 'Ligera y mineralizante',
    description:
      'Sopa cremosa sin lácteos pesados, aromatizada con jengibre fresco, semillas de ayote tostadas y pollo magro.',
    ingredients: [
      'Ayote / calabaza horneada o hervida con cebolla y ajo',
      'Caldo casero de vegetales o pollo',
      'Pollo desmenuzado + 1 cda de semillas de calabaza',
    ],
    preparation:
      'Licúa el ayote con el caldo tibio y un toque de jengibre. Sirve con el pollo desmenuzado y semillas crujientes encima.',
  },
  {
    id: 'fuel-snk-1',
    category: 'Snacks',
    title: 'Manzana verde con mantequilla de maní y canela',
    regionTag: 'Práctico · Sin picos de glucosa',
    prepTime: '3 min',
    focusHighlight: 'Fibra + grasa saciante',
    description:
      'Combinación sencilla que frena el antojo de media tarde sin provocar bajones de energía.',
    ingredients: [
      '1 manzana verde crujiente en gajos',
      '1 cda colmada de mantequilla de maní o almendra 100% natural',
      'Pizca de canela molida',
    ],
    preparation: 'Corta la manzana, unta la crema de frutos secos y espolvorea canela.',
  },
  {
    id: 'fuel-snk-2',
    category: 'Snacks',
    title: 'Hummus casero con pepino, zanahoria y limón',
    regionTag: 'Fresco · Media tarde',
    prepTime: '5 min',
    focusHighlight: 'Legumbre + hidratación crujiente',
    description:
      'Garbanzo cremoso con aceite de oliva y comino acompañado de vegetales frescos.',
    ingredients: [
      '3 cdas de hummus de garbanzo',
      'Bastones de pepino, zanahoria y chile dulce',
      'Gotas de limón y pimentón',
    ],
    preparation: 'Sirve el hummus en un cuenco pequeño con un hilo de oliva y los bastones frescos.',
  },
];

export const LIFE_ARTICLES: LifeArticle[] = [
  {
    id: 'life-1',
    title: 'Por qué el músculo es tu órgano de longevidad después de los 40',
    readTime: '3 min',
    topic: 'Fuerza y metabolismo',
    summary:
      'A partir de los 35–40 años perdemos fuerza más rápido que volumen muscular si no entrenamos resistencia. Dos o tres sesiones semanales bastan para revertir esa curva.',
    body: [
      'El tejido muscular activo no solo sirve para cargar bolsas o subir escaleras: actúa como el principal reservorio para absorber glucosa en sangre y proteger tu sensibilidad metabólica.',
      'La buena noticia es que el músculo responde al estímulo de fuerza a cualquier edad. No necesitas rutinas extenuantes; progresar suavemente en sentadillas, empujes y tracciones dos o tres veces por semana produce mejoras medibles en pocas semanas.',
    ],
    source: 'British Journal of Sports Medicine · Revisión sobre entrenamiento de fuerza y mortalidad (2022)',
    educationalNote:
      'Nota educativa: prioriza técnica limpia y constancia semanal por encima de cargas máximas.',
  },
  {
    id: 'life-2',
    title: 'Luz natural en los primeros 30 minutos: el ancla de tu sueño nocturno',
    readTime: '2 min',
    topic: 'Ritmo circadiano',
    summary:
      'Salir al exterior unos minutos por la mañana sincroniza tu reloj interno, despeja la niebla mental y facilita conciliar un sueño más profundo esa misma noche.',
    body: [
      'Nuestros ojos contienen receptores sensibles a la luz matutina del cielo —incluso en días nublados— que le indican al cerebro cuándo iniciar el conteo para liberar melatonina 14 a 16 horas después.',
      'Basta con tomar tu café o caminar 10 minutos afuera sin gafas oscuras (nunca mirando directo al sol) para notar una energía más estable durante el día.',
    ],
    source: 'Sleep Medicine Reviews · Exposición lumínica circadiana y arquitectura del sueño',
    educationalNote:
      'Nota educativa: si trabajas en interiores, acercarte a una ventana abierta o dar una vuelta breve tras despertar marca la diferencia.',
  },
  {
    id: 'life-3',
    title: 'Caminar 10 minutos después de comer: un hábito simple con enorme retorno',
    readTime: '2 min',
    topic: 'Energía diaria',
    summary:
      'Un paseo ligero inmediatamente después de tu comida principal ayuda a tus músculos a usar la glucosa circulante y reduce la somnolencia de la tarde.',
    body: [
      'No hace falta sudar ni cambiar de ropa. Al caminar a paso suave durante 10 a 15 minutos, los músculos grandes de las piernas captan glucosa de forma eficiente sin exigir tanta insulina.',
      'Además favorece la digestión y sirve como una pausa mental real entre bloques de trabajo.',
    ],
    source: 'Sports Medicine · Meta-análisis sobre caminatas ligeras postprandiales (2022)',
    educationalNote:
      'Nota educativa: incluso una caminata suave dentro de casa o alrededor de la cuadra aporta este beneficio.',
  },
  {
    id: 'life-4',
    title: 'Zona 2: entrenar más suave para resistir más años',
    readTime: '3 min',
    topic: 'Corazón y vitalidad',
    summary:
      'Entrenar siempre al límite desgasta sin necesidad. La mayor parte de tu cardio semanal debería sentirse conversacional y sostenible.',
    body: [
      'En Zona 2 tu cuerpo mejora la cantidad y eficiencia de sus mitocondrias, las centrales energéticas de tus células. Es la base que te permite recuperarte mejor entre días de fuerza.',
      'La prueba práctica es sencilla: debes poder hablar en frases cortas mientras caminas en inclinación, pedaleas o trotas suave.',
    ],
    source: 'Journal of Applied Physiology · Adaptaciones mitocondriales en ejercicio aeróbico moderado',
    educationalNote:
      'Nota educativa: combina 2–3 sesiones de Zona 2 con tus bloques de fuerza para un equilibrio cardiovascular completo.',
  },
];

export const MIND_HABITS: MindHabit[] = [
  {
    id: 'mind-h1',
    title: '10 minutos de luz natural al despertar',
    detail: 'Antes de revisar notificaciones, abre una ventana o sal brevemente al aire libre.',
    moment: 'Mañana',
  },
  {
    id: 'mind-h2',
    title: 'Pausa de respiración consciente con VITA',
    detail: 'Completa al menos 3 ciclos lentos para bajar revoluciones del sistema nervioso.',
    moment: 'Mediodía',
  },
  {
    id: 'mind-h3',
    title: 'Comer sin pantallas una vez al día',
    detail: 'Saborea despacio tu comida principal para mejorar digestión y saciedad.',
    moment: 'Mediodía',
  },
  {
    id: 'mind-h4',
    title: 'Caminata corta de cierre o estiramiento suave',
    detail: 'Señala a tu cuerpo el cambio de modo trabajo a modo descanso.',
    moment: 'Noche',
  },
  {
    id: 'mind-h5',
    title: 'Luz cálida y sin pantallas 45 min antes de dormir',
    detail: 'Prepara un sueño más profundo y un despertar con claridad.',
    moment: 'Noche',
  },
];

export const LAB_MYTHS: LabMyth[] = [
  {
    id: 'myth-1',
    statement: '“Levantar pesas después de los 40 vuelve el cuerpo rígido o lesiona las articulaciones.”',
    verdict: 'Mito',
    shortAnswer: 'Al contrario: la fuerza bien dosificada protege las articulaciones y mejora la movilidad.',
    scienceDetail:
      'El entrenamiento de fuerza con rango completo fortalece tendones, cartílago y densidad ósea. La rigidez suele venir del sedentarismo prolongado, no de entrenar fuerza con técnica controlada.',
    practicalTakeaway:
      'Prioriza control en la bajada, progresión gradual y al menos dos sesiones semanales.',
  },
  {
    id: 'myth-2',
    statement: '“Para ver resultados hay que entrenar todos los días hasta quedar agotado.”',
    verdict: 'Mito',
    shortAnswer: 'El progreso ocurre cuando te recuperas del estímulo, no cuando acumulas fatiga crónica.',
    scienceDetail:
      'Tres o cuatro sesiones bien estructuradas por semana, acompañadas de buen sueño y caminatas diarias, superan en adherencia y resultados a entrenar al límite sin descanso.',
    practicalTakeaway:
      'Termina tus sesiones sintiéndote energizado y capaz de repetir al día siguiente.',
  },
  {
    id: 'myth-3',
    statement: '“Comer carbohidratos en la noche siempre impide descansar o mantenerse en forma.”',
    verdict: 'Con matices',
    shortAnswer: 'Importa la calidad, la porción y la hora respecto al sueño, no prohibir un grupo entero.',
    scienceDetail:
      'Una porción moderada de carbohidratos complejos junto con proteína y vegetales 2–3 horas antes de dormir puede incluso favorecer la relajación nocturna en personas activas.',
    practicalTakeaway:
      'Evita cenas copiosas justo antes de acostarte; elige platos sencillos y reales.',
  },
  {
    id: 'myth-4',
    statement: '“Caminar rápido y subir escaleras sí cuenta como entrenamiento cardiovascular real.”',
    verdict: 'Verdad',
    shortAnswer: 'Es una de las herramientas más efectivas y sostenibles para la salud cardiovascular.',
    scienceDetail:
      'Acumular minutos de caminata vigorosa en Zona 2 y breves tramos de escaleras eleva tu capacidad aeróbica con mínimo riesgo articular.',
    practicalTakeaway:
      'Suma caminatas diarias de 15–30 minutos como base silenciosa de tu semana.',
  },
];

export const LAB_SUPPLEMENTS: LabSupplement[] = [
  {
    id: 'sup-creatina',
    name: 'Creatina',
    role: 'Fuerza muscular y claridad cognitiva',
    evidence: 'Evidencia alta',
    timing: '3–5 g diarios a cualquier hora con agua o comida',
    foodSources: 'Carnes magras y pescados',
    summary:
      'Monohidrato de creatina: el suplemento más estudiado para apoyar fuerza, recuperación muscular y rendimiento mental en adultos activos.',
  },
  {
    id: 'sup-proteina',
    name: 'Proteína',
    role: 'Practicidad para cubrir el aporte diario',
    evidence: 'Evidencia alta',
    timing: '20–30 g tras entrenar o en desayunos ligeros',
    foodSources: 'Huevos, pollo, pescado, legumbres y lácteos fermentados',
    summary:
      'No reemplaza comida real, pero facilita llegar a tu objetivo proteico diario cuando tienes poco tiempo (suero aislado o mezcla vegetal completa).',
  },
  {
    id: 'sup-omega3',
    name: 'Omega-3',
    role: 'Salud cardiovascular y balance inflamatorio',
    evidence: 'Evidencia alta',
    timing: 'Con una comida principal que contenga grasas saludables',
    foodSources: 'Salmón, sardinas, caballa, chía y linaza',
    summary:
      'Ácidos grasos EPA y DHA valiosos especialmente si consumes pescados grasos menos de dos veces por semana.',
  },
  {
    id: 'sup-vitd',
    name: 'Vitamina D',
    role: 'Huesos, inmunidad y función muscular',
    evidence: 'Evidencia alta',
    timing: 'Por la mañana junto a una comida con algo de grasa',
    foodSources: 'Exposición solar moderada, yema de huevo y pescados grasos',
    summary:
      'Frecuentemente baja en quienes pasan la mayor parte del día en interiores; conviene orientarla según análisis de laboratorio.',
  },
  {
    id: 'sup-magnesio',
    name: 'Magnesio',
    role: 'Relajación muscular y calidad de descanso',
    evidence: 'Evidencia moderada-alta',
    timing: 'Por la noche (glicinato o citrato) 1 hora antes de dormir',
    foodSources: 'Semillas de calabaza, espinaca, cacao puro y frijoles negros',
    summary:
      'Participa en cientos de reacciones energéticas y neuromusculares; las formas bisglicinato o citrato suelen ser las mejor toleradas.',
  },
  {
    id: 'sup-b12',
    name: 'Vitamina B12',
    role: 'Energía celular y sistema nervioso',
    evidence: 'Evidencia alta',
    timing: 'Mañana, especialmente relevante en dietas con poca proteína animal',
    foodSources: 'Pescados, huevos, carnes y alimentos fortificados',
    summary:
      'Esencial para la formación de glóbulos rojos y claridad neurológica; su absorción puede disminuir gradualmente a partir de los 50 años.',
  },
];

export const DAILY_CAPSULES = [
  {
    tag: 'Cápsula del día · Fuerza',
    title: 'Dos sesiones de fuerza por semana protegen tu independencia futura',
    body: 'La constancia en movimientos básicos como sentadillas, empujes y tracciones mantiene tus músculos y huesos jóvenes durante décadas.',
    targetModule: 'life' as ModuleId,
  },
  {
    tag: 'Cápsula del día · Nutrición',
    title: 'Tu plato no necesita matemáticas complicadas',
    body: 'Prioriza proteína visible, abundantes colores vegetales y grasas naturales en cada comida; la saciedad hará el resto.',
    targetModule: 'lab' as ModuleId,
  },
];

export function getTodayKey(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function getCurrentWeekDays(): {
  key: string;
  short: string;
  dayNum: string;
  isToday: boolean;
}[] {
  const shortLabels = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];
  const today = new Date();
  const todayKey = getTodayKey();
  const day = today.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(today);
  monday.setDate(today.getDate() + diffToMonday);

  return Array.from({ length: 7 }, (_, idx) => {
    const cur = new Date(monday);
    cur.setDate(monday.getDate() + idx);
    const yyyy = cur.getFullYear();
    const mm = String(cur.getMonth() + 1).padStart(2, '0');
    const dd = String(cur.getDate()).padStart(2, '0');
    const key = `${yyyy}-${mm}-${dd}`;
    return {
      key,
      short: shortLabels[cur.getDay()],
      dayNum: String(cur.getDate()),
      isToday: key === todayKey,
    };
  });
}
