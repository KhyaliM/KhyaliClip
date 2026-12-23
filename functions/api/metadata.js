const PLATFORM_HOSTS = {
  youtube: ["youtube.com", "youtu.be", "youtube-nocookie.com"],
  tiktok: ["tiktok.com"],
  facebook: ["facebook.com", "fb.watch"],
  instagram: ["instagram.com", "instagr.am"],
};

function hostMatches(host, domains) {
  return domains.some((domain) => host === domain || host.endsWith("." + domain));
}

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, max-age=300, s-maxage=900",
      "x-content-type-options": "nosniff",
      ...headers,
    },
  });
}

export async function onRequestGet({ request, env }) {
  const requestUrl = new URL(request.url);
  const platform = requestUrl.searchParams.get("platform");
  const rawUrl = requestUrl.searchParams.get("url");

  if (!platform || !rawUrl || !Object.hasOwn(PLATFORM_HOSTS, platform)) {
    return json({ error: "Unsupported platform or missing URL." }, 400);
  }

  let mediaUrl;
  try {
    mediaUrl = new URL(rawUrl);
  } catch {
    return json({ error: "Invalid media URL." }, 400);
  }

  if ((mediaUrl.protocol !== "https:" && mediaUrl.protocol !== "http:") ||
      !hostMatches(mediaUrl.hostname.toLowerCase(), PLATFORM_HOSTS[platform])) {
    return json({ error: "The URL does not match the selected platform." }, 400);
  }
  // Always contact platform APIs over HTTPS, even if a user pasted an older HTTP link.
  mediaUrl.protocol = "https:";

  let endpoint;
  if (platform === "youtube") {
    endpoint = new URL("https://www.youtube.com/oembed");
    endpoint.searchParams.set("url", mediaUrl.toString());
    endpoint.searchParams.set("format", "json");
  } else if (platform === "tiktok") {
    endpoint = new URL("https://www.tiktok.com/oembed");
    endpoint.searchParams.set("url", mediaUrl.toString());
  } else {
    const appId = env.META_APP_ID;
    const appSecret = env.META_APP_SECRET;
    if (!appId || !appSecret) {
      return json({
        status: "integration_required",
        platform,
        message: "Meta API credentials are not configured. Add META_APP_ID and META_APP_SECRET as Cloudflare Pages secrets to enable official public oEmbed metadata.",
      }, 200);
    }
    endpoint = new URL(
      platform === "facebook"
        ? "https://graph.facebook.com/v23.0/oembed_video"
        : "https://graph.facebook.com/v23.0/instagram_oembed"
    );
    endpoint.searchParams.set("url", mediaUrl.toString());
    endpoint.searchParams.set("access_token", appId + "|" + appSecret);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);
  try {
    const upstream = await fetch(endpoint.toString(), {
      headers: { "accept": "application/json" },
      signal: controller.signal,
    });
    const body = await upstream.json().catch(() => null);
    if (!upstream.ok || !body || typeof body !== "object") {
      return json({
        status: "metadata_unavailable",
        platform,
        message: "The platform did not return public metadata for this link. It may be private, restricted, removed, or unsupported.",
      }, 200);
    }

    const thumbnail = typeof body.thumbnail_url === "string" ? body.thumbnail_url : undefined;
    const result = {
      status: "metadata",
      platform,
      title: typeof body.title === "string" ? body.title : undefined,
      author_name: typeof body.author_name === "string" ? body.author_name : undefined,
      author_url: typeof body.author_url === "string" ? body.author_url : undefined,
      thumbnail_url: thumbnail,
      provider_name: typeof body.provider_name === "string" ? body.provider_name : undefined,
    };
    return json(result, 200);
  } catch {
    return json({
      status: "metadata_unavailable",
      platform,
      message: "The platform metadata service could not be reached. Please try again.",
    }, 200);
  } finally {
    clearTimeout(timer);
  }
}
