import { useEffect, useState } from "react";
import Icon from "./Icon";
import { navLinks } from "../data";
import { useScrolled } from "../hooks";
import { Link, useLocation } from "../router";

export default function Navbar() {
  const scrolled = useScrolled(12);
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (to) =>
    to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(to + "/") ||
    (to === "/find-jobs" && pathname.startsWith("/jobs/"));

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo" aria-label="Hire2Need home">
          <img src="/images/logo.png" alt="Hire2Need – Talent Today, Growth Tomorrow" />
        </Link>

        <nav className={`navbar__links ${open ? "is-open" : ""}`}>
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} className={isActive(l.to) ? "is-active" : ""}>
              {l.label}
            </Link>
          ))}
          <Link to="/employers#enquiry" className="btn btn--primary navbar__cta-mobile">
            <Icon name="briefcase" size={18} /> Hire Talent
          </Link>
        </nav>

        <Link to="/employers#enquiry" className="btn btn--primary navbar__cta">
          <Icon name="briefcase" size={18} /> Hire Talent
        </Link>

        <button
          className="navbar__toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} size={24} />
        </button>
      </div>
    </header>
  );
}
