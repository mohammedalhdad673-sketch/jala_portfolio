# QA report — Jala Hesham archive

## Latest local implementation checks

| Check | Result |
| --- | --- |
| JavaScript syntax | Passed: `data.js`, `site.js`, `jala.js`, and `build-pages.js` |
| Static generation | Passed: `node build-pages.js`; a second run produced identical hashes for the generated archive, detail pages, and sitemap |
| Data grouping | Passed: 23 completed acting credits, 1 announced project, 1 program appearance, and 2 credits requiring verification |
| Static pages | Passed: all 31 HTML pages contain a main heading and content in the HTML document before JavaScript runs |
| Archive cards | Passed: 27 cards are present in four distinct groups; the 2027 announced project is outside completed acting credits |
| Image references | Passed: 209 static `<img>` tags resolve to local files; local images have alt text where appropriate and intrinsic width/height |
| Internal links | Passed: 531 local link references resolve to files in the project |
| Sitemap and metadata | Passed: 31 sitemap URLs; canonical URL and Open Graph metadata are present on every HTML page |
| Responsive rendering | Passed: all 31 pages at 360, 390, 768, 1024, and 1440px (155 viewport checks) had no horizontal overflow and retained their primary heading |
| Search and filters | Passed: English and Arabic search; 2024 returns 3; 2024 plus genre “دراما” returns 2; FILM returns 3 (announced film plus two unverified film credits); OTHER returns 1; empty state and reset work |
| Interactions | Passed: mobile menu opens/closes; Midterm iframe is empty before the Play action; reduced-motion mode and initial keyboard focus checked |
| External URLs | 69 unique URLs were checked with HEAD requests. Public site, source, post, and trailer URLs returned 200. The two 404s were root-only Google Fonts preconnect host probes; the actual Google Fonts CSS endpoint returned 200. |
| Visual checks | Reviewed mobile homepage hero, mobile archive controls, and a representative desktop work-detail hero |

After the About revision, the homepage was rechecked at all five responsive widths. About was checked at 390, 768, and 1440px; the hero portrait scales proportionally and no horizontal overflow occurs.

During deterministic browser checks, external resources were blocked to keep the responsive and interaction runs stable. Instagram/YouTube embeds therefore were not treated as successfully loaded; original links remain available. No application JavaScript exceptions were observed in the controlled responsive run.

## Remaining limitations

- No package manifest or formal automated test suite is present. `build-pages.js` generates static pages; `node --check` and browser/manual checks were run instead of a package test command.
- A screenshot-by-screenshot visual review of all 27 work-detail pages was not performed.
- Several supplied posters are only 185 pixels wide and can appear soft at large sizes.
- Original publishing URLs and reuse permissions for supplied work art are undocumented. The displayed hero portrait and the unused local portrait still require applicable permissions; source attribution is not reuse permission.
- Only the *Midterm* official trailer has been verified; it remains on its work detail page. No unverified trailer links are added.
- The year and role for *شرف* and *جبل البنات* remain unverified. The announced *أحلام سلطان المنسي* project has no verified synopsis, character, poster, or trailer in the local data.
- Management email/agent details and a secure contact backend are unavailable; only the linked public Instagram channel is shown.
- The ESOA aggregate and ElCinema itemized filmography remain unreconciled.
- This local workspace is not a Git repository. The public GitHub Pages site was not changed or deployed.
