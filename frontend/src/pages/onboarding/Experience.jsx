import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios.js";
import OnboardingShell from "../../components/OnboardingShell.jsx";

const experienceOptions = [
  { value: "beginner", label: "Beginner", desc: "New to structured training" },
  { value: "intermediate", label: "Intermediate", desc: "6+ months experience" },
  { value: "advanced", label: "Advanced", desc: "2+ years experience" },
];

const goalOptions = [
  { value: "lose_fat", label: "Lose Fat" },
  { value: "build_muscle", label: "Build Muscle" },
  { value: "get_stronger", label: "Get Stronger" },
  { value: "all", label: "A Bit of Everything" },
];

const Experience = () => {
  const [experienceLevel, setExperienceLevel] = useState(null);
  const [goal, setGoal] = useState(null);
  const navigate = useNavigate();

  const handleContinue = async () => {
    if (!experienceLevel || !goal) return;
    await api.put("/users/onboarding", { experienceLevel, goal });
    navigate("/onboarding/availability");
  };

  return (
    <OnboardingShell
      step={3}
      title="Goals & Experience"
      description="Calibrate plan targets based on your history and aspirations."
    >
      <div className="space-y-6">
        <div>
          <p className="text-zinc-450 text-[10px] font-bold uppercase tracking-wider mb-2.5">
            What's your experience level?
          </p>
          <div className="flex flex-col gap-2">
            {experienceOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setExperienceLevel(opt.value)}
                className={`text-left px-4 py-3.5 rounded-xl border transition-all duration-150 ${
                  experienceLevel === opt.value
                    ? "border-blue-500 bg-blue-500/10"
                    : "border-zinc-800 bg-zinc-900/20 hover:border-zinc-700/60"
                }`}
              >
                <p className="text-sm font-bold text-white">{opt.label}</p>
                <p className="text-xs text-zinc-400 mt-0.5">{opt.desc}</p>
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-zinc-450 text-[10px] font-bold uppercase tracking-wider mb-2.5">
            What is your primary fitness goal?
          </p>
          <div className="grid grid-cols-2 gap-2">
            {goalOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setGoal(opt.value)}
                className={`px-4 py-3 rounded-xl border text-xs font-bold transition-all duration-150 ${
                  goal === opt.value
                    ? "border-blue-500 bg-blue-500/10 text-white"
                    : "border-zinc-800 bg-zinc-900/20 text-zinc-400 hover:border-zinc-700/60 hover:text-white"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleContinue}
          disabled={!experienceLevel || !goal}
          className="btn-primary w-full py-3 mt-4"
        >
          Continue
        </button>
      </div>
    </OnboardingShell>
  );
};

export default Experience;
