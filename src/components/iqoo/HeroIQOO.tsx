import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Zap } from "lucide-react";
import Phone3D from "./Phone3D";

const HeroIQOO = () => {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-black">
      {/* Animated red ambience */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 60%, hsl(var(--iqoo-red) / 0.35), transparent 55%), radial-gradient(ellipse at 80% 10%, hsl(var(--iqoo-red) / 0.18), transparent 50%), #000",
        }}
      />
      <div className="absolute inset-0 grid-bg opacity-30" aria-hidden />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,
              background: i % 3 === 0 ? "#ffffff" : "#ff2020",
              boxShadow: `0 0 10px ${i % 3 === 0 ? "#fff" : "#ff2020"}`,
            }}
            animate={{ y: [0, -40, 0], opacity: [0.2, 0.9, 0.2] }}
            transition={{ duration: 6 + Math.random() * 6, repeat: Infinity, delay: Math.random() * 4 }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-6 pt-28 pb-12 min-h-screen grid lg:grid-cols-2 gap-8 items-center">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 mb-6"
            style={{ borderColor: "hsl(var(--iqoo-red) / 0.4)" }}
          >
            <Sparkles className="h-4 w-4" style={{ color: "hsl(var(--iqoo-red))" }} />
            <span className="text-xs font-medium text-white/80">New Flagship · 2026 Edition</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-black leading-[0.95] tracking-tight text-white"
          >
            iQOO{" "}
            <span
              style={{
                background: "var(--gradient-iqoo-text)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Neo 9 Pro
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-5 text-2xl md:text-3xl font-light text-white/90"
          >
            Power Meets <span style={{ color: "hsl(var(--iqoo-red))" }}>Performance</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-4 text-base text-white/60 max-w-xl mx-auto lg:mx-0"
          >
            Snapdragon 8 Gen 2 · 144Hz AMOLED · 120W FlashCharge · Sony IMX920 dual cameras —
            engineered for cinematic gaming and pro-grade creation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <a
              href="#buy"
              className="group inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-bold text-white transition-transform hover:scale-105"
              style={{ background: "var(--gradient-iqoo)", boxShadow: "var(--shadow-iqoo)" }}
            >
              Buy Now
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#performance"
              className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-bold text-white border border-white/20 bg-white/5 backdrop-blur hover:bg-white/10 transition"
            >
              <Zap className="h-4 w-4" />
              Explore Features
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-12 grid grid-cols-3 gap-3 max-w-md mx-auto lg:mx-0"
          >
            {[
              { v: "144", l: "Hz Display" },
              { v: "120W", l: "FlashCharge" },
              { v: "8 Gen 2", l: "Snapdragon" },
            ].map((s) => (
              <div key={s.l} className="glass rounded-2xl p-3 text-center" style={{ borderColor: "hsl(var(--iqoo-red) / 0.25)" }}>
                <div className="font-display text-xl md:text-2xl font-bold text-white">{s.v}</div>
                <div className="text-[10px] uppercase tracking-wider text-white/50 mt-1">{s.l}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* 3D Phone */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="relative h-[480px] md:h-[620px] lg:h-[720px]"
        >
          {/* Red neon glow disk behind phone */}
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, hsl(var(--iqoo-red) / 0.5), transparent 65%)" }}
          />
          <Phone3D />
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/40 text-xs tracking-widest uppercase">
        Scroll to explore
      </div>
    </section>
  );
};

export default HeroIQOO;
