export type WelcomePillar = 'movimiento' | 'nutricion' | 'longevidad';

export type AgeStage = '18-29' | '30-39' | '40-49' | '50-59' | '60+' | null;

export type TrainingPlace = 'Casa' | 'Gimnasio' | 'Aire libre';

export type ExperienceLevel = 'Principiante' | 'Intermedio' | 'Avanzado';

export type AppView = 'welcome' | 'stage' | 'personalize' | 'app';

export type BottomNavTab = 'inicio' | 'explorar' | 'aprender' | 'progreso';

export type ExploreModule = 'move' | 'fuel' | 'mind';

export type LearnModule = 'life' | 'lab';

export type ModuleId = 'move' | 'fuel' | 'life' | 'mind' | 'lab';

export type FuelMode = 'simple' | 'avanzado';

export type MuscleGroupId =
  | 'pecho'
  | 'espalda'
  | 'hombros'
  | 'brazos'
  | 'core'
  | 'gluteos'
  | 'piernas'
  | 'gemelos';

export type WorkoutFeedback = 'facil' | 'adecuado' | 'muy_dificil' | 'dolor';

export interface UserPreferences {
  name: string;
  email: string;
  isRegistered: boolean;
  stage: AgeStage;
  goal: string;
  level: ExperienceLevel;
  durationMin: number;
  place: TrainingPlace;
  equipment: string[];
  onboarded: boolean;
  fuelMode?: FuelMode;
  reducedMotion?: boolean;
  showAdvancedMetrics?: boolean;
}

export type MoveCategory = 'Todos' | 'Fuerza' | 'Movilidad' | 'Cardio' | 'Equilibrio';

export interface ExerciseItem {
  id: string;
  name: string;
  category: Exclude<MoveCategory, 'Todos'>;
  place: 'Casa' | 'Gimnasio' | 'Ambos';
  equipment: string;
  level: ExperienceLevel;
  targetMuscles: MuscleGroupId[];
  primaryMuscleLabel: string;
  imagePath: string;
  videoTitle: string;
  instructions: string[];
  safetyPrecautions: string[];
  warmupTip: string;
  recoveryTip: string;
  replacements: string[];
  defaultSets: number;
  defaultReps: number;
  defaultWeightKg: number;
  defaultRestSec: number;
}

export interface WorkoutStep {
  name: string;
  durationSec: number;
  cue: string;
  exerciseId?: string;
}

export interface WorkoutRoutine {
  id: string;
  title: string;
  place: 'Casa' | 'Gimnasio';
  category: Exclude<MoveCategory, 'Todos'>;
  durationMin: number;
  level: ExperienceLevel;
  equipment: string;
  summary: string;
  imagePath: string;
  warmupNote?: string;
  recoveryNote?: string;
  exerciseIds?: string[];
  targetMuscles?: MuscleGroupId[];
  steps: WorkoutStep[];
}

export interface SetLogEntry {
  setNumber: number;
  reps: number;
  weightKg: number;
  completed: boolean;
}

export interface ExerciseSessionLog {
  exerciseId: string;
  exerciseName: string;
  targetMuscles: MuscleGroupId[];
  sets: SetLogEntry[];
}

export type MealCategory = 'Desayunos' | 'Almuerzos' | 'Cenas' | 'Snacks';

export interface MealIdea {
  id: string;
  category: MealCategory;
  title: string;
  regionTag: string;
  prepTime: string;
  focusHighlight: string;
  description: string;
  ingredients: string[];
  preparation: string;
  imagePath?: string;
}

export interface FoodLogEntry {
  id: string;
  name: string;
  mealType: MealCategory;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  dateKey: string;
}

export interface LifeArticle {
  id: string;
  title: string;
  readTime: string;
  topic: string;
  summary: string;
  body: string[];
  source: string;
  educationalNote: string;
}

export interface MindHabit {
  id: string;
  title: string;
  detail: string;
  moment: 'Mañana' | 'Mediodía' | 'Noche';
}

export interface LabMyth {
  id: string;
  statement: string;
  verdict: 'Mito' | 'Verdad' | 'Con matices';
  shortAnswer: string;
  scienceDetail: string;
  practicalTakeaway: string;
}

export interface LabSupplement {
  id: string;
  name: string;
  role: string;
  evidence: string;
  timing: string;
  foodSources: string;
  summary: string;
}

export interface CompletedSession {
  id: string;
  routineId: string;
  title: string;
  durationMin: number;
  place: 'Casa' | 'Gimnasio';
  dateKey: string;
  timestamp: number;
  feedback?: WorkoutFeedback;
  adequateRecovery?: boolean;
  progressionGuidance?: string;
  targetMuscles?: MuscleGroupId[];
  exerciseLogs?: ExerciseSessionLog[];
  totalVolumeKg?: number;
}

export interface DailyProgressRecord {
  workoutsCompleted: string[];
  mindHabitsCompleted: string[];
  waterGlasses: number;
  breathSessions: number;
  nutritionHabitsCompleted?: string[];
  foodLogs?: FoodLogEntry[];
  sleepHabitDone?: boolean;
}

export interface ProgressStore {
  byDay: Record<string, DailyProgressRecord>;
  sessions: CompletedSession[];
  articlesRead: string[];
  favoriteExerciseIds?: string[];
  favoriteRoutineIds?: string[];
}

export type VitaState = 'idle' | 'calm' | 'celebration';

export interface InspirationCard {
  id: string;
  division: ModuleId;
  divisionName: string;
  accent: string;
  quote: string;
  reflection: string;
  imagePath?: string;
  imageAlt: string;
  /** Optional stage media slot so the card adapts visually to the user's selected age stage */
  stageMediaSlot?: 'homeFuerza' | 'gymFuerza' | 'homeCardio' | 'homeMovilidad' | 'lifeBanner';
}

