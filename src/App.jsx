import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Icon from "./components/Icon";
import Home from "./pages/Home";
import FindJobs from "./pages/FindJobs";
import JobDetail from "./pages/JobDetail";
import Employers from "./pages/Employers";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { Privacy, Terms } from "./pages/Legal";
import NotFound from "./pages/NotFound";
import { Routes, useLocation, matchPath } from "./router";
import { useScrollProgress } from "./hooks";

const routes = [
  { path: "/", element: <Home />, title: "Hire2Need | Find Jobs. Hire Talent. Grow Together." },
  { path: "/find-jobs", element: <FindJobs />, title: "Find Jobs | Hire2Need" },
  { path: "/jobs/:id", element: <JobDetail />, title: "Job Details | Hire2Need" },
  { path: "/employers", element: <Employers />, title: "Hire Talent | Hire2Need" },
  { path: "/about", element: <About />, title: "About Us | Hire2Need" },
  { path: "/contact", element: <Contact />, title: "Contact | Hire2Need" },
  { path: "/privacy-policy", element: <Privacy />, title: "Privacy Policy | Hire2Need" },
  { path: "/terms", element: <Terms />, title: "Terms of Use | Hire2Need" },
  { path: "*", element: <NotFound />, title: "Page not found | Hire2Need" },
];

/** On route change: scroll to #hash target, or to top. */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const def = routes.find((r) => matchPath(r.path, pathname));
    if (def) document.title = def.title;
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      // wait a frame so the new page has rendered
      const t = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 76;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }, 60);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const progress = useScrollProgress();
  const { pathname } = useLocation();

  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <ScrollManager />
      <Navbar />
      <main key={pathname} className="page">
        <Routes routes={routes} />
      </main>
      <Footer />
      <button
        className={`to-top ${progress > 0.12 ? "is-visible" : ""}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <Icon name="up" size={20} />
      </button>
    </>
  );
}
