import type { Variants, Transition } from "framer-motion";

const smooth: Transition = { duration: 0.7, ease: [0.22, 1, 0.36, 1] };

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: smooth },
};

export const slideUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: smooth },
};

export const slideLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0, transition: smooth },
};

export const slideRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  show: { opacity: 1, x: 0, transition: { ...smooth, delay: 0.1 } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  show: { opacity: 1, scale: 1, transition: smooth },
};

/** Wrap children in this to stagger their entrance animations */
export const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

/** Standard viewport settings for whileInView triggers */
export const viewport = { once: true, margin: "-80px" } as const;
