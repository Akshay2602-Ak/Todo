import { motion } from "framer-motion";
import {
  Code2,
  BrainCircuit,
  Boxes,
  Cloud,
  Database,
  LayoutDashboard,
  type LucideIcon,
} from "lucide-react";

type Service = {
  icon: LucideIcon;
  title: string;
  desc: string;
  tags: string[];
};

const services: Service[] = [
  {
    icon: Code2,
    title: "Web Development",
    desc: "Production-ready React, Next-style SPAs, marketing sites, and SaaS dashboards built with Tailwind & TypeScript.",
    tags: ["React", "Tailwind", "TypeScript"],
  },
  {
    icon: BrainCircuit,
    title: "AI Automation",
    desc: "GPT-powered agents, document parsing, smart workflows and AI integrations that replace repetitive ops.",
    tags: ["LLMs", "Agents", "RAG"],
  },
  {
    icon: Boxes,
    title: "Custom Software",
    desc: "Bespoke business systems engineered around your exact workflow — from MVP to multi-tenant platform.",
    tags: ["SaaS", "APIs", "Multi-tenant"],
  },
  {
    icon: Cloud,
    title: "DevOps & Deployment",
    desc: "CI/CD pipelines, containerized deployments, monitoring and zero-downtime releases on AWS, GCP or VPS.",
    tags: ["Docker", "CI/CD", "AWS"],
  },
  {
    icon: Database,
    title: "Database Solutions",
    desc: "Oracle EBS administration, performance tuning, migrations, backup & recovery and PL/SQL development.",
    tags: ["Oracle", "PL/SQL", "Tuning"],
  },
  {
    icon: LayoutDashboard,
    title: "Business Dashboards",
    desc: "Real-time KPI dashboards and admin panels with role-based access, charts and automated reporting.",
    tags: ["Analytics", "Reporting", "RBAC"],
  },
];

const Services = () => {
  return (
    <section id="services" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" aria-hidden />
      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">
            Services
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight">
            Everything you need to{" "}
            <span className="text-gradient">launch & scale</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            One team, end-to-end. We design, build, deploy and maintain — so
            you can focus on growing the business.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              whileHover={{ y: -6 }}
              className="glass neon-border rounded-3xl p-7 group cursor-default"
            >
              <div className="h-12 w-12 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-neon-cyan mb-5 group-hover:scale-110 transition-transform">
                <s.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">
                {s.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {s.desc}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-border text-muted-foreground group-hover:border-primary/50 group-hover:text-primary transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
