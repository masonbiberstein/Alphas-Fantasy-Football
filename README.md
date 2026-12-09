# Alphas Fantasy Football — League Hub

Firebase-hosted site for the league: Home, Survivor League, Current Season,
Playoff Brackets, Record Book, Player Profiles, League Rules, and a Payment
Tracker.

Runs entirely on Firebase's free **Spark** plan — Hosting, Firestore, and
Authentication only. No Cloud Functions, no billing account, no Blaze
upgrade needed.

## What's here

- `public/` — the whole site (plain HTML/CSS/JS, no build step, no npm install needed for the site itself).
- `public/js/sleeper.js` — live 2026 data client. The league moved off ESPN onto Sleeper, and Sleeper's read API is public (no key), so standings, scores, and rosters are just client-side fetches. See "Live data (Sleeper)" below.
- `public/manifest.webmanifest` + `public/sw.js` — make the site an installable, offline-capable app (add to home screen → runs full-screen like a native app). See "Mobile / install to home screen" below.
- `scripts/validate-history.mjs` — `node scripts/validate-history.mjs` proves the static Record Book history is internally consistent (all 955 games reconcile across every table). Run it after ever editing `recordBookDefaults.js`.
- `firestore.rules` — this is what actually enforces the Survivor League "hidden until Sunday noon CST" rule and locks the commissioner-only actions, since there's no server. `request.time` in these rules is Firestore's own clock, not anything a browser can fake, so the hiding is genuinely secure even though everything else is a direct client write.

## One-time setup (on your own machine)

### 1. Install the Firebase CLI and log in
```
npm install -g firebase-tools
firebase login
```

### 2. Confirm the project
Already pointed at `alphas-fantasy-football` (see `.firebaserc`).

### 3. Create a Firestore database (if you haven't already)
Firebase console → your project → Firestore Database → Create database → **Native mode**.

### 4. Web app config — already done
`public/js/firebase-init.js` already has your real config filled in.

### 5. Turn on Email/Password sign-in and create your commissioner account
Firebase console → **Authentication** → Get started → Sign-in method → enable **Email/Password**.
Then Authentication → Users → **Add user** → enter `masonbiberstein@gmail.com` and a password you'll remember. This is the only account allowed to use the Commissioner page — it's checked both in the app and in `firestore.rules`.

### 6. Deploy
```
firebase deploy
```
This deploys Hosting + Firestore rules. No Cloud Functions, no Blaze plan, nothing to pay for.

### 7. Finish setup from the site itself
Open the deployed URL, click the gold **Commissioner** button in the top-right of the header, sign in with the account from step 5, and:
1. **Team Roster** — pre-filled with this season's 24 teams/owners/divisions. Edit anything that's changed and save (once a year, at the start of a new season). Each team also has an optional **Record (W-L)** field — update it as the season goes so it shows up on the Home tab standings.
2. **Sleeper Member Mapping** — every Sleeper account that has joined either league is listed here; link each one to the real league member so their live team ties back to their Record Book history. The obvious matches (handle or team name unambiguously identifies the person) are seeded automatically — just confirm the rest as people join. You never have to enter scores by hand anymore: standings and weekly scores come straight from Sleeper (see "Live data" below).
3. **Payment Tracker** — every roster owner shows up automatically with a Paid/Not Paid toggle and a free-text Notes field. The Notes field is also editable right on the public Payment Tracker tab (not just the Commissioner page) whenever you're signed in — no need to hop over to Admin just to add a note.
4. **Playoff Brackets** (Winner's + Loser's) — nothing to do. Seeds fill in automatically the moment rivalry week goes final, and each playoff game's score fills in from Sleeper once its week is final, all the way to final places 1st-24th. This section only exists to override something (e.g. a playoff game tied on points, Sec. 10.1); anything saved here wins over the automatic value. See "Playoff auto-seeding" below.

The Survivor League needs **no setup at all** — deadlines are computed automatically from a single season-start constant (see below).

## Home tab

