import { createPortal } from "react-dom";
import { SITE } from "../data/site";
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from "./ui/Icons";
import "./FloatingActions.css";

const ACTIONS = [
  { id: "instagram", label: "Follow us on Instagram", href: SITE.instagramUrl, external: true, Icon: InstagramIcon },
  { id: "call", label: "Call us", href: SITE.quickCallHref, Icon: PhoneIcon },
  {
    id: "whatsapp",
    label: "Chat with us on WhatsApp",
    href: `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(SITE.whatsappMessage)}`,
    external: true,
    Icon: WhatsAppIcon,
  },
];

export default function FloatingActions() {
  return createPortal(
    <div className="floating">
      {ACTIONS.map(({ id, label, href, external, Icon }) => (
        <a
          key={id}
          href={href}
          className={`floating__button floating__button--${id}`}
          aria-label={label}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
        >
          <Icon size={26} />
        </a>
      ))}
    </div>,
    document.body,
  );
}
