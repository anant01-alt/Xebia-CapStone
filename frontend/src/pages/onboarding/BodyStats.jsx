import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios.js";
import OnboardingShell from "../../components/OnboardingShell.jsx";

const BodyStats = () => {
  const [form, setForm] = useState({ age: "", heightCm: "", weightKg: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleContinue = async () => {
    if (!form.age || !form.heightCm || !form.weightKg) {
      setError("Please fill in all three fields");
      return;
    }
    await api.put("/users/onboarding", {
      age: Number(form.age),
      heightCm: Number(form.heightCm),
      weightKg: Number(form.weightKg),
    });
    navigate("/onboarding/experience");
  };

  return (
    <OnboardingShell
      step={2}
      title="Body Composition"
      description="Enter your stats so the AI can compute correct metabolic targets."
    >
      <form onSubmit={(e) => { e.preventDefault(); handleContinue(); }} className="space-y-4">
        {error && (
          <div className="text-red-400 text-xs font-semibold bg-red-500/10 p-3 rounded-xl border border-red-500/10">
            {error}
          </div>
        )}

        <div className="space-y-4 mb-6">
          <div>
            <label className="text-zinc-450 text-[10px] font-bold uppercase tracking-wider mb-2 block">Age</label>
            <input
              name="age"
              type="number"
              min="10"
              max="100"
              placeholder="e.g. 22"
              value={form.age}
              onChange={handleChange}
              className="input-field w-full"
              required
            />
          </div>
          <div>
            <label className="text-zinc-450 text-[10px] font-bold uppercase tracking-wider mb-2 block">
              Height (cm)
            </label>
            <input
              name="heightCm"
              type="number"
              min="100"
              max="250"
              placeholder="e.g. 175"
              value={form.heightCm}
              onChange={handleChange}
              className="input-field w-full"
              required
            />
          </div>
          <div>
            <label className="text-zinc-450 text-[10px] font-bold uppercase tracking-wider mb-2 block">
              Weight (kg)
            </label>
            <input
              name="weightKg"
              type="number"
              min="30"
              max="300"
              placeholder="e.g. 70"
              value={form.weightKg}
              onChange={handleChange}
              className="input-field w-full"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="btn-primary w-full py-3"
        >
          Continue
        </button>
      </form>
    </OnboardingShell>
  );
};

export default BodyStats;
