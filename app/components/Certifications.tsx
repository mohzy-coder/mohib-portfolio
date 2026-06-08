import Image from "next/image";
import { certifications } from "../content";
import { imgSrc } from "../lib/img";
import Reveal from "./motion/Reveal";
import StaggerGroup from "./motion/StaggerGroup";
import FadeItem from "./motion/FadeItem";

export default function Certifications() {
  return (
    <section id="certifications">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">Certifications</span>
          <h2>Credentials.</h2>
          <p className="lead">Microsoft certifications across identity, cloud, database, and endpoint administration.</p>
        </Reveal>
        <StaggerGroup className="cert-grid" stagger={0.1}>
          {certifications.map((c) => (
            <FadeItem className="cert-card" key={c.code}>
              <div className="cert-badge">
                <Image
                  src={imgSrc(c.img)}
                  alt={`${c.title} (${c.code}) badge`}
                  fill
                  sizes="96px"
                  style={{ objectFit: "contain" }}
                />
              </div>
              <h3>{c.title}</h3>
              <div className="iss">{c.iss}</div>
            </FadeItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
