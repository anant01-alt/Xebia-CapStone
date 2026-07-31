import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Flame, 
  Dumbbell, 
  Utensils, 
  Droplets, 
  Calendar, 
  Sparkles, 
  Loader2, 
  AlertCircle, 
  Check,
  Compass,
  Zap,
  ChevronRight,
  TrendingUp,
  Apple
} from "lucide-react";
import api from "../api/axios.js";
import AppHeader from "../components/AppHeader.jsx";
import DashboardLayout from "../components/DashboardLayout.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import {
  formatDateLabel,
  getDefaultActiveDayKey,
  getDefaultActiveWeek,
  getTodayDateKey,
  groupPlanWeeks,
} from "../utils/planDates.js";

const mealSections = [
  ["Breakfast", "breakfast"],
  ["Lunch", "lunch"],
  ["Dinner", "dinner"],
];

const MacroStat = ({ label, value, unit, progressColor, maxValue }) => {
  const safeValue = Number(value || 0);
  const pct = Math.min(100, Math.round((safeValue / (maxValue || 1)) * 100));

  return (
    <div className="app-subtle-panel border border-zinc-800 bg-zinc-900/30 p-4">
      <p className="text-xs font-semibold text-zinc-450 uppercase tracking-wider">{label}</p>
      <p className="mt-3 text-2xl font-bold tracking-tight text-white">
        {safeValue}
        <span className="ml-1 text-xs font-semibold text-zinc-500 uppercase">{unit}</span>
      </p>
      <div className="app-progress-track mt-4">
        <div 
          className="app-progress-fill" 
          style={{ width: `${pct}%`, backgroundColor: progressColor }} 
        />
      </div>
    </div>
  );
};

const MealCard = ({ label, meal }) => {
  if (!meal) return null;

  return (
    <div className="app-list-row items-start border border-zinc-800 bg-zinc-900/20 hover:border-zinc-700/60 duration-200">
      <div className="flex min-w-0 flex-1 gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-450">
          <Utensils className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              {label}
            </p>
            <span className="app-tag text-[9px] px-2 py-0.2">AI Optimal</span>
          </div>
          <h3 className="mt-2 break-words text-base font-bold text-white leading-tight">
            {meal.name}
          </h3>
          <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold text-zinc-450">
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> P: {meal.protein}g</span>
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> C: {meal.carbs}g</span>
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" /> F: {meal.fats}g</span>
          </div>
        </div>
      </div>
      <div className="shrink-0 rounded-xl border border-zinc-800 bg-zinc-900/40 px-3.5 py-2 text-right">
        <p className="text-[9px] uppercase tracking-widest text-zinc-500 font-bold">Energy</p>
        <p className="mt-1 text-sm font-extrabold text-white">{meal.calories} kcal</p>
      </div>
    </div>
  );
};

const WorkoutExercise = ({ exercise }) => (
  <div className="app-list-row items-start border border-zinc-800 bg-zinc-900/20 hover:border-zinc-700/60 duration-200">
    <div className="min-w-0 flex-1">
      <p className="break-words text-sm font-bold text-white">{exercise.name}</p>
      <p className="mt-1 text-xs text-zinc-400 font-medium">{exercise.muscleGroup}</p>
    </div>
    <div className="shrink-0 text-right text-xs font-bold text-zinc-300">
      <p className="text-blue-400">{exercise.sets} sets</p>
      <p className="text-zinc-500 font-medium mt-0.5">{exercise.reps} reps</p>
    </div>
  </div>
);

const weekOptions = [1, 2, 3, 4];

