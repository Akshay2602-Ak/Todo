import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Basic",
    price: "$499",
    blurb: "Perfect for landing pages and small business sites.",
    features: [
      "Up to 5 pages",
      "Responsive design",
      "Basic SEO setup",
      "1 round of revisions",
      "2 weeks delivery",
    ],
    highlight: false,
  },
  {
    name: "Standard",
    price: "$1,499",
    blurb: "For startups needing a full web app or SaaS MVP.",
    features: [
      "Custom web application",
      "Auth & database integration",
      "Admin dashboard",
      "Deployment & CI/CD",
      "30 days support",
    ],
    highlight: true,
  },
  {
    name: "Premium",
    price: "Custom",
    blurb: "End-to-end AI automation, custom software & DevOps.",
    features: [
      "Dedicated engineering team",
      "AI automation workflows",
      "Oracle / DB engineering",
      "DevOps & monitoring",
      "Priority 24/7 support",
    ],
    highlight: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="relative py-24 md:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Pricing</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight">
            Transparent plans for{" "}
            <span className="text-gradient">every stage</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            Simple, upfront pricing. No hidden fees. Custom quotes available
            for enterprise engagements.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className={`relative rounded-3xl p-8 flex flex-col ${
                p.highlight
                  ? "bg-gradient-to-b from-primary/10 to-secondary/10 neon-border glow-cyan"
                  : "glass neon-border"
              }`}
            >
              {p.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-gradient-primary px-3 py-1 text-[10px] uppercase tracking-wider font-semibold text-primary-foreground shadow-neon-cyan">
                  <Sparkles className="h-3 w-3" /> Most Popular
                </div>
              )}

              <h3 className="font-display text-xl font-semibold">{p.name}</h3>
              <p className="text-sm text-muted-foreground mt-2 min-h-[40px]">
                {p.blurb}
              </p>

              <div className="mt-6">
                <span className="font-display text-4xl font-bold text-gradient">
                  {p.price}
                </span>
                {p.price !== "Custom" && (
                  <span className="text-muted-foreground text-sm"> / project</span>
                )}
              </div>

              <ul className="mt-6 space-y-3 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-foreground/90">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-8 inline-flex justify-center rounded-full px-5 py-3 text-sm font-semibold transition-transform hover:scale-105 ${
                  p.highlight
                    ? "bg-gradient-primary text-primary-foreground shadow-neon-cyan"
                    : "border border-border text-foreground hover:border-primary/60"
                }`}
              >
                Choose {p.name}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
