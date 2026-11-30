import { AgeStage, ExerciseItem, WorkoutRoutine } from '../types/infinity';

export interface StagePhoto {
  src: string;
  alt: string;
}

export interface StageMediaSet {
  stageLabel: string;
  atmospheric: [StagePhoto, StagePhoto, StagePhoto]; // [home, gym, outdoor]
  covers: {
    homeFuerza: string;
    homeMovilidad: string;
    homeCardio: string;
    homeEquilibrio: string;
    gymFuerza: string;
    gymCardio: string;
    gymMovilidad: string;
    gymEquilibrio: string;
    lifeBanner: string;
    lifeBannerAlt: string;
  };
}

// Local high-fidelity editorial photographs in /src/assets/images/
const IMG = {
  // 18–29
  s18HomeGym: '/src/assets/images/stage_18_29_home_gym_1796006395626.jpg',
  s18Running: '/src/assets/images/stage_18_29_running_1796006396393.jpg',
  // 30–39
  s30Home: '/src/assets/images/pillar_fuerza_preview_1796002809371.jpg',
  s30Gym: '/src/assets/images/stage_30_39_gym_1796006396510.jpg',
  // 40–49
  s40Home: '/src/assets/images/bg_home_training_40plus_1796003331495.jpg',
  s40Gym: '/src/assets/images/bg_gym_training_40plus_1796003330602.jpg',
  s40Outdoor: '/src/assets/images/bg_running_40plus_1796003332768.jpg',
  // 50–59
  s50Strength: '/src/assets/images/stage_50_59_strength_1796006399491.jpg',
  s50Mobility: '/src/assets/images/pillar_longevidad_preview_1796002810207.jpg',
  // 60+
  s60Home: '/src/assets/images/stage_60_plus_home_1796006399563.jpg',
  s60Outdoor: '/src/assets/images/stage_60_plus_outdoor_1796006400003.jpg',
} as const;

/**
 * Diverse multi-stage rotation used on Bienvenida before the user selects an age stage.
 */
export const DIVERSE_ATMOSPHERIC_IMAGES: StagePhoto[] = [
  {
    src: IMG.s18HomeGym,
    alt: 'Adulto joven entrenando fuerza controlada en estudio luminoso',
  },
  {
    src: IMG.s40Gym,
    alt: 'Adulta de 40+ entrenando con mancuernas en gimnasio',
  },
  {
    src: IMG.s60Outdoor,
    alt: 'Adulto mayor de 60+ caminando con vitalidad al amanecer',
  },
  {
    src: IMG.s30Gym,
    alt: 'Adulto de 30+ practicando fuerza de hombros en gimnasio',
  },
  {
    src: IMG.s50Strength,
    alt: 'Adulto de 50+ realizando sentadilla goblet con pesa rusa',
  },
];

