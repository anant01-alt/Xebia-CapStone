import AppBrand from "./AppBrand.jsx";
import OnboardingProgress from "./OnboardingProgress.jsx";

const OnboardingShell = ({
  step,
  total = 4,
  title,
  description,
  children,
  action,
}) => (
  <div className="min-h-screen bg-app-page flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
    <div className="glow-blob -left-12 top-16 h-72 w-72 bg-blue-600/10 animate-floatSlow" />
    <div className="glow-blob -right-12 bottom-20 h-80 w-80 bg-emerald-500/10 animate-floatSlower" />

    <div className="w-full max-w-[460px] rounded-2xl border border-zinc-850 bg-zinc-900/30 backdrop-blur-md p-8 shadow-[0_8px_32px_rgba(0,0,0,0.4)] relative z-10">
      <AppBrand className="mb-6 justify-center" />
      <OnboardingProgress step={step} total={total} />

      <div className="mb-8 text-center">
        <h1 className="text-2xl font-extrabold tracking-tight text-white">
          {title}
        </h1>
        {description ? (
          <p className="mt-2 text-xs font-semibold leading-relaxed text-zinc-400">
            {description}
          </p>
        ) : null}
      </div>

      {children}

      {action ? <div className="mt-8 flex justify-center">{action}</div> : null}
    </div>
  </div>
);

export default OnboardingShell;
