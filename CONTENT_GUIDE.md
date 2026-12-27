# Updating ReplayEveryMemory Studio

## Add artwork

The gallery includes five supplied development boards: story, character design, environments, props and items, and story beats. Captions explain each board's purpose and visual direction. Keep standalone studio branding out of the gallery; it belongs in the site's brand placements. Earlier branding embedded in a development board remains part of the original artwork.

1. Put the original PNG or JPEG in `src/assets/` (or make a subfolder there). The logical `/assets/` path in the collection is resolved by `StudioImage`; it is not a public file URL.
2. Open `src/data/media.ts` and add an entry to the `media` list:

```ts
{
  id: 'forest-artwork',
  title: 'A walk through the forest',
  category: 'Artwork',
  type: 'image',
  src: '/assets/forest-artwork.png',
  alt: 'Describe the actual artwork for someone who cannot see it.',
  description: 'A short caption for this piece.',
  width: 1600,
  height: 900,
}
```

Use the image's actual width and height. Optional `presentation: 'dark'` gives light-colored artwork a navy backdrop; `presentation: 'board'` contains a complete development sheet without cropping it. Keep locked logos and approved character art unchanged. The gallery filters and counts update automatically. Visitors can enlarge a web preview within the page. Do not add download controls or links to original files.

## Add a video

Place only a web-ready viewing copy of the video in `src/assets/media/` and import it with `?url` in `src/data/media.ts`. Keep source footage outside the site. Put a web-ready poster in `public/_astro/media/`, which the Hostinger root router serves. Anything delivered to a visitor’s browser remains retrievable. Add an entry such as this, replacing the example paths with the files you supplied:

```ts
import firstGameplayVideo from '../assets/media/first-gameplay.mp4?url';

{
  id: 'first-gameplay',
  title: 'A first look at Trash Dash',
  category: 'Videos',
  type: 'video',
  src: firstGameplayVideo,
  poster: '/_astro/media/first-gameplay-poster.jpg',
  alt: 'A first look at Trash Dash gameplay.',
  description: 'A short description of the footage.',
  width: 1920,
  height: 1080,
}
```

Add WebVTT captions when the video contains speech or meaningful sound; place the caption file in `public/_astro/media/` and add its URL to the entry. The native player includes playback, volume, full-screen, and caption controls. Videos never autoplay.

## Update the studio team

The approved roster is in `src/data/studio-team.json`. Roles, biographies, and ordering on About Us come from this file. Original portraits live in `src/assets/team/` and are rendered as web previews. The owner-approved website roster is James, Emily, Matilda, Ramona, Dot (the family dog and Head of Operations), and Holly (Head of HR). Preserve their approved roles, biographies, and existing order; do not restore fictional studio personas from the game credits. The portraits appear on About Us; Home links to the team section.

## Update contact or publish changes

Instagram and email are configured in `src/config/site.ts`. The public email is `trashdash@replayeverymemory.com`.

Rebuild the website after changing content. The media page is managed through these local files; this version does not include a browser-based upload dashboard or hosted content service. The example media above is illustrative and is not included in the collection.

## Viewing-only artwork policy

The build converts original PNG and JPEG artwork to compressed WebP previews capped at 1440 pixels wide. The build hook excludes byte-identical source artwork from the published output and fails if a page directly references a source file. Original SVG and unused font files are not shipped. Deploy only `dist/`; never publish the project directory or expose the development server.

The site omits downloads, blocks image dragging and image context menus, and requests video controls without a download button where supported. Text selection, keyboard navigation, and browser zoom remain available. These are convenience deterrents, not access control: public previews, videos, and the two fonts needed to render the site can still be retrieved, and screenshots cannot be blocked. Never place a confidential asset on a public page.

## Homepage character animation

`src/assets/animation/trashy-idle.webm` is the owner-supplied web-ready loop, used only in the Home game feature (mirrored so Trashy faces into the woodland scene). `TrashyArt.astro` loops it silently while visible and motion is allowed, and pauses it offscreen or when the page is hidden. There is no playback button. Reduced-motion preferences, unsupported playback, unavailable transparency, and loading errors keep the approved belt-up still visible. Safari always shows the still, with a gentle CSS idle motion. The source is assigned only when animation is allowed and the character is in view. The video remains subject to the same public-preview copying limitations as any displayed media.


## Studio-first architecture

