"use client";

import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { staggerContainer, IN_VIEW } from "./variants";

// Container that staggers its motion children in as it scrolls into view.
// Pair with <FadeItem> (or any child with `variants`) for the items.
export default function StaggerGroup({
  children,
  className,
  stagger = 0.1,
  delayChildren = 0.05,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, IN_VIEW);
  return (
    <motion.div
      ref={ref}
      className={className}
      variants={staggerContainer(stagger, delayChildren)}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
    >
      {children}
    </motion.div>
  );
}
