import Button from "./Button";
import "./CtaBanner.css";

export default function CtaBanner({ title, text }) {
  return (
    <section className="cta-banner section section--dark">
      <div className="container container--text" data-aos="fade-up">
        <h2>{title}</h2>
        <p>{text}</p>
        <Button to="/contact" variant="gold" className="btn-ui--block-mobile">
          Get in touch
        </Button>
      </div>
    </section>
  );
}
