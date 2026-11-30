/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import { AuthSheet } from './components/AuthSheet';
import {
  PersonalizeOnboardingScreen,
  StageOnboardingScreen,
} from './components/OnboardingScreens';
import { WelcomeMenuScreen } from './components/WelcomeMenuScreen';
import { DEFAULT_PREFERENCES, getTodayKey } from './data/content';
import {
  AppView,
  BottomNavTab,
  DailyProgressRecord,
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
} from './types/infinity';

const PREFS_STORAGE_KEY = 'infinity_one_prefs_v2';
const PROGRESS_STORAGE_KEY = 'infinity_one_progress_v2';
const VIEW_STORAGE_KEY = 'infinity_one_view_v2';

const EMPTY_PROGRESS: ProgressStore = {
  byDay: {},
  sessions: [],
  articlesRead: [],
  favoriteExerciseIds: [],
  favoriteRoutineIds: [],
};

const EMPTY_DAY: DailyProgressRecord = {
  workoutsCompleted: [],
  mindHabitsCompleted: [],
  waterGlasses: 0,
  breathSessions: 0,
  nutritionHabitsCompleted: [],
  foodLogs: [],
  sleepHabitDone: false,
};

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return { ...fallback, ...(JSON.parse(raw) as Partial<T>) };
  } catch {
    return fallback;
  }
}

