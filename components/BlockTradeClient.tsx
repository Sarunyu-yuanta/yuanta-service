"use client";

import { useEffect } from "react";
import { initBlockTrade } from "@/lib/blockTrade";

export default function BlockTradeClient() {
  useEffect(() => initBlockTrade(), []);
  return null;
}
