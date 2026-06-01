import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import Phone3D from "./Phone3D";

const Showcase = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotation = useTransform(scrollYProgress, [0, 1], [-1.6, 1.6]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.05, 0.9]);

  return (
    <section id="showcase" ref={ref} className="relative bg-black py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, hsl(var(--iqoo-red) / 0.2), transparent 60%)" }} aria-hidden />

      <div className="relative container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-xs uppercase tracking-[0.3em]" style={{ color: "hsl(var(--iqoo-red))" }}>360° Showcase</p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-white mt-3">
            Every angle, <span style={{ background: "var(--gradient-iqoo-text)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>engineered to impress</span>
          </h2>
          <p className="text-white/60 mt-4">Scroll to rotate. Dual flagship cameras, glass-back finish, and an alloy frame milled to perfection.</p>
        </motion.div>

        <motion.div style={{ scale }} className="relative h-[560px] md:h-[680px] mx-auto max-w-3xl">
          <div
            aria-hidden
            className="absolute inset-0 rounded-[3rem] blur-3xl"
            style={{ background: "radial-gradient(circle at center, hsl(var(--iqoo-red) / 0.35), transparent 70%)" }}
          />
          <RotatingCanvas rotation={rotation} />
        </motion.div>

        <div className="mt-12 grid sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {[
            { t: "Dual 50MP", s: "Sony IMX920 + Ultrawide" },
            { t: "6.78\" AMOLED", s: "1.5K · 144Hz · 3000 nits" },
            { t: "Alloy Frame", s: "Aerospace-grade · IP54" },
          ].map((c) => (
            <div key={c.t} className="glass rounded-2xl p-5 text-center" style={{ borderColor: "hsl(var(--iqoo-red) / 0.3)" }}>
              <div className="text-white font-bold text-lg">{c.t}</div>
              <div className="text-xs text-white/60 mt-1">{c.s}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const RotatingCanvas = ({ rotation }: { rotation: any }) => {
  const r = useTransform(rotation, (v: number) => v);
  // Pass via key prop change — simpler: inline component reading motion value
  return (
    <motion.div className="w-full h-full" style={{ rotateY: r }}>
      <Phone3D />
    </motion.div>
  );
};

export default Showcase;
