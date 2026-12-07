# SLSupply: Lip Gloss website

Static site (HTML, CSS, JS). No build step.

## Put it online with GitHub Pages
1. Create a new repository on GitHub (e.g. `slsupply`).
2. Upload **the contents** of this folder (index.html, css, js, assets, .nojekyll) to the repository root.
3. Go to **Settings > Pages**, set Source to *Deploy from a branch*, branch `main`, folder `/ (root)`, then Save.
4. After a minute the site is live at `https://<your-username>.github.io/slsupply/`.

## Set the WhatsApp number
Edit `js/config.js`: `const WA_NUMBER="9665XXXXXXXX";` (digits only, with country code).

## Structure
```
index.html
css/style.css
js/config.js     <- WhatsApp number
js/app.js        <- cart, offers, payments, language, countdown
assets/images/   <- enhanced product photos + payment QR
```
