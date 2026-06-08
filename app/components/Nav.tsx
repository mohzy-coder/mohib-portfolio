"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { profile } from "../content";
import { IconDownload, IconSun, IconMoon } from "./icons";

const LINKS = [
  { href: "#summary", sec: "summary", label: "Summary" },
  { href: "#skills", sec: "skills", label: "Skills" },
  { href: "#experience", sec: "experience", label: "Experience" },
  { href: "#education", sec: "education", label: "Education" },
  { href: "#certifications", sec: "certifications", label: "Certifications" },
  { href: "#creative", sec: "creative", label: "Hobbies" },
];

export default function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 8);
  });

  return (
    <>
      <motion.header
        className={`nav${scrolled ? " scrolled" : ""}`}
        id="nav"
        animate={{
          boxShadow: scrolled
            ? "0 8px 28px -16px rgba(0,0,0,0.30)"
            : "0 0px 0px 0px rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <div className="wrap">
          <a className="brand" href="#top">
            <span className="mk">M</span>
            {profile.name}
          </a>
          <nav className="nav-links">
            {LINKS.map((l) => (
              <a key={l.sec} href={l.href} data-sec={l.sec}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="nav-right">
            <a className="cv-btn" href={profile.cvHref} download>
              <IconDownload />
              <span className="lbl">Download CV</span>
            </a>
            <button className="theme-toggle" id="themeToggle" aria-label="Toggle dark mode">
              <IconSun />
              <IconMoon />
            </button>
            <button className="burger" id="burger" aria-label="Menu">
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </motion.header>
      <div className="sheet">
        {LINKS.map((l) => (
          <a key={l.sec} href={l.href}>
            {l.label}
          </a>
        ))}
        <a href={profile.cvHref} download>
          Download CV ↓
        </a>
      </div>
    </>
  );
}
