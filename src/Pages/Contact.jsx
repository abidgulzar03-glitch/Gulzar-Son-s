import { Clock, Mail, MapPin, Phone } from "lucide-react";
import ContactSection from "../Components/ContactSection";
import { SITE, SPECIALTIES } from "../data/site";
import "./Contact.css";

const DETAILS = [
  { Icon: Phone, label: "Call Us", value: SITE.phoneDisplay, href: SITE.phoneHref },
  { Icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { Icon: MapPin, label: "Workshop", value: SITE.location, href: SITE.mapUrl, external: true },
  { Icon: Clock, label: "Working Hours", value: SITE.hours },
];

export default function Contact() {
  return (
    <>
      <section className="contact-info section section--dark">
        <div className="container container--narrow">
          <header data-aos="fade-up">
            <p className="contact-info__eyebrow">Get in touch</p>
            <h1>
              Let&apos;s Build Something <span>Beautiful In Wood.</span>
            </h1>
            <p className="contact-info__lead">
              From modular kitchens to bespoke furniture and full shop fit-outs, Gulzar &amp; Sons brings craftsmanship to every project. Reach out and let&apos;s talk about yours.
            </p>
          </header>

          <div className="contact-info__grid">
            {DETAILS.map(({ Icon, label, value, href, external }, index) => {
              const Card = href ? "a" : "div";
              return (
                <Card
                  key={label}
                  className="contact-info__card"
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <Icon aria-hidden="true" />
                  <span className="contact-info__label">{label}</span>
                  <span className="contact-info__value">{value}</span>
                </Card>
              );
            })}
          </div>

          <div className="contact-info__services">
            <h2>We Specialize In</h2>
            <ul>
              {SPECIALTIES.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
