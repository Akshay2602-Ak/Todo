import { motion } from "framer-motion";
import { ExternalLink, ShieldCheck, ShoppingCart, Building2, Globe } from "lucide-react";

const projects = [
  {
    title: "OpsGuardian",
    tag: "Internal Ops Automation",
    icon: ShieldCheck,
    problem:
      "Operations teams wasted hours on manual log audits and incident triage across multiple Oracle environments.",
    solution:
      "An AI-assisted dashboard that ingests logs, classifies incidents and auto-generates remediation playbooks.",
    stack: ["React", "Node.js", "Oracle DB", "OpenAI", "Docker"],
    accent: "from-neon-cyan to-neon-blue",
  },
  {
    title: "E-commerce Automation System",
    tag: "Retail · Workflow",
    icon: ShoppingCart,
    problem:
      "A Shopify-style merchant struggled with order syncing, inventory drift and manual invoicing.",
    solution:
      "Headless backend that orchestrates orders, syncs inventory in real time and emits automated invoices and reports.",
    stack: ["React", "Express", "PostgreSQL", "Stripe", "Webhooks"],
    accent: "from-neon-purple to-neon-pink",
  },
  {
    title: "PG Management App",
    tag: "Property · SaaS",
    icon: Building2,
    problem:
      "Paying-guest hostel owners managed tenants, rent and complaints over WhatsApp and spreadsheets.",
    solution:
      "Multi-tenant web app with rooms, billing, complaints and analytics — accessible to owners and tenants.",
    stack: ["React", "Tailwind", "Supabase", "TypeScript"],
    accent: "from-neon-blue to-neon-purple",
  },
  {
    title: "Portfolio Websites",
    tag: "Brand · Marketing",
    icon: Globe,
    problem:
      "Founders and creators needed premium personal brand sites that converted visitors into clients.",
    solution:
      "High-performance Tailwind + Framer Motion sites with SEO, analytics and CMS-friendly content.",
    stack: ["React", "Tailwind", "Framer Motion", "SEO"],
    accent: "from-neon-cyan to-neon-purple",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">
            Selected Work
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight">
            Real products,{" "}
            <span className="text-gradient">real outcomes</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            A few of the systems we've shipped — from internal automation
            tools to client-facing SaaS.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass neon-border rounded-3xl p-7 md:p-8 group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${p.accent} flex items-center justify-center shadow-neon-cyan`}>
                  <p.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-border text-muted-foreground">
                  {p.tag}
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-semibold">
                {p.title}
              </h3>

              <div className="mt-4 space-y-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-primary mb-1">
                    Problem
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {p.problem}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-secondary mb-1">
                    Solution
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {p.solution}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-muted/50 border border-border text-foreground/80"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <button
                type="button"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground shadow-neon-cyan hover:scale-105 transition-transform"
              >
                View Demo <ExternalLink className="h-3.5 w-3.5" />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
