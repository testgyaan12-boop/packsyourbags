export const SITE_URL = "https://packsyourbags.in";

type SeoInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  jsonLd?: Record<string, unknown>;
};

function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//.test(pathOrUrl)) {
    return pathOrUrl;
  }
  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${path}`;
}

function upsertMeta(attribute: "name" | "property", key: string, content: string) {
  const selector = `meta[${attribute}="${key}"]`;
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function upsertCanonical(url: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = url;
}

function upsertJsonLd(jsonLd: Record<string, unknown> | undefined) {
  const existing = document.getElementById("page-json-ld");
  if (!jsonLd) {
    existing?.remove();
    return;
  }

  const script =
    existing instanceof HTMLScriptElement
      ? existing
      : Object.assign(document.createElement("script"), {
          id: "page-json-ld",
          type: "application/ld+json",
        });
  if (!existing) {
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(jsonLd);
}

export function applySeo({
  title,
  description,
  path,
  image = "/images/og-cover.jpg",
  type = "website",
  jsonLd,
}: SeoInput) {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);

  document.title = title;
  upsertCanonical(url);
  upsertMeta("name", "description", description);
  upsertMeta("property", "og:title", title);
  upsertMeta("property", "og:description", description);
  upsertMeta("property", "og:url", url);
  upsertMeta("property", "og:type", type);
  upsertMeta("property", "og:image", imageUrl);
  upsertMeta("name", "twitter:title", title);
  upsertMeta("name", "twitter:description", description);
  upsertMeta("name", "twitter:image", imageUrl);
  upsertJsonLd(jsonLd);
}
