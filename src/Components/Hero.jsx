import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useSwipe } from "../hooks/useSwipe";
import Button from "./ui/Button";
import "./Hero.css";

const SLIDES = [
  { image: "/herokitchen2.jpg", title: "Crafted Kitchens,", highlight: "Built to Last", subtitle: "Custom cabinetry and woodwork made for the way you live." },
  { image: "/herokitchen1.jpg", title: "Timeless Design,", highlight: "Modern Craft", subtitle: "Where classic joinery meets contemporary style." },
  { image: "/heroitchen3.jpg", title: "Every Detail,", highlight: "Handmade", subtitle: "From the first sketch to the final finish, all by hand." },
  { image: "/herokitchen4.jpg", title: "Your Vision,", highlight: "Our Wood", subtitle: "Three generations of carpentry, tailored to your home." },
];

const AUTOPLAY_INTERVAL = 4500;

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => setCurrent((i) => (i + 1) % SLIDES.length), []);
  const prev = useCallback(() => setCurrent((i) => (i - 1 + SLIDES.length) % SLIDES.length), []);
  const swipe = useSwipe(next, prev);

  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(next, AUTOPLAY_INTERVAL);
    return () => clearTimeout(timer);
  }, [current, isPaused, next]);

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="Featured work"
      onPointerEnter={(event) => event.pointerType === "mouse" && setIsPaused(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setIsPaused(false)}
      {...swipe}
    >
      {SLIDES.map((slide, index) => (
        <div
          key={slide.image}
          className={`hero__slide ${index === current ? "is-active" : ""}`}
          style={{ backgroundImage: `url("${slide.image}")` }}
          aria-hidden="true"
        />
      ))}

      <div className="hero__content">
        {SLIDES.map((slide, index) => {
          const Heading = index === 0 ? "h1" : "h2";
          return (
            <div key={slide.title} className={`hero__text ${index === current ? "is-active" : ""}`} inert={index !== current}>
              <Heading className="hero__title">
                {slide.title} <span>{slide.highlight}</span>
              </Heading>
              <p className="hero__subtitle">{slide.subtitle}</p>
              <Button to="/gallery" variant="gold" className="hero__cta">
                Explore Our Work
              </Button>
            </div>
          );
        })}
      </div>

      <button type="button" className="hero__arrow hero__arrow--prev" onClick={prev} aria-label="Previous slide">
        <ChevronLeft />
      </button>
      <button type="button" className="hero__arrow hero__arrow--next" onClick={next} aria-label="Next slide">
        <ChevronRight />
      </button>

      <div className="hero__dots">
        {SLIDES.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            className={`hero__dot ${index === current ? "is-active" : ""}`}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === current}
          />
        ))}
      </div>
    </section>
  );
}
