import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Sparkles, 
  ShieldCheck, 
  Apple, 
  TrendingUp, 
  RefreshCw, 
  Dumbbell,
  ArrowRight,
  Sparkle
} from "lucide-react";
import { LogoMark } from "../components/AppIcons.jsx";

const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const features = [
  {
    Icon: Sparkles,
    title: "AI-Generated Plans",
    desc: "A full workout and meal plan shaped around your goals, experience level, and real schedule.",
    img: "/images/pushups-duo.jpg",
  },
  {
    Icon: ShieldCheck,
    title: "Injury-Aware Training",
    desc: "Tell us about pain or limitations once, and the generated plan will work around them.",
    img: "/images/dumbbell-overhead.jpg",
  },
  {
    Icon: Apple,
    title: "Meals That Match Your Goal",
    desc: "Calories and macros adapt to fat loss, muscle gain, or general fitness without a generic template.",
    img: "/images/healthy-bowl.jpg",
  },
  {
    Icon: TrendingUp,
    title: "Real Progress Stats",
    desc: "Log workouts, water, weight, and meal adherence, then see those changes reflected in the charts.",
    img: "/images/boxing-wrap.jpg",
  },
  {
    Icon: RefreshCw,
    title: "Adapts With You",
    desc: "Update your details and weekly availability, then regenerate a plan that reflects your current life.",
    img: "/images/bicep-curl.jpg",
  },
  {
    Icon: Dumbbell,
    title: "Gym or Home",
    desc: "Whether you train with full equipment or minimal space, the plan is built for your setup.",
    img: "/images/fitness-still-life.jpg",
  },
];

const overlay = (from, to) =>
  `linear-gradient(rgba(9,9,11,${from}), rgba(9,9,11,${to}))`;

