import type { StarlightRouteData } from "@astrojs/starlight/route-data";

import { stripModePathname } from "./utils";

// Pages in an additional view mode duplicate the original page, which search engines should index instead.
export function setOriginalPageCanonical(
  head: StarlightRouteData["head"]
): void {
  const canonical = head.find(
    ({ attrs, tag }) => tag === "link" && attrs?.["rel"] === "canonical"
  );

  // There is no canonical link without the Astro `site` option.
  if (!canonical) {
    head.push({
      tag: "meta",
      attrs: { name: "robots", content: "noindex" },
      content: "",
    });
    return;
  }

  setOriginalHref(canonical, "href");

  const openGraphUrl = head.find(
    ({ attrs, tag }) => tag === "meta" && attrs?.["property"] === "og:url"
  );
  if (openGraphUrl) setOriginalHref(openGraphUrl, "content");
}

function setOriginalHref(
  { attrs }: StarlightRouteData["head"][number],
  attribute: string
): void {
  const href = attrs?.[attribute];
  if (!attrs || typeof href !== "string") return;

  const url = new URL(href);
  const pathname = stripModePathname(url.pathname);
  if (pathname === undefined) return;

  url.pathname = pathname;
  attrs[attribute] = url.href;
}
