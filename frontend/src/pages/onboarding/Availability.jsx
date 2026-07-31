import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios.js";
import { useAuth } from "../../context/AuthContext.jsx";
import OnboardingShell from "../../components/OnboardingShell.jsx";

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const Availability = () => {
  const [injuries, setInjuries] = useState("");
  const [selectedDays, setSelectedDays] = useState([]);
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { updateUser } = useAuth();

  const toggleDay = (day) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((entry) => entry !== day) : [...prev, day]
    );
  };

  const handleFinish = async () => {
    if (selectedDays.length === 0 || !location) return;
    setLoading(true);
    try {
      const weeklyAvailability = [1, 2, 3, 4].map((weekNumber) => ({
        weekNumber,
        days: [...selectedDays],
      }));

      await api.put("/users/onboarding", {
        injuriesOrConditions: injuries,
        availableDays: selectedDays,
        weeklyAvailability,
        workoutLocation: location,
        onboardingComplete: true,
      });
      updateUser({ onboardingComplete: true, availableDays: selectedDays, weeklyAvailability });
      navigate("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  return (
    <OnboardingShell
      step={4}
      title="Constraints & Availability"
      description="Last step: customize schedule targets and workout location."
    >
      <div className="space-y-6">
        <div>
          <label className="text-zinc-450 text-[10px] font-bold uppercase tracking-wider mb-2.5 block">
            Pain or injuries? (optional)
          </label>
          <textarea
            value={injuries}
            onChange={(e) => setInjuries(e.target.value)}
            placeholder="e.g. lower back stiffness, knee pain..."
            rows={2}
            className="input-field w-full resize-none"
          />
        </div>

        <div>
          <p className="text-zinc-450 text-[10px] font-bold uppercase tracking-wider mb-2.5">
            Which days can you work out?
          </p>
          <div className="flex flex-wrap gap-1.5">
            {days.map((day) => {
              const isSelected = selectedDays.includes(day);
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleDay(day)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all duration-150 ${
                    isSelected
                      ? "border-blue-500 bg-blue-500/10 text-white"
                      : "border-zinc-800 bg-zinc-900/20 text-zinc-400 hover:border-zinc-700/60 hover:text-white"
                  }`}
                >
                  {day.slice(0, 3)}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-zinc-450 text-[10px] font-bold uppercase tracking-wider mb-2.5">
            Where do you train?
          </p>
          <div className="flex gap-4">
            {[
              { value: "gym", label: "Gym Setup" },
              { value: "home", label: "Home / Calisthenics" },
            ].map((opt) => {
              const isSelected = location === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setLocation(opt.value)}
                  className={`flex-1 py-4 rounded-xl border font-bold text-xs uppercase tracking-wider transition-all duration-150 ${
                    isSelected
                      ? "border-blue-500 bg-blue-500/10 text-white shadow-sm"
                      : "border-zinc-800 bg-zinc-900/20 text-zinc-400 hover:border-zinc-700/60 hover:text-white"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={handleFinish}
          disabled={selectedDays.length === 0 || !location || loading}
          className="btn-primary w-full py-3 mt-4"
        >
          {loading ? "Constructing Account..." : "Generate AI Plan"}
        </button>
      </div>
    </OnboardingShell>
  );
};

export default Availability;
