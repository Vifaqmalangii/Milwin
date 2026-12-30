// Netlify Edge Guard: AI Scraper Blocking, Honeypot Trap, Rate Limiting & Conditional Suspicious Flagging
// Explicitly allows Googlebot, Bingbot & social preview bots with zero latency/impact.

const AI_AND_SCRAPER_UA =
  /GPTBot|ChatGPT-User|OAI-SearchBot|ClaudeBot|Claude-Web|anthropic-ai|CCBot|Google-Extended|PerplexityBot|Bytespider|Diffbot|Amazonbot|Applebot-Extended|meta-externalagent|FacebookBot|cohere-ai|YouBot|PetalBot|AhrefsBot|SemrushBot|MJ12bot|DotBot|HTTrack|WebCopier|Scrapy|python-requests|Go-http-client|curl\/|Wget\/|libwww-perl|HeadlessChrome|PhantomJS|Puppeteer|Playwright|Selenium/i;

const TRUSTED_SEO_UA =
  /Googlebot|Google-InspectionTool|AdsBot-Google|APIs-Google|Mediapartners-Google|Storebot-Google|Bingbot|msnbot|DuckDuckBot|Applebot|facebookexternalhit|Twitterbot|WhatsApp|TelegramBot|LinkedInBot|Slackbot/i;

const HONEYPOT_PREFIXES = [
  "/__trap-feed",
  "/wp-admin",
  "/wp-login.php",
  "/xmlrpc.php",
  "/.env",
  "/.git",
  "/admin-backup",
  "/api/internal-export",
];

const STATIC_BYPASS_RE =
  /^\/(_next\/|robots\.txt$|sitemap.*\.xml$|manifest\.json$|favicon)/i;
const ASSET_EXT_RE = /\.(webp|png|jpe?g|gif|svg|ico|css|js|mjs|woff2?|ttf|map)$/i;

// Per-isolate in-memory sliding window & honeypot ban cache
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 80;
const BURST_SUSPICIOUS_THRESHOLD = 25;
const HONEYPOT_BAN_MS = 15 * 60_000;
const MAX_CACHE_SIZE = 5000;

const rateBuckets = new Map();
const honeypotBans = new Map();

function pruneCache(map, now) {
  if (map.size <= MAX_CACHE_SIZE) return;
  for (const [key, entry] of map) {
    const expiresAt = typeof entry === "number" ? entry : entry.resetAt;
    if (expiresAt <= now) map.delete(key);
  }
}

function getClientIp(request, context) {
  if (context && context.ip) return context.ip;
  const nfIp = request.headers.get("x-nf-client-connection-ip");
  if (nfIp) return nfIp.trim();
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return "unknown";
}

function isHoneypotPath(pathname) {
  const lower = pathname.toLowerCase();
  return HONEYPOT_PREFIXES.some(
    (prefix) => lower === prefix || lower.startsWith(`${prefix}/`)
  );
}

function isSuspiciousRequest(request, ua, requestCount) {
  if (requestCount > BURST_SUSPICIOUS_THRESHOLD) return true;
  const acceptLang = request.headers.get("accept-language");
  if (!acceptLang) return true;
  // Desktop Chrome UA without standard Chromium fetch/client-hint headers
  if (
    /Chrome\/\d+/i.test(ua) &&
    !/Mobile|Android|iPhone|iPad/i.test(ua) &&
    !request.headers.get("sec-fetch-mode") &&
    !request.headers.get("sec-ch-ua")
  ) {
    return true;
  }
  return false;
}

export default async function handler(request, context) {
  const url = new URL(request.url);
  const { pathname } = url;

  // Never intercept static assets, sitemaps, or robots.txt
  if (STATIC_BYPASS_RE.test(pathname) || ASSET_EXT_RE.test(pathname)) {
    return context.next();
  }

  const ua = request.headers.get("user-agent") || "";

  // 1. Block AI scrapers & known automated scrapers first (catches Google-Extended before Googlebot)
  if (AI_AND_SCRAPER_UA.test(ua)) {
    return new Response("Access Denied", {
      status: 403,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }

  // 2. Always allow Googlebot, Bingbot & social preview bots with zero overhead
  if (TRUSTED_SEO_UA.test(ua)) {
    return context.next();
  }

  const now = Date.now();
  const ip = getClientIp(request, context);

  // 3. Honeypot trap check & temporary IP ban
  if (isHoneypotPath(pathname)) {
    pruneCache(honeypotBans, now);
    if (ip !== "unknown") {
      honeypotBans.set(ip, now + HONEYPOT_BAN_MS);
    }
    return new Response("Forbidden", {
      status: 403,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }

  const banUntil = honeypotBans.get(ip);
  if (banUntil && banUntil > now) {
    return new Response("Forbidden", {
      status: 403,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }

  // 4. Reject empty/malformed User-Agent on HTML pages
  if (!ua || ua.trim().length < 8) {
    return new Response("Forbidden", {
      status: 403,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }

  // 5. Block requests previously confirmed as headless automation by conditional fingerprint check
  const cookieHeader = request.headers.get("cookie") || "";
  if (cookieHeader.includes("mw_fp_blk=1")) {
    return new Response("Forbidden", {
      status: 403,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }

  // 6. Per-IP sliding-window rate limiting
  pruneCache(rateBuckets, now);
  let bucket = rateBuckets.get(ip);
  if (!bucket || bucket.resetAt <= now) {
    bucket = { count: 1, resetAt: now + RATE_WINDOW_MS };
    rateBuckets.set(ip, bucket);
  } else {
    bucket.count += 1;
  }

  if (bucket.count > RATE_MAX_REQUESTS) {
    const retryAfter = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
    return new Response("Too Many Requests", {
      status: 429,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Retry-After": String(retryAfter),
        "Cache-Control": "no-store",
      },
    });
  }

  // 7. Normal users pass straight through with zero fingerprinting overhead;
  //    only suspicious traffic receives the short-lived mw_chk=1 cookie.
  const response = await context.next();
  if (isSuspiciousRequest(request, ua, bucket.count)) {
    const headers = new Headers(response.headers);
    headers.append("Set-Cookie", "mw_chk=1; Path=/; Max-Age=120; SameSite=Lax");
    headers.set("X-MW-Guard", "inspect");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }

  return response;
}
