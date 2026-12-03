# westgar.net

Static site for Westgar and its divisions (El Manin Records, Sixth State Studios, Westgar Sound Company). Hosted on Cloudflare Workers, deployed from GitHub.

## Editing
- All text lives in `content.js`. The English text inside `index.html` is only a fallback.
- When a division gets its own site, set its `url` in `content.js` and the row becomes a link.
- To add Spanish (or any language): copy the `en` block in `content.js`, rename it (`es`), translate, and add the code to `languages`. The language switch appears on its own.

## Files
- `index.html`, `styles.css`, `app.js`, `content.js`: the site
- `404.html`: page shown for unknown addresses
- `images/favicon.svg`: browser tab icon
- `wrangler.jsonc`, `.assetsignore`: Cloudflare config (not published as pages)

## Going live (same path as chipistickman.com)
1. Create repo `westgar-dev/westgar-site`, push these files to `main`.
2. Cloudflare > Workers & Pages > Create > Import from GitHub > pick the repo. Project name `westgar`. Check it on the workers.dev URL.
3. Before touching nameservers: in GoDaddy DNS for westgar.net, record every entry (MX, SPF TXT, DKIM `google._domainkey`, DMARC `_dmarc`, Google verification TXT, any CNAMEs).
4. Add westgar.net to Cloudflare (free plan). Compare the imported records line by line with step 3. MX and TXT stay as they are; mail records are never proxied.
5. Remove the GoDaddy forwarding to Wix, then switch nameservers at GoDaddy to the two Cloudflare ones.
6. Once Cloudflare says Active: send and receive a test email on the westgar.net Workspace account.
7. Attach `westgar.net` as a custom domain on the Worker; add a proxied `www` record and a redirect rule www to root (301).
8. After a few days of everything working, retire the Wix site.

## Redirects
- `_redirects` sends the old westgar.net/westgarsoundcompany/ addresses to https://westgarsoundcompany.com (301). Westgar Sound Company lives in its own repo, westgar-dev/westgarsoundcompany-site.
