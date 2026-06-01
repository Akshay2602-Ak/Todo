import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Founder, RetailFlow",
    quote:
      "AV Automation rebuilt our order pipeline from scratch. We went from 4 hours of manual work daily to fully automated. Incredible team.",
    rating: 5,
  },
  {
    name: "Rahul Mehta",
    role: "CTO, DataNova",
    quote:
      "Their Oracle DBA expertise saved us during a critical migration. Clean code, smart automation, and zero downtime.",
    rating: 5,
  },
  {
    name: "Sneha Kapoor",
    role: "Owner, UrbanStays PG",
    quote:
      "The PG management app they built transformed our business. Tenants love it, and our revenue tracking is finally accurate.",
    rating: 5,
  },
  {
    name: "Arjun Iyer",
    role: "Product Lead, LaunchPadX",
    quote:
      "From hero design to deployment in two weeks. Communication was sharp and the final product looks like a million dollars.",
    rating: 5,
  },
];

const Testimonials = () => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % testimonials.length), 6000);
    return () => clearInterval(id);
  }, []);

  const t = testimonials[idx];
  const next = () => setIdx((i) => (i + 1) % testimonials.length);
  const prev = () => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="relative py-24 md:py-32">
      <div className="container max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">
            Testimonials
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight">
            Trusted by{" "}
            <span className="text-gradient">growing teams</span>
          </h2>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.5 }}
              className="glass neon-border rounded-3xl p-8 md:p-12 text-center relative"
            >
              <Quote className="h-10 w-10 text-primary/40 mx-auto mb-4" />
              <p className="text-lg md:text-xl text-foreground/90 leading-relaxed">
                "{t.quote}"
              </p>
              <div className="mt-6 flex justify-center gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <div className="mt-4">
                <p className="font-semibold">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="h-10 w-10 rounded-full glass neon-border flex items-center justify-center hover:scale-110 transition-transform"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => setIdx(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === idx ? "w-8 bg-gradient-primary" : "w-2 bg-muted"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Next testimonial"
              className="h-10 w-10 rounded-full glass neon-border flex items-center justify-center hover:scale-110 transition-transform"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
