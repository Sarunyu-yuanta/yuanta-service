"use client";

import { useEffect, useRef } from "react";
import { initBlockTrade } from "@/lib/blockTrade";

/* Wires its own panel (Block Trade or YT Products) once, the first time it shows. The panel is
   kept alive while hidden, so the simulator, chips and tab underline keep their state. */
export default function BlockTradeClient() {
  const ref = useRef<HTMLSpanElement>(null);
  const ran = useRef(false);
  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    initBlockTrade(ref.current!.closest("[data-panel-root]") ?? document);
  }, []);
  return <span ref={ref} hidden />;
}
