import { motion } from "framer-motion";
import { ArrowUpRight, Calendar } from "lucide-react";

const posts = [
  {
    title: "How AI Agents Are Replacing Repetitive Ops Work",
    excerpt:
      "A practical look at how small teams use LLM agents to automate triage, reporting and customer support.",
    date: "May 2026",
    tag: "AI Automation",
    accent: "from-neon-cyan to-neon-blue",
  },
  {
    title: "Oracle EBS Performance Tuning: A Field Guide",
    excerpt:
      "Battle-tested techniques to diagnose slow concurrent programs and tame runaway PL/SQL on production EBS.",
    date: "Apr 2026",
    tag: "Database",
    accent: "from-neon-purple to-neon-pink",
  },
  {
    title: "Shipping a SaaS MVP in 14 Days with React + Tailwind",
    excerpt:
      "Our exact stack, folder structure and rituals for going from blank repo to paying customer in two weeks.",
    date: "Mar 2026",
    tag: "Web Dev",
    accent: "from-neon-blue to-neon-purple",
  },
];

const Blog = () => {
  return (
    <section id="blog" className="relative py-24 md:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Blog</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight">
            Insights from the{" "}
            <span className="text-gradient">engineering desk</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            Field notes on automation, AI, databases and shipping software fast.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {posts.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass neon-border rounded-3xl p-6 group cursor-pointer flex flex-col"
            >
              <div className={`h-32 rounded-2xl bg-gradient-to-br ${p.accent} relative overflow-hidden mb-5`}>
                <div className="absolute inset-0 grid-bg opacity-40" />
                <span className="absolute top-3 left-3 text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-background/40 backdrop-blur text-foreground border border-white/10">
                  {p.tag}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                <Calendar className="h-3.5 w-3.5" /> {p.date}
              </div>
              <h3 className="font-display text-lg font-semibold leading-snug group-hover:text-primary transition-colors">
                {p.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">
                {p.excerpt}
              </p>
              <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                Read article
                <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
