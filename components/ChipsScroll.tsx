"use client";

import { useLayoutEffect, useRef } from "react";

/* The chip row; optionally pre-scrolled (e.g. Wealth tab shows the row scrolled by 57px).
   When the active chip changes later (switching panel in place), the row glides just enough
   to show it in full. */
export default function ChipsScroll({
  scroll = 0,
  active,
  glide = true,
  children,
}: {
  scroll?: number;
  active?: string;
  /** false: jump to `scroll` like the first render (e.g. while the app picks its opening panel) */
  glide?: boolean;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  // read via a ref: turning glide on must not itself scroll the row
  const glideRef = useRef(glide);
  glideRef.current = glide;
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (first.current || !glideRef.current) {
      first.current = false;
      el.scrollLeft = scroll;
      return;
    }
    const chip = el.querySelector<HTMLElement>(".chip.is-active");
    if (!chip) return;
    const r = chip.getBoundingClientRect(), c = el.getBoundingClientRect();
    const pad = 16;
    if (r.left < c.left + pad) el.scrollBy({ left: r.left - c.left - pad, behavior: "smooth" });
    else if (r.right > c.right - pad) el.scrollBy({ left: r.right - c.right + pad, behavior: "smooth" });
  }, [scroll, active]);
  return (
    <div className="chips" ref={ref}>
      {children}
    </div>
  );
}