- A logo (top-left) and gold **Commissioner** button (top-right) that acts as the admin portal entry point.
- A live countdown to the draft (currently set for **September 9, 2026, 8:00 PM Central** — update `DRAFT_DATE`/`DRAFT_HOUR`/`DRAFT_MINUTE` in `public/js/data.js` if the date ever changes).
- **Current Season Standings** — the four division standings, pulled **live from Sleeper** (no manual entry). Below it, that week's scoreboard, also live from Sleeper. Both fill in automatically as the season plays out.
- **Past Champions** — six placeholder cards (2020–2025) styled like the league's old spreadsheet. Swap in the real winners/scores in `PAST_CHAMPIONS` in `public/js/data.js` whenever you have them handy.

## How the Survivor League hiding works

Every pick is written to two places: a public "so-and-so submitted" marker (always visible, never contains the team) and the actual pick (`teamId`/`teamName`), which Firestore's security rules refuse to let anyone read — commissioner excepted — until that week's deadline has passed. Before the deadline you only ever see who has submitted, never what they picked.

Deadlines are computed on the fly from a single constant — the Sunday of Week 1 (`SURVIVOR_SEASON_START_SUNDAY` in `public/js/data.js`, and `seasonStartSunday()` in `firestore.rules` — keep both in sync). There's no season setup step and no `weeks` collection to maintain; the full 18-week schedule and each week's Sunday-noon-Central deadline are derived automatically. The Survivor board is pre-populated with everyone on the current roster as a row, even before they've made a pick, so the grid always shows the full group.

## Live data (Sleeper)

The league runs on two Sleeper leagues for 2026 — **Alphas AFC** (`1396935942337474560`) and **Alphas NFC** (`1397279846953959424`), configured in `SLEEPER_LEAGUES` in `public/js/data.js`. Sleeper's read API is public, so the site pulls standings, weekly scores, rosters, and avatars directly from the browser — no server, no Cloud Functions, no Blaze plan. Responses are cached for 60s in the tab so flipping around doesn't refetch.

- **Current Season** and the **Home** standings/scoreboard are 100% live. There is nothing to enter by hand during the season.
- **Member mapping.** A Sleeper handle (`haroldbeany`, `PistonCog`) doesn't say who the person is, so `sleeper.js` keeps an `owner_id → real name` bridge. That's what links a live team to its historical Record Book entry and to Player Profiles. The seed lives in `SLEEPER_OWNER_MAP_SEED` (data.js); the live, editable version lives in Firestore at `publicConfig/sleeperMap` and is edited from the **Commissioner → Sleeper Member Mapping** section. `owner_id` is a stable Sleeper account id, so once a member is mapped they stay mapped across seasons.
- **History stays static, Sleeper feeds forward.** `recordBookDefaults.js` is the frozen archive of completed seasons (2019–2023). Sleeper only ever drives the *current* season. At the end of a season, that year's finished results get appended to the archive once (then it's static again) — run `node scripts/validate-history.mjs` after any such edit to confirm nothing broke.

### Rivalry Week (Week 13)

Week 13 is always rivalry week, and rivals are permanent (Rule Book Art. 8). The list lives in `RIVALRIES` in `public/js/data.js`; it was taken from the Game Log, where the Week 13 pairings are identical every season from 2021 to 2024. `node scripts/validate-rivalries.mjs` checks it against that history and the current roster.

Rivals can be in different conferences (in 2026: Alex Burtin vs Grant Earwood, Mason Biberstein vs Chris Bernosky, Gavin Rudoll vs Michael Riedl, Jordan Cook vs Mike McGrath), and Sleeper can't schedule a game across two leagues. So the site handles it:

- **Scoreboard.** In Week 13 the Home scoreboard shows the 12 rivalry games, not Sleeper's schedule. Each side is scored on that team's own Week 13 points in its own league. The Current Season page always lists the pairings, with scores once Week 13 starts.
- **Standings.** Once Sleeper has counted Week 13 in the records, the site removes the placeholder Week 13 game Sleeper scheduled for each team and counts the rivalry result instead (W-L and points against). If Sleeper already paired two rivals in the same league, nothing changes.
- **Moving forward.** Nothing to do each year. If a member is replaced, put the new member's name in their seat in `RIVALRIES` (they inherit the rival, Sec. 16.2) and rerun the validator. When appending a finished season to `recordBookDefaults.js`, log the Week 13 rivalry games, not Sleeper's placeholder games.

### New seasons (Sleeper renewals)

