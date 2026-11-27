import { useState } from "react";
import Icon from "./Icon";
import Reveal from "./Reveal";

const empty = { name: "", company: "", email: "", phone: "", requirements: "" };

export default function Enquiry() {
  const [form, setForm] = useState(empty);
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    // Replace with your API call (fetch / axios / EmailJS etc.)
    console.log("Enquiry:", form);
    setSent(true);
    setForm(empty);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section className="section" id="enquiry">
      <div className="container">
        <Reveal direction="up" className="enquiry">
          <div className="enquiry__intro">
            <h2>Recruitment Enquiry</h2>
            <p>
              Looking to hire talent for your organization? Share your requirements with us, and our
              team will get in touch.
            </p>
          </div>

          <form className="enquiry__form" onSubmit={onSubmit}>
            <label className="field">
              <Icon name="user" size={18} />
              <input required placeholder="Your Name *" value={form.name} onChange={set("name")} />
            </label>
            <label className="field">
              <Icon name="building" size={18} />
              <input
                required
                placeholder="Company Name *"
                value={form.company}
                onChange={set("company")}
              />
            </label>
            <label className="field">
              <Icon name="mail" size={18} />
              <input
                required
                type="email"
                placeholder="Your Email *"
                value={form.email}
                onChange={set("email")}
              />
            </label>
            <label className="field">
              <Icon name="phone" size={18} />
              <input
                required
                type="tel"
                placeholder="Phone Number *"
                value={form.phone}
                onChange={set("phone")}
              />
            </label>
            <label className="field field--area">
              <Icon name="pencil" size={18} />
              <textarea
                required
                rows={3}
                placeholder="Hiring Requirements *"
                value={form.requirements}
                onChange={set("requirements")}
              />
            </label>
            <button type="submit" className={`btn btn--primary btn--submit ${sent ? "is-sent" : ""}`}>
              {sent ? (
                <>
                  <Icon name="check" size={20} /> Enquiry Sent!
                </>
              ) : (
                <>
                  <Icon name="send" size={20} /> Submit Enquiry
                </>
              )}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
