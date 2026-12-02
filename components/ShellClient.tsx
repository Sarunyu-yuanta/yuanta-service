"use client";

import { useEffect, useRef, useState } from "react";

/* Prototype shell: screen list + 375×812 phone with the live screen in an iframe.
   Dev only: overlay the Figma reference render to check pixel alignment. */
type Screen = [file: string, label: string, figma: string, height: number];
const SCREENS: [string, Screen[]][] = [
  ["Streaming", [["00-streaming", "Streaming", "6103:93974", 812]]],
  ["YUANTA Services", [
    ["01-home", "Home · Quick Brief While Away", "6103:93687", 2420],
    ["02-ai-assistant", "YSinvest AI Assistant", "6103:93981", 1125],
    ["03-account", "Account", "6103:94108", 1010],
    ["04-explore-transactions", "Explore Services · Transactions", "6196:97295", 812],
    ["05-explore-document", "Explore Services · Document", "6196:97995", 812],
    ["06-explore-other", "Explore Services · Other", "6196:98355", 812],
    ["07-research", "Research", "6238:4630", 2370],
    ["08-block-trade", "Block Trade", "6243:7791", 2220],
    ["09-yt-products", "YT Products", "6296:7127", 1990],
    ["10-wealth", "Wealth", "6299:9496", 1990],
  ]],
];
const FLAT = SCREENS.flatMap(([, s]) => s);

export default function ShellClient({ showOverlay }: { showOverlay: boolean }) {
  const [idx, setIdx] = useState(0);
  const [src, setSrc] = useState(`/screens/${FLAT[0][0]}`);
  const [full, setFull] = useState(false);
  const [overlay, setOverlay] = useState(false);
  const [opacity, setOpacity] = useState(50);
  const restored = useRef(false);

  // Restore the last viewed screen. On a phone there is no shell: open the prototype
  // itself full-screen (like the real app) at the last viewed screen.
  useEffect(() => {
    if (restored.current) return;
    restored.current = true;
    if (matchMedia("(max-width: 640px)").matches) {
      let last = "00-streaming";
      try { last = localStorage.getItem("ys-screen") || last; } catch {}
      location.replace(`/screens/${FLAT.some((s) => s[0] === last) ? last : "00-streaming"}`);
      return;
    }
    try {
      const k = FLAT.findIndex((s) => s[0] === localStorage.getItem("ys-screen"));
      if (k > 0) { setIdx(k); setSrc(`/screens/${FLAT[k][0]}`); }
    } catch {}
  }, []);

  // The screen inside the iframe reports itself (also after in-prototype navigation).
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.data?.type !== "screen") return;
      const k = FLAT.findIndex((s) => s[0] === e.data.file);
      if (k >= 0) {
        setIdx(k);
        try { localStorage.setItem("ys-screen", FLAT[k][0]); } catch {}
      }
    };
    addEventListener("message", onMsg);
    return () => removeEventListener("message", onMsg);
  }, []);

  const go = (k: number) => { setIdx(k); setSrc(`/screens/${FLAT[k][0]}?t=${Date.now()}`); };
  const cur = FLAT[idx];

  return (
    <>
      <aside>
        <h1>YSinvest · YUANTA Services</h1>
        <p className="sub">Streaming to YSinvest — 23 Nov 2028 · Pixel-perfect prototype</p>
        <nav>
          {SCREENS.map(([group, items]) => (
            <div key={group}>
              <div className="group">{group}</div>
              {items.map((s) => {
                const k = FLAT.indexOf(s);
                return (
                  <button key={s[0]} className={`screen-btn${k === idx ? " is-active" : ""}`} onClick={() => go(k)}>
                    <span className="n">{String(k).padStart(2, "0")}</span>
                    {s[1]}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
        <div className="controls">
          <label><input type="checkbox" checked={full} onChange={(e) => setFull(e.target.checked)} /> Full frame height (no device)</label>
          {showOverlay && (
            <>
              <label><input type="checkbox" checked={overlay} onChange={(e) => setOverlay(e.target.checked)} /> Overlay Figma reference</label>
              <label>Opacity <input type="range" min={0} max={100} value={opacity} onChange={(e) => setOpacity(+e.target.value)} /></label>
            </>
          )}
        </div>
      </aside>
      <div className="stage">
        <div>
          <div className={`phone${full ? " full" : ""}`} style={full ? { height: cur[3] } : undefined}>
            <iframe src={src} title="Screen" />
            {showOverlay && (
              <img className={`overlay${overlay ? " on" : ""}`} src={`/dev-ref/${cur[0]}.png`} alt="" style={{ opacity: opacity / 100 }} />
            )}
          </div>
          <div className="meta">Figma {cur[2]} · 375×{cur[3]}</div>
        </div>
      </div>
    </>
  );
}
