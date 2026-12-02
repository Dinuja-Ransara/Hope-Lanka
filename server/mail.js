// Optional email notifications. Works only if SMTP_* values are set in .env (e.g. Gmail app password).
import nodemailer from 'nodemailer';
let transporter = null;
function get() {
  if (transporter !== null) return transporter;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  transporter = SMTP_HOST && SMTP_USER && SMTP_PASS
    ? nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT || 465), secure: Number(SMTP_PORT || 465) === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } })
    : false;
  return transporter;
}
export function sendMail(to, subject, text) {
  const t = get();
  if (!t || !to?.length) return;
  t.sendMail({ from: process.env.MAIL_FROM || process.env.SMTP_USER, to: to.join(','), subject, text }).catch((e) => console.warn('mail failed:', e.message));
}
