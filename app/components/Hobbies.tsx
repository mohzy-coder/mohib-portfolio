"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { profile, reelShots, galleries, videos } from "../content";
import { imgSrc } from "../lib/img";
import { IconCamera, IconYouTube, IconInstagram, IconPlay } from "./icons";
import { fadeUp } from "./motion/variants";
import Reveal from "./motion/Reveal";
import StaggerGroup from "./motion/StaggerGroup";
import Lightbox from "./Lightbox";

export default function Hobbies() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="creative" className="creative" data-gallery="cinematic">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">Hobbies</span>
          <h2>Off the clock.</h2>
          <p className="label-soft">
            A travel diary in photographs — and a YouTube channel. Not the main event, just a glimpse of what I do for fun.
          </p>
          <div className="tabs" role="tablist">
            <span className="tab-thumb"></span>
            <button className="tab active" data-tab="photography" role="tab">
              <IconCamera />
              Photography
            </button>
            <button className="tab" data-tab="youtube" role="tab">
              <IconYouTube />
              YouTube
            </button>
          </div>
        </Reveal>
      </div>

      {/* PHOTOGRAPHY */}
      <div className="tab-panel" data-panel="photography">
        {/* Cinematic scroll-crossfade intro (left un-wrapped so sticky scroll works) */}
        <div id="galleryCinematic">
          <div className="reel" id="photoReel">
            {/* invisible scroll-snap anchors — one full-viewport stop per image */}
            <div className="reel-snaps" aria-hidden="true">
              {reelShots.map((_, i) => (
                <i key={i}></i>
              ))}
            </div>
            <div className="reel-stage">
              <div className="reel-hint">Scroll · each frame snaps into place</div>
              <div className="reel-frame">
                {reelShots.map((s, i) => (
                  <div className={`shot${i === 0 ? " active" : ""}`} key={i}>
                    <div className="shot-img">
                      <Image
                        src={imgSrc(s.src)}
                        alt={s.cap}
                        fill
                        sizes="100vw"
                        priority={i === 0}
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                    <span className="ix">
                      {String(i + 1).padStart(2, "0")} / {String(reelShots.length).padStart(2, "0")}
                    </span>
                    <span className="cap">{s.cap}</span>
                  </div>
                ))}
              </div>
              <div className="reel-progress">
                {reelShots.map((_, i) => (
                  <i className={i === 0 ? "on" : undefined} key={i}></i>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Travel galleries — click a destination to open the lightbox */}
        <div className="wrap gallery-wrap">
          <Reveal className="albums-head">
            <span className="eyebrow">Galleries</span>
            <h3>Browse by destination.</h3>
          </Reveal>
          <StaggerGroup className="dest-cards" stagger={0.08}>
            {galleries.map((g, i) => (
              <motion.button
                className="dest-card"
                type="button"
                variants={fadeUp}
                key={g.location}
                onClick={() => setOpen(i)}
                aria-label={`Open ${g.location} gallery — ${g.photos.length} photos`}
              >
                <div className="dest-cover">
                  <Image
                    src={imgSrc(`${g.folder}/${g.photos[0]}`)}
                    alt={g.location}
                    fill
                    sizes="(max-width:560px) 100vw, (max-width:880px) 50vw, 340px"
                    style={{ objectFit: "cover" }}
                  />
                  <span className="dest-count">{g.photos.length} photos</span>
                  <span className="dest-cover-cap">{g.location}</span>
                </div>
                <div className="dest-meta">
                  <span>{g.blurb}</span>
                  <span className="dest-view">View gallery →</span>
                </div>
              </motion.button>
            ))}
          </StaggerGroup>
        </div>

        <div className="wrap">
          <Reveal className="creative-cta">
            <div>
              <div className="t">See more on Instagram</div>
              <div className="s">Travel, street, and everything in between — updated regularly.</div>
            </div>
            <a className="btn primary" href={profile.instagram} target="_blank" rel="noopener noreferrer">
              <IconInstagram />
              View on Instagram
            </a>
          </Reveal>
        </div>
      </div>

      {/* YOUTUBE */}
      <div className="tab-panel" data-panel="youtube" hidden>
        <div className="wrap">
          <StaggerGroup className="yt-grid" stagger={0.08}>
            {videos.map((v) => (
              <motion.a
                className="yt-card"
                key={v.id}
                variants={fadeUp}
                href={`https://youtu.be/${v.id}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="yt-thumb">
                  <Image
                    src={imgSrc(v.thumb)}
                    alt={v.title}
                    fill
                    sizes="(max-width:720px) 100vw, 540px"
                    style={{ objectFit: "cover" }}
                  />
                  <span className="play">
                    <IconPlay />
                  </span>
                </div>
                <div className="yt-meta">
                  <h3>{v.title}</h3>
                  <div className="v">@_visor_</div>
                </div>
              </motion.a>
            ))}
          </StaggerGroup>
          <Reveal className="creative-cta">
            <div>
              <div className="t">Subscribe on YouTube</div>
              <div className="s">New videos on engineering, photography, and travel.</div>
            </div>
            <a className="btn primary" href={profile.youtube} target="_blank" rel="noopener noreferrer">
              <IconYouTube />
              Visit channel
            </a>
          </Reveal>
        </div>
      </div>

      {open !== null && (
        <Lightbox gallery={galleries[open]} onClose={() => setOpen(null)} />
      )}
    </section>
  );
}
