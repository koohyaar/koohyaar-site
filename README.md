# koohyaar.xyz — Multi-Page Artist Site & EPK

Zero-dependency static site (`/` `index.html`, `/works` `works.html`, `/live` `live.html`, `/about` `about.html`, `/contact` `contact.html`, `/epk` `epk.html`, plus `styles.css`, `script.js`, `assets/`) ready for **$0/month** hosting.

## Preview Locally
```bash
python3 -m http.server 8801 --bind 127.0.0.1 --directory .
```
Open `http://127.0.0.1:8801/`.

## Deploy Free & Move `koohyaar.xyz` Off Bandzoogle
1. **Cloudflare Pages (Recommended):** Push this folder to GitHub (or upload directly in Cloudflare Dashboard → Workers & Pages → Create → Pages) and attach `koohyaar.xyz` + `www.koohyaar.xyz`. Cloudflare automatically serves `/works`, `/live`, `/about`, `/contact`, and `/epk` as clean extensionless routes with free SSL.
2. **GitHub Pages (Alternative):** Push to GitHub → Settings → Pages → Deploy from `main` branch (`/`), and point your DNS A/CNAME records to GitHub Pages (supports `/works`, `/live`, `/about`, `/contact`, `/epk` extensionless URLs natively).
3. Cancel Bandzoogle once `https://koohyaar.xyz` serves the new site cleanly.
