import { readFile } from "node:fs/promises";
import path from "node:path";

/* Figma reference renders (design-ref/*.png) for the overlay / compare tools.
   Development only — never served from a deployment. */
export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  if (process.env.NODE_ENV !== "development") return new Response("Not found", { status: 404 });
  const { file } = await params;
  if (!/^[\w-]+\.png$/.test(file)) return new Response("Not found", { status: 404 });
  try {
    const buf = await readFile(path.join(process.cwd(), "design-ref", file));
    return new Response(new Uint8Array(buf), { headers: { "content-type": "image/png", "cache-control": "no-store" } });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
