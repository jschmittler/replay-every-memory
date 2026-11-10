# Developer blog — local review

November 9, 2026. Implementation and testing authorized through the existing website chat. Publication is not authorized for this change; stop before git push.

## Result

- `ASTRO_TELEMETRY_DISABLED=1 npm run check`: PASS, 30 files, zero errors/warnings/hints.
- `ASTRO_TELEMETRY_DISABLED=1 npm run build`: PASS, 30 static routes (8 existing pages, blog index, 21 articles). Diagram source is excluded; optimized display rendition retained.
- `node scripts/validate-blog.mjs /Users/jamesschmittler/Documents/Games/trash-dash-1-a-long-way/marketing/dev_blog/website_content.json`: PASS. Exact source metadata and Markdown preserved; chronological order/date ranges, article labels/schema, individual paragraphs/italics, previous/next links, local URLs/assets, route count, and internal-evidence exclusion verified.
- `git diff --check`: PASS after trimming generator-produced trailing whitespace from built HTML. No source behavior changed by that normalization.
- Raster provenance scan for `src/assets/blog`: PASS, one supplied diagram with origin recorded.
- Impeccable detector: advisory type ramp/palette documentation findings only; saved in `detector.json`. These use the existing studio palette and Read-surface typography choices.

## Browser and visual evidence

Interactive browser access is disabled in Work settings. Used the installed headless Chromium renderer against local Astro, not an existing user browser. `browser-checks.json` records checks at 1440, 390, and 320px for index, representative articles, Games, and About. No horizontal overflow or broken images after the mobile heading fix. Topic filtering, query-string restoration, month navigation resetting filters, and the 21-entry no-JavaScript fallback passed. Screenshot set covers index and article opening/reading at all widths and Games discovery at 390px.

Fresh finish-reviewer disposition: **ship**, scoped to the inspected local implementation and 13 screenshots; no material fixes required. Reviewer noted optional 320px title/navigation wrap refinements; content remains readable and navigable. This verdict does not imply a live deployment or exhaustive human testing of every article. Keyboard traversal and browser zoom were not independently exercised. The static validator separately compared all 21 source articles.

## Content and external link integrity

Only the supplied public projection was imported. Internal `posts.json` and `EVIDENCE.md` were not copied. Historical milestone dates and ranges remain separate from `published_at`, which stays null until the real release event. Article JSON-LD omits `datePublished` while null. No old views, comments, Apple release claims, or invented gameplay were added.

The public `https://replayeverymemory.itch.io/trash-dash` destination was fetched successfully November 9, 2026. Its page identifies the free Chapter 1 Mac demo, five stages, Trashy/Jimothy, and optional donations. The demo article links to this verified listing without claiming newer local work is in the download.

## Preview

Local Astro server: http://127.0.0.1:4321/blog/

Representative article: http://127.0.0.1:4321/blog/even-raccoons-need-a-landing-plan/

Deployment remains gated by James confirming local testing is complete and authorizing publication under AGENTS.md. At that point use the actual publication event for timestamps, rerun affected checks, commit only this change, and verify Hostinger status and live pages.

## Owner-requested ordering update

After design approval, the owner requested newest posts first. The index now reverses both month groups and posts within each month, including same-day order. First/latest shortcuts and chronological article previous/next links are preserved. Astro check/build and the updated source/route validator passed again. Earlier screenshots document the approved design before the ordering-only update. No publication performed.

## Authorized publication

James confirmed local testing, approved the newest-first design, and authorized publication. All 21 articles record the actual publication operation on November 9, 2026 at 22:06:37 America/Chicago, separately from their historical milestones. Publication timestamps and status are the only intended metadata differences from the initial editorial projection. Final local checks are rerun for the release artifact; live verification follows the push.
