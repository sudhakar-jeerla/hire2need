import Icon from "./Icon";
import Reveal from "./Reveal";
import { useParallax } from "../hooks";
import { Link } from "../router";

export default function CTABanners() {
  const imgA = useParallax(-0.04);
  const imgB = useParallax(-0.04);

  return (
    <section className="section section--tight">
      <div className="container cta-grid">
        <Reveal direction="left" className="cta cta--dark">
          <div className="cta__body">
            <p className="cta__eyebrow">
              <Icon name="users" size={22} /> For Employers
            </p>
            <h3>Hire the Right Talent</h3>
            <p>Find suitable candidates and get end-to-end recruitment support for your business.</p>
            <Link to="/employers#enquiry" className="btn btn--white">
              Hire Talent <Icon name="arrow" size={18} />
            </Link>
          </div>
          <div ref={imgA} className="cta__img">
            <img src="/images/employer.png" alt="HR professional" />
          </div>
        </Reveal>

        <Reveal direction="right" className="cta cta--light">
          <div className="cta__body">
            <p className="cta__eyebrow">
              <Icon name="user" size={22} /> For Job Seekers
            </p>
            <h3>Find Your Next Opportunity</h3>
            <p>Explore career opportunities across industries and take the next step in your career.</p>
            <Link to="/find-jobs" className="btn btn--primary">
              Find Jobs <Icon name="arrow" size={18} />
            </Link>
          </div>
          <div ref={imgB} className="cta__img">
            <img src="/images/seeker.png" alt="Job seeker" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
