import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function InformationPage({ title, description, image }) {
  return (
    <article className="information-page">
      <header className="information-page__intro">
        <span className="eyebrow">TOPIQ Talent Test</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </header>

      <figure className="information-page__artwork">
        <img src={image} alt={`${title} information poster`} />
      </figure>

      <Link className="information-page__back" to="/">
        <ArrowLeft aria-hidden="true" />
        Back to TOPIQ Talent Test
      </Link>
    </article>
  );
}
