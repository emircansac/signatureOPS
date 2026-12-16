import { brandMediaUrl } from "./media-url";

export function resolvePublicAssetUrl(url: string, baseUrl?: string): string {
  if (url.startsWith("https://")) return url;
  if (url.startsWith("http://localhost") || url.startsWith("http://127.0.0.1")) return url;
  if (url.startsWith("http://")) {
    if (process.env.NODE_ENV === "production") {
      return url.replace(/^http:\/\//, "https://");
    }
    return url;
  }
  if (url.startsWith("/")) {
    const base = baseUrl ?? process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
    return `${base.replace(/\/$/, "")}${url}`;
  }
  return url;
}

export function isRenderableImageUrl(url: string): boolean {
  if (url.startsWith("https://")) return true;
  if (url.startsWith("/uploads/")) return true;
  if (url.startsWith("http://localhost") || url.startsWith("http://127.0.0.1")) return true;
  return false;
}

export function isAllowedAssetUrl(url: string, production: boolean): boolean {
  if (url.startsWith("https://")) return true;
  if (url.startsWith("/uploads/") || url.startsWith("/")) return !production;
  if (url.startsWith("http://localhost") || url.startsWith("http://127.0.0.1")) return !production;
  return false;
}

function hostnameOf(url: string): string | null {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return null;
  }
}

/** r2.dev public hostnames 404/TLS-fail unless the bucket allowlist is on; S3 API hosts need keys. */
export function isPrivateObjectHost(url: string): boolean {
  const host = hostnameOf(url);
  if (!host) return false;
  return host === "r2.dev" || host.endsWith(".r2.dev") || host.endsWith(".r2.cloudflarestorage.com");
}

function isDirectFetchUrl(url: string): boolean {
  if (isPrivateObjectHost(url)) return false;
  return (
    url.startsWith("https://") ||
    url.startsWith("http://localhost") ||
    url.startsWith("http://127.0.0.1")
  );
}

/** URL written into compiled signature HTML. Custom CDN stays direct; R2.dev goes through /api/media. */
export function compileImageUrl(
  asset: { id: string; url: string },
  baseUrl?: string,
): string {
  const resolved = resolvePublicAssetUrl(asset.url, baseUrl);
  if (isDirectFetchUrl(resolved)) return resolved;
  return brandMediaUrl(asset.id, baseUrl);
}
