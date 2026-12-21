# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [Unreleased]

### Changed

- The way back to breren.com, top left, shows the mark a little bigger (34 px) and the name as BREREN in capitals, as on every Breren site now.

### Added

- Highlight figures on the same life path who share the exact same birth day and month: a "Same day" badge on each matching card (with a tooltip naming who else shares it), computed across a number's full figures list so matches are found even when the two people land on different pagination pages; localized across all 25 languages
- Name lookup on the calculator page: search any of the 453 notable figures and see their full life path reading (number, meaning, details, figures panel) exactly as if the dial had been read for their birth date, with autocomplete and full localization across all 25 languages; presented as a "By Date" / "By Name" tab pair sharing one card and one submit button, rather than a separate block below the date form
- GitLab Pages and Codeberg Pages as backup hosts alongside GitHub Pages, each publishing `src/` on push to `main`
- `?lang=` query param support (mirroring the existing `?theme=` one) so the breren.com portal tile can hand off the visitor's current language on the way in; both params are stripped from the URL once applied, and both are now carried on the topbar's outbound link back to `breren.com`
- Clickable dial that links straight to the full Numbers Guide, with a caption link
- Date of birth is saved locally and restored on return visits, with a one-click Clear button
- Multi-language support: 25 languages (English + 24 translations) with a language picker, browser-language detection, and RTL support for Arabic/Urdu/Persian
- Custom domain support via `src/CNAME` for `life-path.breren.com`
- Light/dark theme toggle, persisted per visitor and carried across the `breren.com` link via a `?theme=` query param
- breren logo in the topbar linking back to `breren.com`, theme-aware and matching the site's brass/parchment palette

### Changed

- Massively expanded the "notable figures" lists for every life path number with historical figures alongside the existing names (15–64 figures per number, up from a fixed 8, 452 total after removing a duplicate), so each spans multiple eras instead of skewing toward recent celebrities/politicians; also corrected several numerology mismatches surfaced along the way (e.g. Louis Armstrong was under path 1 instead of his actual 5, Mother Teresa under 33 instead of her actual 9)
- The figures panel is now paginated 8 at a time with prev/next controls, instead of loading every figure's Wikipedia card at once
- Replaced the pagination prev/next buttons' text-glyph chevrons with crisp inline SVG icons, and fixed a global `button` margin-top rule that was pushing them 20px below the page-count label instead of centering with it

### Fixed

- "Rembrandt" and "Rembrandt van Rijn" were the same person listed twice under life path 8; removed the duplicate
