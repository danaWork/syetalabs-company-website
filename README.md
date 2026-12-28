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

## Line Endings Policy

To avoid noisy diffs across OSes, the repository normalizes text files to LF via `.gitattributes`. Windows batch scripts remain CRLF. Editors are guided via `.editorconfig`.

Optional local Git settings:

- Keep LF in repo, convert to CRLF on checkout (Windows default):
	- `git config --global core.autocrlf true`
- Keep endings unchanged:
	- `git config --global core.autocrlf false`
- Normalize to LF on commit, no conversion on checkout:
	- `git config --global core.autocrlf input`

## Talent network (`/talent`, talent.syetalabs.org)

Engineers upload a CV, check the details read from it, and save a profile. The Syeta Labs team searches
the list, pastes a job description and downloads a CV written for that job. The engineer is emailed.

1. Create a Postgres database (Neon free plan) and run `db/talent.sql` on it.
2. Set these environment variables in Netlify:
   - `TALENT_DATABASE_URL`: the pooled connection string. Until it is set, `/talent` says it opens soon.
   - `GROQ_API_KEY`: a free key from console.groq.com. Without it, people fill in the form by hand and CVs aren't tailored.
   - `RESEND_API_KEY`: already used by the contact form.
   - `TALENT_ADMIN_EMAILS` (optional): who can see all profiles, separated by commas. Default: contact@syetalabs.org.
   - `TALENT_AI_MODELS` (optional): Groq models to try in order, if the default ones are retired.
3. Add `talent.syetalabs.org` as a domain alias of the site in Netlify.

Run the tests with `npm test`. In development, sign-in codes are printed in the terminal.
