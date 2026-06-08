"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { imgSrc } from "../lib/img";
import type { Gallery } from "../content";

const slide = {
  enter: (dir: number) => ({ x: dir >= 0 ? "100%" : "-100%", opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir >= 0 ? "-100%" : "100%", opacity: 0 }),
};

export default function Lightbox({
  gallery,
  startIndex = 0,
  onClose,
}: {
  gallery: Gallery;
  startIndex?: number;
  onClose: () => void;
}) {
  const n = gallery.photos.length;
  const [[index, dir], setState] = useState<[number, number]>([startIndex, 0]);

  const paginate = useCallback(
    (d: number) => setState(([i]) => [(i + d + n) % n, d]),
    [n]
  );

  // Keyboard nav + lock background scroll while open.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") paginate(1);
      else if (e.key === "ArrowLeft") paginate(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, paginate]);

  if (typeof document === "undefined") return null;

  const src = imgSrc(`${gallery.folder}/${gallery.photos[index]}`);

  return createPortal(
    <motion.div
      className="lb"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${gallery.location} — photo gallery`}
    >
      <div className="lb-bar" onClick={(e) => e.stopPropagation()}>
        <div className="lb-loc">
          <span className="lb-loc-name">{gallery.location}</span>
          <span className="lb-count">
            {index + 1} / {n}
          </span>
        </div>
        <button className="lb-close" aria-label="Close gallery" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      <button
        className="lb-nav lb-prev"
        aria-label="Previous photo"
        onClick={(e) => {
          e.stopPropagation();
          paginate(-1);
        }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 6l-6 6 6 6" />
        </svg>
      </button>

      <div className="lb-stage" onClick={(e) => e.stopPropagation()}>
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={index}
            className="lb-slide"
            custom={dir}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ x: { type: "spring", stiffness: 300, damping: 32 }, opacity: { duration: 0.2 } }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80 || info.velocity.x < -450) paginate(1);
              else if (info.offset.x > 80 || info.velocity.x > 450) paginate(-1);
            }}
          >
            <Image
              src={src}
              alt={`${gallery.location} — photo ${index + 1} of ${n}`}
              fill
              sizes="92vw"
              priority
              draggable={false}
              style={{ objectFit: "contain" }}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        className="lb-nav lb-next"
        aria-label="Next photo"
        onClick={(e) => {
          e.stopPropagation();
          paginate(1);
        }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 6l6 6-6 6" />
        </svg>
      </button>
    </motion.div>,
    document.body
  );
}
