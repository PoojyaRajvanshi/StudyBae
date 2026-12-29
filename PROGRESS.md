# Study Bae — Current Progress (2026-12-29)

## Done
- Project assembled from supplied files; `npm run build` passed before and after changes (chunk >500 kB warning).
- Lesson page: official CS50 links and a "Lecture watched" toggle (`src/OfficialResources.jsx`, `src/data/courses.js`, `src/data/watched.js`, key `studybae.watched.v1`).
- Explicit topic→week map (CS50W differs from topic index). Existing `sb-*` keys unchanged.

## Not tested
- Browser/UI behaviour, routes, console.

## Open
- CS50W/AI: only week pages linked; video, notes, assignments unverified.
- `App.jsx` parses localStorage without try/catch: corrupt data can crash startup.
- Mastery is still a single button; course % on the dashboard comes from seed data.
- README describes some mock features; no git repo supplied.

## Next
1. Click-test a lesson page; toggle watched and reload.
2. Safe localStorage parsing.
3. Require practice + explanation before mastery; derive course % from real progress.
