import { useEffect, useMemo, useState } from "react";
import PageHero from "../components/PageHero";
import SearchBar from "../components/SearchBar";
import JobCard, { useSavedJobs } from "../components/JobCard";
import Reveal from "../components/Reveal";
import Icon from "../components/Icon";
import { jobs, categoryOptions, jobTypes, workModes, experienceLevels } from "../data";
import { useSearchParams } from "../router";

const PAGE = 6;

const list = (p, k) => (p.get(k) ? p.get(k).split(",").filter(Boolean) : []);

export default function FindJobs() {
  const [params, setParams] = useSearchParams();
  const [saved] = useSavedJobs();
  const [showFilters, setShowFilters] = useState(false);
  const [visible, setVisible] = useState(PAGE);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const f = {
    q: params.get("q") || "",
    loc: params.get("loc") || "",
    cat: params.get("cat") || "",
    ind: params.get("ind") || "",
    types: list(params, "type"),
    modes: list(params, "mode"),
    exp: params.get("exp") || "",
    sort: params.get("sort") || "new",
    savedOnly: params.get("saved") === "1",
  };

  const set = (patch) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([k, v]) => {
      const val = Array.isArray(v) ? v.join(",") : v;
      if (val) next.set(k, val);
      else next.delete(k);
    });
    setParams(next);
  };

  const toggleIn = (key, arr, value) =>
    set({ [key]: arr.includes(value) ? arr.filter((x) => x !== value) : [...arr, value] });

  const results = useMemo(() => {
    const q = f.q.toLowerCase().trim();
    const loc = f.loc.toLowerCase().trim();
    const out = jobs.filter((j) => {
      if (q) {
        const hay = [j.title, j.desc, j.category, j.industry, ...j.skills].join(" ").toLowerCase();
        if (!q.split(/\s+/).every((w) => hay.includes(w))) return false;
      }
      if (loc && !j.location.toLowerCase().includes(loc)) return false;
      if (f.cat && j.category !== f.cat) return false;
      if (f.ind && j.industry !== f.ind) return false;
      if (f.types.length && !f.types.includes(j.type)) return false;
      if (f.modes.length && !f.modes.includes(j.mode)) return false;
      if (f.exp && j.experience !== f.exp) return false;
      if (f.savedOnly && !saved.includes(j.id)) return false;
      return true;
    });
    return out.sort((a, b) => (f.sort === "az" ? a.title.localeCompare(b.title) : a.posted - b.posted));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params, saved]);

  // reset pagination when filters change
  useEffect(() => setVisible(PAGE), [params]);

  const chips = [
    f.q && { label: `“${f.q}”`, clear: () => set({ q: "" }) },
    f.loc && { label: f.loc, clear: () => set({ loc: "" }) },
    f.cat && { label: f.cat, clear: () => set({ cat: "" }) },
    f.ind && { label: f.ind, clear: () => set({ ind: "" }) },
    ...f.types.map((t) => ({ label: t, clear: () => toggleIn("type", f.types, t) })),
    ...f.modes.map((m) => ({ label: m, clear: () => toggleIn("mode", f.modes, m) })),
    f.exp && { label: f.exp, clear: () => set({ exp: "" }) },
    f.savedOnly && { label: "Saved jobs", clear: () => set({ saved: "" }) },
  ].filter(Boolean);

  const clearAll = () => setParams(new URLSearchParams());

  return (
    <>
      <PageHero
        crumbs={[{ label: "Find Jobs" }]}
        title="Find Your Next Job"
        subtitle="Browse openings across industries in Telangana and beyond, then apply in a few clicks."
      >
        <SearchBar
          key={`${f.q}|${f.loc}|${f.cat}`}
          initial={{ q: f.q, loc: f.loc, cat: f.cat }}
          className="search-wrap search-wrap--inline"
        />
      </PageHero>

      <section className="section jobs-page">
        <div className="container jobs-layout">
          <button
            className="btn btn--outline filters-toggle"
            onClick={() => setShowFilters((v) => !v)}
            aria-expanded={showFilters}
          >
            <Icon name="layers" size={18} /> {showFilters ? "Hide filters" : "Show filters"}
            {chips.length > 0 && <span className="badge">{chips.length}</span>}
          </button>

          <aside className={`filters ${showFilters ? "is-open" : ""}`}>
            <div className="filters__head">
              <h3>Filters</h3>
              {chips.length > 0 && (
                <button className="linklike" onClick={clearAll}>
                  Clear all
                </button>
              )}
            </div>

            <fieldset>
              <legend>Category</legend>
              <div className="filters__chips">
                {categoryOptions.map((c) => (
                  <button
                    key={c.label}
                    className={`pill ${f.cat === c.label ? "is-on" : ""}`}
                    onClick={() => set({ cat: f.cat === c.label ? "" : c.label })}
                  >
                    <Icon name={c.icon} size={14} /> {c.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>Job type</legend>
              {jobTypes.map((t) => (
                <label key={t} className="check">
                  <input
                    type="checkbox"
                    checked={f.types.includes(t)}
                    onChange={() => toggleIn("type", f.types, t)}
                  />
                  <span className="check__box">
                    <Icon name="check" size={13} strokeWidth={3} />
                  </span>
                  {t}
                </label>
              ))}
            </fieldset>

            <fieldset>
              <legend>Work mode</legend>
              {workModes.map((m) => (
                <label key={m} className="check">
                  <input
                    type="checkbox"
                    checked={f.modes.includes(m)}
                    onChange={() => toggleIn("mode", f.modes, m)}
                  />
                  <span className="check__box">
                    <Icon name="check" size={13} strokeWidth={3} />
                  </span>
                  {m}
                </label>
              ))}
            </fieldset>

            <fieldset>
              <legend>Experience</legend>
              {experienceLevels.map((x) => (
                <label key={x} className="check check--radio">
                  <input
                    type="radio"
                    name="exp"
                    checked={f.exp === x}
                    onChange={() => set({ exp: x })}
                    onClick={() => f.exp === x && set({ exp: "" })}
                  />
                  <span className="check__box" />
                  {x}
                </label>
              ))}
            </fieldset>
          </aside>

          <div className="results">
            <div className="results__bar">
              <p>
                <strong>{results.length}</strong> {results.length === 1 ? "job" : "jobs"} found
              </p>
              <div className="results__tools">
                <button
                  className={`pill ${f.savedOnly ? "is-on" : ""}`}
                  onClick={() => set({ saved: f.savedOnly ? "" : "1" })}
                >
                  <Icon name="bookmark" size={14} /> Saved ({saved.length})
                </button>
                <div className="seg" role="group" aria-label="Sort jobs">
                  <button className={f.sort === "new" ? "is-on" : ""} onClick={() => set({ sort: "" })}>
                    Newest
                  </button>
                  <button className={f.sort === "az" ? "is-on" : ""} onClick={() => set({ sort: "az" })}>
                    A–Z
                  </button>
                </div>
              </div>
            </div>

            {chips.length > 0 && (
              <div className="active-chips">
                {chips.map((c) => (
                  <button key={c.label} className="chip" onClick={c.clear} aria-label={`Remove ${c.label}`}>
                    {c.label} <Icon name="close" size={12} strokeWidth={2.6} />
                  </button>
                ))}
              </div>
            )}

            {results.length === 0 ? (
              <div className="empty">
                <Icon name="search" size={40} />
                <h3>No jobs match your search</h3>
                <p>Try removing a filter or searching with different keywords.</p>
                <button className="btn btn--primary" onClick={clearAll}>
                  Clear all filters
                </button>
              </div>
            ) : (
              <>
                <div className="job-grid job-grid--2">
                  {results.slice(0, visible).map((job, i) => (
                    <Reveal key={job.id} delay={(i % 2) * 0.08}>
                      <JobCard job={job} />
                    </Reveal>
                  ))}
                </div>
                {visible < results.length && (
                  <div className="loadmore">
                    <button className="btn btn--outline" onClick={() => setVisible((v) => v + PAGE)}>
                      Load more jobs ({results.length - visible} left)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      <section className="section" id="alerts">
        <div className="container">
          <Reveal className="alert-band">
            <div>
              <h2>Get Job Alerts</h2>
              <p>Tell us your email and we’ll send you new openings that match your profile.</p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                // Connect to your email / CRM service here.
                console.log("Job alert signup:", email);
                setSubscribed(true);
                setEmail("");
              }}
            >
              <label className="field">
                <Icon name="mail" size={18} />
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
              <button className={`btn btn--primary ${subscribed ? "is-sent" : ""}`} type="submit">
                {subscribed ? (
                  <>
                    <Icon name="check" size={18} /> Subscribed
                  </>
                ) : (
                  "Notify me"
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
