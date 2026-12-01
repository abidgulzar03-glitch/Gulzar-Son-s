import { useEffect, useState } from "react";
import AOS from "aos";
import { SITE } from "../data/site";
import { toFeed } from "../../shared/instagram";
import links from "../../shared/instagram-links.json";
import { useRemoteList } from "../hooks/useRemoteList";
import Button from "./ui/Button";
import { InstagramIcon } from "./ui/Icons";
import "./InstagramFeed.css";

const FALLBACK_FEED = toFeed(links);
const PAGE_SIZE = 6;
const SCRIPT_SRC = "https://www.instagram.com/embed.js";
const FILTERS = [
  { id: "all", label: "Latest" },
  { id: "reel", label: "Reels" },
  { id: "post", label: "Posts" },
];

function renderEmbeds() {
  if (window.instgrm) {
    window.instgrm.Embeds.process();
    return;
  }
  if (document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return;
  const script = document.createElement("script");
  script.src = SCRIPT_SRC;
  script.async = true;
  script.onload = () => window.instgrm?.Embeds.process();
  script.onerror = () => script.remove();
  document.body.appendChild(script);
}

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

function Embed({ item }) {
  const label = item.type === "reel" ? "Reel" : "Post";
  const markup = `<blockquote class="instagram-media" data-instgrm-permalink="${item.url}" data-instgrm-version="14"><a class="ig-card__fallback" href="${item.url}" target="_blank" rel="noopener noreferrer">Watch this ${label.toLowerCase()} on Instagram</a></blockquote>`;

  return (
    <article className="ig-card">
      <p className="ig-card__meta">
        <span>{label}</span>
        {item.date > 0 && <time dateTime={new Date(item.date).toISOString()}>{formatDate(item.date)}</time>}
      </p>
      <div dangerouslySetInnerHTML={{ __html: markup }} />
    </article>
  );
}

export default function InstagramFeed() {
  const feed = useRemoteList("/api/instagram", FALLBACK_FEED);
  const [filter, setFilter] = useState("all");
  const [count, setCount] = useState(PAGE_SIZE);

  const matches = (feed || []).filter((item) => filter === "all" || item.type === filter);
  const visible = matches.slice(0, count);
  const visibleKey = visible.map((item) => item.code).join();

  useEffect(() => {
    if (!visibleKey) return;
    renderEmbeds();
    AOS.refresh();
  }, [visibleKey]);

  const selectFilter = (id) => {
    setFilter(id);
    setCount(PAGE_SIZE);
  };

  return (
    <section className="ig-feed section" id="instagram">
      <div className="container">
        <header className="ig-feed__header" data-aos="fade-up">
          <span className="ig-feed__logo">
            <InstagramIcon size={34} />
          </span>
          <p className="ig-feed__label">Recent posts &amp; reels</p>
          <h2 className="ig-feed__name">@{SITE.instagramHandle}</h2>
          <Button href={SITE.instagramUrl} variant="gold" target="_blank" rel="noopener noreferrer">
            View Profile
          </Button>
        </header>

        <div className="ig-feed__filters" role="group" aria-label="Filter Instagram content">
          {FILTERS.map(({ id, label }) => (
            <button key={id} type="button" className={filter === id ? "is-active" : ""} aria-pressed={filter === id} onClick={() => selectFilter(id)}>
              {label}
            </button>
          ))}
        </div>

        {feed && matches.length === 0 && <p className="ig-feed__empty">Nothing here yet. Visit our profile for the newest work.</p>}

        <div className="ig-feed__grid">
          {visible.map((item) => (
            <Embed key={item.code} item={item} />
          ))}
        </div>

        {matches.length > visible.length && (
          <div className="ig-feed__more">
            <Button className="btn-ui--block-mobile" onClick={() => setCount((n) => n + PAGE_SIZE)}>
              Show more
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
