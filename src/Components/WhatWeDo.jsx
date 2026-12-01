import { SITE, SPECIALTIES } from "../data/site";
import Button from "./ui/Button";
import "./WhatWeDo.css";

export default function WhatWeDo() {
  return (
    <section className="wwd section" id="what-we-do">
      <div className="wwd__inner container">
        <div className="wwd__images">
          <img className="wwd__image wwd__image--back" src="/Whatwedoi1mg.jpg" alt="Carpenter fitting a wooden entrance door" loading="lazy" data-aos="fade-up" />
          <img className="wwd__image wwd__image--front" src="/Whatwedoimg2.png" alt="Craftsman standing beside a finished fitted wardrobe" loading="lazy" data-aos="fade-up" data-aos-delay="150" />
        </div>

        <div className="wwd__content" data-aos="fade-up">
          <h2 className="wwd__heading">What We Do</h2>
          <p className="wwd__text">
            With over 34 years of hands-on experience, {SITE.name} works with quality hardwoods, plywood and veneers to bring superior craftsmanship and a lasting finish to every home and shop we work on.
          </p>
          <ul className="wwd__list">
            {SPECIALTIES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Button to="/services">Services</Button>
        </div>
      </div>
    </section>
  );
}
