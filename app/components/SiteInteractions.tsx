"use client";

import { useEffect } from "react";

// Ported from the design's site.js — theme, scrollspy, mobile nav, timeline,
// tabs, cinematic reel, and reveal-on-scroll. Initial theme + the `anim` class
// are set pre-paint by the inline script in layout.tsx; this wires the rest.
export default function SiteInteractions() {
  useEffect(() => {
    const root = document.documentElement;

    /* ---------- Theme toggle ---------- */
    const applyTheme = (mode: string) => root.setAttribute("data-theme", mode);
    const toggleTheme = () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("ma-theme", next);
      } catch {}
    };
    const toggle = document.getElementById("themeToggle");
    toggle?.addEventListener("click", toggleTheme);

    const mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    const onSysTheme = (e: MediaQueryListEvent) => {
      let s: string | null = null;
      try {
        s = localStorage.getItem("ma-theme");
      } catch {}
      if (!s) applyTheme(e.matches ? "dark" : "light");
    };
    mq?.addEventListener("change", onSysTheme);

    const nav = document.querySelector(".nav");

    /* ---------- Mobile menu ---------- */
    const burger = document.getElementById("burger");
    const onBurger = () => nav?.classList.toggle("menu-open");
    burger?.addEventListener("click", onBurger);
    const sheetLinks = Array.from(document.querySelectorAll<HTMLElement>(".sheet a"));
    const onSheetLink = () => nav?.classList.remove("menu-open");
    sheetLinks.forEach((a) => a.addEventListener("click", onSheetLink));

    /* ---------- Nav scrolled border + scrollspy ---------- */
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".nav-links a[data-sec]"));
    const sections = links.map((l) => document.getElementById(l.getAttribute("data-sec") || ""));
    const onScroll = () => {
      const pos = window.scrollY + window.innerHeight * 0.32;
      let activeIdx = 0;
      for (let i = 0; i < sections.length; i++) {
        const s = sections[i];
        if (s && s.offsetTop <= pos) activeIdx = i;
      }
      links.forEach((l, i) => l.classList.toggle("active", i === activeIdx));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* ---------- Timeline scroll progress ---------- */
    const tl = document.querySelector<HTMLElement>(".timeline");
    const tlFill = document.getElementById("timelineProgress");
    const tlNodes = tl ? Array.from(tl.querySelectorAll<HTMLElement>(".role .node")) : [];
    const updateTimeline = () => {
      if (!tl || !tlFill) return;
      const r = tl.getBoundingClientRect();
      const ref = window.innerHeight * 0.42;
      const fill = Math.max(0, Math.min(r.height, ref - r.top));
      tlFill.style.height = fill.toFixed(1) + "px";
      tlNodes.forEach((node) => {
        const nr = node.getBoundingClientRect();
        const nodeY = nr.top + nr.height / 2 - r.top;
        node.classList.toggle("reached", nodeY <= fill);
      });
    };
    window.addEventListener("scroll", updateTimeline, { passive: true });
    window.addEventListener("resize", updateTimeline);
    updateTimeline();

    /* ---------- Cinematic reel: scroll-driven crossfade ---------- */
    const reel = document.getElementById("photoReel");
    const shots = reel ? Array.from(reel.querySelectorAll<HTMLElement>(".shot")) : [];
    const dots = reel ? Array.from(document.querySelectorAll<HTMLElement>(".reel-progress i")) : [];
    let reelIdx = -1;
    // Map scroll progress through the reel to a discrete active image. CSS
    // scroll-snap makes the scroll rest on each full image; the zoom transition
    // and Ken Burns effect are driven by the `.active` class in CSS.
    const syncReel = () => {
      if (!reel || !shots.length) return;
      const panel = reel.closest(".tab-panel") as HTMLElement | null;
      const rect = reel.getBoundingClientRect();
      // Hide the navbar (via a body class → CSS transform) while the carousel is
      // pinned full-screen; show it again past the reel or back above it.
      const pinned =
        !(panel && panel.hidden) && rect.top <= 0 && rect.bottom >= window.innerHeight;
      document.body.classList.toggle("reel-pinned", pinned);
      if (panel && panel.hidden) return;
      const travel = reel.offsetHeight - window.innerHeight;
      const p = travel > 0 ? Math.max(0, Math.min(1, -rect.top / travel)) : 0;
      const idx = Math.round(p * (shots.length - 1));
      if (idx === reelIdx) return;
      reelIdx = idx;
      shots.forEach((s, i) => s.classList.toggle("active", i === idx));
      dots.forEach((dt, i) => dt.classList.toggle("on", i === idx));
    };

    /* ---------- Creative tabs ---------- */
    const tabs = Array.from(document.querySelectorAll<HTMLElement>(".tab"));
    const thumb = document.querySelector<HTMLElement>(".tab-thumb");
    const moveThumb = (btn?: HTMLElement | null) => {
      if (!thumb || !btn) return;
      thumb.style.left = btn.offsetLeft + "px";
      thumb.style.width = btn.offsetWidth + "px";
    };
    const selectTab = (name: string | null) => {
      tabs.forEach((b) => {
        const on = b.getAttribute("data-tab") === name;
        b.classList.toggle("active", on);
        if (on) moveThumb(b);
      });
      document.querySelectorAll<HTMLElement>(".tab-panel").forEach((p) => {
        p.hidden = p.getAttribute("data-panel") !== name;
      });
      requestAnimationFrame(syncReel);
    };
    const tabHandlers = tabs.map((b) => {
      const h = () => selectTab(b.getAttribute("data-tab"));
      b.addEventListener("click", h);
      return h;
    });
    const activeTab = document.querySelector<HTMLElement>(".tab.active") || tabs[0];
    if (activeTab) requestAnimationFrame(() => moveThumb(activeTab));
    const onTabResize = () => {
      const a = document.querySelector<HTMLElement>(".tab.active");
      if (a) moveThumb(a);
    };
    window.addEventListener("resize", onTabResize);

    window.addEventListener("scroll", syncReel, { passive: true });
    window.addEventListener("resize", syncReel);
    syncReel();

    /* ---------- Cleanup ---------- */
    return () => {
      document.body.classList.remove("reel-pinned");
      toggle?.removeEventListener("click", toggleTheme);
      mq?.removeEventListener("change", onSysTheme);
      burger?.removeEventListener("click", onBurger);
      sheetLinks.forEach((a) => a.removeEventListener("click", onSheetLink));
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", updateTimeline);
      window.removeEventListener("resize", updateTimeline);
      tabs.forEach((b, i) => b.removeEventListener("click", tabHandlers[i]));
      window.removeEventListener("resize", onTabResize);
      window.removeEventListener("scroll", syncReel);
      window.removeEventListener("resize", syncReel);
    };
  }, []);

  return null;
}
