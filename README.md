# TOGAF 10 Study Guide (PWA)

A small, dependency-free study app for TOGAF 10 Fundamental Content. Thirteen lessons, a 42-question quiz with instant feedback, and progress tracking. It installs to your phone's home screen and works offline after the first visit.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page shell and navigation |
| `styles.css` | Mobile-first styling, light and dark mode |
| `content.js` | Lessons and quiz questions (edit these to add material) |
| `app.js` | Routing, quizzes, progress |
| `sw.js` | Service worker for offline use |
| `manifest.json` | Makes it installable as an app |
| `icon.svg` | App icon |

## Publish on GitHub Pages

1. Create a new public repository on GitHub, for example `togaf10-study`.
2. Put these files in the repository root and push them:
   ```bash
   git init
   git add .
   git commit -m "TOGAF 10 study guide PWA"
   git branch -M main
   git remote add origin https://github.com/<your-username>/togaf10-study.git
   git push -u origin main
   ```
3. In the repository, go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. After a minute or two the site is live at `https://<your-username>.github.io/togaf10-study/`.

GitHub Pages serves over HTTPS, which the service worker requires.

## Install on your phone

- **iPhone (Safari):** open the link, tap the Share button, then **Add to Home Screen**.
- **Android (Chrome):** open the link, then tap the menu and **Install app** (or **Add to Home screen**).

Lessons and quiz answers are stored in your browser, so progress is per device. Use the **Reset all progress** button on the Progress tab to start over.

## Updating the content

Edit `content.js` and push. When you change any cached file, also bump `CACHE` in `sw.js` (for example `togaf10-v2`). Otherwise phones may keep showing the old version until the cache refreshes.

## Accuracy note

The material is a study aid, not the official standard. Check exam format, question counts, time limits and pass marks on opengroup.org, and use the TOGAF 10 Standard itself as the primary source.
