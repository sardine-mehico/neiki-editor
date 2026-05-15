// @design-ref DesignSystem.md §7 — motion tokens.
import type { Variants, Transition } from "framer-motion";

export const easeOutSubtle: Transition["ease"] = [0.22, 0.61, 0.36, 1];

export const fadeUp: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export const fadeUpTransition: Transition = {
  duration: 0.22,
  ease: easeOutSubtle,
};

export const staggerChildren = (delayChildren = 0) => ({
  animate: {
    transition: {
      delayChildren,
      staggerChildren: 0.04,
    },
  },
});
