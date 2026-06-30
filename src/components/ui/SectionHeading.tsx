import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { slideUp, viewport } from "@/lib/animations";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <motion.div
      variants={slideUp}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className="mx-auto mb-16 max-w-3xl text-center"
    >
      <span className="inline-block text-xs uppercase tracking-[0.3em] text-accent">
        {eyebrow}
      </span>
      <h2 className="mt-4 text-4xl font-bold tracking-tight text-gradient sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
    </motion.div>
  );
}
