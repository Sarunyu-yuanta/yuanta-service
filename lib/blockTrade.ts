/* Screens 08 Block Trade / 09 YT Products: tab underline, filter chips, margin simulator.
   (Tab panel switching itself is done by lib/proto.ts [data-tabs].) Ported 1:1. */
export function initBlockTrade(root: ParentNode = document): () => void {
  const offs: (() => void)[] = [];
  const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement, type: K, fn: (e: HTMLElementEventMap[K]) => void) => {
    el.addEventListener(type, fn as EventListener);
    offs.push(() => el.removeEventListener(type, fn as EventListener));
  };

  // Underline follows the active text tab.
  root.querySelectorAll<HTMLElement>(".bt-tabs").forEach((tabs) => {
    const row = tabs.querySelector<HTMLElement>("[data-tabs]")!;
    const bar = tabs.querySelector<HTMLElement>(".bt-tabs__bar")!;
    on(row, "click", (e) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-tab]");
      if (!t) return;
      bar.style.left = t.offsetLeft - row.offsetLeft + "px";
      bar.style.width = t.offsetWidth + "px";
    });
  });

  // Single-select chip rows.
  root.querySelectorAll<HTMLElement>("[data-chip-group]").forEach((g) => {
    on(g, "click", (e) => {
      const c = (e.target as HTMLElement).closest(".chip");
      if (!c) return;
      g.querySelectorAll<HTMLElement>(".chip").forEach((x) => {
        const active = x === c;
        x.classList.toggle("is-active", active);
        const img = x.querySelector("img");
        if (img) img.src = img.src.replace(/caret-down-14-(white|grey)/, active ? "caret-down-14-white" : "caret-down-14-grey");
      });
    });
  });

  // ---- Interactive simulator (08 only) ----
  const sim = root.querySelector<HTMLElement>("[data-sim]");
  if (!sim) return () => offs.forEach((f) => f());
  const STOCKS: [string, number][] = [["AOT", 8.5], ["DELTA", 5.0], ["MINT", 6.0]];
  const MIN = 100000, MID = 1000000, MAX = 5000000, MID_POS = 163 / 309; // Figma: ฿1M sits at 163/309
  const state = { stock: 0, short: false, exp: MID };
  const $ = (s: string) => sim.querySelector<HTMLElement>(s)!;
  const track = $("[data-sim-track]");
  const baht = (n: number) => "฿" + Math.round(n).toLocaleString("en-US");

  const valueToPos = (v: number) => (v <= MID ? ((v - MIN) / (MID - MIN)) * MID_POS : MID_POS + ((v - MID) / (MAX - MID)) * (1 - MID_POS));
  const posToValue = (p: number) => {
    const v = p <= MID_POS ? MIN + (p / MID_POS) * (MID - MIN) : MID + ((p - MID_POS) / (1 - MID_POS)) * (MAX - MID);
    return Math.min(MAX, Math.max(MIN, Math.round(v / 50000) * 50000));
  };

  function render() {
    const [name, lev] = STOCKS[state.stock];
    const margin = state.exp / lev;
    const move = state.exp * 0.05;
    const pct = ((move / margin) * 100).toFixed(1);
    $("[data-sim-name]").textContent = name;
    $("[data-sim-exp]").textContent = baht(state.exp);
    $("[data-sim-margin]").textContent = baht(margin);
    // Long gains when the stock rises; Short gains when it falls.
    const gainUp = !state.short;
    ([["up", gainUp], ["down", !gainUp]] as const).forEach(([k, gain]) => {
      const amt = $(`[data-sim-amt="${k}"]`), ret = $(`[data-sim-ret="${k}"]`);
      amt.textContent = (gain ? "+" : "-") + baht(move);
      amt.className = "bt-pl__amt " + (gain ? "bt-up" : "bt-down");
      ret.innerHTML = `<span class="${gain ? "bt-up" : "bt-down"}">${gain ? "+" : "-"}${pct}%</span><span>${gain ? "Return" : "Loss"}</span>`;
    });
    sim!.querySelectorAll<HTMLElement>("[data-pos]").forEach((b) => b.classList.toggle("is-active", (b.dataset.pos === "short") === state.short));
    const w = track.clientWidth, x = valueToPos(state.exp) * w;
    $("[data-sim-fill]").style.width = x + "px";
    $("[data-sim-thumb]").style.left = x - 12 + "px";
  }

  sim.querySelectorAll<HTMLElement>("[data-pos]").forEach((b) => on(b, "click", () => { state.short = b.dataset.pos === "short"; render(); }));
  on($("[data-sim-stock-cycle]"), "click", () => { state.stock = (state.stock + 1) % STOCKS.length; render(); });
  root.querySelectorAll<HTMLElement>("[data-sim-stock]").forEach((b) => on(b, "click", () => {
    state.stock = Math.max(0, STOCKS.findIndex(([n]) => n === b.dataset.simStock));
    render();
    sim.scrollIntoView({ behavior: "smooth", block: "center" });
  }));

  function drag(e: PointerEvent) {
    const r = track.getBoundingClientRect();
    state.exp = posToValue(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));
    render();
  }
  on(track, "pointerdown", (e) => { track.setPointerCapture(e.pointerId); drag(e); });
  on(track, "pointermove", (e) => { if (track.hasPointerCapture(e.pointerId)) drag(e); });

  return () => offs.forEach((f) => f());
}
