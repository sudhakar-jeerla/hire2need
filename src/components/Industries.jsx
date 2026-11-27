import Icon from "./Icon";
import Reveal from "./Reveal";
import { industries } from "../data";
import { Link } from "../router";

export default function Industries() {
  return (
    <section className="section" id="industries">
      <div className="container">
        <Reveal>
          <h2>Industries We Serve</h2>
          <p className="section__sub">We support hiring across a wide range of industries.</p>
        </Reveal>

        <div className="ind-grid">
          {industries.map((ind, i) => (
            <Reveal key={ind.label} direction="up" delay={i * 0.06}>
              <Link
                to={i < industries.length - 1 ? `/find-jobs?ind=${encodeURIComponent(ind.label)}` : "/find-jobs"}
                className="ind-card"
              >
                <Icon name={ind.icon} size={30} className="text-blue" />
                <span>{ind.label}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
