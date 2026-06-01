import { motion } from "framer-motion";
import { Gamepad2, Zap } from "lucide-react";

const Gaming = () => {
  return (
    <section id="gaming" className="relative bg-black py-28 overflow-hidden">
      {/* Cyberpunk grid */}
      <div className="absolute inset-0" aria-hidden>
        <div className="absolute inset-0" style={{
          background: "linear-gradient(180deg, #000 0%, #1a0000 50%, #000 100%)",
        }} />
        <div className="absolute inset-x-0 bottom-0 h-1/2"
             style={{
               backgroundImage:
                 "linear-gradient(hsl(var(--iqoo-red) / 0.35) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--iqoo-red) / 0.35) 1px, transparent 1px)",
               backgroundSize: "60px 60px",
               transform: "perspective(600px) rotateX(60deg)",
               transformOrigin: "bottom",
               maskImage: "linear-gradient(180deg, transparent, black)",
             }} />
      </div>

      {/* Red smoke particles */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full blur-2xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: 80 + Math.random() * 120,
              height: 80 + Math.random() * 120,
              background: "hsl(var(--iqoo-red) / 0.25)",
            }}
            animate={{ x: [0, 30, 0], y: [0, -40, 0], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 8 + Math.random() * 6, repeat: Infinity, delay: Math.random() * 4 }}
          />
        ))}
      </div>

      <div className="relative container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6"
          style={{ background: "hsl(var(--iqoo-red) / 0.15)", border: "1px solid hsl(var(--iqoo-red) / 0.5)" }}
        >
          <Gamepad2 className="h-4 w-4 text-white" />
          <span className="text-xs font-bold text-white tracking-wider">GAMING MODE</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-5xl md:text-7xl xl:text-8xl font-black text-white tracking-tight"
        >
          144 FPS{" "}
          <motion.span
            animate={{ textShadow: ["0 0 20px #ff2020", "0 0 60px #ff2020", "0 0 20px #ff2020"] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ color: "hsl(var(--iqoo-red))" }}
          >
            Ultra Gaming
          </motion.span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-white/60 max-w-2xl mx-auto mt-6"
        >
          Q1 visual processor + Vapor Cooling + 4D Game Vibration. Drop into BGMI, Genshin Impact,
          and COD Mobile at flagship frame rates without thermal throttle.
        </motion.p>

        <div className="mt-12 grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {[
            { v: "144", l: "FPS" },
            { v: "0.5ms", l: "Touch Latency" },
            { v: "4D", l: "Haptic Engine" },
          ].map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl p-6 backdrop-blur"
              style={{
                background: "linear-gradient(180deg, hsl(var(--iqoo-red) / 0.15), transparent)",
                border: "1px solid hsl(var(--iqoo-red) / 0.4)",
                boxShadow: "0 0 30px hsl(var(--iqoo-red) / 0.2)",
              }}
            >
              <Zap className="h-5 w-5 mx-auto mb-2" style={{ color: "hsl(var(--iqoo-red))" }} />
              <div className="font-display text-4xl font-black text-white">{s.v}</div>
              <div className="text-xs uppercase tracking-widest text-white/60 mt-1">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gaming;
