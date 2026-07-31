const OnboardingProgress = ({ step, total = 4 }) => (
  <div className="w-full max-w-xs mb-8 mx-auto">
    <p className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-2.5 text-center">
      Step {step} of {total}
    </p>
    <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden border border-zinc-900">
      <div
        className="h-full bg-blue-500 transition-all duration-300 rounded-full"
        style={{ width: `${(step / total) * 100}%` }}
      />
    </div>
  </div>
);

export default OnboardingProgress;
