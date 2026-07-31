import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { 
  Flame, 
  Dumbbell, 
  Droplets, 
  Zap, 
  Check, 
  Calendar, 
  ArrowRight,
  TrendingUp
} from "lucide-react";
import api from "../api/axios.js";
import AppHeader from "../components/AppHeader.jsx";
import DashboardLayout from "../components/DashboardLayout.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import {
  formatDateLabel,
  getDefaultActiveDayKey,
  getDefaultActiveWeek,
  getLogDateKey,
  groupPlanWeeks,
} from "../utils/planDates.js";

const buildLogLookups = (logs) => {
  const byDateKey = new Map();
  const latestByDayName = new Map();

  logs.forEach((log) => {
    const dateKey = getLogDateKey(log);
    const currentByDate = byDateKey.get(dateKey) || {
      ...log,
      dateKey,
      workoutCompleted: false,
      mealsFollowed: false,
      waterLiters: 0,
    };

    currentByDate.workoutCompleted =
      currentByDate.workoutCompleted || Boolean(log.workoutCompleted);
    currentByDate.mealsFollowed =
      currentByDate.mealsFollowed || Boolean(log.mealsFollowed);
    currentByDate.waterLiters += Number(log.waterLiters || 0);
    if (log.weightKg !== null && log.weightKg !== undefined && log.weightKg !== "") {
      currentByDate.weightKg = Number(log.weightKg);
    }

    byDateKey.set(dateKey, currentByDate);

    const currentByDay = latestByDayName.get(log.dayName);
    if (!currentByDay || new Date(log.updatedAt || log.createdAt || log.date) > new Date(currentByDay.updatedAt || currentByDay.createdAt || currentByDay.date)) {
      latestByDayName.set(log.dayName, { ...currentByDate, dayName: log.dayName });
    }
  });

  return { byDateKey, latestByDayName };
};

const MetricCard = ({ icon: Icon, iconTone, label, value, helper }) => (
  <motion.div 
    whileHover={{ y: -2 }}
    transition={{ duration: 0.2 }}
    className="app-stat-card border border-zinc-800 bg-zinc-900/30 backdrop-blur-md relative overflow-hidden"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-transparent pointer-events-none" />
    <div className="flex items-start justify-between gap-3 relative z-10">
      <div className="min-w-0">
        <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{label}</p>
        <p className="mt-2.5 break-words text-2xl font-bold tracking-tight text-white">
          {value}
        </p>
      </div>
      <div className={`flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/10 ${iconTone}`}>
        <Icon className="h-5 w-5" />
      </div>
    </div>
    <p className="mt-4 text-xs text-zinc-400 relative z-10">{helper}</p>
  </motion.div>
);

