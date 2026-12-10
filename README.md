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
  The careers form needs PHP, so it only sends email on Hostinger.

## Contact form → Google Sheet

Enquiries from `/contact` are saved to a Google Sheet and emailed to
intagrit.info@gmail.com by a Google Apps Script, so the contact form works on any
host, GitHub Pages included.

1. Follow the setup steps at the top of `google-apps-script/contact-form.gs`.
2. Paste the deployed web app URL (ends in `/exec`) into `CONTACT_FORM_URL` in
   `src/lib/contact.ts`, then rebuild and deploy.

Until `CONTACT_FORM_URL` is set, the contact form falls back to
`public/api/contact.php` (Hostinger only). To change who gets the email, edit
`NOTIFY_EMAIL` in the script and publish a new version of the deployment.

## Blog articles from Google Docs

Docs placed in one Google Drive folder appear on `/blog` as articles, and on a
live Next.js server they update within a minute with no rebuild. Set
`BLOG_FEED_URL` (and `BLOG_FEED_TOKEN`) on the hosting; see
`google-apps-script/BLOG-SETUP.md`. Without them the Blog shows only the
project stories.
