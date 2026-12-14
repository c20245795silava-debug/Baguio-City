# Baguio City, Benguet

A responsive visitor guide to Baguio City, with landmark and festival guides, travel information, and a tourism inquiry form.

## Requirements

- Node.js 22.23.4 or newer
- npm

## Local development

```sh
npm install
npm run dev
```

Open the local URL printed by Astro. To create the production deployment bundle:

```sh
npm run build
```

The Vercel adapter does not support `astro preview`; use `npm run dev` for local testing and Vercel for production runtime verification.

## Pages

- `/` — city guide
- `/landmarks` — landmark directory
- `/festivals` — festival calendar
- `/visit` — visitor information and contact form
- `/thanks` and `/error` — contact form outcomes

## Contact form

The contact form sends inquiries through Resend and redirects to `/thanks` after successful delivery. Copy `.env.example` to `.env`, set `RESEND_API_KEY`, and set `CONTACT_TO_EMAIL` to the inbox (such as your Gmail address) that should receive inquiries. Configure both as encrypted environment variables in the deployment platform as well.

## Deployment

The project is configured for server-rendered deployment on Vercel with the Astro Vercel adapter. Connect the repository to a Vercel project, configure the contact form environment variables if needed, and deploy. Vercel runs `npm run build` by default.