const ReminderRow = ({ label, done, meta }) => (
  <div className="flex items-center justify-between gap-4 rounded-xl border border-zinc-800/80 bg-zinc-900/30 px-4 py-3 transition hover:bg-zinc-900/60 duration-200">
    <div className="min-w-0">
      <p className="text-sm font-semibold text-zinc-150">{label}</p>
      <p className="mt-1 text-xs text-zinc-400">{meta}</p>
    </div>
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase ${
        done 
          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
          : "bg-zinc-800/40 text-zinc-500 border border-zinc-800"
      }`}
    >
      {done ? <Check className="h-3 w-3" /> : null}
      {done ? "Done" : "Pending"}
    </span>
  </div>
);

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [plan, setPlan] = useState(null);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedWeek, setSelectedWeek] = useState(null);

  useEffect(() => {
    const load = async () => {
      const [planRes, logsRes] = await Promise.allSettled([
        api.get("/plans/latest"),
        api.get("/logs"),
      ]);

      if (planRes.status === "fulfilled") setPlan(planRes.value.data);
      if (logsRes.status === "fulfilled") setLogs(logsRes.value.data);
      setLoading(false);
    };

    load();
  }, []);

  const planWeeks = useMemo(() => groupPlanWeeks(plan), [plan]);
  const activeWeek = useMemo(() => getDefaultActiveWeek(plan), [plan]);
  const viewedWeek = selectedWeek && planWeeks.some((week) => week.weekNumber === selectedWeek)
    ? selectedWeek
    : activeWeek;
  const currentWeekDays =
    planWeeks.find((week) => week.weekNumber === viewedWeek)?.days || [];
  const activeDayKey = getDefaultActiveDayKey(plan);
  const todayPlanDay = plan?.days?.find((day) => day.dateKey === activeDayKey);

  const { byDateKey, latestByDayName } = useMemo(() => buildLogLookups(logs), [logs]);

  const resolveLogForDay = (day) =>
    byDateKey.get(day.dateKey) || latestByDayName.get(day.day);

  const todaySummary = todayPlanDay ? resolveLogForDay(todayPlanDay) : null;
  const todayWater = Number(todaySummary?.waterLiters || 0);

  const streak = useMemo(() => {
    const sorted = [...byDateKey.values()].sort((a, b) => new Date(b.date) - new Date(a.date));
    let count = 0;

    for (const entry of sorted) {
      if (!entry.workoutCompleted) break;
      count += 1;
    }

    return count;
  }, [byDateKey]);

  const weeklyActivity = useMemo(() => {
    if (currentWeekDays.length > 0) {
      return currentWeekDays.map((day) => {
        const log = resolveLogForDay(day);
        return {
          day: day.day.slice(0, 3),
          dateLabel: formatDateLabel(day.dateKey, { month: "short", day: "numeric" }),
          completed: log?.workoutCompleted ? 1 : 0,
        };
      });
    }

    return [];
  }, [currentWeekDays, byDateKey, latestByDayName]);

  const weeklyGoalPct = useMemo(() => {
    const targetDays = currentWeekDays.filter((day) => !day.isRestDay).length || user?.availableDays?.length || 7;
    const completed = weeklyActivity.filter((day) => day.completed).length;
    return Math.min(100, Math.round((completed / targetDays) * 100));
  }, [currentWeekDays, user, weeklyActivity]);

  const weeklyGoalRing = {
    background: `conic-gradient(#3B82F6 ${weeklyGoalPct}%, #27272A ${weeklyGoalPct}% 100%)`,
  };

  const greetingHour = new Date().getHours();
  const greeting =
    greetingHour < 12 ? "morning" : greetingHour < 18 ? "afternoon" : "evening";

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex flex-1 items-center justify-center min-h-[60vh]">
          <div className="card-light px-6 py-5 text-sm font-semibold text-zinc-400 border border-zinc-800 bg-zinc-900/30 backdrop-blur-md">
            Loading your dashboard...
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <AppHeader
        title={`Good ${greeting}, ${user?.name?.split(" ")[0] || "Athlete"}`}
        subtitle="Here is your fitness and nutrition overview."
      />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="mt-8 space-y-6"
      >
        {/* Metric Cards Grid */}
        <motion.div variants={itemVariants} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            icon={Flame}
            iconTone="bg-blue-500/10 text-blue-400"
            label="Calories Today"
            value={todayPlanDay ? `${todayPlanDay.totalCalories} kcal` : "-"}
            helper={todayPlanDay?.dateKey ? `For ${formatDateLabel(todayPlanDay.dateKey)}` : "Generate a plan to see this"}
          />
          <MetricCard
            icon={Dumbbell}
            iconTone="bg-emerald-500/10 text-emerald-450"
            label="Protein Today"
            value={todayPlanDay ? `${todayPlanDay.totalProtein} g` : "-"}
            helper="Pulled from your active meal plan"
          />
          <MetricCard
            icon={Droplets}
            iconTone="bg-blue-500/10 text-blue-450"
            label="Water Intake"
            value={`${todayWater.toFixed(1)} L`}
            helper="Daily hydration target: 2.5 L"
          />
          <MetricCard
            icon={Zap}
            iconTone="bg-amber-500/10 text-amber-400"
            label="Current Streak"
            value={`${streak} day${streak === 1 ? "" : "s"}`}
            helper="Consecutive logged workout days"
          />
        </motion.div>

        {/* Activity & Reminders Panel */}
        <motion.div variants={itemVariants} className="grid gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(320px,0.9fr)]">
          <section className="app-grid-panel border border-zinc-800 bg-zinc-900/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-blue-400" />
                  <h2 className="app-section-title">Activity Overview</h2>
                </div>
                <p className="app-section-subtitle">
                  {plan ? `Week ${viewedWeek} of your active plan` : "Generate a plan to populate weekly activity"}
                </p>
              </div>
              {planWeeks.length > 1 ? (
                <div className="flex items-center gap-1 rounded-xl bg-zinc-900/60 p-1 border border-zinc-800 self-start sm:self-auto">
                  {planWeeks.map((week) => (
                    <button
                      key={week.weekNumber}
                      type="button"
                      onClick={() => setSelectedWeek(week.weekNumber)}
                      className={`rounded-lg px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider transition duration-150 ${
                        viewedWeek === week.weekNumber
                          ? "bg-blue-600 text-white shadow-sm"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      Wk {week.weekNumber}
                    </button>
                  ))}
                </div>
              ) : (
                <span className="rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                  {plan ? `Week ${viewedWeek}` : "No plan"}
                </span>
              )}
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:items-center">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-36 w-36 items-center justify-center rounded-full p-2.5 relative" style={weeklyGoalRing}>
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-[#18181b]">
                    <span className="text-3xl font-extrabold tracking-tight text-white">
                      {weeklyGoalPct}%
                    </span>
                    <span className="text-[10px] font-bold text-zinc-450 uppercase tracking-widest mt-0.5">Goal</span>
                  </div>
                </div>
                <p className="mt-4 text-xs font-semibold text-zinc-300">
                  {weeklyGoalPct >= 100 ? "Weekly Target Met! 🎉" : "Keep pushing toward your target"}
                </p>
              </div>

              <div className="h-[220px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyActivity} barGap={12}>
                    <defs>
                      <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.9}/>
                        <stop offset="95%" stopColor="#2563EB" stopOpacity={0.4}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#27272A" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="day" stroke="#71717A" fontSize={11} axisLine={false} tickLine={false} />
                    <YAxis hide domain={[0, 1]} />
                    <Tooltip
                      cursor={{ fill: "rgba(255, 255, 255, 0.03)" }}
                      contentStyle={{
                        background: "#18181B",
                        border: "1px solid #27272A",
                        borderRadius: 12,
                        color: "#F4F4F5",
                      }}
                      itemStyle={{ color: "#3B82F6" }}
                      labelStyle={{ color: "#A1A1AA", fontWeight: "bold" }}
                      formatter={(value, _name, context) => [value ? "Workout completed" : "No workout logged", context?.payload?.dateLabel || ""]}
                    />
                    <Bar dataKey="completed" fill="url(#colorCompleted)" radius={[6, 6, 0, 0]} maxBarSize={32} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>

          <div className="space-y-6">
            <section className="app-grid-panel border border-zinc-800 bg-zinc-900/10">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div>
                  <h2 className="app-section-title">Today&apos;s Reminders</h2>
                  <p className="app-section-subtitle">Quick checks for your current plan</p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate("/stats")}
                  className="text-xs font-bold text-blue-400 hover:text-blue-300 transition duration-150 uppercase tracking-wider"
                >
                  Log today
                </button>
              </div>

              <div className="space-y-3">
                <ReminderRow
                  label="Drink water"
                  meta={`${todayWater.toFixed(1)} L of 2.5 L goal`}
                  done={todayWater >= 2.5}
                />
                <ReminderRow
                  label="Complete today&apos;s workout"
                  meta={todayPlanDay?.isRestDay ? "Rest day on the plan" : "Workout status from your daily log"}
                  done={Boolean(todaySummary?.workoutCompleted) || Boolean(todayPlanDay?.isRestDay)}
                />
                <ReminderRow
                  label="Log today&apos;s meals"
                  meta="Meal adherence from your daily log"
                  done={Boolean(todaySummary?.mealsFollowed)}
                />
              </div>
            </section>
          </div>
        </motion.div>

        {/* Daily Motivation Footer Banner */}
        <motion.section 
          variants={itemVariants}
          className="rounded-2xl border border-zinc-800 bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 px-6 py-5 text-white shadow-lg relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-emerald-500/5 pointer-events-none" />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between relative z-10">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-450">
                Daily Motivation
              </p>
              <p className="mt-1 text-base font-semibold text-zinc-200">
                Discipline today. Strength tomorrow.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate("/meal-plan")}
              className="inline-flex items-center justify-center rounded-xl bg-zinc-800 border border-zinc-700 px-5 py-2.5 text-xs font-bold text-zinc-200 transition hover:bg-zinc-700/80 hover:text-white duration-150"
            >
              Review plan
            </button>
          </div>
        </motion.section>
      </motion.div>
    </DashboardLayout>
  );
};

export default Dashboard;
