---
"starlight-view-modes": patch
---

Fixes search engines indexing Zen Mode and Presentation Mode pages as duplicates by pointing their canonical link to the original page, or adding `noindex` when the Astro `site` option is not set.
