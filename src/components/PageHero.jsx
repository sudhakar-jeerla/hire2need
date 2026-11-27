import Reveal from "./Reveal";
import { Link } from "../router";

/** Banner used at the top of every inner page. crumbs: [{label,to?}] */
export default function PageHero({ title, subtitle, crumbs = [], children }) {
  return (
    <section className="phero">
      <div className="phero__bg" aria-hidden="true" />
      <div className="container phero__inner">
        <Reveal direction="down" as="nav" className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label}>
              <i>/</i>
              {c.to ? <Link to={c.to}>{c.label}</Link> : <b>{c.label}</b>}
            </span>
          ))}
        </Reveal>
        <Reveal as="h1" delay={0.08}>
          {title}
        </Reveal>
        {subtitle && (
          <Reveal as="p" delay={0.16} className="phero__sub">
            {subtitle}
          </Reveal>
        )}
        {children && (
          <Reveal delay={0.24} className="phero__extra">
            {children}
          </Reveal>
        )}
      </div>
    </section>
  );
}
