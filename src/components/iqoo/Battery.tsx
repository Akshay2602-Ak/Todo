import { motion } from "framer-motion";
import { Zap } from "lucide-react";

const Battery = () => {
  return (
    <section id="battery" className="relative bg-black py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0" aria-hidden
           style={{ background: "radial-gradient(ellipse at right, hsl(var(--iqoo-red) / 0.2), transparent 60%)" }} />

      <div className="relative container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Circular charging visual */}
        <div className="relative h-[420px] flex items-center justify-center">
          <svg viewBox="0 0 200 200" className="w-80 h-80">
            <defs>
              <linearGradient id="bgrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="hsl(var(--iqoo-red))" />
                <stop offset="100%" stopColor="#ff8080" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="88" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
            <motion.circle
              cx="100" cy="100" r="88" fill="none"
              stroke="url(#bgrad)" strokeWidth="6" strokeLinecap="round"
              strokeDasharray="553" transform="rotate(-90 100 100)"
              initial={{ strokeDashoffset: 553 }}
              whileInView={{ strokeDashoffset: 553 * 0.2 }}
              viewport={{ once: true }}
              transition={{ duration: 2.2, ease: "easeOut" }}
              style={{ filter: "drop-shadow(0 0 10px hsl(var(--iqoo-red)))" }}
            />
            <motion.text
              x="100" y="105" textAnchor="middle" fill="white"
              style={{ fontFamily: "Inter", fontSize: 36, fontWeight: 800 }}
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              80%
            </motion.text>
            <text x="100" y="128" textAnchor="middle" fill="rgba(255,255,255,0.5)"
                  style={{ fontFamily: "Inter", fontSize: 10, letterSpacing: 3 }}>15 MIN</text>
          </svg>

          {/* Lightning bolts */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${30 + i * 25}%`,
                top: `${20 + i * 20}%`,
                color: "hsl(var(--iqoo-red))",
              }}
              animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.4 }}
            >
              <Zap className="h-6 w-6" fill="currentColor" />
            </motion.div>
          ))}
        </div>

        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-xs uppercase tracking-[0.3em]" style={{ color: "hsl(var(--iqoo-red))" }}>Battery</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-3">
              120W FlashCharge. <br />
              <span style={{ background: "var(--gradient-iqoo-text)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Days of power.
              </span>
            </h2>
            <p className="text-white/60 mt-4 max-w-md">
              A 5160mAh dual-cell battery refuels to 80% in just 15 minutes.
              Smart charge protection extends lifecycle to 1600+ cycles.
            </p>

            <div className="mt-8 space-y-3">
              {[
                { l: "0 → 50%", v: "8 min" },
                { l: "0 → 100%", v: "25 min" },
                { l: "Standby", v: "72 hrs" },
              ].map((s, i) => (
                <motion.div
                  key={s.l}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between rounded-xl px-4 py-3 border border-white/10 bg-white/[0.04]"
                >
                  <span className="text-sm text-white/70">{s.l}</span>
                  <span className="font-bold text-white">{s.v}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Battery;
