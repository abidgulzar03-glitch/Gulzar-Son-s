import { DISTRICTS, HIGHLIGHTS, SITE } from "../data/site";
import "./HeroBanner.css";

export default function HeroBanner() {
  return (
    <section className="banner section">
      <div className="banner__content container">
        <div className="banner__monogram" data-aos="zoom-in" aria-hidden="true">
          {SITE.monogram}
        </div>

        <h2 className="banner__tagline" data-aos="fade-up" data-aos-delay="150">
          {HIGHLIGHTS.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </h2>

        <ul
          className="banner__districts"
          data-aos="fade-up"
          data-aos-delay="300"
          aria-label="Areas we serve"
        >
          {DISTRICTS.map((district) => (
            <li key={district}>{district}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
