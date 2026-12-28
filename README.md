# Notely — Notion-like website

A single-file, Notion-style workspace website: block editor with slash commands,
nested pages, databases (table + board views), a calendar table on the
Personal Home homepage (or insert one anywhere with `/calendar`) with an
editable schedule — database due dates plus your own events, edited in place —
search, sharing/comments UI, templates, and dark mode. No build step and no
dependencies — just `index.html`.

**Settings tab:** open **Settings** in the sidebar to upload a **profile
picture** (it replaces the home icon at the top of the homepage) and a
**banner image** (shown across the top of the homepage instead of the gold &
blue gradient). The calendar sits at the top of the homepage dashboard, and
every tab starts empty — calendar, Tasks, Health & Fitness, Family &
Lifestyle and Ibadah have no items yet; add your own in each tab. Below the homepage dashboard are all the templates (Blank page, To-do
list, Meeting notes, Journal, Table database, Project board) — tap one to
create a new page from it. The To-do list template creates a proper
checklist page: add tasks (Enter), tap to edit, tick them off, delete
items, clear completed, with a progress count/bar — grouped under Today /
Later this week. Pages created from templates get proper titles (e.g.
"To do list") and are placed in the Personal Home submenu. To use the same
workspace on another device, export it in Settings on one device and
Import the file on the other. For automatic sync, Settings also offers an
optional GitHub Gist sync: paste a classic GitHub token with only the
`gist` scope (stored only in that browser), enable Automatic sync, and
changes copy between devices via a private gist (newest change wins;
on other devices paste the same token + the Gist ID).

> Note: this is a front-end demo site. Each visitor's edits save in **their own
> browser** (localStorage). There is no server/database, so data does not sync
> between devices or users.

## Option A — Publish via the GitHub website (easiest, nothing to install)

1. Download `notely-website.zip` (next to this folder) and unzip it.
   You'll see `index.html`, `README.md`, and `.nojekyll`.
2. Go to [github.com](https://github.com) and sign in. Click **+ → New repository**.
3. Name the repo, e.g. `notely` — make sure **Public** is selected — then **Create repository**.
   (Tip: naming it `<your-username>.github.io` puts the site at `https://<your-username>.github.io/`.)
4. On the new repo page, click **Add file → Upload files**, then drag in `index.html`
   (and `.nojekyll` / this README if you like). Click **Commit changes**.
5. Open the repo's **Settings → Pages**.
   Under *Build and deployment*, set **Source: Deploy from a branch**,
   **Branch: `main` / `(root)`**, then **Save**.
6. Wait 1–2 minutes, then visit your site:
   **`https://<your-username>.github.io/<repo-name>/`**

Done — your Notely site is live. 🎉
(A green banner appears in Settings → Pages once the first deploy succeeds.
Hard-refresh with `Ctrl+Shift+R` if you still see a 404.)

## Option B — Push with Git (command line)

```bash
cd notely-website
git init -b main
git add .
git commit -m "Add Notely website"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

Then enable **Settings → Pages** (Deploy from a branch → `main` / `(root)`) as in step 5 above.

## Run locally

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Install as an app on Apple devices (PWA)

The site is a Progressive Web App (`manifest.webmanifest` + `sw.js` service
worker), so it installs on Apple devices with no App Store step:

- **iPhone/iPad:** open the live site in Safari → Share → **Add to Home
  Screen**. It launches full-screen from its own icon and works offline after
  the first load (service worker caches the app shell; page loads stay
  network-first so updates are never masked).
- **Mac:** open the site in Safari → **File → Add to Dock**.
- **Android/Chrome:** browser menu → **Install app**.

Notes: the installed iOS app keeps its own on-device storage, separate from
Safari, so it starts from the seeded workspace; data you add in the app stays
in the app. A fully native App Store app would additionally need macOS +
Xcode and an Apple Developer account — optionally, on a Mac you can wrap this
same site with Capacitor (`npm i @capacitor/core @capacitor/cli`, `npx cap
init`, `npx cap add ios`, then open `ios/` in Xcode to sign and build).
