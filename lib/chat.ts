/* 02 AI Assistant — live "AI is typing" chat (ported 1:1 from the HTML prototype).
   On open: AI thinks → types the welcome → suggestion chips appear → input is focused.
   Each message the user sends (ask bar or chip) gets a thinking state + streamed reply.
   Wealth / risk questions get the Figma answer (2 options + follow-ups).
   ?static=1 (/dev/compare) or prefers-reduced-motion shows the full Figma conversation.
   The server renders .ai-chat[data-intro] (messages hidden) so nothing flashes before this runs.
   The chat is one panel of the one-page app (components/app/YuantaApp): it starts the first
   time the panel shows and keeps its conversation while other panels are showing. Its global
   handlers only act while the chat panel is the one on screen. */

declare global {
  interface Window { __vtDone?: Promise<void> }
}

const LOGO = "/assets/icons/open-ai-logo.svg";
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const REPLIES: Record<string, string> = {
  "summary today’s market": `<p class="t-b2 ai-bubble__text">SET closed at <b>1,485.61</b> (−0.04%) in a quiet session. Tourism names led gains on stronger arrivals, while energy lagged with oil prices. Foreign investors were small net buyers.</p>`,
  "explain dr19 vs direct investing": `<p class="t-b2 ai-bubble__text"><b>DR19</b> lets you hold foreign stocks in Thai baht on the SET, with no overseas account or FX transfer. <b>Direct investing</b> gives full ownership and more choice, but needs a foreign account and you take FX costs.</p>`,
  "explore mutual funds": `<p class="t-b2 ai-bubble__text">Here are balanced funds that fit a moderate profile. I can compare fees, past performance and risk level for you — which would you like to see first?</p>`,
  "contact wealth advisor": `<p class="t-b2 ai-bubble__text">I've asked a Yuanta Wealth Advisor to contact you. You'll get a call within <b>1 business day</b>.</p>`,
};
const FALLBACK = `<p class="t-b2 ai-bubble__text">Thanks for your question! In this prototype I can help with today's market, DR19, mutual funds or connecting you to a Wealth Advisor.</p>`;

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] as string);

/* A question to ask as soon as the chat can (a link with ?q= opened it, or it is busy). */
let queued: string | null = null;
let askNow: ((text: string) => void) | null = null;
export function askChat(text: string) {
  if (askNow) askNow(text);
  else queued = text;
}

const chatShown = () => document.documentElement.dataset.ysPanel === "chat";

