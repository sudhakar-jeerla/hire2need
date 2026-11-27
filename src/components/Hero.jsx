import Icon from "./Icon";
import Reveal from "./Reveal";
import { useParallax } from "../hooks";
import { Link } from "../router";

export default function Hero() {
  const imgRef = useParallax(-0.06);

  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__text">
          <Reveal direction="down" className="hero__badge">
            Recruitment Consultancy in Telangana, India
          </Reveal>

          <h1 className="hero__title">
            <Reveal as="span" delay={0.08} className="block">
              Find Jobs. Hire Talent.
            </Reveal>
            <Reveal as="span" delay={0.18} className="block text-blue">
              Grow Together.
            </Reveal>
          </h1>

          <Reveal as="p" delay={0.28} className="hero__sub">
            A trusted recruitment consultancy based in Telangana, connecting talented professionals
            with the right opportunities and helping companies build high-performing teams.
          </Reveal>

          <Reveal delay={0.38} className="hero__actions">
            <Link to="/employers#enquiry" className="btn btn--primary btn--lg">
              <Icon name="briefcase" size={20} /> Hire Talent <Icon name="arrow" size={18} />
            </Link>
            <Link to="/find-jobs" className="btn btn--outline btn--lg">
              <Icon name="user" size={20} /> Find Jobs <Icon name="arrow" size={18} />
            </Link>
          </Reveal>
        </div>

        <Reveal direction="right" delay={0.2} className="hero__media">
          <div ref={imgRef} className="hero__img-wrap">
            <img src="/images/hero.png" alt="Smiling professional working on a laptop" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
