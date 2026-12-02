"use client";

import { useLayoutEffect, useRef } from "react";

/* The chip row; optionally pre-scrolled (e.g. Wealth tab shows the row scrolled by 57px). */
export default function ChipsScroll({ scroll = 0, children }: { scroll?: number; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (scroll && ref.current) ref.current.scrollLeft = scroll;
  }, [scroll]);
  return (
    <div className="chips" ref={ref}>
      {children}
    </div>
  );
}
