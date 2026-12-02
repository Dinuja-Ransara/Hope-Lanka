# Hope Lanka

Trilingual (English / සිංහල / தமிழ்) platform connecting donors with verified village needs.
React + Express + SQLite. Families' personal details are stored privately and never sent to the public site.

## Run it (needs Node.js 20+)
```bash
npm install
npm run setup     # asks for super admin Gmail + password, creates .env and your SECRET admin URL
npm run build
npm start
```
Public site: http://localhost:3000. Setup prints your secret admin URL, e.g. `http://localhost:3000/hl-xxxxxxxxxxxx`.
`/admin` does not exist (404). Keep the secret URL private; only people with an admin login get past sign-in.

## How it works
- **Admins** add a case (write in any language, press *Auto-translate*, review each language tab, Publish). Private family details stay in the database only.
- **Donors** pick a language, sign in with name + phone, press *Step Forward to Help* and instantly get a personalised thank-you card (their name + the help pledged), downloadable as PNG in English/සිංහල/தமிழ்.
- **Admins get an alert** (bell + badge, optional email), contact the donor, verify, then mark delivered or reject (story returns to the website).
- **Super admin** creates/disables admins (Gmail + password), resets passwords, removes demo data.

## Before going live
1. Panel → Settings → *Remove demo cases*.
2. Host with HTTPS (Render, Railway, a VPS). Set `COOKIE_SECURE=true` (and `TRUST_PROXY=1` behind a proxy).
3. Keep `data/hopelanka.db` on a persistent disk and back it up. Never share `.env`.
4. Translation uses the free MyMemory service by default (small daily quota). For better quality add `GOOGLE_TRANSLATE_API_KEY`. Have a Sinhala/Tamil speaker review translations.
5. Optional email alerts: fill the `SMTP_*` lines in `.env` (Gmail App Password).

## Development
`npm run dev` → site http://localhost:5173, admin http://localhost:5173/admin.html (dev only).
