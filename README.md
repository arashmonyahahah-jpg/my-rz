# Arash Heidari – IT Portfolio

Static site: `index.html`, `style.css`, `script.js`, `assets/`. No build step. Open `index.html` locally to preview.
Persian (RTL) is the default; the EN/فا button switches language. Fonts are system fonts (nothing external to load).

## Pending items (Stage 1 placeholders)
Edit the `CONFIG` block at the top of `script.js`:
- `github`, `linkedin`: buttons and contact rows appear once filled in.
- `siteUrl`: final GitHub Pages URL.
- `cvFile`: path to the final CV (e.g. `assets/arash-heidari-cv.pdf`); the Download CV button appears once set.
- `qrImage`: path to the real QR image; it replaces the empty dashed QR area.

## Deploy on GitHub Pages
1. On github.com click **New repository**, name it (e.g. `portfolio`), keep it Public, create it.
2. Click **Add file → Upload files**, drag in everything from this folder (keep the `assets` folder), then **Commit changes**.
3. Go to **Settings → Pages**. Under Source choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
4. After a minute the URL appears there: `https://<username>.github.io/<repo>/`.
5. Test: open the URL on phone and desktop, switch language, click email/phone/GitHub links.

## QR code and CV
1. Generate a QR code from the exact public URL with a reputable generator (high error correction, PNG or SVG, at least 1000 px).
2. Scan it with a phone to confirm it opens the live site.
3. Save it as `assets/cv-qr.png`, set `qrImage` and `siteUrl` in `script.js`.
4. Place it in the reserved CV area with a quiet margin of at least 4 modules, then export the CV as image and PDF and set `cvFile`.
