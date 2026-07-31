import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios.js";
import OnboardingShell from "../../components/OnboardingShell.jsx";

const Gender = () => {
  const [gender, setGender] = useState(null);
  const navigate = useNavigate();

  const handleContinue = async () => {
    if (!gender) return;
    await api.put("/users/onboarding", { gender });
    navigate("/onboarding/body-stats");
  };

  return (
    <OnboardingShell
      step={1}
      title="Select Gender"
      description="We use this to establish standard baseline physiological calculation indices."
    >
      <div className="flex gap-4 mb-8">
        {["male", "female"].map((g) => (
          <button
            key={g}
            onClick={() => setGender(g)}
            className={`flex-1 py-4 rounded-xl border transition-all duration-150 font-bold text-sm tracking-wider uppercase ${
              gender === g
                ? "border-blue-500 bg-blue-500/10 text-white shadow-sm"
                : "border-zinc-800 bg-zinc-900/20 text-zinc-400 hover:border-zinc-700/60 hover:text-white"
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <button
        onClick={handleContinue}
        disabled={!gender}
        className="btn-primary w-full py-3"
      >
        Continue
      </button>
    </OnboardingShell>
  );
};

export default Gender;
