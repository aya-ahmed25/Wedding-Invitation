# Wedding Invitation Website

Pure HTML / CSS / JavaScript. No build step, no frameworks.

## Files
- `index.html` : page structure
- `style.css`  : design
- `script.js`  : **edit the CONFIG block at the top** (names, date, venue, maps link, music, photos, messages)
- `assets/`    : envelope, pendant, hero background, venue photo, gallery photos (`assets/gallery/1-7.jpg`)
- `audio/music.mp3` : background music (starts after the envelope opens)

## Run locally
Double-click `index.html`, or use the VS Code "Live Server" extension.

## Publish on GitHub Pages
1. Create a new public repository and upload everything in this folder (keep the folder structure).
2. Settings > Pages > Source: "Deploy from a branch" > `main` / `(root)` > Save.
3. After a minute the site is live at `https://USERNAME.github.io/REPO-NAME/`.

## New client checklist
1. Edit `CONFIG` in `script.js` (names, date/time, venue, maps link, messages, hall photo path).
2. Replace the photos in `assets/gallery/` and update the list in `CONFIG.gallery` (keep `w` and `h` = image size in pixels).
3. Replace `audio/music.mp3` (use music you have a licence for) and set `musicStart` if needed.
4. Update the `<title>` and `description` meta tags in `index.html`.
5. Optional: for a link preview when sharing, add inside `<head>`:
   `<meta property="og:image" content="https://USERNAME.github.io/REPO-NAME/assets/backdrop.jpg">`
