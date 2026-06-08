import type { Variants } from "framer-motion";

// Shared, professional easing/timing. easeOut, 0.4s–0.7s as specified.
export const EASE_OUT = "easeOut" as const;

// Section / block fade-in + slight slide-up. A transition is defined on both
// states so it animates smoothly both into and out of view (re-triggers on
// scroll up and down).
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24, transition: { duration: 0.4, ease: EASE_OUT } },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

// Smaller, snappier variant for many small items (badges, list bits).
export const fadeUpSm: Variants = {
  hidden: { opacity: 0, y: 12, transition: { duration: 0.3, ease: EASE_OUT } },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
};

// Build a stagger container variant.
export const staggerContainer = (stagger = 0.1, delayChildren = 0.05): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
});

// Shared useInView options so every section triggers consistently.
// once: false → animations re-fire each time a section re-enters the viewport
// (scrolling up as well as down).
export const IN_VIEW = { once: false, margin: "0px 0px -12% 0px" } as const;
