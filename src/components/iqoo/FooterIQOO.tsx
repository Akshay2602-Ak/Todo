const FooterIQOO = () => {
  return (
    <footer id="buy" className="relative bg-black border-t border-white/10 py-16">
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: "var(--gradient-iqoo)" }} />
      <div className="container mx-auto px-6 text-center">
        <h3 className="font-display text-3xl md:text-5xl font-bold text-white">
          Ready to feel the{" "}
          <span style={{ background: "var(--gradient-iqoo-text)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Neo rush
          </span>?
        </h3>
        <p className="text-white/60 mt-4 max-w-xl mx-auto">Available in Fiery Red and Glacier White. Starting ₹35,999.</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#" className="rounded-full px-8 py-4 font-bold text-white" style={{ background: "var(--gradient-iqoo)", boxShadow: "var(--shadow-iqoo)" }}>Buy Now</a>
          <a href="#" className="rounded-full px-8 py-4 font-bold text-white border border-white/20 bg-white/5">Find a Store</a>
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 text-xs text-white/40">
          © 2026 iQOO. Concept landing page. Specifications are illustrative.
        </div>
      </div>
    </footer>
  );
};

export default FooterIQOO;
