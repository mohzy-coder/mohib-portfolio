"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { fadeUp } from "./variants";

// A single fade-up item, meant to live inside a <StaggerGroup>.
export default function FadeItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={fadeUp}>
      {children}
    </motion.div>
  );
}
