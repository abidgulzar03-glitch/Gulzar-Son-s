import PageHero from "../Components/ui/PageHero";
import CtaBanner from "../Components/ui/CtaBanner";
import "./About.css";

const STATS = [
  { value: "34+", label: "Years of craftsmanship" },
  { value: "3", label: "Generations of carpenters" },
  { value: "500+", label: "Homes furnished" },
];

const VALUES = [
  {
    title: "Handmade, every time",
    text: "No shortcuts, no mass production. Every joint is cut and fitted by hand, the way it's always been done in our workshop.",
  },
  {
    title: "Built for your home",
    text: "We start with your space and your habits, not a catalogue. Every piece is measured, designed, and finished to fit where it's going.",
  },
  {
    title: "Wood that lasts",
    text: "We choose timber for how it ages, not just how it looks on day one. What we build is meant to be handed down, not replaced.",
  },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="Three generations,"
        highlight="one workshop."
        lead="Gulzar & Sons started with a single carpenter's bench. Today it's still the same trade, the same attention to detail, passed down and sharpened with every piece we build."
      />

      <section className="about-stats">
        <dl className="about-stats__list container container--narrow">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              data-aos="zoom-in"
              data-aos-delay={index * 120}
            >
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section section--cream">
        <div className="about-story container container--narrow">
          <div className="about-story__text" data-aos="fade-up">
            <h2>Where it began</h2>
            <p>
              Our founder learned the trade the old way—as an apprentice,
              sweeping sawdust before he was ever trusted with a chisel. What he
              built by hand, his sons carried forward, and what they built, we
              still build today: kitchens, cabinetry, wardrobes, doors, windows,
              and custom interiors made for real homes.
            </p>
            <p>
              We're still a family workshop in Kashmir. That means every project
              receives our full attention, from the first sketch to the final
              polish.
            </p>
          </div>
          <img
            className="about-story__image"
            src="/herokitchen1.jpg"
            alt="Kitchen built by Gulzar & Sons"
            loading="lazy"
            data-aos="fade-up"
            data-aos-delay="120"
          />
        </div>
      </section>

      <section className="section section--sand">
        <div className="container container--narrow">
          <h2 className="about-values__title" data-aos="fade-up">
            What We Build On
          </h2>
          <div className="about-values">
            {VALUES.map((value, index) => (
              <article
                key={value.title}
                data-aos="fade-up"
                data-aos-delay={index * 120}
              >
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Have something in mind?"
        text="Tell us about your space, and let's build something beautiful for it."
      />
    </>
  );
}
