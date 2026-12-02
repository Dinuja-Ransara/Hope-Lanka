// Interactive first-time setup: creates .env with secret keys, a secret admin URL and the super admin login.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import readline from 'node:readline/promises';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const envPath = path.join(root, '.env');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

if (fs.existsSync(envPath)) {
  const a = (await rl.question('.env already exists. Overwrite it? (y/N) ')).trim().toLowerCase();
  if (a !== 'y') { console.log('Cancelled. Nothing changed.'); process.exit(0); }
}
console.log('\nHope Lanka setup\n');
const email = (await rl.question('Super admin Gmail address: ')).trim().toLowerCase();
if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { console.error('That does not look like an email.'); process.exit(1); }
const password = (await rl.question('Super admin password (10+ characters): ')).trim();
if (password.length < 10) { console.error('Password must be at least 10 characters.'); process.exit(1); }
const demo = (await rl.question('Add 6 fictional demo cases so the site is not empty? (Y/n) ')).trim().toLowerCase() !== 'n';
rl.close();

const adminPath = '/hl-' + crypto.randomBytes(9).toString('base64url').toLowerCase().replace(/[^a-z0-9]/g, 'x');
const env = `# --- Hope Lanka configuration (keep this file private, never share or upload it) ---
PORT=3000
JWT_SECRET=${crypto.randomBytes(48).toString('hex')}

# Secret URL of the admin control panel
ADMIN_PATH=${adminPath}

# First super admin (created on first start). Change the password later inside the panel.
SUPER_ADMIN_EMAIL=${email}
SUPER_ADMIN_PASSWORD=${password}

SEED_DEMO=${demo}

# Set true when the site runs on https:// (recommended for a real website)
COOKIE_SECURE=false
# If behind a proxy/host like Render, Railway, Nginx set TRUST_PROXY=1
# TRUST_PROXY=1

# Better automatic translation (optional). Without it the free MyMemory service is used.
# GOOGLE_TRANSLATE_API_KEY=
# MYMEMORY_EMAIL=you@gmail.com

# Email notifications (optional) — e.g. Gmail with an App Password
# SMTP_HOST=smtp.gmail.com
# SMTP_PORT=465
# SMTP_USER=yourname@gmail.com
# SMTP_PASS=your-16-char-app-password
# MAIL_FROM="Hope Lanka <yourname@gmail.com>"
`;
fs.writeFileSync(envPath, env, { mode: 0o600 });
console.log(`\n✔ .env created.\n\n  Your secret admin URL:  http://localhost:3000${adminPath}\n  Save this URL somewhere safe. Share it only with trusted admins.\n\nNext: npm run build && npm start\n`);
