import { useMemo, useState } from "react";
import PageHero from "../Components/ui/PageHero";
import Lightbox from "../Components/ui/Lightbox";
import { CATEGORIES, FALLBACK_GALLERY } from "../data/gallery";
import { useRemoteList } from "../hooks/useRemoteList";
import "./Gallery.css";

const FILTERS = ["All", ...CATEGORIES];

export default function Gallery() {
  const items = useRemoteList("/api/gallery", FALLBACK_GALLERY);
  const [category, setCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState(null);

  const filtered = useMemo(
    () =>
      (items || [])
        .filter((item) => category === "All" || item.category === category)
        .map((item) => ({ ...item, alt: `${item.category} project` })),
    [items, category],
  );

  return (
    <>
      <PageHero
        eyebrow="A closer look"
        title="Finished Work,"
        highlight="In The Wood."
        lead="Explore our completed kitchens, wardrobes, custom furniture and restoration projects."
      />

      <section className="gallery section section--cream">
        <div className="container">
          <div className="gallery__filters" role="group" aria-label="Filter by category">
            {FILTERS.map((name) => (
              <button key={name} type="button" className={category === name ? "is-active" : ""} aria-pressed={category === name} onClick={() => setCategory(name)}>
                {name}
              </button>
            ))}
          </div>

          {items && filtered.length === 0 && <p>No images in this category yet.</p>}

          <div className="gallery__masonry">
            {filtered.map((item, index) => (
              <button key={item.id || item.src} type="button" className="gallery__tile" onClick={() => setActiveIndex(index)}>
                <img src={item.src} alt={item.alt} loading="lazy" />
                <span>{item.category}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Lightbox items={filtered} index={activeIndex} onChange={setActiveIndex} />
    </>
  );
}
