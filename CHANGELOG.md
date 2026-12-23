<!--
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/12/22 09:57:37.285971
+ Revised: 	2026/12/23 23:20:47.985612
-->

# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [Unreleased]

### Fixed

- Fixed site deploys that failed when GitHub hadn't listed the uploaded files yet: the Pages workflow now tries again after 10 and 60 seconds, and its actions moved off the deprecated Node.js 20

### Removed

- Removed the Codeberg copy of the site and its workflow; the code is on GitHub and GitLab
- Removed the GitLab Pages copy of the site; GitHub Pages publishes it

## [1.0.0] - 2026-12-22

### Added

- A site icon (the Life Path dial, the same one as on the breren.com portal) and a search description on both pages
- The guide's number filter and the calculator's By Date / By Name tab are remembered between visits, like the theme, language and birth date already were
- Highlight figures on the same life path who share the exact same birth day and month: a "Same day" badge on each matching card (with a tooltip naming who else shares it), computed across a number's full figures list so matches are found even when the two people land on different pagination pages; localized across all 25 languages
- Name lookup on the calculator page: search any of the 452 notable figures and see their full life path reading (number, meaning, details, figures panel) exactly as if the dial had been read for their birth date, with autocomplete and full localization across all 25 languages; presented as a "By Date" / "By Name" tab pair sharing one card and one submit button, rather than a separate block below the date form
- GitLab Pages and Codeberg Pages as backup hosts alongside GitHub Pages, each publishing `src/` on push to `main`
- `?lang=` query param support (mirroring the existing `?theme=` one) so the breren.com portal tile can hand off the visitor's current language on the way in; both params are stripped from the URL once applied, and both are now carried on the topbar's outbound link back to `breren.com`
- Clickable dial that links straight to the full Numbers Guide, with a caption link
- Date of birth is saved locally and restored on return visits, with a one-click Clear button
- Multi-language support: 25 languages (English + 24 translations) with a language picker, browser-language detection, and RTL support for Arabic/Urdu/Persian
- Custom domain support via `src/CNAME` for `life-path.breren.com`
- Light/dark theme toggle, persisted per visitor and carried across the `breren.com` link via a `?theme=` query param
- breren logo in the topbar linking back to `breren.com`, theme-aware and matching the site's brass/parchment palette

### Changed

- The way back to breren.com, top left, shows the mark a little bigger (34 px) and the name as BREREN in capitals, as on every Breren site now.
- On a first visit the theme follows the system's light or dark setting, as breren.com does, instead of always starting dark; a saved choice or a `?theme=` hand-off still wins, and the page follows a system switch until a theme is picked
- Massively expanded the "notable figures" lists for every life path number with historical figures alongside the existing names (15–64 figures per number, up from a fixed 8, 452 total after removing a duplicate), so each spans multiple eras instead of skewing toward recent celebrities/politicians; also corrected several numerology mismatches surfaced along the way (e.g. Louis Armstrong was under path 1 instead of his actual 5, Mother Teresa under 33 instead of her actual 9)
- The figures panel is now paginated 8 at a time with prev/next controls, instead of loading every figure's Wikipedia card at once
- Replaced the pagination prev/next buttons' text-glyph chevrons with crisp inline SVG icons, and fixed a global `button` margin-top rule that was pushing them 20px below the page-count label instead of centering with it

### Fixed

- Arabic, Persian and Urdu: the language menu no longer runs off the left edge on phones (it pushed the page sideways); the meaning's accent bar, the working's rule, the strengths/challenges markers and the "Same day" badge sit on the reading side; labels lose the letter-spacing and typewriter fallback that pulled the letters apart; the pager's arrows point the right way; the sums in the working read left to right; and "Set Your Date" points back instead of forward
- Text that stayed in English in every language: the page titles, the calendar's labels, the pager's buttons, the step names in the working (which now also follow a language switch after a reading), and the theme button's label, which never followed a language change
- The "Same day" tooltip writes the date the way each language does ("14 juillet", "7月14日") instead of always month-then-day
- A `?lang=` hand-off such as `constructor` (a built-in property name, not a language) was saved as the language and broke the language picker on every later visit; only listed languages are accepted now
- The page no longer goes blank when the browser blocks site storage; it just doesn't remember settings, and says so once on the console
- Wikipedia lookups for the figures give up after 8 seconds instead of waiting forever, report a failure on the console instead of hiding it, and are tried again the next time instead of staying blank for the whole visit
- Screen readers: each birth-date box is named Year, Month or Day (they all read "Date of birth"), the lookup's "not found" message is announced, the panels' toggles say whether they are open, the guide's number chips say whether they are on, the selected calendar day uses a valid state, and Escape in the calendar returns focus to its button
- The Breren name under the top-left mark now lights up on keyboard focus as it does on hover
- "Rembrandt" and "Rembrandt van Rijn" were the same person listed twice under life path 8; removed the duplicate
