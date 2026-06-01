import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { Mail, MessageCircle, Send, CheckCircle2, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().trim().email("Enter a valid email").max(120),
  subject: z.string().trim().min(2, "Subject is required").max(120),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1500),
});

const WHATSAPP = "https://wa.me/910000000000?text=" + encodeURIComponent("Hi AV Automation, I'd like to discuss a project.");
const EMAIL = "mailto:hello@av-automation.example?subject=Project%20Inquiry";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const onChange = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: "" }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const map: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (map[i.path[0] as string] = i.message));
      setErrors(map);
      return;
    }
    setSubmitting(true);
    // Simulate submission — replace with API call later
    setTimeout(() => {
      setSubmitting(false);
      setDone(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      toast({
        title: "Message sent!",
        description: "We'll get back to you within 24 hours.",
      });
    }, 900);
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Contact</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight">
            Let's build something{" "}
            <span className="text-gradient">remarkable</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            Free 30-minute consultation. We'll review your idea and send a
            tailored plan within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
          {/* Side panel */}
          <motion.aside
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="glass neon-border rounded-2xl p-5 flex items-center gap-4 hover:scale-[1.02] transition-transform"
            >
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-neon-cyan">
                <MessageCircle className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <p className="font-semibold">WhatsApp Us</p>
                <p className="text-xs text-muted-foreground">Fastest response · usually under 1 hour</p>
              </div>
            </a>

            <a
              href={EMAIL}
              className="glass neon-border rounded-2xl p-5 flex items-center gap-4 hover:scale-[1.02] transition-transform"
            >
              <div className="h-12 w-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-neon-cyan">
                <Mail className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <p className="font-semibold">Email Us</p>
                <p className="text-xs text-muted-foreground">hello@av-automation.example</p>
              </div>
            </a>

            <div className="glass neon-border rounded-2xl p-5">
              <div className="flex items-center gap-2 text-primary text-xs uppercase tracking-wider">
                <Sparkles className="h-4 w-4" /> Free consultation
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                30 minutes. No obligation. Walk out with a clear technical
                roadmap and rough budget for your idea.
              </p>
            </div>
          </motion.aside>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            onSubmit={onSubmit}
            noValidate
            className="lg:col-span-3 glass neon-border rounded-3xl p-6 md:p-8 space-y-5"
          >
            <div className="grid md:grid-cols-2 gap-5">
              <Field
                label="Your Name"
                name="name"
                value={form.name}
                onChange={onChange("name")}
                error={errors.name}
                placeholder="Jane Doe"
              />
              <Field
                label="Email"
                name="email"
                type="email"
                value={form.email}
                onChange={onChange("email")}
                error={errors.email}
                placeholder="jane@company.com"
              />
            </div>

            <Field
              label="Subject"
              name="subject"
              value={form.subject}
              onChange={onChange("subject")}
              error={errors.subject}
              placeholder="Project enquiry"
            />

            <div>
              <label htmlFor="message" className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={onChange("message")}
                placeholder="Tell us about your project, timeline and goals…"
                className="w-full rounded-xl bg-input/60 border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition resize-none"
              />
              {errors.message && <p className="mt-1.5 text-xs text-destructive">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-neon-cyan hover:scale-[1.02] transition-transform disabled:opacity-60"
            >
              {done ? (
                <>
                  <CheckCircle2 className="h-4 w-4" /> Message sent
                </>
              ) : submitting ? (
                "Sending…"
              ) : (
                <>
                  Send Message <Send className="h-4 w-4" />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

const Field = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  error,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  placeholder?: string;
}) => (
  <div>
    <label htmlFor={name} className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
      {label}
    </label>
    <input
      id={name}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full rounded-xl bg-input/60 border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition"
    />
    {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
  </div>
);

export default Contact;
