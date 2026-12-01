import PageHero from "../Components/ui/PageHero";
import CtaBanner from "../Components/ui/CtaBanner";
import { FALLBACK_SERVICES, PROCESS } from "../data/services";
import { useRemoteList } from "../hooks/useRemoteList";
import "./Services.css";

export default function Services() {
  const services = useRemoteList("/api/services", FALLBACK_SERVICES);

  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="Woodwork,"
        highlight="made to fit."
        lead="From a single custom piece to a full kitchen, every job starts with your space and ends with something built to last in it."
      />

      <section className="section section--cream">
        <div className="services-grid container container--narrow">
          {(services || []).map((service) => (
            <article key={service.id || service.title} className="service-card">
              {service.image && <img src={service.image} alt={service.title} loading="lazy" />}
              <h2>{service.title}</h2>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--sand">
        <div className="container container--narrow">
          <h2 className="process__title" data-aos="fade-up">
            How a project runs
          </h2>
          <ol className="process">
            {PROCESS.map((item, index) => (
              <li key={item.step} data-aos="fade-up" data-aos-delay={index * 100}>
                <span className="process__number">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBanner title="Ready to start?" text="Tell us what you need built, and we'll take it from there." />
    </>
  );
}
