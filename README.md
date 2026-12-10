# Re-Prosociely — Version 1.1.0

Phase 1 foundation: public landing page, registration, email confirmation, login, protected dashboard, Supabase profile table, and responsive styling.

## Important status

This is a deployable application source project, not a live deployment. A public URL, production database, email sender configuration, and deployment account must be supplied/configured by the project owner. Never put service-role keys or passwords in frontend code.

## Stack

- Next.js App Router
- Supabase Auth (email + password and confirmation)
- Supabase Postgres with row-level security
- Vercel-ready deployment

## Run locally

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Create a Supabase project.
4. Copy `.env.example` to `.env.local` and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL=http://localhost:3000`
5. In Supabase SQL Editor, run `supabase/schema.sql`.
6. In Supabase Authentication → URL Configuration:
   - Site URL: `http://localhost:3000`
   - Add redirect URL: `http://localhost:3000/auth/callback`
7. In Authentication → Providers, enable Email and require email confirmation.
8. Run `npm run dev`, then open `http://localhost:3000`.

## Production deployment

1. Push this project to a private Git repository.
2. Import it into your Vercel project.
3. Add the same environment variables in Vercel, setting `NEXT_PUBLIC_SITE_URL` to your production HTTPS URL.
4. In Supabase Authentication → URL Configuration, set the production Site URL and add `https://YOUR_DOMAIN/auth/callback` to allowed redirect URLs.
5. Configure a production SMTP provider in Supabase Auth for reliable verification email delivery. Use the provider's verified sending domain and credentials; do not commit SMTP secrets.
6. Add your custom domain in Vercel and complete its DNS instructions. Enable HTTPS through the hosting provider.
7. Test signup, duplicate email, confirmation link, login before/after verification, logout, and protected dashboard on the live domain.

## Security notes

- Supabase Auth handles password storage and credential verification; this project never stores plaintext passwords.
- Email confirmation must remain enabled in Supabase.
- The dashboard checks the authenticated user on the server and middleware refreshes auth cookies.
- The anon key is intended for browser use when Row Level Security is configured. Never expose a Supabase service-role key.
- Configure rate limits, CAPTCHA/bot protection, and custom SMTP before public launch.
- Review privacy policy, terms, abuse reporting, and age-appropriate community rules before opening registration to the public.

## Phase 1 scope

The dashboard intentionally contains a clean Home placeholder. The detailed Home feed and community features are reserved for the next phase, as requested.
