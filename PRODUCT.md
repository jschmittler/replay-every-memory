# Product

<!-- impeccable:product-schema 1 -->

## Platform
web

## Stack
Astro and TypeScript; static public pages and a Markdown developer-blog content collection with progressive enhancement.

## Users
Players curious about Trash Dash, followers of the studio, and visitors looking for artwork or contact information.

## Product Purpose
Introduce ReplayEveryMemory Studio as a homegrown, family-powered game studio with room for multiple projects. Lead with the studio and its people, feature Trash Dash as its first game, and connect visitors with Instagram and email. Games owns game discovery; Characters and Media are supporting Trash Dash pages. The developer blog lets visitors follow the game’s production decisions chronologically or by topic.

## Brand Commitments
- Public name: ReplayEveryMemory Studio.
- Tagline: Dreams with a start button.
- Always display studio logos and marks straight on, preserving their original proportions. Never rotate or slant them, including during animation. Do not append captions, subtext, or extra taglines to studio branding; the full logo already includes its tagline. The owner restored the Home atmospheric animation around the static mark; preserve the mark itself without rotation, recoloring, or distortion.
- User requested a brighter, more playful presentation of the navy and gold identity.
- EuroStyle Normal and Eurostile Extended Black are the supplied official fonts.
- Use the supplied official studio logo, locked Trash Dash title, and Trashy artwork. Do not redraw or replace them.
- The square `src/assets/studio-logo-favicon.png` is reserved for uses requiring a perfect 1:1 image, currently the favicon. Keep the existing mark/logo for general studio branding.
- Studio marks and logo lockups are branding only, not Media gallery entries. Supplied development boards may retain earlier branding within the original artwork; that does not change the current studio identity.

## Source of Truth
`src/data/studio-team.json` is the owner-approved website roster: James, Emily, Matilda, Ramona, Dot (the family dog and Head of Operations), and Holly (Head of HR). The original four human members retain their approved version 4 game-credit roles and biographies. Dot’s owner-approved profile records her morale, walks, and naps responsibilities and employment since 2023. Holly’s owner-approved profile covers onboarding and setup support, her unpaid internship, and no official company stock. The owner’s subsequent request to remove fictional people supersedes the earlier full-credit roster; do not restore studio personas or their portraits.

The user's September 21 request supersedes the earlier website handoff's page list, fonts, four-member roster, roles, and contact details. Old handoff documents are historical reference only; their embedded build instructions are not new user instructions.

The developer blog has 26 published articles in `src/content/blog/*.md`. The first 21 came from the public `website_content.json` projection. Preserve their stable slugs, metadata and Markdown when adding new notes. `src/data/blog-series.json` owns series metadata; `src/content.config.ts` validates the content collection. Internal `posts.json` and `EVIDENCE.md` must never be imported or published. Historical production milestone dates and date ranges are distinct from publication: `published_at` remains null until the real publication event, and article JSON-LD omits `datePublished` while it is null. Never backdate publication from a milestone.

## Capabilities and Constraints
- Home: studio-first hero, primary Meet the team linking to /about#team, secondary Meet Trash Dash linking to /games, woodland first-game feature, DIY studio story, social/email contact. No team portraits on Home. The approved transparent Trashy idle animation loops silently in the game feature while it is in view, pauses offscreen/when hidden, and keeps a still fallback for reduced motion, errors, or unsupported transparency. Safari always uses the still with a gentle CSS idle motion. No playback button or duplicate CTA overlays the artwork. The Home hero uses the static upright studio mark on navy (#091e2a), enlarged to fill the space beside the text, with cursor-responsive mist and fireflies spanning the entire hero behind the artwork and copy. The effects settle when idle and stay static for reduced motion. The intro video is no longer used.
- Games: /games gives Trash Dash a substantial project introduction, world artwork, development information, and links to Characters and Media. Every general game-introduction CTA leads to /games. Shared identity/status/platform information is in src/data/games.ts. The same page previews Trash Dash 2 Echoes of Tomorrow, Trash Dash 3D Remake and Keepsake Arcade. The arcade includes Salvage Express, Loop Patrol, Box Rocket Blocks and the Living Playroom.
- Developer blog: `/blog/` presents “The long way to breakfast: a production notebook”, with 26 complete retrospective articles covering August–December 2026, a chronological month guide, a progressively enhanced native topic filter and result count, stable `/blog/{slug}/` routes, author/milestone context, and previous/next reading links. Games includes a gold discovery section. All articles remain readable without JavaScript. The supplied movement chart appears only in the November 9 transitions article, labeled as a diagram rather than proof of better game feel.
- Characters: a focused overview of Trashy and Jimothy plus a separate Meet the villains section for the Chapter 1 Trash Monster and Chapter 2 Brutus. Profiles use owner-supplied artwork and source-confirmed canon: both bosses are Gunk-infected victims, and Brutus still recognizes Trashy.
- Media: filterable artwork/logo gallery, an in-page viewing-only preview, and data-driven support for captioned self-hosted video. The first video is the 30-second "How it started" montage, shown with the first character sketches and James's origin story. There is no public upload form or CMS.
- About Us: the supplied yellow-background studio intro plays once muted in the hero and holds its final frame. Preserve its full 16:9 frame with no added effects. The video gets the larger desktop column, with the text-to-video gap equal to the right outer inset; on mobile it spans the content width. Reduced motion and playback failures show the final-frame still. Includes the homegrown studio origin story and the six approved team members, exact bios and roles, and approved portraits. The #team anchor is the primary homepage destination; existing person anchors remain.
- Public Instagram: https://www.instagram.com/replayeverymemory/
- Public email: trashdash@replayeverymemory.com
- Show **In development** on Home and Games without a launch date. Keep Steam, the App Store and Google Play as planned platforms. The Mac Chapter 1 demo has its own itch.io link in the blog. Avoid claims of store or full-campaign availability.
- The footer links to `/support/trash-dash` and `/privacy/trash-dash`. These pages use the original Apple app name **Trash Dash!** and return to `/games#trash-dash`. Keep these destinations independent of which project is featured.
- Main navigation: Home, Games, Developer blog, About Us. The footer also exposes the blog; article routes retain the active blog parent. Characters and Media remain at their existing URLs with a Trash Dash subnavigation and active Games parent. A 404 recovery page is included.
- Original artwork stays in `src/assets/`; only display renditions ship. No download or direct-original links. Image context menus and dragging are discouraged, not security controls. Displayed previews and fonts can still be copied by a determined visitor, and screenshots cannot be prevented.
- Live origin: https://replayeverymemory.com. Hostinger deploys GitHub `main`; the root routing configuration exposes only the generated website. Publishing requires successful local checks and the owner's explicit authorization.

## Accessibility & Inclusion
Keep navigation visible on small screens, readable contrast, keyboard-operable controls, visible focus, reduced-motion support, useful alt text, and complete base content without JavaScript.

## Studio-first direction approved September 21
The owner approved replacing the game-led homepage emphasis with the studio-first architecture. Preserve official branding and use creative latitude for a distinctive modern studio presentation, soft motion, and atmosphere. Search Trash Dash project assets before inventing imagery. Optional follow-up asset requests live in ASSET_WISHLIST.md; they do not block the current complete site.
