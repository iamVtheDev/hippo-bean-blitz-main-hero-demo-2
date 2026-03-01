import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const navLinks = [
  { label: "Stats", href: "#stats" },
  { label: "Chart", href: "#chart" },
  { label: "Beanomics", href: "#tokenomics" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Memes", href: "#memes" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/90 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between py-4">
        <a href="#" className="font-display text-xl font-bold text-primary text-glow-green">
          $HIPPOBEAN
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-display text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#"
            className="font-display text-sm bg-primary text-primary-foreground px-4 py-2 rounded-md hover:shadow-[0_0_20px_hsl(142_100%_50%/0.5)] transition-shadow duration-200"
          >
            BUY NOW
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-foreground"
        >
          <div className="space-y-1.5">
            <span className={`block w-6 h-0.5 bg-primary transition-transform ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-primary transition-opacity ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-primary transition-transform ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-background/95 backdrop-blur-md border-b border-border px-6 pb-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 font-display text-sm text-muted-foreground hover:text-primary"
            >
              {link.label}
            </a>
          ))}
          <a href="#" className="block mt-2 font-display text-sm bg-primary text-primary-foreground px-4 py-2 rounded-md text-center">
            BUY NOW
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
