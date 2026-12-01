import { useState } from "react";
import Button from "../Components/ui/Button";
import Lightbox from "../Components/ui/Lightbox";
import { PORTFOLIO_IMAGES } from "../data/gallery";
import "./Portfolio.css";

const PAGE_SIZE = 24;

export default function Portfolio() {
  const [count, setCount] = useState(PAGE_SIZE);
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="portfolio section section--cream">
      <div className="container">
        <header className="portfolio__header" data-aos="fade-up">
          <h1>Our Portfolio</h1>
          <p>Browse our completed carpentry &amp; interior fit-out projects</p>
        </header>

        <div className="portfolio__grid">
          {PORTFOLIO_IMAGES.slice(0, count).map((image, index) => (
            <button key={image.src} type="button" className="portfolio__card" onClick={() => setActiveIndex(index)}>
              <img src={image.src} alt={image.alt} loading="lazy" />
            </button>
          ))}
        </div>

        {count < PORTFOLIO_IMAGES.length && (
          <div className="portfolio__more">
            <p>
              Showing {count} of {PORTFOLIO_IMAGES.length}
            </p>
            <Button className="btn-ui--block-mobile" onClick={() => setCount((n) => n + PAGE_SIZE)}>
              Load more
            </Button>
          </div>
        )}
      </div>

      <Lightbox items={PORTFOLIO_IMAGES} index={activeIndex} onChange={setActiveIndex} />
    </section>
  );
}
