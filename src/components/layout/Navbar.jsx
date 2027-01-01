import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "../ui/ThemeToggle";
import { navLinks } from "../../data/navigation";
import { portfolio } from "../../data/portfolio";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">

      <nav
        aria-label="Main navigation"
        className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between"
      >

        <a
          href="#home"
          onClick={() => setIsMenuOpen(false)}
          className="flex items-center gap-3"
        >
          <div className="relative w-9 h-9 rounded-full border border-accent/50 flex items-center justify-center font-serif text-accent text-lg select-none">
            <span className="-translate-x-[3px] -translate-y-[2.5px] leading-none">
              S
            </span>
            <span className="absolute translate-x-[3px] translate-y-[2.5px] leading-none">
              S
            </span>
          </div>

          <span className="font-semibold text-sm text-foreground">
            Sanjeet Soni
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-7">

          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted hover:text-accent transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}

        </div>

        <div className="flex items-center gap-3">

          <ThemeToggle />

          <a
            href={portfolio.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex items-center gap-2 text-sm font-medium text-accent hover:opacity-75 transition-opacity"
          >
            Resume
            <ArrowUpRight size={16} />
          </a>

          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full border border-border text-foreground hover:bg-surface transition-colors"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

        </div>

      </nav>

      <AnimatePresence>

        {isMenuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-border bg-background"
          >

            <div className="px-6 py-5 flex flex-col gap-1">

              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="py-3 text-muted hover:text-accent transition-colors"
                >
                  {link.name}
                </a>
              ))}

              <div className="border-t border-border mt-3 pt-4">

                <a
                  href={portfolio.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-2 text-accent font-medium"
                >
                  Resume
                  <ArrowUpRight size={16} />
                </a>

              </div>

            </div>

          </motion.nav>
        )}

      </AnimatePresence>

    </header>
  );
}