import { Link } from "react-router-dom";
import { SITE } from "../../data/site";
import "./Brand.css";

export default function Brand({ tone = "light", onClick }) {
  return (
    <Link to="/" className={`brand brand--${tone}`} onClick={onClick}>
      <span className="brand__mark" aria-hidden="true">
        {SITE.monogram}
      </span>
      <span className="brand__name">{SITE.name}</span>
      <span className="brand__tagline">{SITE.tagline}</span>
    </Link>
  );
}
