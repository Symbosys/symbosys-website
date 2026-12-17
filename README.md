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

## Digital solutions campaigns

The original homepage lives at `/`. Use `/lp/digital-solutions` for paid traffic. Campaign components and copy live in `src/landing-page`.

1. Set `DATABASE_URL` to the intended PostgreSQL database and configure `AUTH_SECRET` and `AUTH_URL` for the site. Check migration status before release. Apply the pending migrations with `npx prisma migrate deploy` and generate the matching client with `npx prisma generate`.
2. Set the optional public tracking variables from `.env.example` before building. The Google Ads ID uses the `AW-` prefix and the conversion label is the part after the slash. Use a numeric Meta Pixel ID. Missing IDs leave those integrations off.
3. Run `npm run build` and `npm start`. Test a callback using `/lp/digital-solutions?utm_source=google&utm_medium=cpc&utm_campaign=software_development` and confirm the source, campaign and selected interest in Admin Enquiries. Use test campaign IDs for verification.

The campaign records UTM labels with enquiries. Keep personal information out of campaign URLs. Analytics, advertising tags and ad click IDs require opt-in on this page. Only a newly saved callback triggers the GA4 lead event and configured ad conversions. The same phone and interest are deduplicated for ten minutes, with up to three requests per number per hour.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
