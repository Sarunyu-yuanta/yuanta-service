"use client";

import { useEffect, useRef } from "react";
import { initChat } from "@/lib/chat";

/* Starts the chat the first time its panel shows, then keeps it running: when the panel is
   hidden (<Activity>) and shown again the effect re-runs, but the conversation carries on.
   (Also guards against React Strict Mode's double effect, because the chat rearranges
   server-rendered DOM on start.) */
export default function ChatClient() {
  const ran = useRef(false);
  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    initChat();
  }, []);
  return null;
}
