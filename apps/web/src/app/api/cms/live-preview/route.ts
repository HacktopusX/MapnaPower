import type { NextRequest } from "next/server";

const PAYLOAD_URL = (process.env.PAYLOAD_URL ?? "http://localhost:3001").replace(/\/$/, "");

/**
 * Proxies Payload live-preview merge requests from the public site to the admin API.
 * Avoids cross-origin CORS when the preview iframe (web) merges CMS form state.
 */
export async function POST(request: NextRequest): Promise<Response> {
  const endpoint = request.nextUrl.searchParams.get("endpoint");
  if (!endpoint) {
    return Response.json({ error: "Missing endpoint" }, { status: 400 });
  }

  const body = await request.text();
  const target = `${PAYLOAD_URL}/api/${endpoint.replace(/^\//, "")}`;

  const res = await fetch(target, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Payload-HTTP-Method-Override": "GET",
    },
    body,
    cache: "no-store",
  });

  const text = await res.text();
  return new Response(text, {
    status: res.status,
    headers: { "Content-Type": res.headers.get("Content-Type") ?? "application/json" },
  });
}
