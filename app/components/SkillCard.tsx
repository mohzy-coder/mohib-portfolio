"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import type { SkillGroup } from "../content";
import { fadeUp, fadeUpSm, staggerContainer, IN_VIEW } from "./motion/variants";

// The card reveals, its heading first, then the badges stagger in one-by-one.
export default function SkillCard({ group }: { group: SkillGroup }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, IN_VIEW);
  return (
    <motion.div
      ref={ref}
      className="skill-card"
      variants={staggerContainer(0.08, 0.05)}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
    >
      <motion.div className="skill-head" variants={fadeUp}>
        <span className="kx">{group.kx}</span>
        <h3 className="skill-cat">{group.cat}</h3>
      </motion.div>
      <motion.div className="badges" variants={staggerContainer(0.04)}>
        {group.badges.map((b) => (
          <motion.span className="badge" variants={fadeUpSm} key={b}>
            {b}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
}
