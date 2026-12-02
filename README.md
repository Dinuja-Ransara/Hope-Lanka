<div align="center">

<img src="public/logo.png" alt="Hope Lanka" width="180" />

# Hope Lanka

**Walking across our island. Turning silent struggles into shared hope.**

A privacy-first platform that connects verified village needs with caring donors across Sri Lanka, in English, සිංහල and தமிழ்.

</div>

---

## What is Hope Lanka?

Hope Lanka is a web platform and admin control panel that turns the needs collected by field walkers (volunteers who go from village to village and listen to families in person) into a clear, verified, public list of stories that donors can respond to.

Families are never exposed. The public website shows only the **need** (what is required, where, and how urgent it is). Names, phone numbers and addresses stay in a private database that only authorised admins can open.

When a donor steps forward, the coordination team is alerted, verifies the donor, contacts them, and connects them safely with the family. The donor receives a personalised thank-you card.

## Why does it exist?

Good people are already walking the island and collecting hundreds of requests for help. Without a shared system, the same problems happen again and again:

- **Duplicate help.** Several donors help the same family while others are missed.
- **Lost requests.** Notes in notebooks, chats and spreadsheets get forgotten.
- **Privacy risks.** Sharing a family's story often means sharing their identity.
- **Language barriers.** A story written in Sinhala may never reach a Tamil-speaking or English-speaking donor.
- **No follow-up.** Donors rarely hear whether their help arrived, and families rarely know who helped.

Hope Lanka solves this with one trusted place: every need is recorded once, verified, published without personal details, claimed by one donor at a time, and tracked until the help is delivered.

## How it works

1. **Listen.** Field walkers collect needs in person.
2. **Record.** An admin adds the case in the control panel. The private details are saved separately from the public story.
3. **Translate and verify.** The story is auto-translated into the other two languages, and the admin reviews each version before publishing.
4. **Publish.** Only the story, district, category and urgency appear on the website.
5. **Step forward.** A donor chooses a language, signs in with their name and phone number, and pledges to help. The story is reserved so no one else duplicates it.
6. **Alert and verify.** Admins see a notification, contact the donor, verify them and connect them with the family.
7. **Deliver and thank.** The admin marks the help as delivered. The donor already holds a personalised, downloadable thank-you card naming the help they gave.
8. **Release if needed.** If a pledge falls through, the story returns to the website for another donor.

## Key features

**For donors**
- Language picker for English, සිංහල and தமிழ் (the name "Hope Lanka" always stays in English)
- Every story card switches language instantly
- Search and filter by district, category and urgency
- Simple sign-in, with the pledge reserved immediately
- Personalised thank-you card, downloadable as an image in any of the three languages
- "My pledges" page to track status and re-download the card

**For admins**
- Hidden control panel on a secret URL (there is no `/admin`)
- White, left-sidebar dashboard that works on phone and desktop
- Cases: create, edit, translate, publish or unpublish
- Private family details kept away from the public website
- Donor alerts with a bell badge, plus optional email alerts
- Pledge workflow: contacted, verified, delivered or rejected
- Donor directory with phone and WhatsApp links
- Activity log of every admin action

**For the super admin**
- Creates, disables and deletes admin logins (Gmail and password)
- Resets passwords
- Removes demo data before launch

## Privacy and security

- Personal details of families are never sent to the public website.
- Admin sign-in is separate from donor sign-in and is rate-limited.
- Passwords are hashed, and sessions use secure cookies.
- The admin panel lives on a secret path and is hidden from search engines.
- Only a limited number of admins exist, and only the super admin can create them.
- Every admin action is recorded in the activity log.

Hope Lanka handles sensitive information about vulnerable people. Please host it over HTTPS, keep regular backups of the database, and review every translation with a native speaker before publishing.

## Built with

| Layer | Technology |
|---|---|
| Frontend | React and Vite |
| Backend | Node.js and Express |
| Database | SQLite (Node's built-in driver, no extra install) |
| Translation | MyMemory (free) or Google Cloud Translation (optional) |
| Fonts | Noto Sans, Noto Sans Sinhala, Noto Sans Tamil |

## Quick start

Requires Node.js 22.5 or newer.

```bash
npm install
npm run setup     # creates your secret admin URL and super admin login
npm run build
npm start
```

The site runs at `http://localhost:3000`. The setup step prints the secret admin address.

## Project structure

```
server/   API, database, translation, secret admin route
src/site/ public website (three languages, thank-you card)
src/admin/ admin control panel
public/   logo and hero artwork
data/     SQLite database (created on first run, never commit this)
```

## Roadmap ideas

- One-time-code (OTP) verification for donors
- Photo attachments for verified cases
- Monthly impact reports for supporters
- Backup download button in the admin panel
- District-level admin roles

## Contributing and use

This project supports a humanitarian effort. If you would like to help with translations, design or code, please open an issue or contact the maintainer.

---

<div align="center">

**One Island · One Family · Shared Humanity**

</div>
