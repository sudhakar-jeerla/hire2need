import { useEffect, useState } from "react";
import Icon from "./Icon";
import { Link } from "../router";

const KEY = "h2n_saved_jobs";

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
};

/** Bookmarked job ids, persisted per-browser (safe if storage is blocked). */
export function useSavedJobs() {
  const [saved, setSaved] = useState(load);
  useEffect(() => {
    const sync = () => setSaved(load());
    window.addEventListener("h2n-saved", sync);
    return () => window.removeEventListener("h2n-saved", sync);
  }, []);
  const toggle = (id) => {
    const next = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id];
    setSaved(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
      window.dispatchEvent(new Event("h2n-saved"));
    } catch {
      /* storage unavailable – keep in memory only */
    }
  };
  return [saved, toggle];
}

export default function JobCard({ job, compact = false }) {
  const [saved, toggle] = useSavedJobs();
  const isSaved = saved.includes(job.id);

  return (
    <article className="job-card">
      <div className="job-card__icon">
        <Icon name={job.icon} size={22} />
      </div>
      <h3>
        <Link to={`/jobs/${job.id}`}>{job.title}</Link>
      </h3>
      <p className="job-card__loc">
        <Icon name="pin" size={15} /> {job.location}
      </p>
      <div className="tags">
        <span className="tag">{job.type}</span>
        <span className="tag">{job.mode}</span>
      </div>
      <p className="job-card__desc">{job.desc}</p>
      <div className="job-card__foot">
        <Link to={`/jobs/${job.id}#apply`} className="link">
          Apply Now <Icon name="arrow" size={15} />
        </Link>
        <button
          className={`bookmark ${isSaved ? "is-saved" : ""}`}
          aria-label={isSaved ? "Remove bookmark" : "Save job"}
          aria-pressed={isSaved}
          onClick={() => toggle(job.id)}
        >
          <Icon name="bookmark" size={20} />
        </button>
      </div>
    </article>
  );
}
