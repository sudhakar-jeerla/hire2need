import { useEffect, useState } from "react";
import PageHero from "../components/PageHero";
import JobCard, { useSavedJobs } from "../components/JobCard";
import Reveal from "../components/Reveal";
import Icon from "../components/Icon";
import { jobs, daysAgo } from "../data";
import { Link, useParams } from "../router";
import NotFound from "./NotFound";

const emptyForm = { name: "", email: "", phone: "", experience: "", message: "" };

export default function JobDetail() {
  const { id } = useParams();
  const job = jobs.find((j) => j.id === id);
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState(null);
  const [sent, setSent] = useState(false);
  const [saved, toggle] = useSavedJobs();

  useEffect(() => {
    document.title = job ? `${job.title} – ${job.location} | Hire2Need` : "Job not found | Hire2Need";
  }, [job]);

  if (!job) return <NotFound message="This job is no longer available." />;

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const related = jobs
    .filter((j) => j.id !== job.id && (j.category === job.category || j.industry === job.industry))
    .slice(0, 2);
  const isSaved = saved.includes(job.id);

  const onSubmit = (e) => {
    e.preventDefault();
    // Replace with your API call; send as FormData to include the resume file.
    console.log("Application:", { job: job.id, ...form, resume: file?.name });
    setSent(true);
  };

  const facts = [
    { icon: "pin", label: "Location", value: job.location },
    { icon: "briefcase", label: "Job type", value: `${job.type} · ${job.mode}` },
    { icon: "user", label: "Experience", value: job.experience },
    { icon: "coins", label: "Salary", value: job.salary },
  ];

  return (
    <>
      <PageHero
        crumbs={[{ label: "Find Jobs", to: "/find-jobs" }, { label: job.title }]}
        title={job.title}
        subtitle={`${job.category} · ${job.location} · Posted ${daysAgo(job.posted).toLowerCase()}`}
      >
        <div className="phero__actions">
          <Link to="#apply" className="btn btn--primary">
            Apply Now <Icon name="arrow" size={18} />
          </Link>
          <button className="btn btn--outline" onClick={() => toggle(job.id)} aria-pressed={isSaved}>
            <Icon name="bookmark" size={18} className={isSaved ? "fill-blue" : ""} />{" "}
            {isSaved ? "Saved" : "Save job"}
          </button>
        </div>
      </PageHero>

      <section className="section">
        <div className="container detail">
          <div className="detail__main">
            <Reveal className="panel">
              <h2>About the role</h2>
              <p>{job.desc}</p>

              <h3>Key responsibilities</h3>
              <ul className="ticks">
                {job.responsibilities.map((r) => (
                  <li key={r}>
                    <Icon name="check" size={16} strokeWidth={2.6} /> {r}
                  </li>
                ))}
              </ul>

              <h3>Requirements</h3>
              <ul className="ticks">
                {job.requirements.map((r) => (
                  <li key={r}>
                    <Icon name="check" size={16} strokeWidth={2.6} /> {r}
                  </li>
                ))}
              </ul>

              <h3>Skills</h3>
              <div className="tags tags--wrap">
                {job.skills.map((s) => (
                  <span key={s} className="tag tag--blue">
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal className="panel" id="apply">
              <h2>Apply for this job</h2>
              {sent ? (
                <div className="success">
                  <span className="success__icon">
                    <Icon name="check" size={28} strokeWidth={2.6} />
                  </span>
                  <h3>Application received</h3>
                  <p>
                    Thank you, {form.name || "there"}! Our team will review your profile and contact you
                    if it matches this role.
                  </p>
                  <Link to="/find-jobs" className="btn btn--primary">
                    Browse more jobs
                  </Link>
                </div>
              ) : (
                <form className="apply" onSubmit={onSubmit}>
                  <label className="field">
                    <Icon name="user" size={18} />
                    <input required placeholder="Full name *" value={form.name} onChange={set("name")} />
                  </label>
                  <label className="field">
                    <Icon name="mail" size={18} />
                    <input
                      required
                      type="email"
                      placeholder="Email *"
                      value={form.email}
                      onChange={set("email")}
                    />
                  </label>
                  <label className="field">
                    <Icon name="phone" size={18} />
                    <input
                      required
                      type="tel"
                      placeholder="Phone number *"
                      value={form.phone}
                      onChange={set("phone")}
                    />
                  </label>
                  <label className="field">
                    <Icon name="briefcase" size={18} />
                    <input
                      placeholder="Total experience (e.g. 2 years)"
                      value={form.experience}
                      onChange={set("experience")}
                    />
                  </label>
                  <label className="upload">
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setFile(e.target.files?.[0] || null)}
                    />
                    <Icon name="send" size={20} />
                    <span>{file ? file.name : "Upload resume (PDF / DOC, optional)"}</span>
                  </label>
                  <label className="field field--area">
                    <Icon name="pencil" size={18} />
                    <textarea
                      rows={3}
                      placeholder="Anything you'd like us to know (optional)"
                      value={form.message}
                      onChange={set("message")}
                    />
                  </label>
                  <button type="submit" className="btn btn--primary btn--submit">
                    <Icon name="send" size={20} /> Submit Application
                  </button>
                </form>
              )}
            </Reveal>
          </div>

          <aside className="detail__side">
            <Reveal direction="left" className="panel panel--facts">
              <h3>Job overview</h3>
              <ul className="facts">
                {facts.map((x) => (
                  <li key={x.label}>
                    <span className="facts__icon">
                      <Icon name={x.icon} size={18} />
                    </span>
                    <div>
                      <small>{x.label}</small>
                      <strong>{x.value}</strong>
                    </div>
                  </li>
                ))}
              </ul>
              <Link to="#apply" className="btn btn--primary btn--block">
                Apply Now
              </Link>
            </Reveal>

            {related.length > 0 && (
              <div className="related">
                <h3>Similar jobs</h3>
                {related.map((j) => (
                  <Reveal key={j.id} direction="left">
                    <JobCard job={j} />
                  </Reveal>
                ))}
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
