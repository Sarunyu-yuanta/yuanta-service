"use client";

import { useEffect } from "react";
import { initProto } from "@/lib/proto";

export default function ProtoClient() {
  useEffect(() => initProto(), []);
  return null;
}
