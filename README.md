# Baguio Fieldnotes

A cultural heritage and visitor guide to Baguio City, Benguet, built with Astro, Tailwind CSS 4, and GSAP.

All site photography is about Baguio landmarks or the Panagbenga festival and is bundled locally in `public/images`. Photographer credits and license links are listed in the site footer.

## Run locally

```sh
npm install
npm run dev
```

The site includes the home, landmarks, festivals, and visitor guide pages. The color theme preference is saved in local storage, and the motion effects respect reduced-motion settings.

## Resend contact form

The inquiry form posts to the server-only `/api/contact` route. The endpoint validates form fields, checks a honeypot, and sends messages through Resend. Copy `.env.example` to `.env` and set:

```text
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=the_email_used_to_sign_up_for_resend@example.com
```

Never commit `.env` or expose the Resend key to browser code. Add the same variables in the Vercel project’s Environment Variables settings and redeploy. Resend’s test sender `onboarding@resend.dev` only delivers to the email address registered with Resend.

## Build

```sh
npm run build
```

The Vercel adapter enables the server route. Test locally with `npm run dev`; use `npm run build` to validate production output.
# Baguio-City
