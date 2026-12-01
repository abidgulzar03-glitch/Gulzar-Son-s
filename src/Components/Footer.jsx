import { SITE } from "../data/site";
import Brand from "./ui/Brand";
import { FacebookIcon, InstagramIcon, YouTubeIcon } from "./ui/Icons";
import "./Footer.css";

const SOCIAL_LINKS = [
  { label: "Follow us on Facebook", url: SITE.facebookUrl, Icon: FacebookIcon },
  { label: "Follow us on Instagram", url: SITE.instagramUrl, Icon: InstagramIcon },
  { label: "Subscribe on YouTube", url: SITE.youtubeUrl, Icon: YouTubeIcon },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <Brand tone="dark" />

        <div className="site-footer__info">
          <div className="site-footer__social">
            <span className="site-footer__label">Follow us:</span>
            {SOCIAL_LINKS.map(({ label, url, Icon }) => (
              <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label}>
                <Icon size={18} />
              </a>
            ))}
          </div>
          <p className="site-footer__copyright">
            © Copyright {new Date().getFullYear()} {SITE.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
