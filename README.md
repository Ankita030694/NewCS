This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Microsoft Clarity (heatmaps and session recordings)

Clarity loads site-wide from `src/components/MicrosoftClarity.tsx` (mounted in `src/app/layout.tsx`).
It reports to the Clarity project "CredSettle Website" (ID `zuv6im5dnu`, in the Tech AMA Clarity
account, separate from the AMA and Legal Recovery projects). The ID is the default in `src/lib/clarity.ts`,
so no environment variable is needed; `NEXT_PUBLIC_CLARITY_PROJECT_ID` overrides it (read at build time).
It loads only in production builds; set `NEXT_PUBLIC_CLARITY_DEV=true` to load it under `next dev`
(or use the `credsettle-dev-clarity` preview config).

What is sent (helpers in `src/lib/clarity.ts`; never pass personal data to them):

| Kind | Name | When |
| --- | --- | --- |
| Event | `lead_submit`, `lead_submit_<source>` | Contact page, popup, funnel or eligibility form submitted successfully |
| Event | `thank_you_view` | `/thank-you` loaded (reliable conversion signal, the forms redirect there) |
| Event | `eligibility_start`, `eligibility_priority_click` | Eligibility checker started / priority CTA clicked |
| Event | `whatsapp_click` | Any link to our WhatsApp number clicked |
| Tag | `lead_source`, `lead_submitted`, `eligibility_qualified` | Set with the lead events |
| Tag | `landing_page`, `referrer_host`, `utm_*` | First page of the visit |
| Tag | `page_section` | First path segment of every page viewed |
| Tag | `site` | Always `credsettle` |

Lead, WhatsApp and thank-you sessions are marked with `upgrade` so Clarity keeps their recordings.

The lead form cards (popup, funnel, eligibility checker, contact form) carry `data-clarity-mask="true"`, so
recordings show clicks and progress but not the options chosen, debt sizes, lenders or contact details.
Keep that attribute on any new lead form.
