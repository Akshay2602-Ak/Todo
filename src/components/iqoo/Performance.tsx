import { motion } from "framer-motion";
import { Cpu, Gamepad2, Snowflake, BatteryCharging } from "lucide-react";

const cards = [
  { Icon: Cpu, title: "Snapdragon 8 Gen 2", desc: "4nm flagship silicon. 35% faster CPU, 25% faster GPU.", metric: "1.5M+ AnTuTu" },
  { Icon: Gamepad2, title: "Q1 Gaming Chip", desc: "Dedicated visual processor. Frame interpolation up to 144 FPS.", metric: "144 FPS" },
  { Icon: Snowflake, title: "Vapor Cooling 6K", desc: "6000mm² ultra-large chamber. Sustained peak performance.", metric: "-12°C" },
  { Icon: BatteryCharging, title: "120W FlashCharge", desc: "0 → 50% in 8 minutes. Full charge in under 25.", metric: "5160 mAh" },
];

const Performance = () => {
  return (
    <section id="performance" className="relative bg-black py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" aria-hidden />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-3xl"
           style={{ background: "radial-gradient(circle, hsl(var(--iqoo-red) / 0.3), transparent 70%)" }} aria-hidden />

      <div className="relative container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-xs uppercase tracking-[0.3em]" style={{ color: "hsl(var(--iqoo-red))" }}>Performance</p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-white mt-3">
            Built for the <span style={{ background: "var(--gradient-iqoo-text)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>fast lane</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map(({ Icon, title, desc, metric }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="relative rounded-2xl p-6 bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/10 group overflow-hidden"
              style={{ boxShadow: "0 0 0 1px hsl(var(--iqoo-red) / 0.15), 0 20px 50px -20px hsl(var(--iqoo-red) / 0.3)" }}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                   style={{ background: "radial-gradient(circle at top, hsl(var(--iqoo-red) / 0.25), transparent 70%)" }} />
              <div className="relative">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                     style={{ background: "var(--gradient-iqoo)", boxShadow: "var(--shadow-iqoo)" }}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className="text-2xl font-display font-bold text-white">{metric}</div>
                <div className="text-sm font-semibold text-white/90 mt-2">{title}</div>
                <p className="text-xs text-white/55 mt-2 leading-relaxed">{desc}</p>

                {/* animated bar */}
                <div className="mt-5 h-1 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${70 + i * 7}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.2 + i * 0.1 }}
                    className="h-full rounded-full"
                    style={{ background: "var(--gradient-iqoo)" }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Performance;
