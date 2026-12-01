import { ArrowUpRight } from "lucide-react";
import Button from "./ui/Button";
import "./PortfolioPreview.css";

const FEATURED = [1, 2, 14];

export default function PortfolioPreview() {
  return (
    <section className="preview section section--cream">
      <div className="container">
        <h2 className="sr-only">Featured projects</h2>
        <div className="preview__grid">
          {FEATURED.map((number, index) => (
            <div key={number} className="preview__card" data-aos="fade-up" data-aos-delay={index * 120}>
              <img src={`/Portfolio/${number}.jpg`} alt={`Featured woodwork project ${index + 1}`} loading="lazy" />
            </div>
          ))}
        </div>
        <div className="preview__action">
          <Button to="/gallery" className="btn-ui--block-mobile">
            View more <ArrowUpRight size={18} aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
