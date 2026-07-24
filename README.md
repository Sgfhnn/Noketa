# Noketa Landing Page

A static, dependency-free landing page for Noketa — beautiful transactional and
marketing email, one clean API.

## Structure

- `index.html` — page markup
- `styles.css` — design system and layout
- `script.js` — mobile nav, scroll reveals, code tab switching, copy-to-clipboard

No build step or package manager is required.

## Run locally

```bash
npx serve .
```

Then open the printed local URL in your browser.

## Deploy on Vercel

This is a zero-config static site, so Vercel will serve it as-is.

1. Push this repo to GitHub.
2. In the [Vercel dashboard](https://vercel.com/new), import the GitHub repo.
3. Leave the framework preset as **Other** and keep the default build settings
   (no build command, output directory is the project root).
4. Deploy. Every push to the default branch will trigger a new deployment
   automatically (CI/CD via Vercel's GitHub integration).

Alternatively, deploy from the CLI:

```bash
npm install -g vercel
vercel        # first run links/creates the project
vercel --prod # promote to production
```
