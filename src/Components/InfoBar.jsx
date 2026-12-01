import { SITE, SPECIALTIES } from "../data/site";
import "./InfoBar.css";

export default function InfoBar() {
  return (
    <aside className="info-bar" aria-label="Services and contact">
      <div className="info-bar__inner container">
        <div className="info-bar__content">
          <ul className="info-bar__services">
            {SPECIALTIES.slice(0, 6).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="info-bar__contact">
            <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
            <span>{SITE.location}</span>
          </p>
        </div>
        <span className="info-bar__mark" aria-hidden="true">
          {SITE.monogram}
        </span>
      </div>
    </aside>
  );
}
