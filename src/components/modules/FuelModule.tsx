import { useState } from 'react';
import {
  Camera,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Database,
  Droplets,
  Minus,
  Plus,
  Trash2,
  Utensils,
} from 'lucide-react';
import { MEAL_IDEAS } from '../../data/content';
import { QUICK_FOOD_PRESETS, SIMPLE_NUTRITION_HABITS } from '../../data/exercises';
import { FoodLogEntry, FuelMode, MealCategory } from '../../types/infinity';
import { ResilientImage } from '../ResilientImage';

interface FuelModuleProps {
  fuelMode: FuelMode;
  onChangeFuelMode: (mode: FuelMode) => void;
  waterGlasses: number;
  onUpdateWater: (nextGlasses: number) => void;
  nutritionHabitsCompleted: string[];
  onToggleNutritionHabit: (habitId: string) => void;
  foodLogsToday: FoodLogEntry[];
  onAddFoodLog: (entry: Omit<FoodLogEntry, 'id' | 'dateKey'>) => void;
  onRemoveFoodLog: (entryId: string) => void;
}

const MEAL_TABS: MealCategory[] = ['Desayunos', 'Almuerzos', 'Cenas', 'Snacks'];

export function FuelModule({
  fuelMode,
  onChangeFuelMode,
  waterGlasses,
  onUpdateWater,
  nutritionHabitsCompleted,
  onToggleNutritionHabit,
  foodLogsToday,
  onAddFoodLog,
  onRemoveFoodLog,
}: FuelModuleProps) {
  const [activeCategory, setActiveCategory] = useState<MealCategory>('Desayunos');
  const [expandedMealId, setExpandedMealId] = useState<string | null>(null);

  // Advanced Mode optional food logger state
  const [foodName, setFoodName] = useState('');
  const [foodMealType, setFoodMealType] = useState<MealCategory>('Almuerzos');
  const [calories, setCalories] = useState('');
  const [proteinG, setProteinG] = useState('');
  const [carbsG, setCarbsG] = useState('');
  const [fatG, setFatG] = useState('');

  const handleWaterChange = (next: number) => {
    onUpdateWater(next);
  };

  const handleAddCustomFood = (e: React.FormEvent) => {
    e.preventDefault();
    if (!foodName.trim()) return;
    onAddFoodLog({
      name: foodName.trim(),
      mealType: foodMealType,
      calories: Math.max(0, Number(calories) || 0),
      proteinG: Math.max(0, Number(proteinG) || 0),
      carbsG: Math.max(0, Number(carbsG) || 0),
      fatG: Math.max(0, Number(fatG) || 0),
    });
    setFoodName('');
    setCalories('');
    setProteinG('');
    setCarbsG('');
    setFatG('');
  };

  const totals = foodLogsToday.reduce(
    (acc, item) => ({
      calories: acc.calories + item.calories,
      proteinG: acc.proteinG + item.proteinG,
      carbsG: acc.carbsG + item.carbsG,
      fatG: acc.fatG + item.fatG,
    }),
    { calories: 0, proteinG: 0, carbsG: 0, fatG: 0 }
  );

  const meals = MEAL_IDEAS.filter((meal) => meal.category === activeCategory);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[#F4BA68] mb-0.5">Infinity Fuel</p>
          <h1 className="font-[Montserrat] text-2xl sm:text-3xl font-bold text-white">
            Comida real, energía estable
          </h1>
          <p className="text-base text-[#C4CDD0] mt-1">
            Elige el enfoque que mejor se adapte a tu momento. Contar calorías o pesarte nunca es
            obligatorio.
          </p>
        </div>

        {/* Two Optional Nutrition Modes: Simple | Avanzado */}
        <div
          role="tablist"
          aria-label="Modo de nutrición"
          className="inline-flex gap-1.5 p-1 rounded-2xl surface-card self-start shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={fuelMode === 'simple'}
            onClick={() => onChangeFuelMode('simple')}
            className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
              fuelMode === 'simple'
                ? 'bg-[#F4BA68] text-[#10251F]'
                : 'text-[#C4CDD0] hover:text-white'
            }`}
          >
            Modo Simple
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={fuelMode === 'avanzado'}
            onClick={() => onChangeFuelMode('avanzado')}
            className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
              fuelMode === 'avanzado'
                ? 'bg-[#F4BA68] text-[#10251F]'
                : 'text-[#C4CDD0] hover:text-white'
            }`}
          >
            Modo Avanzado (Opcional)
          </button>
        </div>
      </div>

      {/* Interactive Hydration Tracker (0/8) — Always available in both modes */}
      <section aria-label="Hidratación diaria" className="surface-card rounded-3xl p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#35C8C1]/15 border border-[#35C8C1]/40 flex items-center justify-center text-[#35C8C1] shrink-0">
              <Droplets className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-[Montserrat] text-lg font-bold text-white">
                Vasos de agua hoy
              </h2>
              <p className="text-sm text-[#C4CDD0]">
                Hidratación constante para foco, digestión y articulaciones.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => handleWaterChange(Math.max(0, waterGlasses - 1))}
              aria-label="Restar un vaso de agua"
              className="min-w-[48px] min-h-[48px] rounded-full bg-[#26343A] hover:bg-[#31434a] border border-white/10 text-white flex items-center justify-center transition-colors"
            >
              <Minus className="w-5 h-5" />
            </button>

            <span className="font-[Montserrat] text-2xl font-bold text-[#35C8C1] tabular-nums min-w-[64px] text-center">
              {waterGlasses}/8
            </span>

            <button
              type="button"
              onClick={() => handleWaterChange(Math.min(8, waterGlasses + 1))}
              aria-label="Sumar un vaso de agua"
              className="min-w-[48px] min-h-[48px] rounded-full bg-[#35C8C1] hover:bg-[#49d9d2] text-[#10251F] flex items-center justify-center transition-colors"
            >
              <Plus className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-8 gap-2">
          {Array.from({ length: 8 }, (_, idx) => {
            const glassNumber = idx + 1;
            const filled = glassNumber <= waterGlasses;
            return (
              <button
                key={glassNumber}
                type="button"
                aria-label={`Marcar ${glassNumber} de 8 vasos de agua`}
                onClick={() =>
                  handleWaterChange(waterGlasses === glassNumber ? glassNumber - 1 : glassNumber)
                }
                className={`min-h-[48px] rounded-xl border transition-all flex flex-col items-center justify-end p-1.5 ${
                  filled
                    ? 'bg-[#35C8C1]/25 border-[#35C8C1] text-[#35C8C1]'
                    : 'bg-[#10251F]/70 border-white/8 text-[#C4CDD0]/50 hover:border-white/25'
                }`}
              >
                <div
                  className={`w-full rounded-md transition-all duration-200 ${
                    filled ? 'h-5 bg-[#35C8C1]' : 'h-2 bg-[#26343A]'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* SIMPLE MODE */}
      {fuelMode === 'simple' && (
        <div className="space-y-7">
          {/* Balanced Plate Education + Daily Nutrition Habits */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Balanced Plate Visual Education */}
            <section
              aria-label="Educación del plato equilibrado"
              className="lg:col-span-5 surface-card rounded-3xl p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F4BA68]">
                  Sin contar calorías
                </p>
                <h2 className="font-[Montserrat] text-xl font-bold text-white mt-0.5">
                  Guía del plato equilibrado
                </h2>
                <p className="text-sm text-[#C4CDD0] mt-1">
                  Una referencia visual sencilla para armar comidas saciantes y reales.
                </p>
              </div>

              <div className="flex items-center justify-center py-2">
                <svg
                  viewBox="0 0 180 180"
                  className="w-40 h-40"
                  role="img"
                  aria-label="Plato equilibrado: mitad vegetales, un cuarto proteína y un cuarto carbohidratos naturales"
                >
                  {/* Half Vegetables */}
                  <path
                    d="M90 12 A78 78 0 0 0 90 168 Z"
                    fill="#B9F58F"
                    fillOpacity="0.28"
                    stroke="#B9F58F"
                    strokeWidth="2"
                  />
                  {/* Quarter Protein */}
                  <path
                    d="M90 12 A78 78 0 0 1 168 90 L90 90 Z"
                    fill="#F4BA68"
                    fillOpacity="0.30"
                    stroke="#F4BA68"
                    strokeWidth="2"
                  />
                  {/* Quarter Whole Carbs */}
                  <path
                    d="M168 90 A78 78 0 0 1 90 168 L90 90 Z"
                    fill="#35C8C1"
                    fillOpacity="0.28"
                    stroke="#35C8C1"
                    strokeWidth="2"
                  />
                  {/* Healthy Fats Center */}
                  <circle cx="90" cy="90" r="20" fill="#162E27" stroke="#C4CDD0" strokeWidth="1.5" />
                  <text
                    x="90"
                    y="94"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="10"
                    fontWeight="700"
                  >
                    Oliva
                  </text>
                </svg>
              </div>

              <ul className="space-y-2 text-sm text-[#F2F7F5]">
                <li className="flex items-center gap-2.5">
                  <span className="w-3 h-3 rounded-full bg-[#B9F58F] shrink-0" />
                  <span>
                    <strong>1/2 Vegetales y colores:</strong> fibra, volumen y micronutrientes.
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-3 h-3 rounded-full bg-[#F4BA68] shrink-0" />
                  <span>
                    <strong>1/4 Proteína real:</strong> huevos, pollo, pescado o legumbres.
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-3 h-3 rounded-full bg-[#35C8C1] shrink-0" />
                  <span>
                    <strong>1/4 Energía lenta:</strong> frijoles, arroz, plátano, avena o papa.
                  </span>
                </li>
              </ul>
            </section>

            {/* Simple Mode Nutrition Habit Tracking */}
            <section
              aria-label="Hábitos saludables de alimentación"
              className="lg:col-span-7 surface-card rounded-3xl p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-[Montserrat] text-xl font-bold text-white">
                    Hábitos de nutrición de hoy
                  </h2>
                  <p className="text-sm text-[#C4CDD0]">
                    Marca tus pilares sencillos sin obsesionarte con números.
                  </p>
                </div>
                <span className="text-base font-bold text-[#F4BA68] tabular-nums">
                  {nutritionHabitsCompleted.length}/{SIMPLE_NUTRITION_HABITS.length}
                </span>
              </div>

              <div className="space-y-2.5">
                {SIMPLE_NUTRITION_HABITS.map((habit) => {
                  const done = nutritionHabitsCompleted.includes(habit.id);
                  return (
                    <button
                      key={habit.id}
                      type="button"
                      aria-pressed={done}
                      onClick={() => onToggleNutritionHabit(habit.id)}
                      className={`w-full text-left rounded-2xl p-4 min-h-[64px] flex items-center gap-3.5 transition-colors ${
                        done
                          ? 'bg-[#26343A] border border-[#F4BA68]/50'
                          : 'bg-[#10251F]/70 border border-white/8 hover:bg-[#26343A]/60'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                          done
                            ? 'bg-[#F4BA68] text-[#10251F]'
                            : 'border border-white/25 text-transparent'
                        }`}
                      >
                        <Check className="w-4 h-4 stroke-[3]" />
                      </span>
                      <div>
                        <p
                          className={`font-[Montserrat] text-base font-semibold ${
                            done ? 'text-[#F4BA68] line-through opacity-85' : 'text-white'
                          }`}
                        >
                          {habit.title}
                        </p>
                        <p className="text-sm text-[#C4CDD0]">{habit.detail}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Meal Category Tabs & Real Latin American Recipes */}
          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <Utensils className="w-5 h-5 text-[#F4BA68]" />
              <h2 className="font-[Montserrat] text-xl font-bold text-white">
                Ideas de comidas reales y recetas
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Momentos de alimentación"
              className="flex gap-2 overflow-x-auto no-scrollbar pb-1"
            >
              {MEAL_TABS.map((tab) => {
                const active = activeCategory === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(tab)}
                    className={`min-h-[48px] px-5 rounded-full text-base font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#F4BA68] text-[#10251F]'
                        : 'surface-card text-[#C4CDD0] hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {meals.map((meal) => {
                const isExpanded = expandedMealId === meal.id;
                return (
                  <article
                    key={meal.id}
                    className="surface-card rounded-3xl overflow-hidden flex flex-col"
                  >
                    {meal.imagePath && (
                      <div className="relative h-52 overflow-hidden">
                        <ResilientImage
                          src={meal.imagePath}
                          alt={meal.title}
                          fallbackTitle={meal.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#162E27] via-transparent to-transparent" />
                      </div>
                    )}

                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-center justify-between gap-3 text-sm font-medium text-[#F4BA68] mb-1.5">
                          <span>{meal.regionTag}</span>
                          <span className="inline-flex items-center gap-1 text-[#C4CDD0] tabular-nums shrink-0">
                            <Clock className="w-4 h-4 text-[#F4BA68]" />
                            {meal.prepTime}
                          </span>
                        </div>

                        <h3 className="font-[Montserrat] text-xl font-bold text-white mb-2">
                          {meal.title}
                        </h3>
                        <p className="text-base text-[#C4CDD0] leading-relaxed">
                          {meal.description}
                        </p>
                        <p className="text-sm font-medium text-[#B9F58F] mt-3">
                          {meal.focusHighlight}
                        </p>
                      </div>

                      <div>
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() => setExpandedMealId(isExpanded ? null : meal.id)}
                          className="w-full min-h-[48px] px-4 rounded-2xl bg-[#26343A] hover:bg-[#2f4047] text-white font-medium text-base inline-flex items-center justify-between transition-colors"
                        >
                          <span>
                            {isExpanded ? 'Ocultar receta' : 'Ver ingredientes y preparación'}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="w-5 h-5 text-[#F4BA68]" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-[#F4BA68]" />
                          )}
                        </button>

                        {isExpanded && (
                          <div className="mt-4 pt-4 border-t border-white/10 space-y-3 text-base">
                            <div>
                              <h4 className="font-[Montserrat] text-sm font-bold uppercase tracking-wider text-[#F4BA68] mb-2">
                                Ingredientes
                              </h4>
                              <ul className="space-y-1.5 text-[#F2F7F5] list-disc list-inside">
                                {meal.ingredients.map((item) => (
                                  <li key={item}>{item}</li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="font-[Montserrat] text-sm font-bold uppercase tracking-wider text-[#35C8C1] mb-1">
                                Cómo prepararlo
                              </h4>
                              <p className="text-[#C4CDD0] leading-relaxed">{meal.preparation}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ADVANCED MODE (OPTIONAL) */}
      {fuelMode === 'avanzado' && (
        <div className="space-y-6">
          {/* Optional Daily Totals */}
          <section
            aria-label="Resumen opcional de energía y macronutrientes"
            className="grid grid-cols-2 lg:grid-cols-4 gap-3.5"
          >
            <div className="surface-card rounded-2xl p-5">
              <p className="text-sm text-[#C4CDD0]">Energía registrada</p>
              <p className="font-[Montserrat] text-2xl sm:text-3xl font-extrabold text-white tabular-nums mt-1">
                {totals.calories} <span className="text-sm font-medium text-[#C4CDD0]">kcal</span>
              </p>
            </div>
            <div className="surface-card rounded-2xl p-5">
              <p className="text-sm text-[#B9F58F]">Proteína</p>
              <p className="font-[Montserrat] text-2xl sm:text-3xl font-extrabold text-white tabular-nums mt-1">
                {totals.proteinG} <span className="text-sm font-medium text-[#C4CDD0]">g</span>
              </p>
            </div>
            <div className="surface-card rounded-2xl p-5">
              <p className="text-sm text-[#35C8C1]">Carbohidratos</p>
              <p className="font-[Montserrat] text-2xl sm:text-3xl font-extrabold text-white tabular-nums mt-1">
                {totals.carbsG} <span className="text-sm font-medium text-[#C4CDD0]">g</span>
              </p>
            </div>
            <div className="surface-card rounded-2xl p-5">
              <p className="text-sm text-[#F4BA68]">Grasas</p>
              <p className="font-[Montserrat] text-2xl sm:text-3xl font-extrabold text-white tabular-nums mt-1">
                {totals.fatG} <span className="text-sm font-medium text-[#C4CDD0]">g</span>
              </p>
            </div>
          </section>

          {/* Quick Add Regional Dishes + Manual Food Logger */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <form
              onSubmit={handleAddCustomFood}
              className="lg:col-span-7 surface-card rounded-3xl p-6 space-y-4"
            >
              <div>
                <h2 className="font-[Montserrat] text-xl font-bold text-white">
                  Registrar alimento o plato
                </h2>
                <p className="text-sm text-[#C4CDD0]">
                  Herramienta 100 % opcional para observar tu aporte de proteína y energía diaria.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label htmlFor="food-name" className="block text-sm text-[#C4CDD0] mb-1.5">
                    Nombre del alimento o plato
                  </label>
                  <input
                    id="food-name"
                    type="text"
                    required
                    value={foodName}
                    onChange={(e) => setFoodName(e.target.value)}
                    placeholder="Ej. Pechuga a la plancha con ensalada"
                    className="w-full min-h-[48px] rounded-xl bg-[#10251F] border border-white/10 px-4 text-base text-white placeholder:text-[#C4CDD0]/50 focus:outline-none focus:border-[#F4BA68]"
                  />
                </div>
                <div>
                  <label htmlFor="food-meal" className="block text-sm text-[#C4CDD0] mb-1.5">
                    Momento
                  </label>
                  <select
                    id="food-meal"
                    value={foodMealType}
                    onChange={(e) => setFoodMealType(e.target.value as MealCategory)}
                    className="w-full min-h-[48px] rounded-xl bg-[#10251F] border border-white/10 px-3 text-base text-white focus:outline-none focus:border-[#F4BA68]"
                  >
                    {MEAL_TABS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label htmlFor="food-kcal" className="block text-xs font-semibold text-[#C4CDD0] mb-1">
                    Calorías (kcal)
                  </label>
                  <input
                    id="food-kcal"
                    type="number"
                    min={0}
                    value={calories}
                    onChange={(e) => setCalories(e.target.value)}
                    placeholder="450"
                    className="w-full min-h-[46px] rounded-xl bg-[#10251F] border border-white/10 px-3 text-base text-white tabular-nums focus:outline-none focus:border-[#F4BA68]"
                  />
                </div>
                <div>
                  <label htmlFor="food-p" className="block text-xs font-semibold text-[#B9F58F] mb-1">
                    Proteína (g)
                  </label>
                  <input
                    id="food-p"
                    type="number"
                    min={0}
                    value={proteinG}
                    onChange={(e) => setProteinG(e.target.value)}
                    placeholder="30"
                    className="w-full min-h-[46px] rounded-xl bg-[#10251F] border border-white/10 px-3 text-base text-white tabular-nums focus:outline-none focus:border-[#B9F58F]"
                  />
                </div>
                <div>
                  <label htmlFor="food-c" className="block text-xs font-semibold text-[#35C8C1] mb-1">
                    Carbos (g)
                  </label>
                  <input
                    id="food-c"
                    type="number"
                    min={0}
                    value={carbsG}
                    onChange={(e) => setCarbsG(e.target.value)}
                    placeholder="40"
                    className="w-full min-h-[46px] rounded-xl bg-[#10251F] border border-white/10 px-3 text-base text-white tabular-nums focus:outline-none focus:border-[#35C8C1]"
                  />
                </div>
                <div>
                  <label htmlFor="food-f" className="block text-xs font-semibold text-[#F4BA68] mb-1">
                    Grasas (g)
                  </label>
                  <input
                    id="food-f"
                    type="number"
                    min={0}
                    value={fatG}
                    onChange={(e) => setFatG(e.target.value)}
                    placeholder="15"
                    className="w-full min-h-[46px] rounded-xl bg-[#10251F] border border-white/10 px-3 text-base text-white tabular-nums focus:outline-none focus:border-[#F4BA68]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full min-h-[50px] rounded-full bg-[#F4BA68] hover:bg-[#f7c882] text-[#10251F] font-[Montserrat] font-bold text-base inline-flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                <span>Añadir al registro de hoy</span>
              </button>
            </form>

            {/* Quick Presets */}
            <div className="lg:col-span-5 surface-card rounded-3xl p-6 space-y-3.5">
              <h3 className="font-[Montserrat] text-lg font-bold text-white">
                Añadir rápido (platos base)
              </h3>
              <p className="text-sm text-[#C4CDD0]">
                Valores estimados de referencia para agilizar tu registro.
              </p>
              <div className="space-y-2.5">
                {QUICK_FOOD_PRESETS.map((preset) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => onAddFoodLog(preset)}
                    className="w-full text-left rounded-2xl bg-[#10251F]/75 hover:bg-[#26343A] border border-white/8 p-3.5 flex items-center justify-between gap-3 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-[Montserrat] text-sm font-bold text-white truncate">
                        {preset.name}
                      </p>
                      <p className="text-xs text-[#C4CDD0] tabular-nums mt-0.5">
                        {preset.calories} kcal · P {preset.proteinG}g · C {preset.carbsG}g · G{' '}
                        {preset.fatG}g
                      </p>
                    </div>
                    <span className="min-w-[36px] min-h-[36px] rounded-full bg-[#26343A] text-[#F4BA68] flex items-center justify-center shrink-0">
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Logged Items Today */}
          <section className="surface-card rounded-3xl p-6 space-y-4">
            <h3 className="font-[Montserrat] text-lg font-bold text-white">
              Registro de alimentos de hoy
            </h3>
            {foodLogsToday.length === 0 ? (
              <p className="text-base text-[#C4CDD0]">
                Todavía no has registrado comidas hoy. Puedes añadir un plato arriba o volver al
                Modo Simple cuando prefieras.
              </p>
            ) : (
              <div className="space-y-2.5">
                {foodLogsToday.map((item) => (
                  <div
                    key={item.id}
                    className="surface-card-slate rounded-2xl p-4 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#F4BA68]">{item.mealType}</p>
                      <p className="font-[Montserrat] text-base font-bold text-white truncate">
                        {item.name}
                      </p>
                      <p className="text-sm text-[#C4CDD0] tabular-nums">
                        {item.calories} kcal · Proteína {item.proteinG}g · Carbos {item.carbsG}g ·
                        Grasas {item.fatG}g
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveFoodLog(item.id)}
                      aria-label={`Eliminar ${item.name}`}
                      className="min-w-[44px] min-h-[44px] rounded-full bg-[#162E27] hover:bg-[#10251F] text-[#C4CDD0] hover:text-[#F4BA68] flex items-center justify-center shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Clearly Distinguished Future Placeholders */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-3xl bg-[#162E27]/60 border border-dashed border-[#C4CDD0]/30 p-5 flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#26343A] text-[#C4CDD0] flex items-center justify-center shrink-0">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C4CDD0]">
                  Próximamente · Vista previa
                </p>
                <h3 className="font-[Montserrat] text-base font-bold text-white mt-0.5">
                  Base de datos de alimentos regionales
                </h3>
                <p className="text-sm text-[#C4CDD0] mt-1">
                  Búsqueda instantánea de ingredientes locales de Latinoamérica con porciones
                  caseras claras.
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-[#162E27]/60 border border-dashed border-[#35C8C1]/35 p-5 flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#26343A] text-[#35C8C1] flex items-center justify-center shrink-0">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#35C8C1]">
                  Próximamente · Vista previa
                </p>
                <h3 className="font-[Montserrat] text-base font-bold text-white mt-0.5">
                  Reconocimiento fotográfico asistido por IA
                </h3>
                <p className="text-sm text-[#C4CDD0] mt-1">
                  Estimación visual desde una foto de tu plato con verificación y edición manual
                  antes de guardar.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
