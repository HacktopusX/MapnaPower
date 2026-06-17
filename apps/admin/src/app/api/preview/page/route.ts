import { getPayload } from "payload";
import config from "@payload-config";

/**
 * Server-only preview API for the public site (separate Next.js app).
 * Validates PAYLOAD_SECRET, returns latest draft with relationships populated.
 */
export async function GET(request: Request): Promise<Response> {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret");
  const slug = searchParams.get("slug") ?? "home";

  if (!process.env.PAYLOAD_SECRET || secret !== process.env.PAYLOAD_SECRET) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: "pages",
      where: { slug: { equals: slug } },
      draft: true,
      depth: 2,
      limit: 1,
      overrideAccess: true,
    });

    return Response.json({ doc: result.docs[0] ?? null });
  } catch (error) {
    console.error("[preview/page]", error);
    return Response.json({ error: "Preview fetch failed" }, { status: 500 });
  }
}
