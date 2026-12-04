# Work archive data verification

Review scope: current local archive data and its source references.

## Sources and method

- [ESOA artist record](https://www.esoa.eg/artists/person.aspx?id=24456&type=2) is the requested primary aggregate reference. Its reported total could not be reconciled item-by-item with the detailed ElCinema listing.
- [ElCinema filmography](https://elcinema.com/person/2110221/filmography) is the itemized reference used to identify acting credits, years, and listed roles.
- Each table entry links to its individual ElCinema work page. Additional synopsis, genre, date, director, writer, episode-count, platform, and partial cast fields in `data.js` were populated from those work pages where available; they have not all been independently corroborated against a second source.
- The site intentionally separates completed acting works, an announced future project, a guest appearance on a program, and a legacy credit needing confirmation.

## Completed acting works

| Arabic title | Year | Type | Listed character | Reference |
| --- | ---: | --- | --- | --- |
| كان ياما كان | 2026 | Series | نورا | [ElCinema](https://elcinema.com/work/2096531/) |
| رأس الأفعى | 2026 | Series | سلمى | [ElCinema](https://elcinema.com/work/2097156/) |
| ميد تيرم | 2025 | Series | نعومي | [ElCinema](https://elcinema.com/work/2096106/) |
| ابن النادي | 2025 | Series | شيرين | [ElCinema](https://elcinema.com/work/2093988/) |
| عهد أنيس | 2025 | Series | دنيا | [ElCinema](https://elcinema.com/work/2091509/) |
| في لحظة | 2025 | Series | أروى دياب | [ElCinema](https://elcinema.com/work/2091822/) |
| ولاد الشمس | 2025 | Series | سعاد | [ElCinema](https://elcinema.com/work/2091797/) |
| إقامة جبرية | 2025 | Series | كنزي | [ElCinema](https://elcinema.com/work/2082928/) |
| باسورد | 2024 | Series | فريدة | [ElCinema](https://elcinema.com/work/2083820/) |
| دواعي السفر | 2024 | Series | شيرين | [ElCinema](https://elcinema.com/work/2083504/) |
| أعلى نسبة مشاهدة | 2024 | Series | سحر | [ElCinema](https://elcinema.com/work/2083749/) |
| ريڤو ج2 | 2023 | Series | هالة هاشم | [ElCinema](https://elcinema.com/work/2079414/) |
| مذكرات زوج | 2023 | Series | سلمى | [ElCinema](https://elcinema.com/work/2077523/) |
| الأصلي | 2023 | Series | شيرين صالح القط | [ElCinema](https://elcinema.com/work/2076940/) |
| منعطف خطر | 2022 | Series | جيكا | [ElCinema](https://elcinema.com/work/2074509/) |
| راجعين يا هوى | 2022 | Series | داليا | [ElCinema](https://elcinema.com/work/2072537/) |
| إلا أنا ج2 | 2021 | Series | هدير (حكاية بدون ضمان) | [ElCinema](https://elcinema.com/work/2070578/) |
| ملحمة موسى | 2021 | Series | ماري | [ElCinema](https://elcinema.com/work/2064841/) |
| نجيب زاهي زركش | 2021 | Series | نهى | [ElCinema](https://elcinema.com/work/2066139/) |
| خلي بالك من زيزي | 2021 | Series | ياسمين | [ElCinema](https://elcinema.com/work/2067890/) |
| نمرة اتنين | 2020 | Series | غير مذكور | [ElCinema](https://elcinema.com/work/2061070/) |
| لمس أكتاف | 2019 | Series | راندا | [ElCinema](https://elcinema.com/work/2054313/) |
| أبو البنات | 2016 | Series | جلا | [ElCinema](https://elcinema.com/work/2040954/) |

## Additional local film credits (not counted as verified works)

| Arabic title | Type | Year / character | Local poster | Status |
| --- | --- | --- | --- | --- |
| شرف | Film | Unconfirmed / unconfirmed | `assets/فيلم شرف.jpg` | User-requested; the reviewed person filmography does not establish this film credit. ElCinema's [same-title result](https://elcinema.com/work/2074666/) is a 2022 series, not the film shown by the local poster. |
| جبل البنات | Film | Unconfirmed / unconfirmed | `assets/جبل البنات.jpg` | User-requested; no independent matching entry was found in the reviewed sources. |

## Scope decisions and unresolved differences

- The archive contains 23 completed acting records. The ElCinema filmography also lists the announced 2027 project *أحلام سلطان المنسي*; it remains in `announcedProjects` and is not included in the completed-work list.
- *صاحبة السعادة* is a separate 2014 program/guest appearance, not an acting film or series. Its year is the program's listed year, not a confirmed date of Jala's appearance.
- *شرف* and *جبل البنات* are preserved in `unverifiedCredits` and displayed with warnings, but are not counted among the 23 completed records. Their years and character names remain unknown and are not inferred.
- ESOA reports an aggregate count that cannot currently be matched to the itemized ElCinema categories. No unidentified titles were added to force a match.
- ElCinema does not list a character name for *نمرة اتنين* in the reviewed entry. `characterDescription` remains blank for all titles because a source specifically describing each role has not been documented.

## Field coverage and caveats

For the 23 completed records: synopsis, director, writer, and a partial cast list are present for 23; genre and platform for 21; release date for 22; and episode count for 20. Production-company data is unavailable for all 23. The cast arrays are explicitly marked incomplete. These counts describe the current `data.js` values, not independent verification.

Only the *Midterm* trailer is marked verified: [MBC Shahid trailer](https://www.youtube.com/watch?v=DUPjmuK4FBY). All other trailer objects remain empty and unverified. See [the media manifest](./WORKS_MEDIA_MANIFEST.md) for poster/still provenance and [the QA report](./WORKS_SEARCH_QA.md) for coverage checks.
