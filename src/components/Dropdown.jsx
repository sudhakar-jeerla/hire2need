import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

/**
 * Custom styled dropdown (replaces the native <select>).
 * options: [{ label, icon }]
 * Keyboard: Enter/Space/ArrowDown to open, arrows to move, Enter to pick, Esc to close.
 */
export default function Dropdown({ value, onChange, options, placeholder = "Select", leadingIcon }) {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(-1);
  const rootRef = useRef(null);
  const listRef = useRef(null);

  // Close on outside click.
  useEffect(() => {
    const onDoc = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("touchstart", onDoc, { passive: true });
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("touchstart", onDoc);
    };
  }, []);

  // Keep the highlighted option scrolled into view.
  useEffect(() => {
    if (!open || hover < 0) return;
    listRef.current?.children[hover]?.scrollIntoView({ block: "nearest" });
  }, [hover, open]);

  const all = [{ label: "All Categories", icon: "layers", value: "" }, ...options.map((o) => ({ ...o, value: o.label }))];

  const pick = (opt) => {
    onChange(opt.value);
    setOpen(false);
  };

  const onKeyDown = (e) => {
    if (!open) {
      if (["Enter", " ", "ArrowDown"].includes(e.key)) {
        e.preventDefault();
        setOpen(true);
        setHover(Math.max(0, all.findIndex((o) => o.value === value)));
      }
      return;
    }
    if (e.key === "Escape") setOpen(false);
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setHover((h) => Math.min(all.length - 1, h + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHover((h) => Math.max(0, h - 1));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (hover >= 0) pick(all[hover]);
    }
  };

  const selected = all.find((o) => o.value === value && value !== "");

  return (
    <div className={`dd ${open ? "is-open" : ""}`} ref={rootRef}>
      <button
        type="button"
        className="dd__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => {
          setOpen((v) => !v);
          setHover(Math.max(0, all.findIndex((o) => o.value === value)));
        }}
        onKeyDown={onKeyDown}
      >
        <Icon name={leadingIcon || "layers"} size={20} className="text-blue" />
        <span className={`dd__value ${selected ? "has-value" : ""}`}>
          {selected ? selected.label : placeholder}
        </span>
        <Icon name="chevron" size={16} className="dd__chev" />
      </button>

      <ul className="dd__menu" role="listbox" ref={listRef} aria-hidden={!open}>
        {all.map((opt, i) => {
          const isSel = opt.value === value;
          return (
            <li
              key={opt.label}
              role="option"
              aria-selected={isSel}
              className={`dd__opt ${isSel ? "is-selected" : ""} ${hover === i ? "is-hover" : ""}`}
              style={{ transitionDelay: open ? `${i * 22}ms` : "0ms" }}
              onMouseEnter={() => setHover(i)}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => pick(opt)}
            >
              <span className="dd__opt-icon">
                <Icon name={opt.icon} size={17} />
              </span>
              <span className="dd__opt-label">{opt.label}</span>
              {isSel && <Icon name="check" size={16} className="dd__check" strokeWidth={2.4} />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