export function initChat(): () => void {
  const params = new URLSearchParams(location.search);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const STATIC = params.has("static") || reduced;

  const chat = document.querySelector<HTMLElement>(".ai-chat")!;
  const msgs = [...chat.querySelectorAll<HTMLElement>(":scope > .ai-msg")];
  const [greet, question, answer] = msgs;
  const input = () => document.querySelector<HTMLInputElement>("[data-ask]")!;
  const sendIcon = () => document.querySelector<HTMLElement>(".askbar__actions img:last-child")!;

  let busy = false;
  let userScrolled = false;
  let alive = true;
  const onUserScroll = () => { if (chatShown()) userScrolled = true; };
  addEventListener("wheel", onUserScroll, { passive: true });
  addEventListener("touchmove", onUserScroll, { passive: true });

  function follow() {
    if (userScrolled || !chatShown()) return;
    const target = document.documentElement.scrollHeight - innerHeight;
    if (target > scrollY + 2) scrollTo({ top: target, behavior: "smooth" });
  }

  function typingBubble(msg: HTMLElement) {
    const wrap = document.createElement("div");
    wrap.className = "ai-rise";
    wrap.innerHTML = `<div class="ai-typing" role="status" aria-label="AI is typing"><i></i><i></i><i></i></div>`;
    msg.querySelector(".ai-msg__body")!.prepend(wrap);
    msg.classList.add("is-thinking");
    return () => { wrap.remove(); msg.classList.remove("is-thinking"); };
  }

  /* Stream every text node of `root` word by word, keeping the DOM structure. */
  async function stream(root: HTMLElement) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.textContent!.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
    });
    const items: { node: Text; text: string; chain: HTMLElement[] }[] = [];
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const chain: HTMLElement[] = [];
      for (let el = n.parentElement; el && el !== root; el = el.parentElement) chain.push(el);
      items.push({ node: n as Text, text: n.textContent!, chain });
    }
    new Set(items.flatMap((i) => i.chain)).forEach((el) => el.classList.add("ai-wait"));
    items.forEach((i) => (i.node.textContent = ""));

    const caret = document.createElement("span");
    caret.className = "ai-caret";
    for (const it of items) {
      it.chain.forEach((el) => el.classList.remove("ai-wait"));
      it.node.after(caret);
      const tokens = it.text.match(/\S+\s*/g) || [];
      let lead = it.text.match(/^\s*/)![0];
      for (const tok of tokens) {
        if (!alive) return;
        it.node.textContent += lead + tok; lead = "";
        let d = 22 + Math.random() * 38;                 // natural jitter
        if (/[.!?:]\s*$/.test(tok)) d += 220;            // sentence pause
        else if (/,\s*$/.test(tok)) d += 90;
        await sleep(d);
        follow();
      }
      await sleep(80);
    }
    caret.remove();
  }

  async function revealFollow(fol: HTMLElement | null) {
    if (!fol) return;
    fol.classList.remove("ai-wait");
    const kids = [...fol.children] as HTMLElement[];
    kids.forEach((k) => k.classList.add("ai-wait"));
    for (const k of kids) {
      k.classList.remove("ai-wait");
      k.classList.add("ai-rise");
      follow();
      await sleep(110);
    }
  }

  async function botTurn(msg: HTMLElement, { think = 1100 } = {}) {
    const bubble = msg.querySelector<HTMLElement>(".ai-bubble")!;
    const fol = msg.querySelector<HTMLElement>(".ai-follow");
    const fixedH = bubble.style.height;
    const minH = bubble.style.minHeight;
    bubble.style.height = "";                 // let it grow while streaming
    bubble.style.minHeight = "";
    bubble.classList.add("ai-wait");
    fol?.classList.add("ai-wait");
    msg.classList.remove("ai-wait");
    msg.classList.add("ai-rise");
    const done = typingBubble(msg);
    follow();
    await sleep(think);
    done();
    bubble.classList.remove("ai-wait");
    await stream(bubble);
    bubble.style.height = fixedH;            // back to the Figma size
    bubble.style.minHeight = minH;
    await sleep(250);
    await revealFollow(fol);
  }

  async function userTurn(msg: HTMLElement) {
    msg.classList.remove("ai-wait");
    msg.classList.add("ai-rise");
    follow();
    await sleep(450);
  }

  /* The Figma answer (balanced wealth options + its follow-ups) doubles as the reply
     to wealth / risk questions. */
  const FIGMA_ANSWER = answer.querySelector(".ai-bubble")!.innerHTML;
  const FIGMA_FOLLOW = answer.querySelector(".ai-follow")!.outerHTML;

  function replyFor(text: string) {
    const k = text.trim().toLowerCase();
    if (REPLIES[k]) return { html: REPLIES[k], fol: "" };
    if (/wealth|risk|fund|portfolio|invest|product|bond|note/.test(k)) return { html: FIGMA_ANSWER, fol: FIGMA_FOLLOW };
    return { html: FALLBACK, fol: "" };
  }

  function addUser(text: string) {
    const u = document.createElement("div");
    u.className = "ai-msg ai-msg--user ai-wait";
    u.innerHTML = `<div class="ai-bubble ai-bubble--user ai-bubble--auto"><p class="ai-bubble__q">${esc(text)}</p></div>
      <a class="ai-avatar" href="/yuanta-service?screen=03-account"><img src="/assets/icons/avatar-24.svg" alt=""><span>A</span></a>`;
    chat.append(u);
    return u;
  }

  async function reply(text: string) {
    const { html, fol } = replyFor(text);
    const b = document.createElement("div");
    b.className = "ai-msg ai-wait";
    b.innerHTML = `<img class="ico ico-24" src="${LOGO}" alt="">
      <div class="ai-msg__body"><div class="ai-bubble ai-bubble--bot${fol ? " ai-bubble--answer" : " ai-bubble--auto"}">${html}</div>${fol}</div>`;
    chat.append(b);
    await botTurn(b, { think: 1200 });
  }

  function setChips(on: boolean) {
    document.querySelectorAll<HTMLButtonElement>("[data-suggest]").forEach((c) => (c.disabled = !on));
  }

  async function ask(text: string) {
    if (busy || !text.trim()) return;
    busy = true; setChips(false); userScrolled = false;
    const si = sendIcon(); si.classList.add("is-sending"); setTimeout(() => si.classList.remove("is-sending"), 400);
    await userTurn(addUser(text));
    await reply(text);
    setChips(true); busy = false;
    next();
  }

  /* Ask the waiting question, if any. */
  function next() {
    if (!alive || busy || !queued) return;
    const q = queued; queued = null; ask(q);
  }
  askNow = (text) => { queued = text; next(); };

  const onClick = (e: MouseEvent) => {
    if (!chatShown()) return;
    const t = e.target as HTMLElement;
    const chip = t.closest<HTMLElement>("[data-suggest]");
    if (chip) { e.preventDefault(); ask(chip.textContent || ""); return; }
    if (t.closest(".askbar__actions")) {
      e.preventDefault(); e.stopPropagation();
      const el = input(); const v = el.value; el.value = ""; ask(v);
    }
  };
  const onKey = (e: KeyboardEvent) => {
    if (!chatShown()) return;
    const t = e.target as HTMLElement;
    if (t.matches?.("[data-ask]") && e.key === "Enter") {
      e.preventDefault(); e.stopImmediatePropagation();
      const el = t as HTMLInputElement; const v = el.value; el.value = ""; ask(v);
    }
  };
  document.addEventListener("click", onClick, true);
  document.addEventListener("keydown", onKey, true);

  /* ---------- entry ---------- */
  if (!STATIC) {
    question.remove(); answer.remove();          // Figma sample Q&A → becomes a live reply
    greet.classList.add("ai-wait");
    const Q = (params.get("q") || "").trim();
    if (Q) { queued = queued || Q; history.replaceState(null, "", location.pathname); }
    chat.removeAttribute("data-intro");
    // Start once the page transition into chat has settled (recorded by the inline script).
    const vt = window.__vtDone || Promise.resolve();
    Promise.race([vt, sleep(900)]).then(async () => {
      if (!alive) return;
      busy = true; setChips(false);
      await sleep(150);
      await botTurn(greet, { think: 800 });
      setChips(true); busy = false;
      if (chatShown()) input().focus({ preventScroll: true });
      next();
    });
  } else {
    chat.removeAttribute("data-intro");
  }

  return () => {
    alive = false;
    askNow = null;
    removeEventListener("wheel", onUserScroll);
    removeEventListener("touchmove", onUserScroll);
    document.removeEventListener("click", onClick, true);
    document.removeEventListener("keydown", onKey, true);
  };
}

/* Inline (runs while the HTML is parsed, before hydration): remember when the
   cross-document View Transition into this page finishes. */
export const VT_PROBE = `window.__vtDone=new Promise(function(r){addEventListener("pagereveal",function(e){e.viewTransition?e.viewTransition.finished.then(r,r):r()},{once:true});setTimeout(r,1200)});`;
