# Works archive QA

## Current archive structure

- 23 completed acting credits.
- 1 announced 2027 project, displayed separately and excluded from the completed count.
- 1 television program appearance, separated from drama/film credits.
- 2 credits requiring verification.
- 27 total searchable records; every record has a static detail page and a source link.

## Search and filter results

- “PaSsWoRd” returns one record; Arabic role search “فريدة” returns the same single record.
- Year 2024 returns 3 records.
- Year 2024 plus genre “دراما” returns 2 records.
- FILM returns 3 records: the announced 2027 project and the two unverified film records. These remain displayed in their separate sections.
- OTHER returns the separate program appearance only.
- An unmatched query hides all cards and reveals the empty state; clear restores all 27 records and resets every filter.
- Mobile navigation opens and closes; filter controls remain visible and usable at 360 and 390px.

## Rendering and interaction checks

- All 31 HTML pages were checked at 360, 390, 768, 1024, and 1440px: 155 checks with no horizontal overflow and a primary heading on every page.
- All 209 static image tags point to local project files; local images include intrinsic width/height and suitable alt text, excluding decorative layers and empty placeholders.
- Local href references across the HTML pages resolve to project files.
- Midterm's official trailer iframe is not requested until its Play button is pressed.
- Reduced-motion mode leaves reveal content visible. The first keyboard focus is the “Skip to content” link.
- Static HTML remains populated when JavaScript enhancement is unavailable; search, filtering, mobile-menu toggling, and dialogs still require JavaScript.

## Media and source limitations

- Local work posters/stills are preserved; their original source URLs and reuse permissions are undocumented.
- Only the *Midterm* trailer is verified as an official trailer; other trailer links are not added without verification.
- *شرف* and *جبل البنات* remain unverified, with no confirmed year or character.
- External embed requests were blocked during responsive browser checks. Original Instagram post and YouTube trailer URLs returned 200 to HEAD requests.
- See [WORKS_DATA_VERIFICATION.md](./WORKS_DATA_VERIFICATION.md) and [WORKS_MEDIA_MANIFEST.md](./WORKS_MEDIA_MANIFEST.md) for record-level references and asset provenance.
