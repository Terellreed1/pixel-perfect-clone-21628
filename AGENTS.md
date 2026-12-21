# Project notes

- The site is static HTML/CSS/JS in `public/` (home, work, about, clients, contact); `src/routes/index.tsx` only redirects to it. Why: the same `public/` folder is also deployed as-is to Vercel (`vercel.json`).
- Media referenced from `public/*.html` must be a plain file under `public/assets/` or an absolute external URL, never a `/__l5e/assets-v1/...` path. Why: those paths do not exist on the Vercel deployment.
- Portfolio films stream from Dropbox shared links rewritten to `dl.dropboxusercontent.com/...&raw=1`; each film has a poster in `public/assets/work/`, and gallery videos are created only on hover/tap. Why: originals are too large to host in the repo and the owner wants full quality.
- Home page videos never load on their own: the hero uses a small hosted copy (`public/assets/hero-reel.mp4`, no audio track, sound is `hero-audio.m4a`) started by script after page load, and featured films are posters that request `public/assets/films/*.mp4` only on tap. Why: phones were pulling 160MB+ of Dropbox originals while scrolling.
- Gallery tiles with a `data-web` attribute fall back to that hosted copy when the Dropbox original fails or cannot be decoded. Why: three originals are HEVC, which some browsers cannot play.
- Canonical, og/twitter image, sitemap, robots, llms.txt and JSON-LD URLs stay root-relative (no canonical tags) until a real domain is connected; never use aaronhampton.tv. Why: that domain does not resolve.
- `public/index.html` is a byte-for-byte copy of `public/Aaron_Hampton.html`; edit the latter and copy it over. Why: Vercel serves `/` from index.html.
