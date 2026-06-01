import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles, Code2, Database, Bot, Cloud, Cpu } from "lucide-react";
import ParticlesBackground from "./ParticlesBackground";

const floatingIcons = [
  { Icon: Code2, label: "React", x: "8%", y: "22%", delay: 0, color: "var(--neon-cyan)" },
  { Icon: Bot, label: "AI", x: "85%", y: "18%", delay: 1.2, color: "var(--neon-purple)" },
  { Icon: Database, label: "Oracle DB", x: "12%", y: "72%", delay: 0.6, color: "var(--neon-blue)" },
  { Icon: Cloud, label: "DevOps", x: "82%", y: "70%", delay: 1.8, color: "var(--neon-cyan)" },
  { Icon: Cpu, label: "Automation", x: "50%", y: "12%", delay: 0.3, color: "var(--neon-purple)" },
];

const Hero = () => {
  const reduce = useReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden animated-gradient-bg pt-28 pb-20"
    >
      <div className="absolute inset-0 grid-bg" aria-hidden />
      <ParticlesBackground count={32} />

      {/* Floating tech cards */}
      <div className="absolute inset-0 hidden md:block pointer-events-none" aria-hidden>
        {floatingIcons.map(({ Icon, label, x, y, delay, color }, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{ left: x, top: y }}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={
              reduce
                ? { opacity: 1, scale: 1 }
                : { opacity: 1, scale: 1, y: [0, -16, 0] }
            }
            transition={{
              opacity: { duration: 0.8, delay },
              scale: { duration: 0.8, delay },
              y: { duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay },
            }}
          >
            <div
              className="glass neon-border rounded-2xl px-4 py-3 flex items-center gap-2"
              style={{ boxShadow: `0 0 24px hsl(${color} / 0.3)` }}
            >
              <Icon className="h-5 w-5" style={{ color: `hsl(${color})` }} />
              <span className="text-xs font-medium text-foreground/90">{label}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="container relative z-10 text-center max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 mb-8"
        >
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-xs font-medium text-muted-foreground">
            Premium freelance tech studio · Available for projects
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight"
        >
          We build{" "}
          <span className="text-gradient">intelligent software</span>
          <br />
          that automates your business.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-6 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto"
        >
          AV Automation & AI Solutions is a freelance tech studio crafting
          high-performance web apps, AI automation, and custom enterprise
          systems — engineered by Oracle DBAs and full-stack developers.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground pulse-glow hover:scale-105 transition-transform"
          >
            Hire Us
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full glass neon-border px-7 py-3.5 text-sm font-semibold text-foreground hover:scale-105 transition-transform"
          >
            View Our Work
          </a>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {[
            { v: "20+", l: "Projects Delivered" },
            { v: "100%", l: "Client Satisfaction" },
            { v: "5★", l: "Average Rating" },
            { v: "24/7", l: "Support" },
          ].map((s) => (
            <div key={s.l} className="glass rounded-2xl p-4 text-center">
              <div className="font-display text-2xl md:text-3xl font-bold text-gradient">
                {s.v}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
