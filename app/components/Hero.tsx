"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { profile } from "../content";
import { IconMail, IconLinkedIn, IconGitHub, IconDownload } from "./icons";
import { fadeUp, staggerContainer, IN_VIEW } from "./motion/variants";

// Hero text fades in with a slight stagger (eyebrow → name → tagline →
// contacts → CTAs → scroll hint). Re-fires whenever the hero re-enters view.
export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, IN_VIEW);
  return (
    <section className="hero" id="hero">
      <motion.div
        ref={ref}
        className="wrap"
        variants={staggerContainer(0.12, 0.1)}
        initial="hidden"
        animate={inView ? "show" : "hidden"}
      >
        <motion.span className="eyebrow" variants={fadeUp}>
          {profile.role} · {profile.location}
        </motion.span>
        <motion.h1 variants={fadeUp}>{profile.name}</motion.h1>
        <motion.p className="tagline" variants={fadeUp}>
          {profile.tagline}
        </motion.p>
        <motion.div className="contacts" variants={fadeUp}>
          <a className="contact" href={`mailto:${profile.email}`}>
            <IconMail />
            {profile.email}
          </a>
          <a className="contact" href={profile.linkedin.url} target="_blank" rel="noopener noreferrer">
            <IconLinkedIn />
            {profile.linkedin.label}
          </a>
          <a className="contact" href={profile.github.url} target="_blank" rel="noopener noreferrer">
            <IconGitHub />
            {profile.github.label}
          </a>
        </motion.div>
        <motion.div className="hero-cta" variants={fadeUp}>
          <a className="btn primary" href={profile.cvHref} download>
            <IconDownload />
            Download CV
          </a>
          <a className="btn ghost" href={`mailto:${profile.email}`}>
            Get in touch
          </a>
        </motion.div>
        <motion.div className="scroll-hint" variants={fadeUp}>
          <span className="mouse"></span>Scroll
        </motion.div>
      </motion.div>
    </section>
  );
}
