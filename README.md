<div align="center">

<img src="public/logo.png" alt="Hope Lanka" width="180" />

# Hope Lanka

**Walking across our island. Turning silent struggles into shared hope.**

A privacy-first platform that connects verified needs with caring donors across Sri Lanka, in English, සිංහල and தமிழ்.

</div>

---

## What is Hope Lanka?

Ven. Gangasiripura Dhammaloka Thero is walking about 1,200 km across Sri Lanka with the theme "A Country Without Alcohol". Along the way, people hand him letters describing their problems: financial hardship, education needs and many others.

Those letters contain personal details, so they cannot be published. Hope Lanka was built for this situation. A small team records each need, the website publishes **only the need** (never names, phone numbers or addresses), and caring donors can step forward to help. The coordination team then verifies each donor and connects them safely with the person in need.

In the future, the same platform will also support needs collected through direct field visits.

## Why does it exist?

- **Letters are personal.** People trust the Thero with private matters, so their stories cannot simply be shared.
- **Paper is hard to track.** Letters get lost, and nobody can see which needs have already been helped.
- **Duplicate help.** Without a shared system, several donors help the same person while others are missed.
- **Language barriers.** A story written in one language may never reach donors who speak another.
- **No feedback.** Donors and letter writers rarely learn whether help arrived.

Hope Lanka records every need once, verifies it, publishes it without personal details, lets one donor at a time claim it, and tracks it until the help is delivered.

## How it works

1. **Receive letters.** A trusted team member collects the letters and keeps them safe.
2. **Record.** An admin reads each letter and enters the need. Private details are stored separately; the letter is never published.
3. **Translate and verify.** The story is auto-translated into the other two languages and reviewed before publishing.
4. **Publish.** The website shows only the story, district, category and urgency.
5. **Step forward.** A donor signs in with their name and phone number and pledges. The story is reserved immediately.
6. **Alert and verify.** Admins are notified, contact the donor, verify them and connect them with the person in need.
7. **Deliver and thank.** Once help is delivered the case is closed, and the donor holds a personalised thank-you card.
8. **Release if needed.** If a pledge falls through, the story returns to the website for another donor.

## Key features

**Donors:** language choice (English, සිංහල, தமிழ்), instant card translation, search and filters, simple sign-in, a downloadable personalised thank-you card, and a "My pledges" page.

**Admins:** a hidden, white, left-sidebar control panel; cases with private details kept apart; auto-translation with review; donor alerts (optional email); pledge workflow (contacted, verified, delivered, rejected); donor directory; activity log.

**Super admin:** creates, disables and deletes admin logins and resets passwords. No one can self-register.

## Privacy and security

- Private details of people in need and original letters are never sent to public pages.
- Passwords are stored only as one-way hashes (bcrypt).
- Admin sign-in is separate, rate-limited and uses secure cookies.
- The control panel lives on a secret address and is hidden from search engines.
- Every admin action is recorded in an activity log.
- Secrets live in server settings, never in the code.

Please host over HTTPS, back up the database regularly, and have Sinhala and Tamil translations checked by native speakers before publishing.

## Built with

React and Vite · Node.js and Express · SQLite (built into Node) · Noto Sans fonts

## Quick start

Requires Node.js 22.5 or newer.

```bash
npm install
npm run setup     # creates your secret admin URL and super admin login
npm run build
npm start
```

## Project structure

```
server/    API, database, translation, secret admin route
src/site/  public website (three languages, thank-you card)
src/admin/ admin control panel
public/    logo and hero artwork
data/      SQLite database (created on first run, never commit this)
```

## Roadmap ideas

- Two-step verification for admins and phone-code (OTP) sign-in for donors
- Automated encrypted backups and a backup download button
- Support for needs collected through direct field visits
- Monthly impact reports

---

<div align="center">

**One Island · One Family · Shared Humanity**

</div>
