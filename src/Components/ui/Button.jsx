import { Link } from "react-router-dom";
import "./Button.css";

export default function Button({ to, href, variant = "outline", className = "", children, ...props }) {
  const classes = `btn-ui btn-ui--${variant} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