Nothing to edit. When the commissioner renews the AFC and NFC leagues on Sleeper, each renewed league gets a new id that points back to last season's (`previous_league_id`). `getLeagues()` in `sleeper.js` starts from the 2026 leagues in `SLEEPER_LEAGUES` and follows those links forward, so standings, scoreboards, rivalry week and the brackets all switch to the new season by themselves. Per-roster name fixes (`SLEEPER_ROSTER_OWNER_OVERRIDE`) stay keyed to the 2026 league ids and carry over, since Sleeper keeps roster numbers on renewal. Saved brackets are stamped with their season, so last year's seeds never show up in the new year.

### Playoff auto-seeding

`public/js/regularSeason.js` rebuilds the regular season game by game from Sleeper (with rivalry week re-paired by `RIVALRIES`, same rule as above), because seeding needs more than W-L:

- **Seeds** (Art. 9): division winners get the two byes, then the four best remaining records; the Loser's bracket ignores divisions and seeds the remaining six by record, with the top two getting byes (Sec. 9.3, revised 2026-12-09). Ties use Art. 10.2: record, head-to-head among the tied teams, points scored, rivalry win, division wins (the week-12 crossover and rivalry games count as division games, Sec. 7.3/8.3). The standings on Home and Current Season use the same order, and the Playoff Brackets tab shows a "How the Seeds Were Set" table naming the tiebreaker behind each close call.
- **Timing**: seeds appear the moment rivalry week (Sleeper `playoff_week_start - 1`) is final.
- **Scores** (`public/js/autoBracket.js`): once a playoff week is final, every bracket game with both teams known gets each side's Sleeper score for that week, which reveals the next round, and so on to places 1st-24th. Anything the commissioner saves on the Commissioner page overrides the automatic value.

The Survivor League is the one thing still recorded by hand: the commissioner marks each week's win/loss/tie from the Commissioner page once games are final (a loss eliminates that person). Survivor picks real NFL team winners, which isn't in Sleeper's fantasy data, so it stays manual by design.

## Mobile / install to home screen

The site is a PWA: on a phone, open it in the browser, tap Share → **Add to Home Screen**, and it launches full-screen with its own icon (the garnet PKA crest), no browser chrome. On mobile the top row of tabs is replaced by an **app-style bottom tab bar** (Home / Standings / Survivor / Records / More), and the overflow pages live behind **More** in a slide-up sheet. The service worker (`sw.js`) caches the app shell so it opens instantly and the static pages (Record Book, Rules, history) still work with no signal. Live Sleeper/Firebase data is always fetched fresh, never cached. Bump `CACHE_VERSION` in `sw.js` when you change shell assets so returning users get the update.

## Notes / things worth knowing

