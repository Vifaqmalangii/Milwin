const ALLOWED_HOST_PATTERNS = [
  /^milwingames\.pk$/i,
  /\.milwingames\.pk$/i,
  /\.netlify\.app$/i,
  /^localhost$/i,
  /^127\.0\.0\.1$/i,
  // Allow search engine crawlers & image search previews for SEO
  /(^|\.)google\.[a-z.]+$/i,
  /(^|\.)googleusercontent\.com$/i,
  /(^|\.)gstatic\.com$/i,
  /(^|\.)bing\.com$/i,
  /(^|\.)duckduckgo\.com$/i,
  /(^|\.)yahoo\.com$/i,
  /(^|\.)yandex\.[a-z.]+$/i,
];

function isAllowedReferer(referer) {
  if (!referer) return true;
  try {
    const { hostname } = new URL(referer);
    return ALLOWED_HOST_PATTERNS.some((pattern) => pattern.test(hostname));
  } catch {
    return false;
  }
}

export default async function handler(request, context) {
  const referer = request.headers.get("referer");
  if (!isAllowedReferer(referer)) {
    return new Response("Hotlinking Forbidden", {
      status: 403,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }
  return context.next();
}
