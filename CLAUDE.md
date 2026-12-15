# Digimon RPG Wiki — Project Guide for Claude Code

## About the project
A free, community fan wiki with tools for **Digimon RPG** players. The player base is small
(under 100 people), so the goal is a useful, fast site that helps the community stay engaged.

This is also the owner's first portfolio project after finishing a Full Stack Engineering
certificate. **The owner must understand and be able to explain every part of the code.**

## How to work with me
- Talk to me in **Portuguese**. Write code, comments, commit messages and file names in **English**.
- Build **one feature at a time**. Before writing code, explain the plan in a few lines and wait for my OK.
- After each change, explain briefly *what* changed and *why*, so I can learn from it.
- Prefer simple, readable code over clever code. No unnecessary libraries.
- Never make architecture decisions silently — ask me first.

## Version 1 scope (build only this)
1. **Dungeon guides** — one page per dungeon, all following the same structure (see "Data model").
2. **Water Space "today"** — shows today's cave route and Sea A locations automatically.
3. **Traits (characteristics) activation calculator** — the player enters their intelligence
   and bonuses, the tool shows the activation chance.

### Out of scope for now (do NOT build)
Damage calculator, user accounts, database, item marketplace, character tracking,
automatic patch-note import, translations of official updates. These come in later versions.

## Tech stack (chosen to cost $0)
- **Vite + React** with **JavaScript** (not TypeScript for now).
- **React Router** for pages.
- Plain CSS (CSS Modules). No UI framework unless I approve it.
- **No backend and no database in v1.** All data lives in JSON/JS files in `src/data/`.
- Hosting: **Cloudflare Pages** (free plan), deployed automatically from GitHub.
- Mobile-first layout: players often check the site on their phone while playing.

## Folder structure
```
src/
  data/        # game data as JSON/JS (dungeons, water space calendar, traits)
  pages/       # one component per page/route
  components/  # reusable UI pieces
  utils/       # pure functions (date logic, calculations) — easy to test
public/
  images/      # maps and screenshots
```

## Data model

### Dungeon guide (one file per dungeon in `src/data/dungeons/`)
Fields follow the game's "Instance Dungeon" panel. Values come only from the game's
text files or from a credited community guide. Anything not found stays empty
(`''`, `null` or `[]`). Never invent values.
- `id`, `name`: dungeon names follow the **owner's list** (owner's decision), even where
  the game spells them differently (e.g. "Waterspace Solo", not "Waterspace - SOLO").
  Do not "fix" them.
- `description`
- `entryLocation`: `map`, `coordinates`, `npc`
- `entryRequirements` (minimum values to enter):
  - `eqptPoint`: the game calls it "EQPT Point" (the panel label says "Gear Score")
  - `leaderLevel`, `requiredBit`, `tamerRank` (e.g. "Robust Tamer")
  - `entrants`: `{ min, max }`
  - `entryItem`: list of `{ name, quantity }`
  - `otherConditions`: list of any other condition, in the game's wording
- Coordinates and entry items: the owner will send them later from an in-game screen.
- `tips`: list of general advice for the whole dungeon
- `finalBoss`, `middleBosses`, `hiddenBosses`: each boss is `{ name, mechanics }`
  (`mechanics` is a list)
- `rewards`: list of obtainable rewards
- `floors`: ordered list of `{ name, steps, bosses, mapImage }`. `bosses` uses the same
  shape as above; `mapImage` is an image or `null`
- `images`: `{ entry, rewards }`, lists of images for those two sections
- Every image is `{ src, alt, caption, width, height }`, a `.webp` file in
  `public/images/dungeons/<id>/`
- `credits`: guide authors and sources as `{ text, url }` (`url` may be `null`; see rule 3)
- `status`: `complete` | `in-progress`

### Water Space calendar (`src/data/waterSpace.js`)
- Repeats every year; no year component.
- 12 months × 9 day-groups each. The 9 day-groups are the same every month and together cover days 1–31.
- Each entry: `days` (days of the month), `route` (cave 1F exit, 1–4), and
  `matrix`: a 3×3 grid of Sea A location numbers (1–9).
  Rows = growth stage (Rookie, Champion, Ultimate). Columns = attribute (Vaccine, Data, Virus).
- Source: the owner's Water Space PDF. Known PDF errors to fix when entering data:
  - April, pattern 3: "Hiayaryumon" → **Hisyaryumon**, Ultimate, Vaccine.
  - April, pattern 6: "Shakomo" → **Shakomon**, Rookie, Virus.
  - January: two blocks labeled "Day 8/19"; the last one is probably pattern 9 — confirm with the owner.
- **Daily reset time:** the game day starts at **6:00 AM Pacific time** (timezone `America/Los_Angeles`),
  not at midnight. Before 6 AM Pacific, "today" is still the previous game day.
  Use the IANA timezone name, not a fixed UTC offset, so daylight saving time is handled.
  Keep the reset hour and timezone in one constant.
- The date → pattern logic goes in `src/utils/`, as a pure function, with tests.

### Waterspace vs Waterspace Solo
- These are two different dungeons with different entry requirements
  (separate files: `waterspace` and `waterspace-solo`).
- The Water Space calendar (`src/data/waterSpace.js`: cave route and Sea A grid)
  applies ONLY to Waterspace. Never show "Water Space today" on the
  Waterspace Solo page, and never reuse the calendar for it.

## Rules that must never be broken
1. **No game formulas shown explicitly anywhere on the site.** This is a condition from the game's
   Community Manager. Formulas may be *used* inside tools, but never written on a page,
   in tooltips, in help text, or in comments that ship to the browser.
   - Values and formulas that are **already public** may be shown and may run in the browser:
     anything published on the official game site or in official patch notes (for example the
     daily world buff bonuses), and well-known community knowledge such as the trait formula
     (every 20 intelligence = 1%). When showing an official value, link the official source.
   - **Any formula that is not public must run server-side** (Cloudflare Pages Functions),
     never in the browser bundle. Ask me before adding one.
2. **Do not copy code from other projects** (for example the Korean guide project on GitHub).
   We may study how others organize data, but we write our own code.
3. **Credit every guide.** Community guides (guild Discord, official Discord) can be reused
   *with credit*. Every dungeon page must show its `credits` at the end of the page.
4. **Footer disclaimer on every page:** unofficial fan project, not affiliated with the
   game's developer or publisher.
5. Do not use game images or assets unless I confirm they are approved.
6. **Keep the game's own wording.** Item names and effects come from the game's text files
   (`Language/*_US.bin`, `|`-separated text) and must be shown exactly as the game writes them.
   No abbreviations (write "Attribute Damage", never "AttrDmg") and never drop conditions
   such as "When ATK" / "When DEF".
7. **The game folder is read-only.** The game is installed at `C:\MoveInteractive\DigimonRPG`.
   Never create, edit, move or delete anything in it — only read from it.
   The site's code must never depend on that path: data extracted from the game
   goes into `src/data/`, and the site reads it only from there.

## Environment
- This computer runs **Windows PowerShell 5.1**, which breaks arguments that contain
  double quotes when passing them to programs like `git` and `gh`.
- Always write commit messages and PR descriptions to a temporary file **outside the
  project**, then use `git commit -F <file>` and `gh pr create --body-file <file>`.
  Never pass them inline with `-m` or `--body`.

## Git
- Small, focused commits with clear messages in English.
- Ask before pushing, deleting files, or changing the deploy setup.
