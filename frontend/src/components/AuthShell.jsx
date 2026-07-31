import { Link } from "react-router-dom";
import AppBrand from "./AppBrand.jsx";

const AuthShell = ({ title, subtitle, children, footer }) => (
  <div className="min-h-screen bg-app-page flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
    <div className="glow-blob -left-12 top-16 h-72 w-72 bg-blue-600/10 animate-floatSlow" />
    <div className="glow-blob -right-12 bottom-20 h-80 w-80 bg-emerald-500/10 animate-floatSlower" />

    <div className="w-full max-w-[420px] rounded-2xl border border-zinc-850 bg-zinc-900/30 backdrop-blur-md p-8 shadow-[0_8px_32px_rgba(0,0,0,0.4)] relative z-10">
      <div className="flex justify-center mb-8">
        <AppBrand as={Link} to="/" compact={false} />
      </div>

      <div className="mb-6 text-center">
        <h1 className="text-2xl font-extrabold tracking-tight text-white">
          {title}
        </h1>
        <p className="mt-2 text-xs font-medium text-zinc-400">
          {subtitle}
        </p>
      </div>

      {children}

      {footer ? (
        <div className="mt-6 text-center text-xs font-semibold text-zinc-500 hover:text-zinc-400 transition-colors duration-150">
          {footer}
        </div>
      ) : null}
    </div>
  </div>
);

export default AuthShell;