const QuoteBanner = ({
  img,
  from,
  to,
  eyebrow,
  eyebrowClass = "text-primary",
  quote,
  size = "text-2xl md:text-3xl",
  maxW = "max-w-2xl",
}) => (
  <motion.section
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="quote-banner px-6 py-24 my-8 mx-auto max-w-6xl interactive-card relative overflow-hidden"
    style={{
      backgroundImage: `${overlay(from, to)}, url('${img}')`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  >
    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-transparent to-emerald-500/5 pointer-events-none" />
    <div className={`mx-auto ${maxW} text-center relative z-10`}>
      {eyebrow ? (
        <p
          className={`mb-4 text-xs font-bold uppercase tracking-[0.3em] ${eyebrowClass}`}
        >
          {eyebrow}
        </p>
      ) : null}
      <p className={`${size} font-medium italic leading-relaxed text-zinc-100`}>
        {quote}
      </p>
    </div>
  </motion.section>
);

const Landing = () => {
  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 selection:bg-blue-500/30 selection:text-white">
      {/* Floating Header */}
      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/70 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <button
            type="button"
            onClick={() => scrollTo("home")}
            className="flex items-center gap-3 text-left transition hover:opacity-90"
          >
            <LogoMark className="h-10 w-10 shrink-0" />
            <div>
              <p className="text-base font-bold tracking-[0.15em] text-white">
                FORGE AI
              </p>
              <p className="text-[10px] font-semibold tracking-[0.1em] text-zinc-400 uppercase">
                AI Fitness Coach
              </p>
            </div>
          </button>

          <div className="hidden items-center gap-8 md:flex">
            <button
              onClick={() => scrollTo("home")}
              className="text-sm font-medium text-zinc-300 transition hover:text-white"
            >
              Home
            </button>
            <button
              onClick={() => scrollTo("features")}
              className="text-sm font-medium text-zinc-300 transition hover:text-white"
            >
              Features
            </button>
            <button
              onClick={() => scrollTo("about")}
              className="text-sm font-medium text-zinc-300 transition hover:text-white"
            >
              About
            </button>
          </div>

          <Link to="/login" className="btn-primary px-5 py-2 text-sm bg-gradient-to-r from-blue-600 to-blue-700">
            Login
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24 text-center"
        style={{
          backgroundImage: `${overlay(0.75, 0.95)}, url('/images/hero-barn-gym.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Glow Spheres */}
        <div className="glow-blob -left-24 top-24 h-72 w-72 bg-blue-600/10 animate-floatSlow" />
        <div className="glow-blob -right-16 bottom-24 h-80 w-80 bg-emerald-500/10 animate-floatSlower" />

        <div className="relative mx-auto max-w-4xl z-10 flex flex-col items-center">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow-badge inline-flex items-center gap-2"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
            </span>
            <span className="text-[10px] text-zinc-400 font-semibold uppercase tracking-wider">
              Forge your peak physique
            </span>
          </motion.span>

          <motion.h2 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 text-4xl font-extrabold tracking-tight leading-[1.1] text-white md:text-7xl max-w-3xl"
          >
            Your Personal <span className="hero-gradient-text bg-gradient-to-r from-blue-500 via-blue-400 to-emerald-400 bg-clip-text text-transparent">AI Coach</span>
            <br /> for Fitness &amp; Nutrition
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-base md:text-lg font-normal text-zinc-400 leading-relaxed"
          >
            Forge AI turns your profile, goals, injuries, and busy calendar into structured, dynamic workout + meal plans generated by Google Gemini.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row w-full sm:w-auto"
          >
            <Link to="/signup" className="btn-primary px-8 py-3.5 text-base w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-700 flex items-center justify-center gap-2">
              Start Redefining Yourself <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => scrollTo("features")}
              className="rounded-xl border border-zinc-800 bg-zinc-900/50 px-8 py-3.5 text-base font-semibold text-zinc-300 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-950 w-full sm:w-auto hover:text-white"
            >
              Explore Features
            </button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-16 text-xs font-semibold text-zinc-650 uppercase tracking-[0.2em]"
          >
            Scroll to discover
          </motion.p>
        </div>
      </section>

      {/* Quote Banner 1 */}
      <QuoteBanner
        img="/images/kettlebell-silhouette.jpg"
        from={0.65}
        to={0.9}
        eyebrow="Forge Consistency"
        quote='"Discipline is choosing between what you want now and what you want most. True strength is forged in the struggle."'
      />

      {/* Features Section */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-28 relative">
        <div className="mb-20 text-center relative z-10">
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/40 backdrop-blur-sm mb-4">
            <Sparkle className="w-3.5 h-3.5 text-blue-500" />
            <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">Features</span>
          </div>
          <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
            Everything you need, built by AI
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-sm text-zinc-400">
            A cohesive fitness journey with workout and nutrition plans engineered for your constraints.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 relative z-10">
          {features.map(({ Icon, title, desc, img }) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="interactive-card group overflow-hidden border border-zinc-800/80 bg-zinc-900/20 backdrop-blur-sm"
            >
              <div
                className="h-40 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `${overlay(0.35, 0.95)}, url('${img}')` }}
              />
              <div className="p-6">
                <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h4 className="mb-2.5 text-base font-bold text-white group-hover:text-blue-400 transition-colors duration-200">{title}</h4>
                <p className="text-sm font-medium leading-relaxed text-zinc-400">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Quote Banner 2 */}
      <QuoteBanner
        img="/images/healthy-bowl.jpg"
        from={0.65}
        to={0.9}
        eyebrow="Fuel Your Machine"
        eyebrowClass="text-emerald-400"
        quote='"Every meal is a chance to nourish the body you are building. Forge your energy, clean and consistent."'
      />

      {/* About Section */}
      <motion.section
        id="about"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="relative border-t border-zinc-900 px-6 py-28 mx-auto max-w-6xl my-8 rounded-2xl overflow-hidden"
        style={{
          backgroundImage: `${overlay(0.85, 0.95)}, url('/images/dont-give-up.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="mx-auto max-w-3xl text-center relative z-10">
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/40 backdrop-blur-sm mb-4">
            <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">About Forge</span>
          </div>
          <h3 className="mb-6 text-3xl md:text-4xl font-bold text-white tracking-tight">
            Why FORGE AI exists
          </h3>
          <p className="mb-6 text-base leading-relaxed text-zinc-300">
            Cookie-cutter workout plans and templates fail because they do not adjust to your physical constraints, busy schedule, or changing lifestyle. Forge AI was built to solve this by engineering a custom coach that listens to your profile and molds a unique plan around you.
          </p>
          <p className="text-base leading-relaxed text-zinc-300">
            Tell us about your preferences once. Update details when life gets busy. Receive a newly generated plan instantly, backed by daily logs and progress charts.
          </p>
        </div>
      </motion.section>

      {/* Call to Action Section */}
      <section
        className="px-6 py-28 text-center mx-auto max-w-6xl my-8 rounded-2xl relative overflow-hidden border border-zinc-850"
        style={{
          backgroundImage: `${overlay(0.8, 0.95)}, url('/images/be-fit-food.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-emerald-500/5 pointer-events-none" />
        <div className="relative z-10">
          <h3 className="mb-6 text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Ready to Forge Your Peak?
          </h3>
          <p className="mx-auto mb-10 max-w-md text-zinc-400 text-sm md:text-base">
            No credit cards required. Instantly generate your first AI workout and nutrition regime today.
          </p>
          <Link to="/signup" className="btn-primary px-8 py-3.5 text-base bg-gradient-to-r from-blue-600 to-blue-700">
            Get Started Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950 py-12 text-center text-xs font-semibold text-zinc-500 tracking-wider uppercase">
        © {new Date().getFullYear()} FORGE AI — Engineered for Performance
      </footer>
    </div>
  );
};

export default Landing;
