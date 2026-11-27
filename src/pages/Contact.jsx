import { useState } from "react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import Icon from "../components/Icon";
import Faq from "../components/Faq";
import { contactInfo, faqs } from "../data";

const who = ["Employer", "Job Seeker", "Other"];
const empty = { name: "", email: "", phone: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [role, setRole] = useState("Employer");
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const cards = [
    { icon: "mail", label: "Email", value: contactInfo.email, href: `mailto:${contactInfo.email}` },
    { icon: "phone", label: "Phone", value: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/\s/g, "")}` },
    {
      icon: "pin",
      label: "Office",
      value: contactInfo.address,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contactInfo.address)}`,
    },
    { icon: "briefcase", label: "Working hours", value: contactInfo.hours },
  ];

  const onSubmit = (e) => {
    e.preventDefault();
    // Replace with your API call / email service.
    console.log("Contact:", { role, ...form });
    setSent(true);
    setForm(empty);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        title="Get in Touch"
        subtitle="Questions about hiring or a job application? Send us a message and our team will get back to you."
      />

      <section className="section">
        <div className="container contact">
          <div className="contact__cards">
            {cards.map((c, i) => (
              <Reveal key={c.label} direction="left" delay={i * 0.08}>
                {c.href ? (
                  <a
                    className="info-card"
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                  >
                    <span className="info-card__icon">
                      <Icon name={c.icon} size={22} />
                    </span>
                    <div>
                      <small>{c.label}</small>
                      <strong>{c.value}</strong>
                    </div>
                  </a>
                ) : (
                  <div className="info-card">
                    <span className="info-card__icon">
                      <Icon name={c.icon} size={22} />
                    </span>
                    <div>
                      <small>{c.label}</small>
                      <strong>{c.value}</strong>
                    </div>
                  </div>
                )}
              </Reveal>
            ))}
          </div>

          <Reveal direction="right" className="panel contact__form">
            <h2>Send us a message</h2>
            <form onSubmit={onSubmit} className="apply">
              <div className="seg seg--wide" role="group" aria-label="I am a">
                {who.map((w) => (
                  <button type="button" key={w} className={role === w ? "is-on" : ""} onClick={() => setRole(w)}>
                    {w}
                  </button>
                ))}
              </div>
              <label className="field">
                <Icon name="user" size={18} />
                <input required placeholder="Your name *" value={form.name} onChange={set("name")} />
              </label>
              <label className="field">
                <Icon name="mail" size={18} />
                <input required type="email" placeholder="Your email *" value={form.email} onChange={set("email")} />
              </label>
              <label className="field field--full">
                <Icon name="phone" size={18} />
                <input type="tel" placeholder="Phone number" value={form.phone} onChange={set("phone")} />
              </label>
              <label className="field field--area">
                <Icon name="pencil" size={18} />
                <textarea required rows={4} placeholder="How can we help? *" value={form.message} onChange={set("message")} />
              </label>
              <button type="submit" className={`btn btn--primary btn--submit ${sent ? "is-sent" : ""}`}>
                {sent ? (
                  <>
                    <Icon name="check" size={20} /> Message Sent!
                  </>
                ) : (
                  <>
                    <Icon name="send" size={20} /> Send Message
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container faq-wrap">
          <Reveal>
            <h2>Common Questions</h2>
          </Reveal>
          <Faq items={faqs} />
        </div>
      </section>
    </>
  );
}
