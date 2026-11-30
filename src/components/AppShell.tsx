import { useState } from 'react';
import { BarChart3, BookOpen, Compass, Home, SlidersHorizontal } from 'lucide-react';
import {
  AgeStage,
  BottomNavTab,
  ExerciseSessionLog,
  ExploreModule,
  FoodLogEntry,
  FuelMode,
  LearnModule,
  ModuleId,
  MuscleGroupId,
  ProgressStore,
  UserPreferences,
  WorkoutFeedback,
  WorkoutRoutine,
} from '../types/infinity';
import { HomeDashboard } from './modules/HomeDashboard';
import { MoveModule } from './modules/MoveModule';
import { FuelModule } from './modules/FuelModule';
import { MindModule } from './modules/MindModule';
import { LabModule, LifeModule } from './modules/LifeLabModules';
import { ProgressModule } from './modules/ProgressModule';
import { ProfileSettingsSheet } from './ProfileSettingsSheet';
import { getTodayKey } from '../data/content';

interface AppShellProps {
  prefs: UserPreferences;
  progress: ProgressStore;
  activeTab: BottomNavTab;
  exploreModule: ExploreModule;
  learnModule: LearnModule;
  activeVitaModule: ModuleId;
  vitaCelebrationTrigger: number;
  activePlace: 'Casa' | 'Gimnasio';
  selectedRoutine: WorkoutRoutine | null;
  onChangeTab: (tab: BottomNavTab) => void;
  onChangeExploreModule: (mod: ExploreModule) => void;
  onChangeLearnModule: (mod: LearnModule) => void;
  onOpenModule: (mod: ModuleId) => void;
  onChangePlace: (place: 'Casa' | 'Gimnasio') => void;
  onSelectRoutine: (routine: WorkoutRoutine | null) => void;
  onToggleFavoriteRoutine: (routineId: string) => void;
  onToggleFavoriteExercise: (exerciseId: string) => void;
  onCompleteRoutine: (
    routine: WorkoutRoutine,
    details: {
      exerciseLogs: ExerciseSessionLog[];
      feedback: WorkoutFeedback;
      adequateRecovery: boolean;
      progressionGuidance: string;
      targetMuscles: MuscleGroupId[];
      totalVolumeKg: number;
    }
  ) => void;
  onMilestoneCelebration: (module: ModuleId) => void;
  onChangeFuelMode: (mode: FuelMode) => void;
  onUpdateWater: (nextGlasses: number) => void;
  onToggleNutritionHabit: (habitId: string) => void;
  onAddFoodLog: (entry: Omit<FoodLogEntry, 'id' | 'dateKey'>) => void;
  onRemoveFoodLog: (entryId: string) => void;
  onToggleMindHabit: (habitId: string) => void;
  onCompleteBreathCycle: () => void;
  onToggleArticleRead: (articleId: string) => void;
  onToggleSleepHabit: () => void;
  onChangeStage: (stage: Exclude<AgeStage, null>) => void;
  onToggleReducedMotion: () => void;
  onToggleAdvancedMetrics: () => void;
  onEditPreferences: () => void;
  onResetAllData: () => void;
  onBackToWelcome: () => void;
}

const NAV_ITEMS: { id: BottomNavTab; label: string; icon: typeof Home }[] = [
  { id: 'inicio', label: 'Inicio', icon: Home },
  { id: 'explorar', label: 'Explorar', icon: Compass },
  { id: 'aprender', label: 'Aprender', icon: BookOpen },
  { id: 'progreso', label: 'Progreso', icon: BarChart3 },
];

