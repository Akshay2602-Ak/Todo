import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Code2, Database, Wrench, Brain } from "lucide-react";

const founders = [
  {
    name: "Akshay Kumar",
    role: "Full Stack Developer · Oracle Apps DBA · Automation Specialist",
    initials: "AK",
    skills: ["React", "Node.js", "Oracle EBS", "Python", "AI Automation", "DevOps"],
    color: "from-neon-cyan to-neon-blue",
  },
  {
    name: "Vigneswaran",
    role: "Software Developer · Oracle Apps DBA",
    initials: "VS",
    skills: ["Java", "Oracle DB", "PL/SQL", "React", "REST APIs", "Linux"],
    color: "from-neon-purple to-neon-pink",
  },
];

const stats = [
  { label: "Years combined experience", end: 8, suffix: "+" },
  { label: "Production deployments", end: 30, suffix: "+" },
  { label: "Happy clients", end: 18, suffix: "" },
  { label: "Tech stacks mastered", end: 15, suffix: "+" },
];

const Counter = ({ end, suffix = "" }: { end: number; suffix?: string }) => {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const dur = 1400;
          const start = performance.now();
          const tick = (t: number) => {
            const p = Math.min((t - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.floor(eased * end));
            if (p < 1) requestAnimationFrame(tick);
            else setVal(end);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 },
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [end]);

  return (
    <span ref={ref} className="font-display text-3xl md:text-4xl font-bold text-gradient">
      {val}
      {suffix}
    </span>
  );
};

const About = () => {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">About Us</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight">
            A two-engineer studio with{" "}
            <span className="text-gradient">enterprise-grade DNA</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            We blend full-stack engineering with deep Oracle DBA expertise to
            ship reliable, automated software for ambitious businesses. Our
            mission: replace manual work with elegant systems.
          </p>
        </motion.div>

        {/* Founders */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {founders.map((f, i) => (
            <motion.article
              key={f.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="glass neon-border rounded-3xl p-7 md:p-8 group"
            >
              <div className="flex items-center gap-4">
                <div className={`relative h-16 w-16 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center font-display text-xl font-bold text-primary-foreground shadow-neon-cyan`}>
                  {f.initials}
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold">{f.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{f.role}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {f.skills.map((s) => (
                  <span
                    key={s}
                    className="text-xs px-3 py-1.5 rounded-full bg-muted/50 border border-border text-foreground/80 hover:border-primary/50 hover:text-primary transition-colors"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Code2 className="h-4 w-4 text-primary" /> Full-stack delivery
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Database className="h-4 w-4 text-secondary" /> Oracle DBA
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Brain className="h-4 w-4 text-primary" /> AI automation
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Wrench className="h-4 w-4 text-secondary" /> DevOps
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Counters */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass rounded-2xl p-6 text-center"
            >
              <Counter end={s.end} suffix={s.suffix} />
              <p className="mt-2 text-xs md:text-sm text-muted-foreground">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
