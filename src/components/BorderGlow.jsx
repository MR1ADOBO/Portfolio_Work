import { useEffect, useRef } from "react";
import "./BorderGlow.css";

/*
 * Shared pointer tracker: one set of window listeners for every glow on the
 * page, batched into a single animation frame.
 */
const subscribers = new Set();
let lastPoint = null;
let frame = 0;
let bound = false;

function flush() {
  frame = 0;
  subscribers.forEach((update) => update(lastPoint));
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(flush);
}

function onMove(e) {
  lastPoint = { x: e.clientX, y: e.clientY };
  schedule();
}

function onLeave() {
  lastPoint = null;
  schedule();
}

function subscribe(update) {
  subscribers.add(update);

  if (!bound) {
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    bound = true;
  }

  return () => {
    subscribers.delete(update);

    if (!subscribers.size && bound) {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", schedule);
      document.removeEventListener("mouseleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      bound = false;
    }
  };
}

/**
 * Renders the element itself (no wrapper), so it can replace an existing tag
 * without changing your layout or CSS selectors.
 *
 * <BorderGlow as="button" className="navbar-link" onClick={...}>About</BorderGlow>
 */
export default function BorderGlow({
  as: Tag = "div",
  className = "",
  children,
  colors = ["#3A29FF", "#FF94B9", "#FFD166"],
  proximity = 140, // px from an edge at which the glow starts to appear
  glowRadius = 160, // px size of the gradient blobs
  borderWidth = 1.5, // px thickness of the glowing line
  glowStrength = 1, // 0 - 1 max brightness
  style,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    return subscribe((point) => {
      const r = el.getBoundingClientRect();

      // Hidden (display: none) pages, or the pointer left the window
      if (!point || r.width === 0 || r.height === 0) {
        el.style.setProperty("--bg-i", "0");
        return;
      }

      const inside =
        point.x >= r.left &&
        point.x <= r.right &&
        point.y >= r.top &&
        point.y <= r.bottom;

      // Distance to the nearest edge, whether the cursor is inside or outside
      const distance = inside
        ? Math.min(point.x - r.left, r.right - point.x, point.y - r.top, r.bottom - point.y)
        : Math.hypot(
            Math.max(r.left - point.x, 0, point.x - r.right),
            Math.max(r.top - point.y, 0, point.y - r.bottom)
          );

      const t = Math.max(0, 1 - distance / proximity);
      const eased = t * t * (3 - 2 * t);

      el.style.setProperty("--bg-x", `${(point.x - r.left).toFixed(1)}px`);
      el.style.setProperty("--bg-y", `${(point.y - r.top).toFixed(1)}px`);
      el.style.setProperty("--bg-i", String(Math.min(1, eased * glowStrength)));
    });
  }, [proximity, glowStrength]);

  const vars = {
    "--bg-c1": colors[0],
    "--bg-c2": colors[1] ?? colors[0],
    "--bg-c3": colors[2] ?? colors[0],
    "--bg-r": `${glowRadius}px`,
    "--bg-w": `${borderWidth}px`,
    ...style,
  };

  return (
    <Tag ref={ref} className={`border-glow ${className}`.trim()} style={vars} {...rest}>
      <i className="border-glow__bloom" aria-hidden="true">
        <i className="border-glow__ring" />
      </i>
      <i className="border-glow__ring border-glow__ring--sharp" aria-hidden="true" />
      {children}
    </Tag>
  );
}
