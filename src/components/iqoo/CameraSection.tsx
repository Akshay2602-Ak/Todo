import { motion } from "framer-motion";
import { Camera, Moon, Sparkles, Aperture } from "lucide-react";

const features = [
  { Icon: Aperture, title: "Sony IMX920", desc: "1/1.49\" OIS main sensor capturing 4× more light." },
  { Icon: Moon, title: "Ultra Night Mode", desc: "AI-stacked exposures for cinematic low-light frames." },
  { Icon: Sparkles, title: "AI Portrait", desc: "Dual-tone bokeh trained on 100M+ portraits." },
  { Icon: Camera, title: "8K Cinematic", desc: "Pro-grade video with real-time HDR and stabilization." },
];

const CameraSection = () => {
  return (
    <section id="camera" className="relative bg-black py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0" aria-hidden
           style={{ background: "linear-gradient(180deg, #000, hsl(var(--iqoo-red) / 0.08), #000)" }} />

      <div className="relative container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Lens visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="relative h-[420px] flex items-center justify-center"
        >
          <div className="absolute inset-0 blur-3xl rounded-full opacity-60"
               style={{ background: "radial-gradient(circle at center, hsl(var(--iqoo-red) / 0.45), transparent 60%)" }} />
          <div className="relative grid grid-cols-2 gap-6">
            {[0, 1].map((i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.08 }}
                className="relative w-48 h-48 rounded-full flex items-center justify-center"
                style={{
                  background: "radial-gradient(circle at 30% 30%, #2a0000, #000)",
                  boxShadow: "inset 0 0 30px #000, 0 0 50px hsl(var(--iqoo-red) / 0.5)",
                  border: "4px solid hsl(var(--iqoo-red))",
                }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-3 rounded-full border-2 border-dashed border-white/20"
                />
                <div className="w-24 h-24 rounded-full flex items-center justify-center"
                     style={{ background: "radial-gradient(circle, #001a33, #000)", boxShadow: "inset 0 0 20px #00f, 0 0 20px hsl(var(--iqoo-red))" }}>
                  <div className="w-10 h-10 rounded-full bg-black border border-white/20" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Copy + cards */}
        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-xs uppercase tracking-[0.3em]" style={{ color: "hsl(var(--iqoo-red))" }}>Imaging</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-3">
              See the <span style={{ background: "var(--gradient-iqoo-text)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>unseen</span>
            </h2>
            <p className="text-white/60 mt-3">Dual flagship cameras tuned by iQOO Imaging Lab.</p>
          </motion.div>

          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            {features.map(({ Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="rounded-2xl p-5 border border-white/10 bg-white/[0.04] backdrop-blur"
              >
                <Icon className="h-6 w-6 mb-3" style={{ color: "hsl(var(--iqoo-red))" }} />
                <div className="text-white font-semibold">{title}</div>
                <p className="text-xs text-white/55 mt-1.5">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CameraSection;
