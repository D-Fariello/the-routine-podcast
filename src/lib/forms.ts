/**
 * Form submission.
 *
 * - Cloudflare build (NEXT_PUBLIC_WEB3FORMS_KEY set): submissions go to
 *   Web3Forms, which emails them to the address the access key was created
 *   for. The key is public by design (Web3Forms is meant for client-side use).
 * - Netlify build (no key): Netlify Forms. The forms are declared in
 *   public/__forms.html so Netlify detects them at deploy time; the React
 *   forms post URL-encoded data to that static file.
 */
export type FormName = 'brands' | 'guest';

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const EMAIL_SUBJECTS: Record<FormName, string> = {
  guest: 'The Routine Podcast — Nouvelle candidature invité',
  brands: 'The Routine Podcast — Nouvelle demande de partenariat'
};

export async function submitForm(formName: FormName, form: HTMLFormElement): Promise<void> {
  if (WEB3FORMS_KEY) return submitWeb3Form(WEB3FORMS_KEY, formName, form);
  return submitNetlifyForm(formName, form);
}

async function submitWeb3Form(accessKey: string, formName: FormName, form: HTMLFormElement): Promise<void> {
  const data = new FormData(form);
  // Honeypot filled in: silently pretend success, as Netlify Forms does.
  if (String(data.get('bot-field') ?? '')) return;
  data.delete('bot-field');

  const payload: Record<string, string> = {
    access_key: accessKey,
    subject: EMAIL_SUBJECTS[formName],
    from_name: 'The Routine Podcast',
    form: formName
  };
  data.forEach((value, key) => {
    payload[key] = String(value);
  });
  // Lets you reply straight to the person who filled in the form.
  if (payload.email) payload.replyto = payload.email;

  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload)
  });
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.success) throw new Error(`Form submission failed: ${res.status}`);
}

async function submitNetlifyForm(formName: FormName, form: HTMLFormElement): Promise<void> {
  const data = new FormData(form);
  data.set('form-name', formName);
  const body = new URLSearchParams();
  data.forEach((value, key) => body.append(key, String(value)));

  const res = await fetch('/__forms.html', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString()
  });
  if (!res.ok) throw new Error(`Form submission failed: ${res.status}`);
}