export function AppShell({
  prefs,
  progress,
  activeTab,
  exploreModule,
  learnModule,
  activeVitaModule,
  vitaCelebrationTrigger,
  activePlace,
  selectedRoutine,
  onChangeTab,
  onChangeExploreModule,
  onChangeLearnModule,
  onOpenModule,
  onChangePlace,
  onSelectRoutine,
  onToggleFavoriteRoutine,
  onToggleFavoriteExercise,
  onCompleteRoutine,
  onMilestoneCelebration,
  onChangeFuelMode,
  onUpdateWater,
  onToggleNutritionHabit,
  onAddFoodLog,
  onRemoveFoodLog,
  onToggleMindHabit,
  onCompleteBreathCycle,
  onToggleArticleRead,
  onToggleSleepHabit,
  onChangeStage,
  onToggleReducedMotion,
  onToggleAdvancedMetrics,
  onEditPreferences,
  onResetAllData,
  onBackToWelcome,
}: AppShellProps) {
  const [showProfileSettings, setShowProfileSettings] = useState(false);
  const todayKey = getTodayKey();
  const todayRec = progress.byDay[todayKey] ?? {
    workoutsCompleted: [],
    mindHabitsCompleted: [],
    waterGlasses: 0,
    breathSessions: 0,
    nutritionHabitsCompleted: [],
    foodLogs: [],
    sleepHabitDone: false,
  };

  const handleStartRoutineFromHome = (routine: WorkoutRoutine) => {
    onChangeExploreModule('move');
    onSelectRoutine(routine);
    onChangeTab('explorar');
  };

  const handleOpenProgressFromHome = () => {
    onSelectRoutine(null);
    onChangeTab('progreso');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen w-full bg-[#10251F] text-[#F2F7F5] flex flex-col pb-24 pt-safe">
      {/* Block 1: Official ∞ INFINITY ONE Top Bar (strict 3-zone contract) */}
      <header className="sticky top-0 z-30 bg-[#10251F]/92 backdrop-blur-md border-b border-white/8">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Official ∞ INFINITY ONE Wordmark */}
          <button
            type="button"
            onClick={onBackToWelcome}
            className="inline-flex items-center gap-2.5 font-[Montserrat] text-base sm:text-lg font-extrabold tracking-[0.16em] uppercase text-white hover:text-[#B9F58F] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
          >
            <svg
              viewBox="0 0 40 20"
              className="w-7 h-4 shrink-0"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M11 3.5C6.8 3.5 3.5 6.4 3.5 10C3.5 13.6 6.8 16.5 11 16.5C16.2 16.5 18.2 10 20 10C21.8 10 23.8 3.5 29 3.5C33.2 3.5 36.5 6.4 36.5 10C36.5 13.6 33.2 16.5 29 16.5C23.8 16.5 21.8 10 20 10C18.2 10 16.2 3.5 11 3.5Z"
                stroke="#B9F58F"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>INFINITY ONE</span>
          </button>

          {/* Zone 2: Desktop Single-Line Navigation */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-7 text-base font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectRoutine(null);
                    onChangeTab(item.id);
                  }}
                  className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-white border-[#B9F58F]'
                      : 'text-[#C4CDD0] border-transparent hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Profile / Settings Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setShowProfileSettings(true)}
              aria-label="Abrir perfil y ajustes"
              className="min-h-[48px] px-4 rounded-full bg-[#162E27] hover:bg-[#26343A] border border-white/10 text-sm font-semibold text-[#F2F7F5] hover:text-[#B9F58F] inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#B9F58F]" aria-hidden="true" />
              <span>Perfil</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto w-full max-w-6xl px-5 sm:px-8 py-6 sm:py-8 flex-1">
        {activeTab === 'inicio' && (
          <HomeDashboard
            prefs={prefs}
            progress={progress}
            activePlace={activePlace}
            activeModule={activeVitaModule}
            celebrationTrigger={vitaCelebrationTrigger}
            onTogglePlace={() => onChangePlace(activePlace === 'Casa' ? 'Gimnasio' : 'Casa')}
            onStartRoutine={handleStartRoutineFromHome}
            onOpenModule={onOpenModule}
            onOpenProgress={handleOpenProgressFromHome}
          />
        )}

        {activeTab === 'explorar' && (
          <div className="space-y-6">
            {!selectedRoutine && (
              <div
                role="tablist"
                aria-label="Módulos de práctica"
                className="inline-flex flex-wrap gap-2 p-1.5 rounded-2xl surface-card"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={exploreModule === 'move'}
                  onClick={() => onChangeExploreModule('move')}
                  className={`min-h-[48px] px-5 rounded-xl font-[Montserrat] font-bold text-base transition-colors whitespace-nowrap ${
                    exploreModule === 'move'
                      ? 'bg-[#26343A] text-[#B9F58F] border border-[#B9F58F]/40'
                      : 'text-[#C4CDD0] hover:text-white'
                  }`}
                >
                  Move
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={exploreModule === 'fuel'}
                  onClick={() => onChangeExploreModule('fuel')}
                  className={`min-h-[48px] px-5 rounded-xl font-[Montserrat] font-bold text-base transition-colors whitespace-nowrap ${
                    exploreModule === 'fuel'
                      ? 'bg-[#26343A] text-[#F4BA68] border border-[#F4BA68]/40'
                      : 'text-[#C4CDD0] hover:text-white'
                  }`}
                >
                  Fuel
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={exploreModule === 'mind'}
                  onClick={() => onChangeExploreModule('mind')}
                  className={`min-h-[48px] px-5 rounded-xl font-[Montserrat] font-bold text-base transition-colors whitespace-nowrap ${
                    exploreModule === 'mind'
                      ? 'bg-[#26343A] text-[#B0A6F0] border border-[#B0A6F0]/40'
                      : 'text-[#C4CDD0] hover:text-white'
                  }`}
                >
                  Mind
                </button>
              </div>
            )}

            {exploreModule === 'move' && (
              <MoveModule
                prefs={prefs}
                place={activePlace}
                onChangePlace={onChangePlace}
                selectedRoutine={selectedRoutine}
                onSelectRoutine={onSelectRoutine}
                completedRoutineIdsToday={todayRec.workoutsCompleted}
                sessionsHistory={progress.sessions}
                favoriteRoutineIds={progress.favoriteRoutineIds ?? []}
                favoriteExerciseIds={progress.favoriteExerciseIds ?? []}
                onToggleFavoriteRoutine={onToggleFavoriteRoutine}
                onToggleFavoriteExercise={onToggleFavoriteExercise}
                onCompleteRoutine={onCompleteRoutine}
              />
            )}

            {exploreModule === 'fuel' && (
              <FuelModule
                fuelMode={prefs.fuelMode ?? 'simple'}
                onChangeFuelMode={onChangeFuelMode}
                waterGlasses={todayRec.waterGlasses}
                onUpdateWater={onUpdateWater}
                nutritionHabitsCompleted={todayRec.nutritionHabitsCompleted ?? []}
                onToggleNutritionHabit={onToggleNutritionHabit}
                foodLogsToday={todayRec.foodLogs ?? []}
                onAddFoodLog={onAddFoodLog}
                onRemoveFoodLog={onRemoveFoodLog}
              />
            )}

            {exploreModule === 'mind' && (
              <MindModule
                completedHabitIds={todayRec.mindHabitsCompleted}
                breathSessionsToday={todayRec.breathSessions}
                onToggleHabit={onToggleMindHabit}
                onCompleteBreathCycle={onCompleteBreathCycle}
              />
            )}
          </div>
        )}

        {activeTab === 'aprender' && (
          <div className="space-y-6">
            <div
              role="tablist"
              aria-label="Módulos de aprendizaje"
              className="inline-flex gap-2 p-1.5 rounded-2xl surface-card"
            >
              <button
                type="button"
                role="tab"
                aria-selected={learnModule === 'life'}
                onClick={() => onChangeLearnModule('life')}
                className={`min-h-[48px] px-6 rounded-xl font-[Montserrat] font-bold text-base transition-colors whitespace-nowrap ${
                  learnModule === 'life'
                    ? 'bg-[#26343A] text-[#35C8C1] border border-[#35C8C1]/40'
                    : 'text-[#C4CDD0] hover:text-white'
                }`}
              >
                Infinity Life
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={learnModule === 'lab'}
                onClick={() => onChangeLearnModule('lab')}
                className={`min-h-[48px] px-6 rounded-xl font-[Montserrat] font-bold text-base transition-colors whitespace-nowrap ${
                  learnModule === 'lab'
                    ? 'bg-[#26343A] text-white border border-[#C4CDD0]/40'
                    : 'text-[#C4CDD0] hover:text-white'
                }`}
              >
                Infinity Lab
              </button>
            </div>

            {learnModule === 'life' ? (
              <LifeModule
                stage={prefs.stage}
                articlesRead={progress.articlesRead}
                onToggleArticleRead={onToggleArticleRead}
              />
            ) : (
              <LabModule />
            )}
          </div>
        )}

        {activeTab === 'progreso' && (
          <ProgressModule
            prefs={prefs}
            progress={progress}
            celebrationTrigger={vitaCelebrationTrigger}
            onMilestoneCelebration={onMilestoneCelebration}
            onChangeStage={onChangeStage}
            onToggleSleepHabit={onToggleSleepHabit}
            onToggleReducedMotion={onToggleReducedMotion}
            onToggleAdvancedMetrics={onToggleAdvancedMetrics}
            onEditPreferences={onEditPreferences}
            onResetAllData={onResetAllData}
            onBackToWelcome={onBackToWelcome}
          />
        )}
      </main>

      {/* Fixed 4-Tab Bottom Navigation Bar: Inicio, Explorar, Aprender, Progreso */}
      <nav
        aria-label="Barra inferior principal"
        className="fixed bottom-0 left-0 right-0 z-40 bg-[#10251F]/95 backdrop-blur-md border-t border-white/10 pb-safe"
      >
        <div className="mx-auto max-w-2xl grid grid-cols-4 h-[68px] items-center px-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectRoutine(null);
                  onChangeTab(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                aria-current={active ? 'page' : undefined}
                className={`min-h-[52px] flex flex-col items-center justify-center gap-1 rounded-2xl transition-colors ${
                  active ? 'text-[#B9F58F]' : 'text-[#C4CDD0] hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-tight">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {showProfileSettings && (
        <ProfileSettingsSheet
          prefs={prefs}
          onChangeStage={onChangeStage}
          onToggleReducedMotion={onToggleReducedMotion}
          onEditPreferences={onEditPreferences}
          onBackToWelcome={onBackToWelcome}
          onResetAllData={onResetAllData}
          onClose={() => setShowProfileSettings(false)}
        />
      )}
    </div>
  );
}
