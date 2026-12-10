import { NextResponse } from "next/server";
import { hashJson } from "@/lib/server/hash";
import { readPublicSiteState } from "@/lib/server/publicSite";

export const runtime = "nodejs";

export async function GET() {
  const state = await readPublicSiteState();
  const hash = hashJson(state);
  return NextResponse.json({ ok: true, state, hash });
}
