import { useState } from "react";
import { SITE } from "../data/site";
import Button from "./ui/Button";
import "./ContactSection.css";

const MESSAGE_MAX_LENGTH = 600;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY_FORM = { firstName: "", lastName: "", email: "", subject: "", message: "", company: "" };

const FIELDS = [
  { name: "firstName", label: "First Name", autoComplete: "given-name", maxLength: 80, half: true },
  { name: "lastName", label: "Last Name", autoComplete: "family-name", maxLength: 80, half: true },
  { name: "email", label: "Email Address", type: "email", autoComplete: "email", maxLength: 160 },
  { name: "subject", label: "Subject", maxLength: 160 },
  { name: "message", label: "Message", multiline: true, maxLength: MESSAGE_MAX_LENGTH },
];

const STATUS_TEXT = {
  invalid: "Please fix the highlighted fields above.",
  sent: "Thanks! Your message has been sent. We will get back to you soon.",
  mail: "Your email app should now open with the message ready. Press send there to finish.",
};

function validate(name, value) {
  if (!value.trim()) return "This field is required.";
  if (name === "email" && !EMAIL_PATTERN.test(value.trim())) return "Enter a valid email address.";
  return "";
}

export default function ContactSection() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: validate(name, value) } : prev));
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
  };

  const openMailApp = () => {
    const body = `From: ${form.firstName} ${form.lastName} (${form.email})\r\n\r\n${form.message}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    setStatus({ type: "mail" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    const nextErrors = Object.fromEntries(FIELDS.map(({ name }) => [name, validate(name, form[name])]));
    setErrors(nextErrors);

    const firstInvalid = FIELDS.find(({ name }) => nextErrors[name]);
    if (firstInvalid) {
      setStatus({ type: "invalid" });
      formElement.elements[firstInvalid.name].focus();
      return;
    }

    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok) {
        setStatus({ type: "sent" });
        setForm(EMPTY_FORM);
      } else if (data?.error && [400, 429].includes(res.status)) {
        setStatus({ type: "invalid", text: data.error });
      } else {
        openMailApp();
      }
    } catch {
      openMailApp();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="contact-section section">
      <div className="contact-section__card" data-aos="fade-up">
        <h2 className="contact-section__title">Work With Us</h2>
        <p className="contact-section__subtitle">
          Fill out the form or email us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="contact-form__honeypot" aria-hidden="true">
            <input name="company" type="text" value={form.company} onChange={handleChange} tabIndex={-1} autoComplete="off" />
          </div>

          {FIELDS.map(({ name, label, multiline, half, type = "text", ...props }) => {
            const Control = multiline ? "textarea" : "input";
            const id = `contact-${name}`;
            return (
              <div key={name} className={`contact-form__field ${half ? "contact-form__field--half" : ""}`}>
                <div className="contact-form__label">
                  <label htmlFor={id}>{label}</label>
                  {multiline && (
                    <span>
                      {form[name].length}/{MESSAGE_MAX_LENGTH}
                    </span>
                  )}
                </div>
                <Control
                  id={id}
                  name={name}
                  type={multiline ? undefined : type}
                  rows={multiline ? 6 : undefined}
                  value={form[name]}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors[name])}
                  aria-describedby={errors[name] ? `${id}-error` : undefined}
                  {...props}
                />
                {errors[name] && (
                  <p id={`${id}-error`} className="contact-form__error">
                    {errors[name]}
                  </p>
                )}
              </div>
            );
          })}

          <Button type="submit" variant="gold" className="contact-form__submit" disabled={submitting}>
            {submitting ? "Sending..." : "Submit"}
          </Button>

          <p className={`contact-form__status ${status?.type === "invalid" ? "is-error" : ""}`} role="status">
            {status && (status.text || STATUS_TEXT[status.type])}
          </p>
        </form>
      </div>
    </section>
  );
}
