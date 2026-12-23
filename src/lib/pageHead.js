import { sectionTitle } from "./siteSections.js";

export const siteOrigin = "https://jrsdevicecare.co.za";

export function getPageHead(page, path, type = path.startsWith("/blog/") && path !== "/blog/" ? "article" : "website") {
  const url = siteOrigin + path;
  const title = sectionTitle(path, page.title);
  const image = new URL(page.image, siteOrigin).href;
  const brandedCard = page.image.startsWith("/share/") || page.image === "/service-media/cctv-share.png";
  const properties = {
    "og:type": type,
    "og:site_name": "JR’s Device Care",
    "og:locale": "en_ZA",
    "og:url": url,
    "og:title": title,
    "og:description": page.description,
    "og:image": image,
    "og:image:secure_url": image,
    ...(brandedCard && {
      "og:image:type": page.image.endsWith(".png") ? "image/png" : "image/jpeg",
      "og:image:width": "1200",
      "og:image:height": "630",
    }),
    "og:image:alt": page.imageAlt,
    ...(type === "article" && page.datePublished && {
      "article:published_time": page.datePublished,
      "article:modified_time": page.dateModified || page.datePublished,
      "article:author": siteOrigin + page.authorPath,
      "article:section": page.category,
    }),
  };
  const names = {
    description: page.description,
    "twitter:card": "summary_large_image",
    "twitter:title": title,
    "twitter:description": page.description,
    "twitter:image": image,
    "twitter:image:alt": page.imageAlt,
  };
  return {
    title,
    link: [{ rel: "canonical", href: url }],
    meta: [
      ...Object.entries(properties).map(([property, content]) => ({ property, content })),
      ...Object.entries(names).map(([name, content]) => ({ name, content })),
    ],
  };
}
