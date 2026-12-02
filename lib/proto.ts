/* Prototype behaviour shared by all screens (event delegation, so it works on any markup):
   - [data-tabs]: simple tab groups → <div data-tabs><button data-tab="x"> … <section data-panel="x">
     (scoped by the nearest [data-tabs-scope])
   - links/buttons to "#" are prototype no-ops
   - the dot indicators of horizontal carousels ([data-dots-for]) follow their scroll position
   - tells the prototype shell (/, an iframe parent) which screen is showing */
export function initProto(): () => void {
  const onClick = (e: MouseEvent) => {
    const t = e.target as HTMLElement;
    const noop = t.closest<HTMLAnchorElement>('a[href="#"]');
    if (noop) e.preventDefault();

    const tab = t.closest<HTMLElement>("[data-tabs] [data-tab]");
    if (tab && !tab.hasAttribute("href")) {
      const group = tab.closest<HTMLElement>("[data-tabs]")!;
      group.querySelectorAll<HTMLElement>("[data-tab]").forEach((x) => x.classList.toggle("is-active", x === tab));
      const scope = group.closest("[data-tabs-scope]") || document;
      scope.querySelectorAll<HTMLElement>("[data-panel]").forEach((p) => (p.hidden = p.dataset.panel !== tab.dataset.tab));
    }
  };
  document.addEventListener("click", onClick);

  const offs: (() => void)[] = [];
  document.querySelectorAll<HTMLElement>("[data-dots-for]").forEach((dots) => {
    const sc = document.getElementById(dots.dataset.dotsFor!);
    if (!sc) return;
    const spans = [...dots.children];
    const onScroll = () => {
      const max = sc.scrollWidth - sc.clientWidth;
      const idx = max > 0 ? Math.round((sc.scrollLeft / max) * (spans.length - 1)) : 0;
      spans.forEach((s, i) => s.classList.toggle("is-active", i === idx));
    };
    sc.addEventListener("scroll", onScroll, { passive: true });
    offs.push(() => sc.removeEventListener("scroll", onScroll));
  });

  if (window.parent !== window) {
    window.parent.postMessage({ type: "screen", file: location.pathname.split("/").pop() }, "*");
  }

  return () => {
    document.removeEventListener("click", onClick);
    offs.forEach((f) => f());
  };
}
