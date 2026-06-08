import { summary } from "../content";
import Reveal from "./motion/Reveal";

export default function Summary() {
  return (
    <section id="summary">
      <div className="wrap">
        <Reveal className="summary-grid">
          <div className="glow" aria-hidden="true">
            <span className="glow-halo"></span>
            <span className="glow-core"></span>
            <span className="glow-rim"></span>
          </div>
          <div className="summary-body">
            <span className="eyebrow">Professional summary</span>
            <h2 style={{ fontSize: "clamp(26px,3.2vw,36px)", margin: "16px 0 22px" }}>
              {summary.heading}
            </h2>
            {summary.paragraphs.map((p, i) => (
              <p key={i} className={i === summary.paragraphs.length - 1 ? "muted" : undefined}>
                {p}
              </p>
            ))}
            <div className="facts">
              {summary.facts.map((f) => (
                <div className="fact" key={f.l}>
                  <div className="n">{f.n}</div>
                  <div className="l">{f.l}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
