import Icon from "../components/Icon";
import { Link } from "../router";

export default function NotFound({ message = "The page you’re looking for doesn’t exist or has moved." }) {
  return (
    <section className="notfound">
      <div className="container">
        <p className="notfound__code">404</p>
        <h1>Page not found</h1>
        <p>{message}</p>
        <div className="notfound__actions">
          <Link to="/" className="btn btn--primary">
            <Icon name="home" size={18} /> Back to Home
          </Link>
          <Link to="/find-jobs" className="btn btn--outline">
            <Icon name="search" size={18} /> Find Jobs
          </Link>
        </div>
      </div>
    </section>
  );
}
