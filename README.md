# Madinah Spaces Pilgrim

Frontend for the Madinah Spaces pilgrimage & Umrah booking platform. Built with Next.js 16, Tailwind, and mock data until backend APIs are available.

## Getting Started

Copy env and run the development server:

```bash
cp .env.example .env.local   # optional: NEXT_PUBLIC_USE_MOCK_DATA=true, NEXT_PUBLIC_API_URL
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Use **Login** / **Create Account** (mock auth; tokens stored in `localStorage`).

### Environment

- `NEXT_PUBLIC_USE_MOCK_DATA=true` — use mock JSON and mock auth (default until backend is ready).
- `NEXT_PUBLIC_USE_MOCK_DATA=false` — use `NEXT_PUBLIC_API_URL` for real API; ensure backend returns the same shapes as in `src/types` and `src/lib/api/*`.

### Build

```bash
pnpm build
```

If you see a `createContext is not a function` error during `next build` (known with Next 16 + some client deps), try:

```bash
pnpm exec next build --webpack
```

Then `pnpm start` to run the production server.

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