- Home introduces the studio, features its current game, and tells the DIY studio story. Keep individual profiles on About Us.
- The hero’s primary action is `Meet the team` → `/about#team`. General game-introduction links always go to `/games`.
- `src/data/games.ts` supplies the shared title, status, platform copy and supporting destinations. Home and Games display “In development” without a launch date. Keep the platforms described as planned.
- Footer links use the original Apple app name **Trash Dash!**. Keep support and privacy attached to `trashDash` and preserve the return link to `/games#trash-dash` even if another game becomes featured.
- Characters and Media retain their public URLs so bookmarks work. Their game subnavigation makes their relationship to Trash Dash clear.
- Games introduces Trash Dash and previews Trash Dash 2 Echoes of Tomorrow, Trash Dash 3D Remake and Keepsake Arcade. When a project needs a dedicated page, add a data record and create its route. Preserve existing section links and supporting routes.
- Keep Salvage Express, Loop Patrol, Box Rocket Blocks and the Living Playroom together in `src/components/KeepsakeArcade.astro`. Use the current in-game names, individual video labels and visual descriptions.
- The homepage story can later feature a real anecdote or creative-process image. See `ASSET_WISHLIST.md`; no empty news feed is needed.
- Official studio marks, approved portraits, and character artwork remain intact. New woodland images are sourced from Trash Dash and listed in `src/data/asset-provenance.json`.
- `src/styles/studio.css` layers the studio-first visual system over shared base, gallery, and character styles. `ForestScene.astro` provides the layered artwork and pointer motion; `TrashyArt.astro` retains video fallback and pause behavior.


## Maintain the developer blog

The archive contains 26 published notes. The first 21 came from the public `website_content.json` projection. Add approved articles in `src/content/blog/*.md`. Never copy internal `posts.json`, `EVIDENCE.md`, evidence paths, or private production material into the site or public assets. Series metadata and introduction live in `src/data/blog-series.json`, with the content schema in `src/content.config.ts`. Keep supplied Markdown paragraphs, metadata, category labels, author information, and stable slugs intact. Article routes are `/blog/{slug}/`; changing a title must not change its slug.

`order` establishes the chronological timeline and previous/next links. `milestone_date`, optional `milestone_end_date`, and `display_date` describe the historical work or date range. Preserve `retrospective: true` and the exact “Retrospective production note” label. These dates are not publication timestamps. Keep `published_at: null` until the actual publication event; then use the real timestamp with its timezone offset. Never backdate `published_at` or JSON-LD `datePublished` from a milestone. The template omits publication text and `datePublished` while the value is null. The validator checks that published entries have a real timestamp matching their JSON-LD, while unpublished entries omit it. Only publication status and the real publication timestamp may differ from the original editorial projection.

The index groups notes by milestone month, showing newest months and posts first, and derives topics from the preserved category labels. Within a shared milestone date, higher `order` appears first. Article previous/next links retain chronological reading order, and the first/latest shortcuts keep their original destinations. The native topic selector only appears when its enhancement initializes; the full static archive remains available without scripts. Topic changes update the URL and polite result count. The timeline shortcut and month links use `/blog/#YYYY-MM` so the destination shows the full archive. Back restores the prior topic, and a separate tab leaves the original filter intact. Article pages expose the full body and chronological reading links. Developer blog is discoverable in shared navigation and the gold notebook section on Games.

The supplied movement-connections chart belongs only to `even-raccoons-need-a-landing-plan`, the November 9 transitions article. Keep its diagram caption and the distinction between mapped transitions and proven game feel. The demo article’s itch.io link was verified as a public Mac Chapter 1 demo on November 9, 2026; recheck availability before changing its claim or destination. Do not imply current Apple store or full-campaign availability.

After a content change, run the local suite described in [README.md](README.md). It checks the source, builds the site and verifies the generated content and browser behavior.

```sh
ASTRO_TELEMETRY_DISABLED=1 npm test
```

To compare the original import with the public projection, run the validator again with its path.

```sh
node scripts/validate-blog.mjs /path/to/website_content.json
```

The validator checks all articles, chronology and date ranges, preserved paragraphs and italics, publication-date integrity, previous/next links, built routes and local destinations, and absence of private editorial references. With the optional projection it also compares the original 21 articles against their source metadata and Markdown. Do not copy the projection into `public/`. Report local results and stop before pushing. GitHub push and Hostinger publication require James’s explicit confirmation after local testing, as specified in `AGENTS.md`.
