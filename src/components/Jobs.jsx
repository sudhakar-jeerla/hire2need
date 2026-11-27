import Icon from "./Icon";
import Reveal from "./Reveal";
import JobCard from "./JobCard";
import { jobs } from "../data";
import { Link } from "../router";

/** Home-page strip: the newest 4 jobs. */
export default function Jobs() {
  const latest = [...jobs].sort((a, b) => a.posted - b.posted).slice(0, 4);
  return (
    <section className="section" id="jobs">
      <div className="container">
        <Reveal className="section__head">
          <h2>Latest Job Openings</h2>
          <Link to="/find-jobs" className="link">
            View All Jobs <Icon name="arrow" size={15} />
          </Link>
        </Reveal>

        <div className="job-grid">
          {latest.map((job, i) => (
            <Reveal key={job.id} delay={i * 0.1}>
              <JobCard job={job} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