- **Nothing links out to the old Database spreadsheet anymore.** Survivor League, Current Season, Playoff Brackets, Record Book, Player Profiles, League Rules, and Payment Tracker all live natively on the site now, backed by Firestore (or, for Rules and the Record Book, data baked directly into the site).
- **Survivor League** picks real NFL teams (not fantasy teams) — the pick form is just "what's your name" + a dropdown of all 32 NFL teams. Results are shown as a weekly grid (rows = people, columns = weeks) matching the look of the old spreadsheet: a live pick is yellow, a loss/DNP is red. Above the pick form, a row of bubbles shows every past season's Survivor champion at a glance.
- **Current Season** shows all four divisions with **live Sleeper standings** — rank, avatar, member name (or their Sleeper team name until they're mapped), record, and points for. Unclaimed rosters show greyed-out as "Open roster" until someone drafts in.
- **Playoff Brackets** (Winner's + Loser's) are fully automatic: seeds come from the final standings, scores come from Sleeper, and the 20-game bracket (every round, every matchup, final standings 1st through 24th) resolves on its own. Playoffs are weeks 14-17; round-1 losers sit out week 15, matching every season 2021-2024.
- **Record Book** has all 9 categories (Weekly Averages, All-Time Stats, End of Year Standings, Team Inquiry, Head to Head Inquiry, Regular Season Records, Playoff Record Book, H2H Matrix, Draft Spot Stats), displayed as a clean read-only accordion (no admin edit controls anywhere — see `public/js/recordBookDefaults.js` if the data itself ever needs correcting). **2019–2023 is populated** from the league's real Game Log (955 games), plus hand-confirmed championship counts through 2025 — see the note below for exactly what's in there and what isn't. All-Time Stats is a sortable table (click any column header — Wins, Losses, Points For, etc. — to re-sort). Regular Season Records and Playoff Record Book each show the top 10 all-time for every record type, not just the single record holder. Team Inquiry has a name search box. Head to Head Inquiry looks up any two owners and shows their full game-by-game history (score, year, week) in addition to the aggregate record; H2H Matrix shows every owner's record against every other owner at a glance. A trophy emoji appears next to any owner's name in the Record Book (and on Player Profiles) for each championship they've won.
- **Player Profiles** is a new tab — one card per league member (avatar, name, trophy emoji if they've won a title). Expand a card to see their career record, points for/against, championships, and a full season-by-season log (record, points, finish) going back to 2019.
- **League Rules** has the full constitution (Articles 1-24 plus the change log) transcribed from the source deck, with a table-of-contents down the left side. The one thing not reproduced cell-for-cell is the detailed week-by-week regular season matchup grid (Figure 7.1.1) — everything else, including all the settings tables, is native text/tables on the page. The playoff bracket chart in Article 9 just links to the live Playoff Brackets tab, since that's the real source of truth now.
- The **Payment Tracker** lists every roster owner automatically with $55 dues, a Paid/Not Paid status pill, and a free-text Notes field. When you're signed in as commissioner, that Notes field becomes editable right there on the public tab (it autosaves) — no trip to the Commissioner page needed just to jot down a note.
- The Survivor "no repeat team" and "must not be eliminated" rules are enforced by the pick form itself (filtered dropdown, blocked submission) rather than by the database — there's no server left to make that airtight against someone deliberately messing with browser dev tools. For a friend league this is a reasonable trade-off; the commissioner can always manually fix a pick via the Record a Survivor Result section if something looks off.

## Record Book historical data (2019–2023) — where it came from, and what's missing

`public/js/recordBookDefaults.js` holds the built-in historical data — computed directly from the real "Game Log" CSV export (955 games, 2019-2023) rather than typed in by hand, so wins/losses/points/margins/head-to-head are exact. A few things worth knowing:

- **End of Year Standings / Team Inquiry finish**: 2019, 2020, and 2022 came straight from the sheet's own explicit finish markers. 2021 was derived from that year's placement-bracket seeding (the winner of each final-week placement game earns the better rank) — a very standard bracket convention, cross-checked against the years with explicit markers to confirm it holds. **2023 couldn't be recovered** — that year's sheet didn't record finish or seeding data for the final week, so its Record Book row is left as a `TBD` placeholder for you to fill in.
- **Team names** aren't in the Game Log (only owner names), so the Team Inquiry "Team Name" column is blank for all historical rows — fill in per-year team names if you want them.
- **Draft Spot Stats** isn't in the Game Log at all (no draft position data), so that category is still empty.
- **Regular Season Records / Playoff Record Book** are computed fresh from raw scores (highest/lowest score, biggest blowout, closest game, highest/lowest combined score, fewest points in a win, most points in a loss) rather than copying the spreadsheet's own precomputed rank columns, since those were inconsistent between years and risked propagating errors. Each of the 8 record types shows the **top 10 all-time**, not just the single record holder.
- **Head-to-head game logs**: every individual matchup between every pair of owners (score, year, week, regular season vs. playoffs) is baked in as `headToHeadGames`, which is what powers the Head to Head Inquiry's game-by-game results.
- **Championships**: `allTimeStats` counts are hand-confirmed as of August 2026 (Michael Coghlin, Alex Burtin, and Ross Wicklund at 1 each from the Game Log; Mason Biberstein at 2 and Chance Lucas at 1, filling in titles the raw 2019-2023 Game Log alone couldn't show). The exact year of each of those additional wins isn't recorded — only the total — so End of Year Standings and Past Champions still show 2023-2025 as `TBD` until you have the specific year/score details to fill in.
- The Home tab's **Past Champions** cards for 2020-2022 are now the real results too (2023-2025 are still `TBD` for the same reason as above).

If you're able to export the 2023-2025 tabs from the spreadsheet (or just know the scores), send them over and I'll fill in those last gaps.
