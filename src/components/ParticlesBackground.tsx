import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

/**
 * Animated particles background — pure CSS+motion, no canvas.
 * Renders glowing floating dots in absolute layer.
 */
const ParticlesBackground = ({ count = 28 }: { count?: number }) => {
  const reduce = useReducedMotion();
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 2,
        delay: Math.random() * 6,
        duration: 8 + Math.random() * 8,
        hue: Math.random() > 0.5 ? "var(--neon-cyan)" : "var(--neon-purple)",
      })),
    [count],
  );

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: `hsl(${p.hue})`,
            boxShadow: `0 0 12px hsl(${p.hue} / 0.8), 0 0 24px hsl(${p.hue} / 0.4)`,
          }}
          animate={
            reduce
              ? undefined
              : {
                  y: [0, -30, 0],
                  opacity: [0.2, 0.9, 0.2],
                }
          }
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export default ParticlesBackground;
