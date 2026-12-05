// Standalone test — sends ONE test email directly through Resend,
// completely outside the website, so you can see exactly whether
// sending works at all and, if not, exactly why (the real error
// message from Resend, not hidden behind "fire and forget" like the
// website's own email sending).
//
// Usage (from the project root):
//   node scripts/test-email.mjs you@example.com
//
// If you leave the address off, it sends to whatever email address you
// used to sign up for Resend (the one address the free resend.dev
// sender is always allowed to deliver to).
import { Resend } from 'resend';
import fs from 'node:fs';

const envText = fs.readFileSync('.env.local', 'utf8');
const env = {};
for (const line of envText.split('\n')) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, '');
}

if (!env.RESEND_API_KEY) {
  console.error('RESEND_API_KEY is missing from .env.local — set it first (see .env.local.example).');
  process.exit(1);
}

const to = process.argv[2];
if (!to) {
  console.error('Usage: node scripts/test-email.mjs <recipient-email>');
  console.error('(pass the exact email address you signed up to Resend with, if you have not verified your own domain yet)');
  process.exit(1);
}

const from = env.EMAIL_FROM || 'PureTiers <onboarding@resend.dev>';
const resend = new Resend(env.RESEND_API_KEY);

console.log(`Sending test email...`);
console.log(`  from: ${from}`);
console.log(`  to:   ${to}`);

const { data, error } = await resend.emails.send({
  from,
  to,
  subject: 'PureTiers test email',
  html: '<p>If you can read this, Resend is correctly configured and delivering to this address.</p>',
});

if (error) {
  console.error('\nFAILED — Resend rejected this email. Full error below:');
  console.error(error);
  process.exit(1);
}

console.log('\nSENT — Resend accepted it. Full response below:');
console.log(data);
console.log('\nCheck the inbox of the "to" address above (and its spam folder).');
process.exit(0);
