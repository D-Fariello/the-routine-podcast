/**
 * Netlify Forms submission (Next.js on Netlify).
 * The forms are declared in public/__forms.html so Netlify detects them at
 * deploy time; the React forms post URL-encoded data to that static file.
 */
export type FormName = 'brands' | 'guest';

export async function submitNetlifyForm(formName: FormName, form: HTMLFormElement): Promise<void> {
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