export default function App() {
  const [view, setView] = useState<AppView>(() => {
    try {
      const saved = window.localStorage.getItem(VIEW_STORAGE_KEY) as AppView | null;
      if (saved === 'welcome' || saved === 'stage' || saved === 'personalize' || saved === 'app') {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return 'app';
  });
  const [authModalMode, setAuthModalMode] = useState<'register' | 'login' | null>(null);

  const [prefs, setPrefs] = useState<UserPreferences>(() =>
    loadStorage<UserPreferences>(PREFS_STORAGE_KEY, DEFAULT_PREFERENCES)
  );
  const [progress, setProgress] = useState<ProgressStore>(() =>
    loadStorage<ProgressStore>(PROGRESS_STORAGE_KEY, EMPTY_PROGRESS)
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(VIEW_STORAGE_KEY, view);
    } catch {
      // Ignore storage errors
    }
  }, [view]);

  // Navigation inside the app shell
  const [activeTab, setActiveTab] = useState<BottomNavTab>('inicio');
  const [exploreModule, setExploreModule] = useState<ExploreModule>('move');
  const [learnModule, setLearnModule] = useState<LearnModule>('life');
  const [activePlace, setActivePlace] = useState<'Casa' | 'Gimnasio'>(() =>
    prefs.place === 'Gimnasio' ? 'Gimnasio' : 'Casa'
  );
  const [selectedRoutine, setSelectedRoutine] = useState<WorkoutRoutine | null>(null);
  const [lastModule, setLastModule] = useState<ModuleId>('move');
  const [vitaCelebrationTrigger, setVitaCelebrationTrigger] = useState(0);

  const activeVitaModule: ModuleId =
    activeTab === 'explorar'
      ? exploreModule
      : activeTab === 'aprender'
        ? learnModule
        : lastModule;

  // Sync user reduced-motion accessibility setting to <html>
  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', Boolean(prefs.reducedMotion));
  }, [prefs.reducedMotion]);

  // Persist user preferences to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota errors
    }
  }, [prefs]);

  // Persist real-time progress to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const handleOpenModule = useCallback((mod: ModuleId) => {
    setSelectedRoutine(null);
    setLastModule(mod);
    if (mod === 'move' || mod === 'fuel' || mod === 'mind') {
      setExploreModule(mod);
      setActiveTab('explorar');
    } else {
      setLearnModule(mod);
      setActiveTab('aprender');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCompleteRoutine = useCallback(
    (
      routine: WorkoutRoutine,
      details: {
        exerciseLogs: ExerciseSessionLog[];
        feedback: WorkoutFeedback;
        adequateRecovery: boolean;
        progressionGuidance: string;
        targetMuscles: MuscleGroupId[];
        totalVolumeKg: number;
      }
    ) => {
      const todayKey = getTodayKey();
      setLastModule('move');
      setVitaCelebrationTrigger((c) => c + 1);
      setProgress((prev) => {
        const current = { ...EMPTY_DAY, ...(prev.byDay[todayKey] ?? {}) };
        const updatedWorkouts = current.workoutsCompleted.includes(routine.id)
          ? current.workoutsCompleted
          : [...current.workoutsCompleted, routine.id];

        return {
          ...prev,
          byDay: {
            ...prev.byDay,
            [todayKey]: {
              ...current,
              workoutsCompleted: updatedWorkouts,
            },
          },
          sessions: [
            {
              id: `session-${Date.now()}`,
              routineId: routine.id,
              title: routine.title,
              durationMin: routine.durationMin,
              place: routine.place,
              dateKey: todayKey,
              timestamp: Date.now(),
              feedback: details.feedback,
              adequateRecovery: details.adequateRecovery,
              progressionGuidance: details.progressionGuidance,
              targetMuscles: details.targetMuscles,
              exerciseLogs: details.exerciseLogs,
              totalVolumeKg: details.totalVolumeKg,
            },
            ...prev.sessions,
          ].slice(0, 40),
        };
      });
    },
    []
  );

  const handleToggleFavoriteRoutine = useCallback((routineId: string) => {
    setProgress((prev) => {
      const current = prev.favoriteRoutineIds ?? [];
      const exists = current.includes(routineId);
      return {
        ...prev,
        favoriteRoutineIds: exists
          ? current.filter((id) => id !== routineId)
          : [...current, routineId],
      };
    });
  }, []);

  const handleToggleFavoriteExercise = useCallback((exerciseId: string) => {
    setProgress((prev) => {
      const current = prev.favoriteExerciseIds ?? [];
      const exists = current.includes(exerciseId);
      return {
        ...prev,
        favoriteExerciseIds: exists
          ? current.filter((id) => id !== exerciseId)
          : [...current, exerciseId],
      };
    });
  }, []);

  const handleChangeFuelMode = useCallback((mode: FuelMode) => {
    setPrefs((prev) => ({ ...prev, fuelMode: mode }));
  }, []);

  const handleUpdateWater = useCallback((nextGlasses: number) => {
    const todayKey = getTodayKey();
    if (nextGlasses === 8) {
      setLastModule('fuel');
      setVitaCelebrationTrigger((c) => c + 1);
    }
    setProgress((prev) => {
      const current = { ...EMPTY_DAY, ...(prev.byDay[todayKey] ?? {}) };
      return {
        ...prev,
        byDay: {
          ...prev.byDay,
          [todayKey]: {
            ...current,
            waterGlasses: nextGlasses,
          },
        },
      };
    });
  }, []);

  const handleToggleNutritionHabit = useCallback((habitId: string) => {
    const todayKey = getTodayKey();
    setProgress((prev) => {
      const current = { ...EMPTY_DAY, ...(prev.byDay[todayKey] ?? {}) };
      const existing = current.nutritionHabitsCompleted ?? [];
      const next = existing.includes(habitId)
        ? existing.filter((id) => id !== habitId)
        : [...existing, habitId];

      return {
        ...prev,
        byDay: {
          ...prev.byDay,
          [todayKey]: {
            ...current,
            nutritionHabitsCompleted: next,
          },
        },
      };
    });
  }, []);

  const handleAddFoodLog = useCallback((entry: Omit<FoodLogEntry, 'id' | 'dateKey'>) => {
    const todayKey = getTodayKey();
    const newEntry: FoodLogEntry = {
      ...entry,
      id: `food-${Date.now()}`,
      dateKey: todayKey,
    };
    setProgress((prev) => {
      const current = { ...EMPTY_DAY, ...(prev.byDay[todayKey] ?? {}) };
      return {
        ...prev,
        byDay: {
          ...prev.byDay,
          [todayKey]: {
            ...current,
            foodLogs: [newEntry, ...(current.foodLogs ?? [])],
          },
        },
      };
    });
  }, []);

  const handleRemoveFoodLog = useCallback((entryId: string) => {
    const todayKey = getTodayKey();
    setProgress((prev) => {
      const current = { ...EMPTY_DAY, ...(prev.byDay[todayKey] ?? {}) };
      return {
        ...prev,
        byDay: {
          ...prev.byDay,
          [todayKey]: {
            ...current,
            foodLogs: (current.foodLogs ?? []).filter((item) => item.id !== entryId),
          },
        },
      };
    });
  }, []);

  const handleToggleMindHabit = useCallback((habitId: string) => {
    const todayKey = getTodayKey();
    setProgress((prev) => {
      const current = { ...EMPTY_DAY, ...(prev.byDay[todayKey] ?? {}) };
      const exists = current.mindHabitsCompleted.includes(habitId);
      const nextHabits = exists
        ? current.mindHabitsCompleted.filter((id) => id !== habitId)
        : [...current.mindHabitsCompleted, habitId];

      return {
        ...prev,
        byDay: {
          ...prev.byDay,
          [todayKey]: {
            ...current,
            mindHabitsCompleted: nextHabits,
          },
        },
      };
    });
  }, []);

  const handleCompleteBreathCycle = useCallback(() => {
    const todayKey = getTodayKey();
    setProgress((prev) => {
      const current = { ...EMPTY_DAY, ...(prev.byDay[todayKey] ?? {}) };
      return {
        ...prev,
        byDay: {
          ...prev.byDay,
          [todayKey]: {
            ...current,
            breathSessions: current.breathSessions + 1,
          },
        },
      };
    });
  }, []);

  const handleToggleSleepHabit = useCallback(() => {
    const todayKey = getTodayKey();
    setProgress((prev) => {
      const current = { ...EMPTY_DAY, ...(prev.byDay[todayKey] ?? {}) };
      return {
        ...prev,
        byDay: {
          ...prev.byDay,
          [todayKey]: {
            ...current,
            sleepHabitDone: !current.sleepHabitDone,
          },
        },
      };
    });
  }, []);

  const handleMilestoneCelebration = useCallback((module: ModuleId) => {
    setLastModule(module);
    setVitaCelebrationTrigger((c) => c + 1);
  }, []);

  const handleToggleArticleRead = useCallback((articleId: string) => {
    setProgress((prev) => {
      const exists = prev.articlesRead.includes(articleId);
      return {
        ...prev,
        articlesRead: exists
          ? prev.articlesRead.filter((id) => id !== articleId)
          : [...prev.articlesRead, articleId],
      };
    });
  }, []);

  const handleAuthSuccess = ({
    name,
    email,
    mode,
  }: {
    name: string;
    email: string;
    mode: 'register' | 'login';
  }) => {
    setPrefs((prev) => ({
      ...prev,
      name: name || prev.name,
      email,
      isRegistered: true,
    }));
    setAuthModalMode(null);
    if (mode === 'register' && !prefs.onboarded) {
      setView('stage');
    } else {
      setActiveTab('inicio');
      setView('app');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetAllData = () => {
    setProgress(EMPTY_PROGRESS);
    setPrefs(DEFAULT_PREFERENCES);
    try {
      window.localStorage.removeItem(PREFS_STORAGE_KEY);
      window.localStorage.removeItem(PROGRESS_STORAGE_KEY);
      window.localStorage.removeItem(VIEW_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <>
      {view === 'welcome' && (
        <WelcomeMenuScreen
          stage={prefs.stage}
          onStartOnboarding={() => {
            setView('stage');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenRegister={() => setAuthModalMode('register')}
          onOpenLogin={() => setAuthModalMode('login')}
          onExploreGuest={() => {
            setActiveTab('inicio');
            setView('app');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {view === 'stage' && (
        <StageOnboardingScreen
          selectedStage={prefs.stage}
          onSelectStage={(stage) => setPrefs((prev) => ({ ...prev, stage }))}
          onBack={() => setView('welcome')}
          onSkip={() => {
            setView('personalize');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onContinue={() => {
            setView('personalize');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {view === 'personalize' && (
        <PersonalizeOnboardingScreen
          initialPrefs={prefs}
          onBack={() => setView('stage')}
          onSaveComplete={(updated) => {
            const nextPrefs = { ...prefs, ...updated };
            setPrefs(nextPrefs);
            if (nextPrefs.place === 'Gimnasio') {
              setActivePlace('Gimnasio');
            } else {
              setActivePlace('Casa');
            }
            setActiveTab('inicio');
            setView('app');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {view === 'app' && (
        <AppShell
          prefs={prefs}
          progress={progress}
          activeTab={activeTab}
          exploreModule={exploreModule}
          learnModule={learnModule}
          activeVitaModule={activeVitaModule}
          vitaCelebrationTrigger={vitaCelebrationTrigger}
          activePlace={activePlace}
          selectedRoutine={selectedRoutine}
          onChangeTab={setActiveTab}
          onChangeExploreModule={(mod) => {
            setExploreModule(mod);
            setLastModule(mod);
          }}
          onChangeLearnModule={(mod) => {
            setLearnModule(mod);
            setLastModule(mod);
          }}
          onOpenModule={handleOpenModule}
          onChangePlace={(nextPlace) => {
            setActivePlace(nextPlace);
            setPrefs((prev) => ({ ...prev, place: nextPlace }));
          }}
          onSelectRoutine={setSelectedRoutine}
          onToggleFavoriteRoutine={handleToggleFavoriteRoutine}
          onToggleFavoriteExercise={handleToggleFavoriteExercise}
          onCompleteRoutine={handleCompleteRoutine}
          onMilestoneCelebration={handleMilestoneCelebration}
          onChangeFuelMode={handleChangeFuelMode}
          onUpdateWater={handleUpdateWater}
          onToggleNutritionHabit={handleToggleNutritionHabit}
          onAddFoodLog={handleAddFoodLog}
          onRemoveFoodLog={handleRemoveFoodLog}
          onToggleMindHabit={handleToggleMindHabit}
          onCompleteBreathCycle={handleCompleteBreathCycle}
          onToggleArticleRead={handleToggleArticleRead}
          onToggleSleepHabit={handleToggleSleepHabit}
          onChangeStage={(nextStage) => setPrefs((prev) => ({ ...prev, stage: nextStage }))}
          onToggleReducedMotion={() =>
            setPrefs((prev) => ({ ...prev, reducedMotion: !prev.reducedMotion }))
          }
          onToggleAdvancedMetrics={() =>
            setPrefs((prev) => ({ ...prev, showAdvancedMetrics: !prev.showAdvancedMetrics }))
          }
          onEditPreferences={() => {
            setView('stage');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onResetAllData={handleResetAllData}
          onBackToWelcome={() => {
            setView('welcome');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {authModalMode && (
        <AuthSheet
          mode={authModalMode}
          onClose={() => setAuthModalMode(null)}
          onSuccess={handleAuthSuccess}
          onSwitchMode={(nextMode) => setAuthModalMode(nextMode)}
        />
      )}
    </>
  );
}
