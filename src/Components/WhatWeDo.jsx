import { SITE, SPECIALTIES } from "../data/site";
import Button from "./ui/Button";
import "./WhatWeDo.css";

export default function WhatWeDo() {
  return (
    <section className="wwd section" id="what-we-do">
      <div className="wwd__inner container">
        <div className="wwd__gallery" data-aos="fade-up">
          <div className="wwd__media">
            <img
              src="/Whatwedoi1mg.jpg"
              alt="Carpenter fitting a wooden entrance door"
              loading="lazy"
            />
          </div>
          <div className="wwd__media">
            <img
              src="/Whatwedoimg2.png"
              alt="Craftsman standing beside a finished fitted wardrobe"
              loading="lazy"
            />
          </div>
        </div>

        <div className="wwd__content" data-aos="fade-up" data-aos-delay="150">
          <h2 className="wwd__heading">What We Do</h2>
          <p className="wwd__text">
            With 34+ years of experience, {SITE.name} uses quality wood to
            create strong and beautiful work for homes and shops.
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
