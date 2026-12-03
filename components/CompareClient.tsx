"use client";

import { useEffect, useState } from "react";
import { screenHref } from "@/components/app/routes";

export default function CompareClient() {
  const [q, setQ] = useState<{ s: string; h: number; mode: string } | null>(null);
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    setQ({ s: p.get("s") || "01-home", h: Number(p.get("h") || 812), mode: p.get("mode") || "side" });
  }, []);
  if (!q) return null;
  const toggle = `?s=${q.s}&h=${q.h}&mode=${q.mode === "side" ? "diff" : "side"}`;
  const href = screenHref(q.s);
  const frame = <iframe src={`${href}${href.includes("?") ? "&" : "?"}static=1`} style={{ display: "block", width: 375, height: q.h, border: 0 }} />;
  return (
    <div style={{ background: "#444", minHeight: "100vh", font: "12px system-ui", color: "#fff" }}>
      <div style={{ position: "sticky", top: 0, zIndex: 5, background: "#222", padding: "6px 8px", display: "flex", gap: 12 }}>
        <span>{q.s} · {q.h}px · {q.mode}</span>
        <a style={{ color: "#9cf" }} href={toggle}>toggle side/diff</a>
      </div>
      {q.mode === "diff" ? (
        <div style={{ position: "relative", width: 375 }}>
          {frame}
          <img src={`/dev/ref/${q.s}.png`} alt="" style={{ position: "absolute", left: 0, top: 0, width: 375, mixBlendMode: "difference" }} />
        </div>
      ) : (
        <div style={{ display: "flex" }}>
          <div style={{ width: 375 }}>{frame}</div>
          <img src={`/dev/ref/${q.s}.png`} alt="" style={{ display: "block", width: 375 }} />
        </div>
      )}
    </div>
  );
}
