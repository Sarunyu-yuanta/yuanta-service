/* Prototype behaviour shared by all screens (event delegation, so it works on any markup):
   - [data-tabs]: simple tab groups → <div data-tabs><button data-tab="x"> … <section data-panel="x">
     (scoped by the nearest [data-tabs-scope], else the app panel it sits in)
   - links/buttons to "#" are prototype no-ops
   - the dot indicators of horizontal carousels ([data-dots-for]) follow their scroll position
     (initDots: wired per app panel by components/app/YuantaApp)
   The YUANTA Services app reports the showing panel to the prototype shell itself. */
export function initProto(): () => void {
  const onClick = (e: MouseEvent) => {
    const t = e.target as HTMLElement;
    const noop = t.closest<HTMLAnchorElement>('a[href="#"]');
    if (noop) e.preventDefault();

    const tab = t.closest<HTMLElement>("[data-tabs] [data-tab]");
    if (tab && !tab.hasAttribute("href")) {
      const group = tab.closest<HTMLElement>("[data-tabs]")!;
      group.querySelectorAll<HTMLElement>("[data-tab]").forEach((x) => x.classList.toggle("is-active", x === tab));
      const scope = group.closest("[data-tabs-scope]") || group.closest("[data-panel-root]") || document.body;
      scope.querySelectorAll<HTMLElement>("[data-panel]").forEach((p) => (p.hidden = p.dataset.panel !== tab.dataset.tab));
    }
  };
  document.addEventListener("click", onClick);

  // Streaming ("/") tells the /dev shell it is showing; the app reports its own panels.
  if (window.parent !== window && location.pathname === "/") {
    window.parent.postMessage({ type: "screen", file: "00-streaming" }, "*");
  }

  return () => document.removeEventListener("click", onClick);
}

/* Dot indicators of the carousels inside `root`. Returns the cleanup. */
export function initDots(root: ParentNode): () => void {
  const offs: (() => void)[] = [];
  root.querySelectorAll<HTMLElement>("[data-dots-for]").forEach((dots) => {
    const sc = document.getElementById(dots.dataset.dotsFor!);
    if (!sc) return;
    // One dot per card: keep the count in step with the carousel's items.
    const n = sc.children.length;
    while (dots.children.length < n) dots.append(document.createElement("span"));
    while (dots.children.length > n) dots.lastElementChild!.remove();
    const onScroll = () => {
      const spans = [...dots.children]; // read live, so added/removed dots are always counted
      const max = sc.scrollWidth - sc.clientWidth;
      const idx = max > 0 ? Math.round((sc.scrollLeft / max) * (spans.length - 1)) : 0;
      spans.forEach((s, i) => s.classList.toggle("is-active", i === idx));
    };
    sc.addEventListener("scroll", onScroll, { passive: true });
    offs.push(() => sc.removeEventListener("scroll", onScroll));
  });
  return () => offs.forEach((f) => f());
}
