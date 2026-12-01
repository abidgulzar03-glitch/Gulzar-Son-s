import "./PageHero.css";

export default function PageHero({ eyebrow, title, highlight, lead }) {
  return (
    <section className="page-hero section section--dark">
      <div className="container container--narrow" data-aos="fade-up">
        <p className="page-hero__eyebrow">{eyebrow}</p>
        <h1 className="page-hero__title">
          {title} <span>{highlight}</span>
        </h1>
        <p className="page-hero__lead">{lead}</p>
      </div>
    </section>
  );
}
