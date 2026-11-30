import {
  ExerciseItem,
  FoodLogEntry,
  MealCategory,
  MuscleGroupId,
  UserPreferences,
  WorkoutFeedback,
  WorkoutRoutine,
} from '../types/infinity';
import { WORKOUT_ROUTINES } from './content';

export const MUSCLE_GROUP_META: Record<
  MuscleGroupId,
  { label: string; region: string; side: 'front' | 'back' | 'both' }
> = {
  pecho: { label: 'Pecho', region: 'Tren superior frontal', side: 'front' },
  espalda: { label: 'Espalda', region: 'Tren superior posterior', side: 'back' },
  hombros: { label: 'Hombros', region: 'Estabilidad escapular', side: 'both' },
  brazos: { label: 'Brazos', region: 'Empuje y tracción', side: 'both' },
  core: { label: 'Core', region: 'Zona media y postura', side: 'front' },
  gluteos: { label: 'Glúteos', region: 'Cadera y potencia', side: 'back' },
  piernas: { label: 'Piernas', region: 'Cuádriceps e isquios', side: 'both' },
  gemelos: { label: 'Gemelos', region: 'Tobillo e impulso', side: 'back' },
};

export const EXERCISE_LIBRARY: ExerciseItem[] = [
  {
    id: 'ex-sentadilla-goblet',
    name: 'Sentadilla goblet controlada',
    category: 'Fuerza',
    place: 'Ambos',
    equipment: 'Mancuerna o pesa rusa',
    level: 'Principiante',
    targetMuscles: ['piernas', 'gluteos', 'core'],
    primaryMuscleLabel: 'Piernas · Glúteos · Core',
    imagePath: '/src/assets/images/pillar_fuerza_preview_1796002809371.jpg',
    videoTitle: 'Técnica segura de sentadilla goblet para adultos 40+',
    instructions: [
      'Sostén una mancuerna o pesa rusa pegada al pecho con los codos apuntando hacia abajo.',
      'Separa los pies al ancho de hombros con las puntas ligeramente hacia afuera.',
      'Desciende en 3 segundos llevando la cadera atrás y manteniendo el pecho abierto.',
      'Empuja firmemente desde toda la planta del pie para volver a extender.',
    ],
    safetyPrecautions: [
      'Evita que las rodillas colapsen hacia adentro al subir.',
      'Ajusta la profundidad hasta donde tu columna lumbar permanezca neutra y sin molestia.',
    ],
    warmupTip: 'Realiza 8 sentadillas lentas sin peso y rotaciones suaves de cadera.',
    recoveryTip: 'Camina 2 minutos suave y estira cuádriceps sin rebotes.',
    replacements: ['ex-zancada-asistida', 'ex-puente-gluteo'],
    defaultSets: 3,
    defaultReps: 10,
    defaultWeightKg: 10,
    defaultRestSec: 75,
  },
  {
    id: 'ex-peso-muerto-rumano',
    name: 'Bisagra de cadera / Peso muerto rumano',
    category: 'Fuerza',
    place: 'Ambos',
    equipment: 'Mancuernas o pesa rusa',
    level: 'Intermedio',
    targetMuscles: ['gluteos', 'piernas', 'espalda'],
    primaryMuscleLabel: 'Glúteos · Isquios · Espalda',
    imagePath: '/src/assets/images/bg_home_training_40plus_1796003331495.jpg',
    videoTitle: 'Cómo dominar la bisagra de cadera protegiendo tu zona lumbar',
    instructions: [
      'Colócate de pie con mancuernas frente a los muslos y rodillas suavemente destrabadas.',
      'Empuja la cadera hacia atrás como si cerraras una puerta, deslizando el peso cerca de las piernas.',
      'Detente cuando sientas tensión cómoda en la parte posterior de los muslos sin encorvar la espalda.',
      'Contrae glúteos para volver a la vertical con control.',
    ],
    safetyPrecautions: [
      'Mantén el cuello alineado con la columna mirando ligeramente al frente-abajo.',
      'Si percibes tirantez lumbar, reduce el recorrido o baja la carga.',
    ],
    warmupTip: 'Practica 10 bisagras sin carga con manos sobre las caderas.',
    recoveryTip: 'Respiración diafragmática recostado con piernas flexionadas 2 minutos.',
    replacements: ['ex-puente-gluteo', 'ex-sentadilla-goblet'],
    defaultSets: 3,
    defaultReps: 10,
    defaultWeightKg: 12,
    defaultRestSec: 90,
  },
  {
    id: 'ex-flexiones-inclinadas',
    name: 'Flexiones inclinadas o en suelo',
    category: 'Fuerza',
    place: 'Casa',
    equipment: 'Sin equipo o banco',
    level: 'Principiante',
    targetMuscles: ['pecho', 'hombros', 'brazos', 'core'],
    primaryMuscleLabel: 'Pecho · Hombros · Brazos',
    imagePath: '/src/assets/images/bg_home_training_40plus_1796003331495.jpg',
    videoTitle: 'Progresiones de flexiones para cuidar hombros y muñecas',
    instructions: [
      'Apoya las manos sobre una superficie firme elevada (banco o mesa estable) o en colchoneta.',
      'Alinea cabeza, torso y cadera activando abdomen y glúteos.',
      'Desciende el pecho controladamente manteniendo los codos a unos 45° respecto al torso.',
      'Empuja con firmeza exhalando al subir.',
    ],
    safetyPrecautions: [
      'No dejes que la cadera se hunda hacia el suelo.',
      'Si sientes molestia en muñecas, usa mancuernas hexagonales como agarre neutro.',
    ],
    warmupTip: 'Círculos escapulares y 10 flexiones suaves contra pared.',
    recoveryTip: 'Apertura suave de pecho en marco de puerta durante 30 segundos por lado.',
    replacements: ['ex-press-inclinado', 'ex-plancha-frontal'],
    defaultSets: 3,
    defaultReps: 10,
    defaultWeightKg: 0,
    defaultRestSec: 60,
  },
  {
    id: 'ex-remo-polea-mancuerna',
    name: 'Remo controlado (mancuerna o polea)',
    category: 'Fuerza',
    place: 'Ambos',
    equipment: 'Mancuerna, banda o polea',
    level: 'Principiante',
    targetMuscles: ['espalda', 'brazos', 'hombros'],
    primaryMuscleLabel: 'Espalda · Brazos · Postura',
    imagePath: '/src/assets/images/bg_gym_training_40plus_1796003330602.jpg',
    videoTitle: 'Remo para fortalecer espalda alta y mejorar postura diaria',
    instructions: [
      'Estabiliza el torso apoyando una mano en banco o sentado erguido frente a polea.',
      'Lleva el codo hacia la cadera juntando suavemente el omóplato hacia la columna.',
      'Haz una pausa breve de 1 segundo en la contracción.',
      'Extiende el brazo lentamente sin encoger el hombro hacia la oreja.',
    ],
    safetyPrecautions: [
      'Evita tirones bruscos con la zona lumbar; prioriza control.',
      'Mantén el cuello largo y relajado durante toda la serie.',
    ],
    warmupTip: 'Retracciones escapulares suaves con banda elástica ligera.',
    recoveryTip: 'Estiramiento dorsal suave apoyando manos en respaldo estable.',
    replacements: ['ex-farmer-carry', 'ex-movilidad-toracica'],
    defaultSets: 3,
    defaultReps: 12,
    defaultWeightKg: 10,
    defaultRestSec: 75,
  },
  {
    id: 'ex-press-inclinado',
    name: 'Press inclinado con mancuernas',
    category: 'Fuerza',
    place: 'Gimnasio',
    equipment: 'Mancuernas y banco inclinado',
    level: 'Intermedio',
    targetMuscles: ['pecho', 'hombros', 'brazos'],
    primaryMuscleLabel: 'Pecho · Hombros · Tríceps',
    imagePath: '/src/assets/images/bg_gym_training_40plus_1796003330602.jpg',
    videoTitle: 'Press inclinado seguro para articulación del hombro',
    instructions: [
      'Ajusta el banco a 30° y apoya pies firmes en el suelo.',
      'Sostén las mancuernas con agarre ligeramente neutro a los lados del pecho.',
      'Empuja hacia arriba siguiendo una línea estable sin chocar las pesas.',
      'Baja en 3 segundos manteniendo escápulas apoyadas en el banco.',
    ],
    safetyPrecautions: [
      'No abras los codos a 90°; mantenlos cómodamente a 45°.',
      'Usa una carga que puedas controlar desde la primera hasta la última repetición.',
    ],
    warmupTip: 'Rotaciones externas suaves de hombro con mancuerna liviana o banda.',
    recoveryTip: 'Movilidad circular lenta de hombros al concluir.',
    replacements: ['ex-flexiones-inclinadas', 'ex-remo-polea-mancuerna'],
    defaultSets: 3,
    defaultReps: 10,
    defaultWeightKg: 12,
    defaultRestSec: 90,
  },
  {
    id: 'ex-farmer-carry',
    name: 'Transporte del granjero (Farmer Carry)',
    category: 'Fuerza',
    place: 'Ambos',
    equipment: 'Mancuernas o pesas rusas',
    level: 'Principiante',
    targetMuscles: ['core', 'hombros', 'brazos', 'gemelos'],
    primaryMuscleLabel: 'Agarre · Core · Hombros',
    imagePath: '/src/assets/images/bg_gym_training_40plus_1796003330602.jpg',
    videoTitle: 'Fuerza de agarre y estabilidad postural caminando con carga',
    instructions: [
      'Sujeta una mancuerna firme en cada mano con postura alta y mirada al frente.',
      'Camina a paso controlado durante 30 a 40 segundos evitando inclinarte de lado.',
      'Respira de forma continua por la nariz manteniendo costillas alineadas.',
    ],
    safetyPrecautions: [
      'Levanta las pesas desde el suelo doblando rodillas y cadera, nunca encorvado.',
      'Detente si el agarre comienza a fallar antes de perder postura.',
    ],
    warmupTip: 'Abre y cierra manos suavemente y activa escápulas hacia abajo.',
    recoveryTip: 'Sacude suavemente antebrazos y estira flexores de muñeca.',
    replacements: ['ex-plancha-frontal', 'ex-remo-polea-mancuerna'],
    defaultSets: 3,
    defaultReps: 1,
    defaultWeightKg: 14,
    defaultRestSec: 60,
  },
  {
    id: 'ex-plancha-frontal',
    name: 'Plancha frontal con respiración lenta',
    category: 'Equilibrio',
    place: 'Ambos',
    equipment: 'Colchoneta',
    level: 'Principiante',
    targetMuscles: ['core', 'hombros', 'gluteos'],
    primaryMuscleLabel: 'Core · Estabilidad lumbar',
    imagePath: '/src/assets/images/pillar_longevidad_preview_1796002810207.jpg',
    videoTitle: 'Cómo activar el core profundo en plancha sin dolor lumbar',
    instructions: [
      'Apoya antebrazos debajo de los hombros y extiende las piernas (o apoya rodillas para versión suave).',
      'Empuja suavemente el suelo con los codos y contrae glúteos.',
      'Sostén entre 25 y 45 segundos exhalando largo por boca o nariz.',
    ],
    safetyPrecautions: [
      'Finaliza la serie en cuanto notes fatiga en la espalda baja.',
      'Evita contener la respiración.',
    ],
    warmupTip: '3 ciclos de respiración abdominal profunda en cuatro apoyos.',
    recoveryTip: 'Postura del niño en colchoneta durante 30 segundos.',
    replacements: ['ex-farmer-carry', 'ex-puente-gluteo'],
    defaultSets: 3,
    defaultReps: 1,
    defaultWeightKg: 0,
    defaultRestSec: 45,
  },
  {
    id: 'ex-puente-gluteo',
    name: 'Puente de glúteo con pausa',
    category: 'Fuerza',
    place: 'Casa',
    equipment: 'Colchoneta (opcional mancuerna)',
    level: 'Principiante',
    targetMuscles: ['gluteos', 'piernas', 'core'],
    primaryMuscleLabel: 'Glúteos · Cadera · Core',
    imagePath: '/src/assets/images/pillar_fuerza_preview_1796002809371.jpg',
    videoTitle: 'Activación segura de glúteos para proteger rodillas y espalda',
    instructions: [
      'Recuéstate boca arriba con rodillas flexionadas y pies firmes al ancho de cadera.',
      'Empuja desde los talones elevando la pelvis hasta formar una línea recta.',
      'Sostén 2 segundos arriba sin hiperextender la espalda baja y desciende lento.',
    ],
    safetyPrecautions: [
      'Evita empujar con el cuello; mantén los hombros relajados sobre la colchoneta.',
    ],
    warmupTip: 'Basculaciones pélvicas suaves sobre la colchoneta.',
    recoveryTip: 'Lleva suavemente una rodilla al pecho por lado durante 20 segundos.',
    replacements: ['ex-peso-muerto-rumano', 'ex-sentadilla-goblet'],
    defaultSets: 3,
    defaultReps: 12,
    defaultWeightKg: 0,
    defaultRestSec: 60,
  },
  {
    id: 'ex-zancada-asistida',
    name: 'Zancada atrás controlada',
    category: 'Equilibrio',
    place: 'Ambos',
    equipment: 'Sin equipo o mancuernas',
    level: 'Intermedio',
    targetMuscles: ['piernas', 'gluteos', 'gemelos'],
    primaryMuscleLabel: 'Piernas · Equilibrio · Glúteos',
    imagePath: '/src/assets/images/bg_running_40plus_1796003332768.jpg',
    videoTitle: 'Zancada hacia atrás amigable con las rodillas',
    instructions: [
      'Da un paso largo hacia atrás manteniendo el torso ligeramente inclinado hacia adelante.',
      'Flexiona ambas rodillas suavemente controlando el descenso.',
      'Impúlsate con la pierna delantera para volver al inicio.',
    ],
    safetyPrecautions: [
      'Puedes apoyar una mano en silla o pared para mejorar estabilidad al aprender el movimiento.',
    ],
    warmupTip: 'Movilidad de tobillos y 6 pasos cortos por pierna.',
    recoveryTip: 'Estiramiento suave de flexores de cadera.',
    replacements: ['ex-sentadilla-goblet', 'ex-puente-gluteo'],
    defaultSets: 3,
    defaultReps: 8,
    defaultWeightKg: 6,
    defaultRestSec: 75,
  },
  {
    id: 'ex-movilidad-toracica',
    name: 'Apertura torácica y rotación 90/90',
    category: 'Movilidad',
    place: 'Ambos',
    equipment: 'Colchoneta',
    level: 'Principiante',
    targetMuscles: ['espalda', 'hombros', 'gluteos'],
    primaryMuscleLabel: 'Espalda alta · Cadera · Hombros',
    imagePath: '/src/assets/images/pillar_longevidad_preview_1796002810207.jpg',
    videoTitle: 'Secuencia de movilidad torácica para aliviar rigidez',
    instructions: [
      'Recuéstate de lado con rodillas flexionadas a 90° y brazos extendidos al frente.',
      'Abre el brazo superior dibujando un arco lento mientras exhalas y sigues la mano con la mirada.',
      'Realiza 6 repeticiones pausadas por lado.',
    ],
    safetyPrecautions: [
      'Mantén las rodillas juntas en contacto con el suelo o sobre un cojín.',
      'Muévete dentro de un rango cómodo sin forzar.',
    ],
    warmupTip: 'Tres respiraciones nasales profundas antes de iniciar.',
    recoveryTip: 'Descansa 30 segundos boca arriba sintiendo el apoyo de los hombros.',
    replacements: ['ex-plancha-frontal', 'ex-caminata-zona2'],
    defaultSets: 2,
    defaultReps: 6,
    defaultWeightKg: 0,
    defaultRestSec: 30,
  },
  {
    id: 'ex-caminata-zona2',
    name: 'Bloque aeróbico Zona 2 (marcha o inclinación)',
    category: 'Cardio',
    place: 'Ambos',
    equipment: 'Sin equipo o cinta',
    level: 'Principiante',
    targetMuscles: ['piernas', 'gemelos', 'gluteos'],
    primaryMuscleLabel: 'Corazón · Piernas · Gemelos',
    imagePath: '/src/assets/images/bg_running_40plus_1796003332768.jpg',
    videoTitle: 'Cómo encontrar tu ritmo ideal de Zona 2 sin fatiga excesiva',
    instructions: [
      'Mantén una caminata vigorosa al aire libre, en casa o en cinta con 4–8 % de inclinación.',
      'Conserva una respiración nasal constante que te permita hablar en frases cortas.',
      'Sostén el ritmo entre 15 y 30 minutos de forma continua.',
    ],
    safetyPrecautions: [
      'Usa calzado cómodo y evita sujetarte con fuerza de las barandas en la cinta.',
    ],
    warmupTip: 'Inicia los primeros 3 minutos a paso suave.',
    recoveryTip: 'Reduce la velocidad gradualmente durante 3 minutos al terminar.',
    replacements: ['ex-movilidad-toracica', 'ex-zancada-asistida'],
    defaultSets: 1,
    defaultReps: 1,
    defaultWeightKg: 0,
    defaultRestSec: 45,
  },
];