export const STAGE_MEDIA_MAP: Record<Exclude<AgeStage, null>, StageMediaSet> = {
  '18-29': {
    stageLabel: 'Etapa 18–29 años',
    atmospheric: [
      {
        src: IMG.s18HomeGym,
        alt: 'Adulto joven entrenando fuerza funcional en casa',
      },
      {
        src: IMG.s30Gym,
        alt: 'Entrenamiento de fuerza con mancuernas en gimnasio moderno',
      },
      {
        src: IMG.s18Running,
        alt: 'Adulta joven corriendo por sendero arbolado al amanecer',
      },
    ],
    covers: {
      homeFuerza: IMG.s18HomeGym,
      homeMovilidad: IMG.s18HomeGym,
      homeCardio: IMG.s18Running,
      homeEquilibrio: IMG.s18Running,
      gymFuerza: IMG.s30Gym,
      gymCardio: IMG.s18Running,
      gymMovilidad: IMG.s18HomeGym,
      gymEquilibrio: IMG.s30Gym,
      lifeBanner: IMG.s18Running,
      lifeBannerAlt: 'Vitalidad y hábitos de longevidad temprana en movimiento al aire libre',
    },
  },
  '30-39': {
    stageLabel: 'Etapa 30–39 años',
    atmospheric: [
      {
        src: IMG.s30Home,
        alt: 'Adulto de 30+ entrenando fuerza funcional con pesa rusa en casa',
      },
      {
        src: IMG.s30Gym,
        alt: 'Adulta de 30+ entrenando fuerza con mancuernas en gimnasio',
      },
      {
        src: IMG.s18Running,
        alt: 'Carrera matutina en parque arbolado',
      },
    ],
    covers: {
      homeFuerza: IMG.s30Home,
      homeMovilidad: IMG.s30Home,
      homeCardio: IMG.s18Running,
      homeEquilibrio: IMG.s30Home,
      gymFuerza: IMG.s30Gym,
      gymCardio: IMG.s18Running,
      gymMovilidad: IMG.s30Home,
      gymEquilibrio: IMG.s30Gym,
      lifeBanner: IMG.s30Home,
      lifeBannerAlt: 'Fuerza funcional y balance energético para la etapa 30–39',
    },
  },
  '40-49': {
    stageLabel: 'Etapa 40–49 años',
    atmospheric: [
      {
        src: IMG.s40Home,
        alt: 'Adulto de 40+ practicando fuerza funcional con pesa rusa en casa',
      },
      {
        src: IMG.s40Gym,
        alt: 'Adulta de 40+ entrenando con mancuernas en gimnasio',
      },
      {
        src: IMG.s40Outdoor,
        alt: 'Corredor de 40+ avanzando por sendero arbolado al amanecer',
      },
    ],
    covers: {
      homeFuerza: IMG.s40Home,
      homeMovilidad: IMG.s50Mobility,
      homeCardio: IMG.s40Outdoor,
      homeEquilibrio: IMG.s40Home,
      gymFuerza: IMG.s40Gym,
      gymCardio: IMG.s40Outdoor,
      gymMovilidad: IMG.s50Mobility,
      gymEquilibrio: IMG.s40Gym,
      lifeBanner: IMG.s40Outdoor,
      lifeBannerAlt: 'Longevidad activa y resistencia aeróbica en la etapa 40–49',
    },
  },
  '50-59': {
    stageLabel: 'Etapa 50–59 años',
    atmospheric: [
      {
        src: IMG.s50Strength,
        alt: 'Adulto de 50+ realizando sentadilla goblet controlada',
      },
      {
        src: IMG.s40Gym,
        alt: 'Entrenamiento de fuerza controlada con mancuernas en gimnasio',
      },
      {
        src: IMG.s40Outdoor,
        alt: 'Movimiento aeróbico al aire libre en sendero natural',
      },
    ],
    covers: {
      homeFuerza: IMG.s50Strength,
      homeMovilidad: IMG.s50Mobility,
      homeCardio: IMG.s40Outdoor,
      homeEquilibrio: IMG.s50Mobility,
      gymFuerza: IMG.s50Strength,
      gymCardio: IMG.s40Outdoor,
      gymMovilidad: IMG.s50Mobility,
      gymEquilibrio: IMG.s40Gym,
      lifeBanner: IMG.s50Mobility,
      lifeBannerAlt: 'Movilidad consciente, respiración y fuerza serena en la etapa 50–59',
    },
  },
  '60+': {
    stageLabel: 'Etapa 60+ años',
    atmospheric: [
      {
        src: IMG.s60Home,
        alt: 'Adulta mayor de 60+ entrenando fuerza suave con mancuernas en casa',
      },
      {
        src: IMG.s50Strength,
        alt: 'Fuerza funcional y estabilidad de piernas en estudio',
      },
      {
        src: IMG.s60Outdoor,
        alt: 'Adulta mayor de 60+ caminando activamente entre árboles al amanecer',
      },
    ],
    covers: {
      homeFuerza: IMG.s60Home,
      homeMovilidad: IMG.s50Mobility,
      homeCardio: IMG.s60Outdoor,
      homeEquilibrio: IMG.s60Home,
      gymFuerza: IMG.s50Strength,
      gymCardio: IMG.s60Outdoor,
      gymMovilidad: IMG.s50Mobility,
      gymEquilibrio: IMG.s60Home,
      lifeBanner: IMG.s60Outdoor,
      lifeBannerAlt: 'Vitalidad plena, equilibrio y caminatas activas en la etapa 60+',
    },
  },
};

export function getAtmosphericImagesForStage(stage: AgeStage): StagePhoto[] {
  if (!stage) return DIVERSE_ATMOSPHERIC_IMAGES;
  return STAGE_MEDIA_MAP[stage].atmospheric;
}

export function getStageMedia(stage: AgeStage): StageMediaSet {
  return STAGE_MEDIA_MAP[stage ?? '40-49'];
}

export function getRoutineImageForStage(routine: WorkoutRoutine, stage: AgeStage): string {
  const { covers } = getStageMedia(stage);
  if (routine.place === 'Casa') {
    if (routine.category === 'Movilidad') return covers.homeMovilidad;
    if (routine.category === 'Cardio') return covers.homeCardio;
    if (routine.category === 'Equilibrio') return covers.homeEquilibrio;
    return covers.homeFuerza;
  }

  if (routine.category === 'Movilidad') return covers.gymMovilidad;
  if (routine.category === 'Cardio') return covers.gymCardio;
  if (routine.category === 'Equilibrio') return covers.gymEquilibrio;
  return covers.gymFuerza;
}

export function getExerciseImageForStage(exercise: ExerciseItem, stage: AgeStage): string {
  const { covers } = getStageMedia(stage);
  if (exercise.category === 'Cardio') return covers.homeCardio;
  if (exercise.category === 'Movilidad') return covers.homeMovilidad;
  if (exercise.category === 'Equilibrio') return covers.homeEquilibrio;
  if (exercise.place === 'Gimnasio') return covers.gymFuerza;
  return covers.homeFuerza;
}