const MealPlan = () => {
  const { user } = useAuth();
  const [plan, setPlan] = useState(null);
  const [durationWeeks, setDurationWeeks] = useState(1);
  const [startDate, setStartDate] = useState(getTodayDateKey());
  const [activeWeek, setActiveWeek] = useState(1);
  const [activeDayKey, setActiveDayKey] = useState(getTodayDateKey());
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");

  const applyPlanState = (nextPlan) => {
    setPlan(nextPlan);
    setDurationWeeks(nextPlan?.totalWeeks || 1);
    setStartDate(nextPlan?.startDate || getTodayDateKey());
    setActiveWeek(getDefaultActiveWeek(nextPlan));
    setActiveDayKey(getDefaultActiveDayKey(nextPlan));
  };

  const loadPlan = async () => {
    setLoading(true);
    try {
      const res = await api.get("/plans/latest");
      applyPlanState(res.data);
    } catch {
      setPlan(null);
      setDurationWeeks(1);
      setStartDate(getTodayDateKey());
      setActiveWeek(1);
      setActiveDayKey(getTodayDateKey());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPlan();
  }, []);

  const handleGenerate = async () => {
    setGenerating(true);
    setError("");
    try {
      const res = await api.post("/plans/generate", {
        weeks: durationWeeks,
        startDate,
      });
      applyPlanState(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not generate your plan. Please try again.");
    } finally {
      setGenerating(false);
    }
  };

  const planWeeks = useMemo(() => groupPlanWeeks(plan), [plan]);
  const currentWeekDays = planWeeks.find((week) => week.weekNumber === activeWeek)?.days || [];
  const activeDayData = plan?.days?.find((day) => day.dateKey === activeDayKey);
  const snacks = activeDayData?.meals?.snacks || [];
  const totalMealCount = mealSections.filter(([, key]) => activeDayData?.meals?.[key]).length + snacks.length;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex flex-1 items-center justify-center min-h-[60vh]">
          <div className="card-light px-6 py-5 text-sm font-semibold text-zinc-400 border border-zinc-800 bg-zinc-900/30 backdrop-blur-md">
            Loading your plan...
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <AppHeader
        title="Workout & Meal Planner"
        subtitle="Forge a cohesive training and nutrition blueprint designed by Gemini AI."
        actions={
          plan ? (
            <button 
              type="button" 
              onClick={handleGenerate} 
              disabled={generating} 
              className="btn-accent px-5 py-2 text-xs uppercase tracking-wider font-bold"
            >
              {generating ? "Refitting plan..." : "Regenerate Blueprint"}
            </button>
          ) : null
        }
      />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="mt-8 space-y-6"
      >
        {/* Setup blueprint options (if no plan exists) */}
        {!plan && !generating ? (
          <motion.section 
            variants={itemVariants} 
            className="app-grid-panel border border-zinc-850 bg-zinc-900/10 p-8 flex flex-col md:flex-row items-center gap-8 justify-between relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-emerald-500/5 pointer-events-none" />
            <div className="min-w-0 flex-1 relative z-10">
              <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/60 backdrop-blur-sm mb-4">
                <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">Forge Engine</span>
              </div>
              <h2 className="text-2xl font-extrabold text-white tracking-tight">Configure Your AI Blueprint</h2>
              <p className="mt-2 text-sm text-zinc-400 max-w-xl">
                Set your desired program span and startDate. Our AI Engine will read your onboarding stats, schedule constraints, and pain points to generate your entire blueprint.
              </p>

              <div className="grid gap-4 sm:grid-cols-2 mt-6 max-w-[460px]">
                <div>
                  <label className="mb-2 block text-xs font-bold text-zinc-400 uppercase tracking-wider">Plan Duration</label>
                  <select
                    value={durationWeeks}
                    onChange={(event) => setDurationWeeks(Number(event.target.value))}
                    className="input-field-light w-full border border-zinc-800 bg-zinc-900/60 px-4 py-3 text-sm rounded-xl focus:border-blue-500"
                  >
                    {weekOptions.map((week) => (
                      <option key={week} value={week}>
                        {week} Week{week === 1 ? "" : "s"} Program
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-xs font-bold text-zinc-400 uppercase tracking-wider">Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(event) => setStartDate(event.target.value)}
                    className="input-field-light w-full border border-zinc-800 bg-zinc-900/60 px-4 py-3 text-sm rounded-xl focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="shrink-0 relative z-10 w-full md:w-auto self-stretch md:self-auto flex items-end justify-end">
              <button 
                type="button" 
                onClick={handleGenerate} 
                className="btn-primary w-full md:w-auto px-8 py-4 text-base font-bold bg-gradient-to-r from-blue-600 to-blue-700 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5" /> Generate AI Blueprint
              </button>
            </div>
          </motion.section>
        ) : null}

        {/* Loader Screen */}
        <AnimatePresence>
          {generating && (
            <motion.section 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="app-grid-panel border border-zinc-800 bg-zinc-950 p-12 text-center flex flex-col items-center justify-center min-h-[380px]"
            >
              <div className="relative flex items-center justify-center h-16 w-16 mb-6">
                <Loader2 className="w-10 h-10 text-blue-500 animate-spin z-10" />
                <span className="absolute inline-flex h-12 w-12 rounded-full bg-blue-500/20 blur-md animate-pulse" />
              </div>
              <h2 className="text-xl font-bold tracking-tight text-white">Forging Your Personal Blueprint</h2>
              <p className="mt-2 text-sm text-zinc-400 max-w-md">
                Google Gemini is processing your age, body composition, schedule preferences, and injuries to compile custom workouts and macro-balanced nutritional targets...
              </p>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Error Notification */}
        {error ? (
          <motion.div 
            variants={itemVariants}
            className="rounded-xl border border-red-500/20 bg-red-500/10 px-5 py-4 text-sm font-semibold text-red-400 flex items-start gap-3"
          >
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-red-300">Plan Generation Halted</p>
              <p className="mt-1 font-medium text-xs text-red-400">{error}</p>
            </div>
          </motion.div>
        ) : null}

        {/* Plan Display Panel */}
        {plan && !generating ? (
          <>
            {/* Header / Week and Day Selector */}
            <motion.section variants={itemVariants} className="app-grid-panel border border-zinc-800 bg-zinc-900/10 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-transparent pointer-events-none" />
              <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between relative z-10">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-blue-400" />
                    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Plan Calendar Timeline</p>
                  </div>
                  <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-white">
                    {activeDayData?.dateKey ? formatDateLabel(activeDayData.dateKey, { weekday: "long", month: "long", day: "numeric" }) : "Select a day"}
                  </h2>
                  <p className="mt-1.5 text-xs font-semibold text-zinc-450">
                    {activeDayData?.isRestDay
                      ? "Recovery focus. Mobilize joints and active stretching to let muscles rest."
                      : `${totalMealCount} customized meal points and ${activeDayData?.workout?.exercises?.length || 0} training modules.`}
                  </p>
                </div>

                {/* Week Segmented Tabs */}
                <div className="flex flex-wrap gap-1 rounded-xl bg-zinc-900/60 p-1 border border-zinc-800 self-start xl:self-auto shrink-0">
                  {planWeeks.map((week) => (
                    <button
                      key={week.weekNumber}
                      type="button"
                      onClick={() => {
                        setActiveWeek(week.weekNumber);
                        setActiveDayKey(week.days[0]?.dateKey || activeDayKey);
                      }}
                      className={`rounded-lg px-4 py-2 text-[10px] font-bold uppercase tracking-wider transition duration-150 ${
                        activeWeek === week.weekNumber 
                          ? "bg-blue-600 text-white shadow-md" 
                          : "text-zinc-450 hover:text-white"
                      }`}
                    >
                      Week {week.weekNumber}
                    </button>
                  ))}
                </div>
              </div>

              {/* Day horizontal timeline */}
              <div className="mt-6 flex flex-wrap gap-2 border-t border-zinc-900 pt-5 relative z-10">
                {currentWeekDays.map((day) => {
                  const isSelected = activeDayKey === day.dateKey;
                  const dayPlan = plan?.days?.find((d) => d.dateKey === day.dateKey);
                  return (
                    <button
                      key={day.dateKey}
                      type="button"
                      onClick={() => setActiveDayKey(day.dateKey)}
                      className={`flex flex-col items-start gap-1 rounded-xl border px-4 py-3 text-left transition duration-150 min-w-[102px] ${
                        isSelected 
                          ? "border-blue-500 bg-blue-500/10 text-white" 
                          : "border-zinc-850 bg-zinc-900/30 text-zinc-450 hover:border-zinc-800 hover:text-white"
                      }`}
                    >
                      <span className="text-[10px] font-bold uppercase tracking-widest">{day.day.slice(0, 3)}</span>
                      <span className="text-xs font-bold mt-1">
                        {formatDateLabel(day.dateKey, { month: "short", day: "numeric" })}
                      </span>
                      {dayPlan?.isRestDay && (
                        <span className={`text-[8px] font-semibold uppercase tracking-wider px-1.5 py-0.2 rounded mt-2 ${
                          isSelected ? "bg-white/20 text-white" : "bg-zinc-800 text-zinc-400"
                        }`}>
                          Rest
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Day Macro Ring Progress Indicators */}
              <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-5 relative z-10">
                <div className="card-light border border-zinc-800 bg-zinc-900/40 flex items-center gap-4 p-5 xl:col-span-2">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                    <Flame className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-zinc-450 uppercase tracking-wider">Plan Energy</p>
                    <p className="mt-1.5 break-words text-2xl font-bold tracking-tight text-white">
                      {activeDayData?.totalCalories || 0} <span className="text-xs text-zinc-500 uppercase">kcal</span>
                    </p>
                    <p className="mt-1 text-xs text-zinc-450">
                      {activeDayData?.isRestDay ? "Rest-day balance" : "Total energy targets"}
                    </p>
                  </div>
                </div>

                <MacroStat label="Protein" value={activeDayData?.totalProtein} unit="g" progressColor="#3B82F6" maxValue={user?.weightKg ? user.weightKg * 2.2 : 180} />
                <MacroStat label="Carbs" value={activeDayData?.totalCarbs} unit="g" progressColor="#10B981" maxValue={300} />
                <MacroStat label="Fats" value={activeDayData?.totalFats} unit="g" progressColor="#F59E0B" maxValue={90} />
              </div>
            </motion.section>

            {/* Workouts and Meals Panels */}
            <motion.div variants={itemVariants} className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
              {/* Workout Plan Panel */}
              <section className="app-grid-panel border border-zinc-800 bg-zinc-900/10">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <Dumbbell className="w-4 h-4 text-blue-400" />
                      <h2 className="app-section-title">Workout Routine</h2>
                    </div>
                    <p className="app-section-subtitle">
                      {activeDayData?.isRestDay ? "Recovery-focused downtime." : activeDayData?.workout?.focus || "Workout session focus"}
                    </p>
                  </div>
                </div>

                {activeDayData?.isRestDay ? (
                  <div className="mt-6 rounded-xl border border-zinc-850 bg-zinc-900/20 p-6 text-xs text-zinc-400 leading-relaxed">
                    Today is scheduled as a recovery block. Give your muscles time to repair. Lighter active recovery work, stretching, and mobility exercises are highly recommended here.
                  </div>
                ) : (
                  <div className="mt-6 space-y-3">
                    {activeDayData?.workout?.exercises?.map((exercise, idx) => (
                      <WorkoutExercise key={`${exercise.name}-${exercise.reps}-${idx}`} exercise={exercise} />
                    ))}
                  </div>
                )}
              </section>

              {/* Meal Plan Panel */}
              <section className="app-grid-panel border border-zinc-800 bg-zinc-900/10">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <Utensils className="w-4 h-4 text-emerald-450" />
                      <h2 className="app-section-title">Nutritional Breakdown</h2>
                    </div>
                    <p className="app-section-subtitle">Fuel points customized to power your workout goals.</p>
                  </div>
                  <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 px-3 py-1.5 text-xs font-bold text-zinc-400 uppercase tracking-wide">
                    {totalMealCount} Entries
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {mealSections.map(([label, key]) => (
                    <MealCard key={key} label={label} meal={activeDayData?.meals?.[key]} />
                  ))}
                  {snacks.map((snack, index) => (
                    <MealCard key={`${snack.name}-${index}`} label={`Snack ${index + 1}`} meal={snack} />
                  ))}
                </div>
              </section>
            </motion.div>

            {/* Bottom Panel Actions & Blueprint Details */}
            <motion.section variants={itemVariants} className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
              <div className="app-grid-panel border border-zinc-800 bg-zinc-900/10">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="app-section-title">Execution Checklist</h2>
                    <p className="app-section-subtitle">Use the Stats page to keep logs updated and streak active.</p>
                  </div>
                </div>
                <div className="mt-6 grid gap-3 md:grid-cols-3">
                  <div className="app-info-tile border border-zinc-800 bg-zinc-900/20">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Target Alignment</p>
                    <p className="mt-2 text-xs text-zinc-400 leading-relaxed">Workouts and macro ratios are calibrated around your onboarding questionnaire answers.</p>
                  </div>
                  <div className="app-info-tile border border-zinc-800 bg-zinc-900/20">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Timeline Sync</p>
                    <p className="mt-2 text-xs text-zinc-400 leading-relaxed">Each training page matches exactly the dates computed from the start date parameters.</p>
                  </div>
                  <div className="app-info-tile border border-zinc-800 bg-zinc-900/20">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Feedback Loop</p>
                    <p className="mt-2 text-xs text-zinc-400 leading-relaxed">Completing and checking off meals directly affects your dashboard metric logs.</p>
                  </div>
                </div>
              </div>

              <div className="app-grid-panel border border-zinc-800 bg-zinc-900/10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-blue-400" />
                    <h2 className="app-section-title">Plan Options</h2>
                  </div>
                  <p className="app-section-subtitle">Refit settings and recompute plan range.</p>
                </div>
                <div className="mt-6 space-y-4">
                  {/* Selectors inside dashboard panel */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    <select
                      value={durationWeeks}
                      onChange={(event) => setDurationWeeks(Number(event.target.value))}
                      className="input-field-light w-full border border-zinc-800 bg-zinc-900/60 px-3 py-2 text-xs rounded-lg"
                    >
                      {weekOptions.map((week) => (
                        <option key={week} value={week}>
                          {week} Week{week === 1 ? "" : "s"} Range
                        </option>
                      ))}
                    </select>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(event) => setStartDate(event.target.value)}
                      className="input-field-light w-full border border-zinc-800 bg-zinc-900/60 px-3 py-2 text-xs rounded-lg"
                    />
                  </div>

                  <button 
                    type="button" 
                    onClick={handleGenerate} 
                    disabled={generating} 
                    className="btn-primary w-full py-3 text-sm font-bold bg-gradient-to-r from-blue-600 to-blue-700 flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" /> Rebuild {durationWeeks} Week Program
                  </button>
                  <div className="rounded-xl border border-zinc-850 bg-zinc-900/30 px-4 py-3.5 text-xs text-zinc-400 text-center font-medium">
                    Program timeline: <span className="font-semibold text-zinc-300">{plan.startDate}</span> to <span className="font-semibold text-zinc-300">{plan.days?.[plan.days.length - 1]?.dateKey || plan.startDate}</span>.
                  </div>
                </div>
              </div>
            </motion.section>
          </>
        ) : null}
      </motion.div>
    </DashboardLayout>
  );
};

export default MealPlan;
