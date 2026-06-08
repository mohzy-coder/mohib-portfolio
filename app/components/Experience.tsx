"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { experience } from "../content";
import { fadeUp, staggerContainer, IN_VIEW } from "./motion/variants";
import Reveal from "./motion/Reveal";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, IN_VIEW);
  return (
    <section id="experience">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">Work history</span>
          <h2>Where I&apos;ve worked.</h2>
          <p className="lead">Identity, access, and end-user support across enterprise and operations environments.</p>
        </Reveal>
        <motion.div
          ref={ref}
          className="timeline"
          variants={staggerContainer(0.18, 0.05)}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
        >
          <span className="timeline-progress" id="timelineProgress"></span>
          {experience.map((r) => (
            <motion.div className={`role${r.current ? " current" : ""}`} variants={fadeUp} key={r.company}>
              <span className="node"></span>
              <div className="rtop">
                <h3>{r.title}</h3>
                <span className="co">{r.company}</span>
                {r.current && <span className="tag">Most recent</span>}
                <span className="dates">{r.dates}</span>
              </div>
              <ul>
                {r.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
