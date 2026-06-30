import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiArrowDown, HiDocumentText } from "react-icons/hi";
import { portfolio } from "@/config/portfolio";
import { staggerContainer, slideUp } from "@/lib/animations";
import { RubikCube } from "@/components/ui/RubikCube";

export function Hero() {
  const [titleIdx, setTitleIdx] = useState(0);
  const { personal, sections } = portfolio;

  useEffect(() => {
    const id = setInterval(
      () => setTitleIdx((i) => (i + 1) % personal.titles.length),
      2600
    );
    return () => clearInterval(id);
  }, [personal.titles.length]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center px-6 pt-32 pb-20 lg:px-10 lg:pt-24"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-[45fr_55fr] lg:gap-8">
        {/* LEFT — text */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start text-left"
        >
          <motion.div variants={slideUp}>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-muted-foreground glass-card">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              {personal.availabilityText}
            </span>
          </motion.div>

          <motion.p
            variants={slideUp}
            className="mt-8 font-display text-lg font-light text-muted-foreground sm:text-xl"
          >
            Hey , I'm
          </motion.p>

          <motion.h1
            variants={slideUp}
            className="mt-2 text-5xl font-bold leading-[1.05] tracking-tight text-gradient sm:text-6xl lg:text-7xl xl:text-[5.5rem]"
          >
            {personal.name}
          </motion.h1>

          <motion.div
            variants={slideUp}
            className="relative mt-6 h-8 w-full overflow-hidden sm:h-10"
          >
            {personal.titles.map((t, i) => (
              <motion.p
                key={t}
                className="absolute inset-x-0 text-left font-display text-lg text-muted-foreground sm:text-xl"
                initial={{ y: 40, opacity: 0 }}
                animate={titleIdx === i ? { y: 0, opacity: 1 } : { y: -40, opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                {t}
              </motion.p>
            ))}
          </motion.div>

          <motion.p
            variants={slideUp}
            className="mt-8 max-w-xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {personal.tagline}
          </motion.p>

          <motion.div
            variants={slideUp}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4"
          >
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:scale-[1.03]"
              style={{ boxShadow: "var(--shadow-glow)" }}
            >
              <span className="relative z-10">{sections.hero.primaryCta}</span>
              <span className="relative z-10 transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-medium text-foreground transition-all hover:scale-[1.03] hover:bg-secondary glass-card"
            >
              <HiDocumentText size={18} />
              {sections.hero.secondaryCta}
            </a>
          </motion.div>
        </motion.div>

        {/* RIGHT — animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="relative h-[420px] w-full sm:h-[520px] lg:h-[600px]"
        >
          <RubikCube />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground lg:flex"
      >
        <span>{sections.hero.scrollHint}</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <HiArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
