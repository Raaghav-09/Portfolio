import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import { portfolio } from "@/config/portfolio";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = portfolio.navigation.map((l) => document.getElementById(l.id));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "border-b border-border/60 backdrop-blur-xl" : "border-b border-transparent"
      }`}
      style={{
        backgroundColor: scrolled ? "oklch(0.12 0.03 350 / 0.7)" : "transparent",
      }}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <a href="#home" className="group flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-card font-display text-sm font-bold tracking-tight">
            {portfolio.personal.initials}
          </span>
          <span className="font-display text-sm font-medium uppercase tracking-[0.2em] text-foreground/90">
            {portfolio.personal.name}
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {portfolio.navigation.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="group relative px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <span className={active === link.id ? "text-foreground" : undefined}>
                  {link.label}
                </span>
                <span
                  className={`absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-foreground to-transparent transition-transform duration-300 group-hover:scale-x-100 ${
                    active === link.id ? "scale-x-100" : ""
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-full border border-border bg-foreground px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-[0_0_30px_-5px_oklch(0.55_0.22_350/0.6)] md:inline-flex"
        >
          Let's Talk
        </a>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-border bg-card md:hidden"
        >
          {open ? <HiX size={20} /> : <HiMenu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-border md:hidden"
            style={{ backgroundColor: "oklch(0.1 0.02 350 / 0.95)" }}
          >
            <ul className="flex flex-col p-4">
              {portfolio.navigation.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-4 py-3 text-foreground/80 hover:bg-secondary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
