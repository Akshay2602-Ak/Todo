import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#showcase", label: "Design" },
  { href: "#performance", label: "Performance" },
  { href: "#camera", label: "Camera" },
  { href: "#gaming", label: "Gaming" },
  { href: "#battery", label: "Battery" },
];

const NavIQOO = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? "py-2" : "py-4"}`}
    >
      <div className="container mx-auto px-6">
        <div className={`flex items-center justify-between rounded-full px-5 py-2.5 transition-all ${scrolled ? "bg-black/70 backdrop-blur-xl border border-white/10" : "bg-transparent"}`}>
          <a href="#home" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-white"
                 style={{ background: "var(--gradient-iqoo)", boxShadow: "var(--shadow-iqoo)" }}>iQ</div>
            <span className="font-display font-bold text-white hidden sm:inline">Neo 9 Pro</span>
          </a>
          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="px-3 py-1.5 text-sm text-white/70 hover:text-white transition rounded-full hover:bg-white/5">
                {l.label}
              </a>
            ))}
          </div>
          <a
            href="#buy"
            className="rounded-full px-5 py-2 text-sm font-bold text-white"
            style={{ background: "var(--gradient-iqoo)", boxShadow: "var(--shadow-iqoo)" }}
          >
            Buy
          </a>
        </div>
      </div>
    </motion.nav>
  );
};

export default NavIQOO;
