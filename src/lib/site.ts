// No custom domain yet: use the Netlify-provided URL at build time, and
// switch to the real domain by setting NEXT_PUBLIC_SITE_URL.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  'http://localhost:3000'
).replace(/\/$/, '');
