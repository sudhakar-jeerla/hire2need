import Reveal from "./Reveal";
import { footerColumns } from "../data";
import { Link } from "../router";

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    cls: "social--in",
    svg: (
      <path d="M4.5 9h3.4v10.5H4.5V9zm1.7-5.2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h3.2v1.5h.1c.5-.9 1.6-1.8 3.3-1.8 3.5 0 4.1 2.3 4.1 5.3v5.5h-3.4v-4.9c0-1.2 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6v5H10V9z" />
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    cls: "social--ig",
    svg: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="4.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="16.8" cy="7.2" r="1.1" />
      </>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    cls: "social--yt",
    svg: (
      <>
        <rect x="3" y="6" width="18" height="12" rx="3.5" />
        <path d="m10.5 9.5 4.5 2.5-4.5 2.5v-5z" fill="#fff" />
      </>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <Reveal className="footer__grid" direction="up">
          <div className="footer__brand">
            <img src="/images/logo.png" alt="Hire2Need" />
            <p>
              A recruitment consultancy based in Telangana, connecting employers with talented
              professionals across industries.
            </p>
          </div>

          {footerColumns.map((col) => (
            <div key={col.title}>
              <h5>{col.title}</h5>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to}>
                      <span aria-hidden="true">›</span> {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h5>Connect With Us</h5>
            <div className="socials">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`social ${s.cls}`}
                  aria-label={s.label}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    {s.svg}
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Hire2Need. All rights reserved.</span>
          <span className="footer__legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <i />
            <Link to="/terms">Terms of Use</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