export const ROUTINE_EXERCISE_MAP: Record<string, string[]> = {
  'move-home-fuerza-1': [
    'ex-sentadilla-goblet',
    'ex-flexiones-inclinadas',
    'ex-peso-muerto-rumano',
    'ex-plancha-frontal',
  ],
  'move-home-movilidad-1': ['ex-movilidad-toracica', 'ex-puente-gluteo'],
  'move-home-cardio-1': ['ex-caminata-zona2', 'ex-zancada-asistida'],
  'move-home-equilibrio-1': ['ex-zancada-asistida', 'ex-plancha-frontal', 'ex-puente-gluteo'],
  'move-gym-fuerza-1': [
    'ex-sentadilla-goblet',
    'ex-remo-polea-mancuerna',
    'ex-press-inclinado',
    'ex-farmer-carry',
  ],
  'move-gym-cardio-1': ['ex-caminata-zona2'],
  'move-gym-movilidad-1': ['ex-movilidad-toracica', 'ex-remo-polea-mancuerna'],
  'move-gym-equilibrio-1': ['ex-zancada-asistida', 'ex-plancha-frontal', 'ex-farmer-carry'],
};

export function getExercisesForRoutine(routine: WorkoutRoutine): ExerciseItem[] {
  const ids = routine.exerciseIds ?? ROUTINE_EXERCISE_MAP[routine.id] ?? ['ex-sentadilla-goblet'];
  return ids
    .map((id) => EXERCISE_LIBRARY.find((ex) => ex.id === id))
    .filter((ex): ex is ExerciseItem => Boolean(ex));
}

