"use client";

import TabBar from "./TabBar";

/* Bottom: AI ask bar + app tab bar (152px, fixed).
   On every screen except the chat, tapping the ask bar opens the chat right away
   (the chat screen types its welcome and focuses its own input). On the chat screen
   the input is live and handled by lib/chat.ts. */
const ICON = "/assets/icons/";
// The app tab bar (Home / Market / …) is hidden on the YUANTA Services screens for now
// (bottom = ask bar only, 72px; CSS var --btm-h). Streaming keeps its own tab bar.
const SHOW_TABBAR = false;
const CHAT = "/screens/02-ai-assistant";

export default function BottomBar({ chat = false }: { chat?: boolean }) {
  const openChat = (e: React.SyntheticEvent<HTMLElement>) => {
    if (chat) return;
    e.preventDefault();
    (document.activeElement as HTMLElement | null)?.blur?.();
    location.href = CHAT;
  };

  return (
    <footer className="bottom">
      <div className="askbar">
        <label
          className="askbar__input"
          style={chat ? undefined : { cursor: "pointer" }}
          onPointerDown={chat ? undefined : openChat}
        >
          <img decoding="sync" className="ico ico-20" src={`${ICON}sparkle.svg`} alt="" />
          <input
            type="text"
            placeholder="Ask anything..."
            data-ask=""
            readOnly={!chat}
            style={chat ? undefined : { cursor: "pointer" }}
            onFocus={chat ? undefined : openChat}
          />
          <span className="askbar__actions">
            <img decoding="sync" className="ico ico-20" src={`${ICON}microphone.svg`} alt="" />
            <img decoding="sync" className="ico ico-20" src={`${ICON}paper-plane-tilt.svg`} alt="" />
          </span>
        </label>
        <a className="askbar__user" href="/screens/03-account">
          <img decoding="sync" className="ico ico-20" src={`${ICON}user.svg`} alt="Profile" />
        </a>
      </div>
      {SHOW_TABBAR && <TabBar active="home" />}
    </footer>
  );
}
