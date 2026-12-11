import { RESEND_API_KEY, CONTACT_TO_EMAIL } from 'astro:env/server';
import { Resend } from 'resend';
import type { APIRoute } from 'astro';

export const prerender = false;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const POST: APIRoute = async ({ request, redirect }) => {
  const formData = await request.formData();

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

  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
    console.error('Missing RESEND_API_KEY or CONTACT_TO_EMAIL');
    return redirect('/error', 303);
  }

  try {
    const resend = new Resend(RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: 'Baguio Fieldnotes <onboarding@resend.dev>',
      to: CONTACT_TO_EMAIL,
      replyTo: email,
      subject: 'New visitor inquiry from Baguio Fieldnotes',
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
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
