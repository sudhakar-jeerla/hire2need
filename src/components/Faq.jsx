import { useState } from "react";
import Icon from "./Icon";
import Reveal from "./Reveal";

export default function Faq({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map((it, i) => (
        <Reveal key={it.q} delay={i * 0.06}>
          <div className={`faq__item ${open === i ? "is-open" : ""}`}>
            <button
              className="faq__q"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              {it.q}
              <Icon name="chevron" size={18} />
            </button>
            <div className="faq__a">
              <p>{it.a}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
