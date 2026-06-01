import { Github, Linkedin, Twitter, Zap } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative pt-20 pb-10 border-t border-border/60">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="h-9 w-9 rounded-xl bg-gradient-primary flex items-center justify-center shadow-neon-cyan">
                <Zap className="h-5 w-5 text-primary-foreground" />
              </span>
              <span className="font-display font-bold text-lg">
                AV<span className="text-gradient"> Automation</span>
              </span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground max-w-md">
              Premium freelance studio building web apps, AI automation and
              custom software for ambitious teams worldwide.
            </p>
            <div className="mt-5 flex gap-3">
              {[Github, Linkedin, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="h-10 w-10 rounded-full glass neon-border flex items-center justify-center hover:scale-110 transition-transform"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#about" className="hover:text-foreground transition-colors">About</a></li>
              <li><a href="#services" className="hover:text-foreground transition-colors">Services</a></li>
              <li><a href="#projects" className="hover:text-foreground transition-colors">Projects</a></li>
              <li><a href="#blog" className="hover:text-foreground transition-colors">Blog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Get in touch</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#contact" className="hover:text-foreground transition-colors">Contact</a></li>
              <li><a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a></li>
              <li><a href="mailto:hello@av-automation.example" className="hover:text-foreground transition-colors">hello@av-automation.example</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border/60 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} AV Automation & AI Solutions. All rights reserved.</p>
          <p>Built with React, Tailwind CSS & Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
