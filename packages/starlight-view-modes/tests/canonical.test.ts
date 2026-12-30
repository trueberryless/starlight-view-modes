import { afterEach, describe, expect, test } from "vitest";

import {
  mockAstroConfigBase,
  mockConfig,
  mockStarlightConfig,
  resetMocks,
} from "./mocks";

async function importCanonical() {
  mockConfig();

  return await import("../libs/canonical");
}

function getHead(href: string) {
  return [
    { tag: "link" as const, attrs: { rel: "canonical", href }, content: "" },
    {
      tag: "meta" as const,
      attrs: { property: "og:url", content: href },
      content: "",
    },
  ];
}

afterEach(() => {
  resetMocks();
});

describe("setOriginalPageCanonical", () => {
  test("points to the original page", async () => {
    mockAstroConfigBase();
    const { setOriginalPageCanonical } = await importCanonical();
    const head = getHead("https://example.com/zen-mode/demo/");

    setOriginalPageCanonical(head);

    expect(head).toEqual(getHead("https://example.com/demo/"));
  });

  test("keeps the base and the locale", async () => {
    mockAstroConfigBase("/base");
    mockStarlightConfig({
      defaultLocale: { locale: "en" },
      locales: { en: {}, "zh-cn": {} },
    });
    const { setOriginalPageCanonical } = await importCanonical();
    const head = getHead("https://example.com/base/zh-cn/presentation-mode/");

    setOriginalPageCanonical(head);

    expect(head).toEqual(getHead("https://example.com/base/zh-cn/"));
  });

  test("keeps a custom canonical link", async () => {
    mockAstroConfigBase();
    const { setOriginalPageCanonical } = await importCanonical();
    const head = getHead("https://example.org/article/");

    setOriginalPageCanonical(head);

    expect(head).toEqual(getHead("https://example.org/article/"));
  });

  test("prevents indexing without a canonical link", async () => {
    mockAstroConfigBase();
    const { setOriginalPageCanonical } = await importCanonical();
    const head: Parameters<typeof setOriginalPageCanonical>[0] = [];

    setOriginalPageCanonical(head);

    expect(head).toEqual([
      {
        tag: "meta",
        attrs: { name: "robots", content: "noindex" },
        content: "",
      },
    ]);
  });
});
