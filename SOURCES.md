# Archive sources & asset map

This is an unofficial concept. Public availability is not permission for commercial reuse; secure all required image, video, and social-content rights before publication.

The item-level comparison and unresolved differences are recorded in `DATA_VERIFICATION.md`. A local asset manifest is also exposed as `JALA_DATA.assetMap` in `data.js`. Images without documented original URLs are flagged as unverified and are not represented as licensed or independently verified.

## Filmography

- ElCinema artist profile: https://elcinema.com/person/2110221/
- ElCinema itemized filmography: https://elcinema.com/person/2110221/filmography
  - Reviewed on 2026-12-04.
  - Lists 24 acting credits, including the announced 2027 title. The 2027 title is kept separate from the completed-work archive.
  - A separate "other roles" entry links *Sahbet Al Saada* (2014); it is archived as a program appearance, not an acting series or film.
- ESOA artist profile: https://www.esoa.eg/artists/person.aspx?id=24456
  - The requested `?type=2` view reports 28 works and career years 2016–2026, but does not expose an itemized list in the reviewed page.
  - The category and date-range difference versus ElCinema is unresolved; no titles are invented to reconcile the totals.
- ElCinema work URLs are stored by ID in `data.js` and linked from the corresponding detail pages.
- The legacy *Sharaf* entry and local image remain in the project, but the reviewed ElCinema filmography does not list this credit. It is kept in `unverifiedCredits`, not the completed archive, and its page warns that the credit is unconfirmed.

## Portraits

- `assets/portraits/jala-hesham-khaled-marzouk.jpg`
  - Photographer portfolio: https://www.khaledmarzouk.com/jala-hesham
  - The page identifies the series as portraits of Jala Hesham by Khaled Marzouk.
  - Used on the homepage and as the single About hero portrait; source attribution is not reuse permission.
- `assets/portraits/jala-hesham-elcinema-portrait.jpg`
  - ElCinema artist gallery: https://elcinema.com/person/2110221/gallery/124278341/
  - Retained locally but not displayed on the site; permission remains unconfirmed.

## Supplied work assets

| Work | Local file(s) | Use / status |
| --- | --- | --- |
| *Midterm* | `بوستر ميد ترم.jpg`; `جلا هشام_ميد ترم.jpg` | Homepage, detail poster, and promotional still |
| *Iqama Gabriya* | `بوستر اقامة جبرية.jpg`; `جلا هشام- اقامة جبرية.jpg` | Homepage, detail poster, and promotional still |
| *A'la Nesbet Moshahada* | `بوستر_أعلى_نسبة_مشاهدة.jpg`; `جلا هشام_اعلي نسبة مشاهدة.jpg` | Homepage, detail poster, and promotional still |
| *Dawa'i Al-Safar* | `بوستر دواعي سفر.jpg`; `جلا هشام_دواعي سفر.jpg` | Homepage, detail poster, and promotional still |
| *Monataf Khatir* | `جلا هشام_ منعطف خطر.jpg` | Detail promotional still |
| *Kan Ya Ma Kan* | `بوستر كان يا مكان.jpg` | Homepage and detail poster |
| *Ras El-Afaa* | `بوستر رأس الافعي.jpg` | Detail poster |
| *Sharaf* | `فيلم شرف.jpg` | Retained and displayed only with an explicit verification warning |

The locally supplied work images above have no recorded original URLs or rights statements in this workspace. They are mapped to a likely work from their file names but marked `verified: false` in `JALA_DATA.assetMap`; detail pages disclose this limitation. Credits without a local image use a title-only placeholder. The two artist portraits have separate source references in `data.js`; source attribution is not a substitute for reuse permission.

## Official trailer

- *Midterm* announcement: https://www.youtube.com/watch?v=DUPjmuK4FBY
- YouTube oEmbed identifies the title as “مسلسل ميدتيرم | الإعلان الرسمي | 7 ديسمبر على شاهد” and the publisher as MBC Shahid.
- Publisher channel: https://www.youtube.com/@MBCShahid
- oEmbed verification response: https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DDUPjmuK4FBY&format=json
- The original YouTube link remains available if the in-page player cannot load.
- `data.js` records an explicit `officialTrailer` object for every credit. Only the matching MBC Shahid trailer is currently marked verified; other credits show a clear unavailable/unverified message instead of a guessed link.

## Instagram embeds

The Instagram profile is linked by ElCinema: https://www.instagram.com/jalahesham/

These public post URLs were checked through Instagram's official embed pages and identify `@jalahesham` as the posting account:

- https://www.instagram.com/p/Dfr1CgJCEvV/
- https://www.instagram.com/p/DfpG0vvCAD5/
- https://www.instagram.com/p/DfFYJHxiLnB/
- https://www.instagram.com/p/DeWjVPKCA1h/

The posts are embedded through Instagram's official embed script; each card also links to the original post. The profile page did not expose a reliable pinned-post marker during review, so the site does not claim these posts are pinned.
The presentation is a horizontal, scroll-snap carousel with previous/next controls; direct post links remain visible when Instagram's embed service is unavailable.
