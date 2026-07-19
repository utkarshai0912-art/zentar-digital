# ZENTAR DIGITAL

AI-powered digital transformation agency — landing page built with Next.js, Tailwind CSS, and Framer Motion.

## Getting Started

```bash
# Install dependencies
npm install

# Copy and fill environment variables
cp .env.example .env.local

# Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion 12
- **Auth:** Firebase Authentication (Google + Email/Password)
- **Icons:** Lucide React
- **Fonts:** Inter + JetBrains Mono (via next/font)

## Deploy on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Ensure all environment variables from `.env.example` are set in your Vercel project dashboard.

## 🔒 Security Notice

> **⚠️ Git history contains previously hardcoded Firebase credentials.**
>
> Initial commits had Firebase config values hardcoded in `src/lib/firebase.ts`. These have been moved to environment variables, but the old values persist in git history.
>
> **If you cloned or forked this repo before the fix**, rotate your Firebase API key in the [Firebase Console](https://console.firebase.google.com) (Project Settings > General > Your apps > Web apps > API key).
>
> Firebase API keys are public identifiers — they don't grant access on their own. Security is enforced via **Firebase Security Rules** and **App Check**. Rotating is precautionary.
>
> To purge the history:
> ```bash
> git filter-repo --path src/lib/firebase.ts --invert-paths
> ```

---

*Built with [Next.js](https://nextjs.org)*