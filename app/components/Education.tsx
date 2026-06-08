import { education } from "../content";
import Reveal from "./motion/Reveal";
import StaggerGroup from "./motion/StaggerGroup";
import FadeItem from "./motion/FadeItem";

export default function Education() {
  return (
    <section id="education">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">Education</span>
          <h2>Foundations.</h2>
        </Reveal>
        <StaggerGroup className="edu-grid" stagger={0.12}>
          {education.map((e) => (
            <FadeItem className="edu-card" key={e.degree}>
              {e.yr && <div className="yr">{e.yr}</div>}
              <h3>{e.degree}</h3>
              <div className="inst">{e.inst}</div>
              {e.note && <div className="note">{e.note}</div>}
            </FadeItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