export interface SmartProgressAdvice {
  label: string;
  tone: 'positive' | 'steady' | 'caution' | 'safety';
  recommendation: string;
  allowIntensityIncrease: boolean;
}

/**
 * Infinity Smart Progress: Conservative, transparent progression rules.
 * NEVER recommends increasing intensity when pain or inadequate recovery is reported.
 */
export function evaluateSmartProgress(
  feedback: WorkoutFeedback,
  adequateRecovery: boolean
): SmartProgressAdvice {
  if (feedback === 'dolor') {
    return {
      label: 'Prioridad de cuidado',
      tone: 'safety',
      allowIntensityIncrease: false,
      recommendation:
        'No aumentes la intensidad ni la carga. Reduce el volumen, prueba un ejercicio de reemplazo sin molestia y prioriza movilidad suave o descanso antes de repetir este patrón.',
    };
  }

  if (!adequateRecovery) {
    return {
      label: 'Recuperación primero',
      tone: 'caution',
      allowIntensityIncrease: false,
      recommendation:
        'Al reportar descanso insuficiente, mantenemos la intensidad estable o ligeramente más suave. Prioriza sueño e hidratación hoy antes de pensar en progresar cargas.',
    };
  }

  if (feedback === 'muy_dificil') {
    return {
      label: 'Ajuste conservador',
      tone: 'caution',
      allowIntensityIncrease: false,
      recommendation:
        'Mantén o reduce un 5–10 % la carga en tu próxima sesión y suma 15–30 segundos de descanso entre series para sostener técnica limpia.',
    };
  }

  if (feedback === 'facil') {
    return {
      label: 'Progresión gradual sugerida',
      tone: 'positive',
      allowIntensityIncrease: true,
      recommendation:
        'Excelente control. En tu próxima sesión puedes añadir 1–2 repeticiones por serie o incrementar ligeramente el peso (2,5–5 %) sin sacrificar postura.',
    };
  }

  return {
    label: 'Estímulo adecuado',
    tone: 'steady',
    allowIntensityIncrease: false,
    recommendation:
      'Zona ideal de trabajo. Conserva esta misma carga y rango de repeticiones en la siguiente sesión para consolidar fuerza de forma sostenible.',
  };
}

