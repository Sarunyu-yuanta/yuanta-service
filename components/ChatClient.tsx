"use client";

import { useEffect, useRef } from "react";
import { initChat } from "@/lib/chat";

/* Runs the chat once per page load (guarded against React Strict Mode's double effect,
   because the chat rearranges server-rendered DOM on start). */
export default function ChatClient() {
  const ran = useRef(false);
  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    initChat();
  }, []);
  return null;
}
