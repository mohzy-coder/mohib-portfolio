import { skills } from "../content";
import Reveal from "./motion/Reveal";
import SkillCard from "./SkillCard";

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">Skills &amp; tooling</span>
          <h2>What I work with.</h2>
          <p className="lead">Grouped by category and kept scannable — a quick read of where I&apos;m fluent.</p>
        </Reveal>
        <div className="skill-groups">
          {skills.map((s) => (
            <SkillCard group={s} key={s.kx} />
          ))}
        </div>
      </div>
    </section>
  );
}