export interface WeeklyPlanSlot {
  dayName: string;
  shortDay: string;
  title: string;
  type: 'entreno' | 'recuperacion';
  routine?: WorkoutRoutine;
  note: string;
}

export function buildPersonalizedWeeklyPlan(prefs: UserPreferences): WeeklyPlanSlot[] {
  const effectivePlace: 'Casa' | 'Gimnasio' = prefs.place === 'Gimnasio' ? 'Gimnasio' : 'Casa';
  const placeRoutines = WORKOUT_ROUTINES.filter((r) => r.place === effectivePlace);
  const strength = placeRoutines.find((r) => r.category === 'Fuerza') ?? placeRoutines[0];
  const mobility = placeRoutines.find((r) => r.category === 'Movilidad') ?? placeRoutines[0];
  const cardio = placeRoutines.find((r) => r.category === 'Cardio') ?? placeRoutines[0];
  const balance = placeRoutines.find((r) => r.category === 'Equilibrio') ?? placeRoutines[0];

  const isMobilityGoal = prefs.goal.toLowerCase().includes('movilidad');
  const isEnergyGoal =
    prefs.goal.toLowerCase().includes('energía') || prefs.goal.toLowerCase().includes('dormir');

  return [
    {
      dayName: 'Lunes',
      shortDay: 'L',
      title: isMobilityGoal ? mobility.title : strength.title,
      type: 'entreno',
      routine: isMobilityGoal ? mobility : strength,
      note: `Adaptado a ${prefs.level.toLowerCase()} · ${prefs.durationMin} min objetivo`,
    },
    {
      dayName: 'Martes',
      shortDay: 'M',
      title: cardio.title,
      type: 'entreno',
      routine: cardio,
      note: 'Base cardiovascular amable en Zona 2',
    },
    {
      dayName: 'Miércoles',
      shortDay: 'X',
      title: 'Recuperación activa y caminata',
      type: 'recuperacion',
      routine: mobility,
      note: '10–15 min de movilidad suave o paseo sin impacto',
    },
    {
      dayName: 'Jueves',
      shortDay: 'J',
      title: strength.title,
      type: 'entreno',
      routine: strength,
      note: 'Consolidación de fuerza y postura',
    },
    {
      dayName: 'Viernes',
      shortDay: 'V',
      title: isEnergyGoal ? mobility.title : balance.title,
      type: 'entreno',
      routine: isEnergyGoal ? mobility : balance,
      note: 'Control articular, core y equilibrio',
    },
    {
      dayName: 'Sábado',
      shortDay: 'S',
      title: cardio.title,
      type: 'entreno',
      routine: cardio,
      note: 'Movimiento recreativo o caminata larga',
    },
    {
      dayName: 'Domingo',
      shortDay: 'D',
      title: 'Descanso y recarga',
      type: 'recuperacion',
      note: 'Respiración con VITA y preparación serena para la semana',
    },
  ];
}

