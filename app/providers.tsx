"use client";

import { MotionConfig } from "framer-motion";
import { type ReactNode } from "react";

// reducedMotion="user" makes Framer respect the OS "reduce motion" setting,
// disabling transform animations while keeping content visible.
export default function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
