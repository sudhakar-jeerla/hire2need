import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import Icon from "../components/Icon";
import WhyChoose from "../components/WhyChoose";
import { values, process } from "../data";
import { Link } from "../router";

export default function About() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About Us" }]}
        title="About Hire2Need"
        subtitle="A recruitment consultancy based in Telangana, helping people find the right jobs and companies build strong teams."
      />

      <section className="section">
        <div className="container about-story">
          <Reveal direction="left" className="about-story__text">
            <h2>Talent Today, Growth Tomorrow</h2>
            <p>
              Hire2Need is a permanent recruitment and talent solutions company based in Telangana. We
              work with employers across industries to find reliable people for roles at every level,
              and we help job seekers discover opportunities that fit their skills and ambitions.
            </p>
            <p>
              We believe good hiring is built on honest conversations, clear communication and a real
              understanding of both the role and the person. Starting in Telangana, we are growing our
              reach across India.
            </p>
            <div className="phero__actions">
              <Link to="/employers#enquiry" className="btn btn--primary">
                Hire Talent <Icon name="arrow" size={18} />
              </Link>
              <Link to="/find-jobs" className="btn btn--outline">
                Find Jobs
              </Link>
            </div>
          </Reveal>
          <Reveal direction="right" className="about-story__cards">
            <div className="mv">
              <span className="mv__icon">
                <Icon name="award" size={24} />
              </span>
              <h3>Our Mission</h3>
              <p>To connect talented people with the right opportunities and help companies build high-performing teams.</p>
            </div>
            <div className="mv">
              <span className="mv__icon">
                <Icon name="mapPin" size={24} />
              </span>
              <h3>Our Vision</h3>
              <p>To become a trusted hiring partner for businesses and professionals across India.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <h2>What We Stand For</h2>
          </Reveal>
          <div className="why-grid why-grid--2">
            {values.map((v, i) => (
              <Reveal key={v.title} direction="up" delay={i * 0.1}>
                <div className="why-card">
                  <Icon name={v.icon} size={44} strokeWidth={1.5} className="text-blue" />
                  <div>
                    <h4>{v.title}</h4>
                    <p>{v.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <h2>How We Work</h2>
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
        <div className="container">
          <Reveal className="cta-band">
            <div>
              <h2>Ready to get started?</h2>
              <p>Whether you’re hiring or looking for your next role, we’d love to hear from you.</p>
            </div>
            <Link to="/contact" className="btn btn--white">
              Contact Us <Icon name="arrow" size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
