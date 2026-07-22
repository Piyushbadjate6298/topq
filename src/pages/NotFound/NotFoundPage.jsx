import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <section className="not-found">
      <h1>404</h1>
      <h2>Page not found</h2>
      <p>The lesson you’re looking for has moved.</p>
      <Link className="button" to="/vision">
        Return to TOPIQ
      </Link>
    </section>
  );
}
