import {
  RESEND_API_KEY,
  CONTACT_TO_EMAIL,
  CONTACT_FROM_EMAIL,
} from 'astro:env/server';
import { Resend } from 'resend';
import type { APIRoute } from 'astro';

export const prerender = false;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return entities[character];
  });

export const POST: APIRoute = async ({ request, redirect }) => {
  let formData: FormData;

  try {
    formData = await request.formData();
  } catch (error) {
    console.error('Could not read the visitor inquiry form:', error);
    return redirect('/error', 303);
  }

  if (formData.get('website')) {
    return redirect('/thanks', 303);
  }

  const nameValue = formData.get('name');
  const emailValue = formData.get('email');
  const messageValue = formData.get('message');
  const name = typeof nameValue === 'string' ? nameValue.trim() : '';
  const email = typeof emailValue === 'string' ? emailValue.trim() : '';
  const message = typeof messageValue === 'string' ? messageValue.trim() : '';
  const emailLooksValid = EMAIL_PATTERN.test(email);

  if (
    !name ||
    name.length > 100 ||
    !emailLooksValid ||
    email.length > 254 ||
    !message ||
    message.length > 2000
  ) {
    return redirect('/error', 303);
  }

  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    console.error(
      'Missing RESEND_API_KEY, CONTACT_TO_EMAIL, or CONTACT_FROM_EMAIL',
    );
    return redirect('/error', 303);
  }

  const escapedName = escapeHtml(name);
  const escapedEmail = escapeHtml(email);
  const escapedMessage = escapeHtml(message);

  try {
    const resend = new Resend(RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: `Silava <${CONTACT_FROM_EMAIL}>`,
      to: CONTACT_TO_EMAIL,
      replyTo: email,
      subject: 'New website contact message from Silava',
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <div style="margin:0;padding:24px 12px;background:#f1f5f9;font-family:Arial,sans-serif;color:#0f172a">
          <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #dbe3ee">
            <div style="padding:28px 32px;background:#0f172a;color:#ffffff">
              <p style="margin:0 0 12px;color:#fb7185;font-size:12px;font-weight:bold;letter-spacing:2px">SILAVA · WEBSITE CONTACT</p>
              <h1 style="margin:0 0 10px;font-size:26px">You have a new message</h1>
              <p style="margin:0;color:#cbd5e1">Someone sent a message through your website contact form.</p>
            </div>
            <div style="padding:28px 32px">
              <p style="margin:0 0 8px;color:#64748b;font-size:12px;font-weight:bold;letter-spacing:1.5px">FROM</p>
              <p style="margin:0 0 6px;font-size:16px;font-weight:bold">${escapedName}</p>
              <p style="margin:0 0 26px"><a href="mailto:${escapedEmail}" style="color:#2563eb;text-decoration:none">${escapedEmail}</a></p>
              <p style="margin:0 0 12px;color:#64748b;font-size:12px;font-weight:bold;letter-spacing:1.5px">MESSAGE</p>
              <div style="padding:18px 20px;background:#f8fafc;border-left:4px solid #2563eb;border-radius:8px;white-space:pre-wrap;line-height:1.6">${escapedMessage}</div>
              <p style="margin:24px 0 0;color:#64748b;font-size:13px">You can reply directly to this email to respond to ${escapedName}.</p>
            </div>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error('Resend could not deliver the visitor inquiry:', error);
      return redirect('/error', 303);
    }
  } catch (error) {
    console.error('Unable to send the visitor inquiry through Resend:', error);
    return redirect('/error', 303);
  }

  return redirect('/thanks', 303);
};
