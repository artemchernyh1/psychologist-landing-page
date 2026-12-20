# Psychologist Landing Page

[View live demo](https://psychologist-landing-page-nu.vercel.app/) · [Form implementation](components/contact-form.tsx) · [Browser tests](tests)

A Russian-language site for a private psychology practice. Visitors can read about the approach, compare session formats and request a consultation.

**Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Zod · Playwright**

## Explore the site

| Area | Implementation |
| --- | --- |
| Practice details and copy | [Content](content/therapist.ts) |
| Pricing, FAQ and contact sections | [Page sections](components/sections) |
| Contact preferences and consent | [Request form](components/contact-form.tsx) |
| Validation and delivery | [Server action](app/actions/contact.ts) |

The form collects a preferred contact method and time. The server checks consent and field lengths, filters automated submissions and can forward requests through Telegram or Resend. A request does not reserve a calendar slot.

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use fictional details for testing. The default configuration can show a success message without delivering a notification.

## Before accepting real requests

- Replace the Turnstile test site key in the form and set the matching `TURNSTILE_SECRET_KEY` on the server.
- For Telegram, configure `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`. For email, set `RESEND_API_KEY` and replace the example sender and recipient in the server action.
- Verify delivery with synthetic data and review the privacy and consent pages before launch.

## Browser checks

```sh
npx playwright install chromium
npm run test:e2e
```

[Form tests](tests/form.spec.ts) cover validation and submission. [Navigation tests](tests/navigation.spec.ts) check keyboard focus, page links and horizontal overflow on desktop and mobile layouts.
