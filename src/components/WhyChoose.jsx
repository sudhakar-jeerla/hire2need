import Icon from "./Icon";
import Reveal from "./Reveal";
import { whyChoose } from "../data";

export default function WhyChoose() {
  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <h2>Why Choose Hire2Need?</h2>
        </Reveal>
        <div className="why-grid">
          {whyChoose.map((w, i) => (
            <Reveal key={w.title} direction="up" delay={i * 0.1}>
              <div className="why-card">
                <Icon name={w.icon} size={44} strokeWidth={1.5} className="text-blue" />
                <div>
                  <h4>{w.title}</h4>
                  <p>{w.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
