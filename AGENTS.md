# Project notes

- The site is static HTML/CSS/JS in `public/` (home, work, about, clients, contact); `src/routes/index.tsx` only redirects to it. Why: the same `public/` folder is also deployed as-is to Vercel (`vercel.json`).
- Media referenced from `public/*.html` must be a plain file under `public/assets/` or an absolute external URL, never a `/__l5e/assets-v1/...` path. Why: those paths do not exist on the Vercel deployment.
- Portfolio films stream from Dropbox shared links rewritten to `dl.dropboxusercontent.com/...&raw=1`; each film has a poster in `public/assets/work/`, and gallery videos are created only on hover/tap. Why: originals are too large to host in the repo and the owner wants full quality.
