import Icon from "./Icon";
import Reveal from "./Reveal";
import { categories } from "../data";
import { Link } from "../router";

export default function Categories() {
  return (
    <section className="section" id="categories">
      <div className="container">
        <Reveal className="section__head">
          <h2>Popular Job Categories</h2>
          <Link to="/find-jobs" className="link">
            View All Categories <Icon name="arrow" size={15} />
          </Link>
        </Reveal>

        <div className="cat-grid">
          {categories.map((c, i) => (
            <Reveal key={c.label} direction="zoom" delay={i * 0.05}>
              <Link to={c.name ? `/find-jobs?cat=${encodeURIComponent(c.name)}` : "/find-jobs"} className="cat-card">
                <Icon name={c.icon} size={28} className="cat-card__icon" />
                <span>{c.label}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
