# Jala Hesham — Cinematic Portfolio Concept

An unofficial, static multi-page portfolio concept. It is not endorsed by the artist.

## Run locally

Open `index.html` in a modern browser. Remote fonts, the official Instagram embeds, and the verified *Midterm* trailer thumbnail require an internet connection. If Instagram blocks an embed, its original-post link remains available.

## Pages

- `index.html` — portrait-led homepage, latest completed credits, and the Beyond the Screen section.
- `works.html` — searchable archive separating completed credits, announced projects, program appearances, and credits requiring verification.
- `about.html` — source-led profile, selected career milestones, and one documented hero portrait.
- `contact.html` — professional inquiry information and the available public channel.
- `works/<slug>.html` — static, independently indexed detail page for every completed, announced, program, or unverified record.

Work data lives in `data.js`; `build-pages.js` renders the latest selected homepage credits, static archive and detail-page HTML, and `sitemap.xml` (run `node build-pages.js` after changing work records). Shared interactions live in `site.js`. Site styling is in `multipage.css`, `instagram.css`, `works-filters.css`, and `enhancements.css`.

## Data and image notes

Filmography titles, years, and listed roles are sourced from ElCinema's public filmography. Future projects and unresolved legacy credits are kept separate from the completed-work archive. A separate 2014 program record is categorized as an appearance, not an acting series or film. The ESOA aggregate says 28 works but does not expose an itemized list; no missing titles are guessed. See `DATA_VERIFICATION.md` for the item-level decisions, and `QA_REPORT.md` for checks and known limitations.

Existing local posters and promotional images remain in the project and are mapped in `JALA_DATA.assetMap`. Their original URLs and reuse rights are not documented, so they are marked unverified and disclosed on detail pages. Other credits use title-only archive panels rather than external images of uncertain provenance. `sitemap.xml`, `robots.txt`, and `favicon.svg` support discovery and browser display. Read `SOURCES.md` for source notes and asset limitations.

The site remains an unofficial portfolio concept until the artist or representative approves its use. Existing locally supplied portraits, posters, promotional images, social embeds, and video all require any applicable rights approval before public promotion.

## Before public launch

Obtain permission for portraits, posters, promotional images, and embedded social content. Confirm the filmography, the *Sharaf* credit, the current status of Instagram posts, and management contact details with the artist or representative. The Instagram embed links are public post URLs; pinned status was not verified. Only the *Midterm* official trailer is currently verified; unverified trailers are clearly marked unavailable rather than guessed.
