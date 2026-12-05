# System Design Lab

Free, interactive system design practice: 65 lessons, from a URL shortener to ChatGPT, RAG and AI agents.

## How a lesson works

Every lesson walks through five steps: **Clarify**, **Estimate**, **Design**, **Deep dive** and **Wrap up**.
You think first and write your own answer, then reveal the model answer while an architecture diagram builds up layer by layer.
Each lesson ends with a quiz, an interviewer follow-up, a pro tip and three "Go deeper" links.

- 19 Easy, 26 Medium and 20 Hard lessons, listed easiest first
- An "In plain words" explanation for every lesson
- Levels and XP (Easy +10, Medium +20, Hard +30), day streaks and a beginner path
- 16 fundamentals cards, a back-of-envelope calculator and a reading list

## Privacy

No sign-up, no database, no tracking. Notes and progress are saved only in the visitor's browser (localStorage).
The only network request is for the Geist font from Google Fonts.

## Project structure

```
index.html            page shell: nav, footer, loads everything below
favicon.svg
css/
  base.css            colour tokens, reset, glass surface
  nav.css  buttons.css  home.css  cards.css
  lesson.css  quiz.css  diagram.css  pages.css
data/
  lessons/*.js        lessons by category, plus easy-starters.js
  plain-words.js      the "In plain words" line for each lesson
  fundamentals.js  sources.js  resources.js
js/
  core.js             constants, progress storage, levels and XP
  diagram.js  home.js  lesson.js  resources.js  pages.js  calculator.js
  main.js             hash routing and event handling (loads last)
```

No build step and no dependencies: plain HTML, CSS and JavaScript.

## Run locally

```
python -m http.server 8000
```

Then open http://localhost:8000.

## Deploy on Vercel

Import this repository in Vercel, choose the **Other** framework preset, and leave the build command and output directory empty. Vercel serves the files as they are.

## Adding a lesson

Add an object to one of the files in `data/lessons/` with the same fields as the others (`id`, `t`, `c`, `d`, `real`, `s`, `fr`, `nfr`, `est`, `comps`, `design`, `deep`, `trade`, `quiz`, `tip`, `fu`), and give it an `eli` line or an entry in `data/plain-words.js`.

## Notes

Architectures are simplified public patterns, not the internal designs of the products named. Numbers in the estimate steps are practice assumptions.

Free forever. If it helped you, there's a Buy me a coffee link on the site.