export const SIMPLE_NUTRITION_HABITS = [
  {
    id: 'nut-h1',
    title: 'Proteína visible en mi primera comida',
    detail: 'Huevos, yogurt griego, pescado, pollo o legumbres combinadas.',
  },
  {
    id: 'nut-h2',
    title: 'Al menos medio plato con vegetales o fruta fresca',
    detail: 'Colores naturales y fibra para saciedad real.',
  },
  {
    id: 'nut-h3',
    title: 'Grasas naturales de calidad',
    detail: 'Aguacate, aceite de oliva extra virgen, nueces o semillas.',
  },
  {
    id: 'nut-h4',
    title: 'Cena ligera 2–3 horas antes de descansar',
    detail: 'Favorece digestión tranquila y sueño profundo.',
  },
];

export const QUICK_FOOD_PRESETS: Omit<FoodLogEntry, 'id' | 'dateKey'>[] = [
  {
    name: 'Gallo pinto equilibrado + 2 huevos + aguacate',
    mealType: 'Desayunos',
    calories: 490,
    proteinG: 24,
    carbsG: 44,
    fatG: 22,
  },
  {
    name: 'Bowl de pollo a las hierbas, frijoles negros y maduro',
    mealType: 'Almuerzos',
    calories: 560,
    proteinG: 42,
    carbsG: 52,
    fatG: 18,
  },
  {
    name: 'Salmón sellado con hojas verdes y aguacate',
    mealType: 'Cenas',
    calories: 510,
    proteinG: 36,
    carbsG: 18,
    fatG: 31,
  },
  {
    name: 'Yogurt griego natural con papaya y nueces',
    mealType: 'Snacks',
    calories: 280,
    proteinG: 18,
    carbsG: 26,
    fatG: 12,
  },
];
