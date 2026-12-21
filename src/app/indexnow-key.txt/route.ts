// IndexNow key file. Open Mind Marketing submits this site's new and updated
// pages to IndexNow (Bing and others) with keyLocation=
// https://constructionstation.com/indexnow-key.txt; the search engine fetches
// this to verify the key. 404 until INDEXNOW_KEY is set in this Vercel
// project, so nothing is claimed before the key exists. The key is public by
// design: IndexNow verifies ownership by the host serving it.

export const dynamic = "force-dynamic";

export function GET() {
  const key = process.env.INDEXNOW_KEY?.trim();
  if (!key) return new Response("Not found", { status: 404 });
  return new Response(key, {
    status: 200,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
