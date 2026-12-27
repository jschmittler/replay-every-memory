# ReplayEveryMemory Studio

The Astro site for ReplayEveryMemory Studio has four main destinations. Home introduces the studio, Games features Trash Dash and previews other projects, Developer blog collects the production notes, and About Us introduces the family. Characters, Media, support and privacy belong to the original Trash Dash.

## Local development and testing

Install the locked dependencies with `npm ci`. Start a development server with `ASTRO_TELEMETRY_DISABLED=1 npm run dev`.

Run the full local suite from the project root with Google Chrome installed. For another compatible Chromium installation, set `CHROME_PATH` to its executable. Playwright uses an isolated browser profile and a loopback preview. The tests block off-site requests.

```sh
ASTRO_TELEMETRY_DISABLED=1 npm test
```

This runs `npm run check`, `npm run build`, `npm run test:content` and `npm run test:browser` in order. The last two commands can also run separately against a fresh `dist/`. They cover article content and links, layout at six widths and three text sizes, automated axe accessibility checks, skip links, filtered blog navigation, separate tabs and rapid artwork reopening.

For a hands-on check, run `ASTRO_TELEMETRY_DISABLED=1 npm run preview -- --host 127.0.0.1` and open its local URL in a private Safari window.

- At desktop and phone widths, use Tab or Option-Tab to reveal **Skip to content** on Games and Developer blog. Return should move focus past the header.
- On the blog, cancel a highlighted topic with Escape. Check the selection, address and count. Choose Animation and follow the timeline. Back should restore Animation and three notes. Forward should show December and all 26 notes.
- With VoiceOver, check the picker name, count announcements, reading order, video descriptions and artwork dialog focus. Test the two arcade players and Escape followed immediately by Return on a gallery item.
- Repeat the picker and viewer checks in portrait and landscape on a physical iPhone with an approved device-local preview of this build. Mac loopback serves only the Mac and its simulator.

## Updating the website

See [CONTENT_GUIDE.md](CONTENT_GUIDE.md) for adding artwork, videos, and social links.

- `src/data/games.ts` supplies the “In development” status, planned platforms and original app links.
- `src/pages/games.astro` and `src/components/KeepsakeArcade.astro` present Trash Dash 2, Trash Dash 3D Remake and Keepsake Arcade.
- `src/content/blog/` contains 26 published notes covering August through December 2026. The original public import accounts for 21 of them.
- `src/data/media.ts` lists the artwork and videos in the Trash Dash gallery.
- `src/data/studio-team.json` is the approved roster of James, Emily, Matilda, Ramona, Dot and Holly.
- `src/config/site.ts` holds the public email, Instagram account and site origin.
- `src/data/asset-provenance.json` records the supplied source paths.
- [PRODUCT.md](PRODUCT.md) describes the approved scope and [DESIGN.md](DESIGN.md) covers the visual system. [ASSET_WISHLIST.md](ASSET_WISHLIST.md) lists optional future artwork.

The older `Replay_Every_Memory_Website_Build_Handoff_v1.0` folder is historical reference. The September 21 brief, current product file and approved website roster supersede its roster, roles, type choices, contact information, and route list. It is not shipped to visitors.

## Deployment

Hostinger clones GitHub `main` into `public_html/dist` for `https://replayeverymemory.com`. The site comes from the tracked build in `public_html/dist/dist`. The separate `public_html/.htaccess` must match `deployment/hostinger-root.htaccess`. Install it through Hostinger’s file manager. It routes requests to generated pages and display assets, blocking source files, Git metadata and old uploads.

Review the generated changes and report local results. Stop before pushing. Publishing requires James’s explicit approval after testing under [AGENTS.md](AGENTS.md). After an authorized push, verify both Hostinger’s deployment status and the content served by the live domain.

## Artwork handling

Original artwork stays in `src/assets/`. `StudioImage` generates compressed previews and the production build excludes originals. The gallery offers in-page viewing only. [CONTENT_GUIDE.md](CONTENT_GUIDE.md) explains the limits of browser copying deterrents.

The site serves its fonts locally and uses no analytics, remote forms or cookies.
