# Intagrit_website

Website for IntaGrit Technology, built with Next.js and exported as a static site.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploy

- **GitHub Pages:** every push to `main` builds and publishes the site to
  https://gjagadish123.github.io/Intagrit_website/ (see `.github/workflows/deploy.yml`).
- **Hostinger:** run `npm run build:static` and upload the contents of `out/`.
  The contact and careers forms need PHP, so they only send email on Hostinger.
