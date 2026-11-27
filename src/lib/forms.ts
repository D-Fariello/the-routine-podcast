/**
 * Form submission via Web3Forms, which emails each submission to the
 * address the access key was created for. The key is public by design
 * (Web3Forms is meant for client-side use); it is read at build time from
 * NEXT_PUBLIC_WEB3FORMS_KEY in .env.production.local (gitignored).
 */
export type FormName = 'brands' | 'guest';

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const EMAIL_SUBJECTS: Record<FormName, string> = {
  guest: 'The Routine Podcast — Nouvelle candidature invité',
  brands: 'The Routine Podcast — Nouvelle demande de partenariat'
};

export async function submitForm(formName: FormName, form: HTMLFormElement): Promise<void> {
  if (!WEB3FORMS_KEY) throw new Error('NEXT_PUBLIC_WEB3FORMS_KEY is not set');

  const data = new FormData(form);
  // Honeypot filled in: silently pretend success so bots get no signal.
  if (String(data.get('bot-field') ?? '')) return;
  data.delete('bot-field');

  const payload: Record<string, string> = {
    access_key: WEB3FORMS_KEY,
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
