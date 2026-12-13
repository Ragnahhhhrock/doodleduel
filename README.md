# Doodle Duel

Pictionary against the computer: it doodles, you guess against the clock; then you draw and it guesses.

Static site (single `index.html`). Live at https://doodleduel.me

## High scores
Global table served by `src/worker.js` at `/api/scores` (GET top N, POST name+score+per-round points), stored in D1 `doodleduel-scores`. Static files still come from `public/`.
