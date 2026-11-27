import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import Icon from "../components/Icon";
import Faq from "../components/Faq";
import WhyChoose from "../components/WhyChoose";
import Enquiry from "../components/Enquiry";
import { services, process, faqs } from "../data";
import { Link } from "../router";

export default function Employers() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Employers" }]}
        title="Hire the Right Talent"
        subtitle="Permanent recruitment and talent solutions across industries, from freshers to senior professionals."
      >
        <div className="phero__actions">
          <Link to="#enquiry" className="btn btn--primary">
            <Icon name="briefcase" size={18} /> Share Your Requirement
          </Link>
          <Link to="#services" className="btn btn--outline">
            Our Services <Icon name="arrow" size={18} />
          </Link>
        </div>
      </PageHero>

      <section className="section" id="services">
        <div className="container">
          <Reveal>
            <h2>Recruitment Services</h2>
            <p className="section__sub">Flexible hiring support that fits your team size and timeline.</p>
          </Reveal>
          <div className="svc-grid">
            {services.map((s, i) => (
              <Reveal key={s.title} direction="up" delay={(i % 3) * 0.1}>
                <div className="svc-card">
                  <span className="svc-card__icon">
                    <Icon name={s.icon} size={24} />
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <h2>How It Works</h2>
            <p className="section__sub">A simple, transparent process from requirement to joining.</p>
          </Reveal>
          <ol className="steps">
            {process.map((p, i) => (
              <Reveal as="li" key={p.title} direction="up" delay={i * 0.12}>
                <span className="steps__num">{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <WhyChoose />

      <section className="section">
        <div className="container faq-wrap">
          <Reveal>
            <h2>Frequently Asked Questions</h2>
          </Reveal>
          <Faq items={faqs} />
        </div>
      </section>

      <Enquiry />
    </>
  );
}
