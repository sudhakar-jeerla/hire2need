import { useInView } from "../hooks";

/**
 * Scroll-reveal wrapper.
 * direction: "up" | "down" | "left" | "right" | "zoom" | "fade"
 * delay: seconds (use for stagger)
 */
export default function Reveal({
  as: Tag = "div",
  direction = "up",
  delay = 0,
  className = "",
  children,
  ...rest
}) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${direction} ${inView ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}s` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
