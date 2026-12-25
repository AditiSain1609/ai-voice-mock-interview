# Supabase setup

The app uses Supabase for accounts and saved interviews. Follow this guide for a local project
setup; the application overview, data flow, variables, tests, and deployment prerequisites are
documented in [README.md](README.md). Never paste keys or passwords into a chat.

## 1. Create a project

1. Sign up at [supabase.com](https://supabase.com/dashboard) and create a new project on the
   **Free** plan.
2. Choose a database password and keep it in your password manager. The app doesn't need it.
3. Pick the region closest to you and wait until the project is ready.

## 2. Create the tables

1. Open the [SQL Editor](https://supabase.com/dashboard/project/_/sql/new).
2. Paste the whole file `supabase/migrations/20261223000000_accounts_and_interviews.sql` and run it.
   Supabase may warn that the script changes security settings. That is expected.
3. Run it only once. If it fails, it changes nothing.

It creates `profiles`, `interviews` and `reports`, and turns on Row Level Security for each. The
database itself then hides every user's rows from all other users.

## 3. Check the login settings

Open [URL Configuration](https://supabase.com/dashboard/project/_/auth/url-configuration):

- **Site URL**: `http://localhost:3000`
- **Redirect URLs**: add `http://localhost:3000/auth/confirm`

Open [Sign In / Providers](https://supabase.com/dashboard/project/_/auth/providers) and choose
**Email**:

- Keep the email provider turned on.
- Set the minimum password length to 8, the same as in the app.
- **Confirm email** is your choice. The app works both ways:
  - **On (safer):** new users must open a link in an email first. Supabase's built-in email sends
    only 2 messages an hour, and only to members of your Supabase team. Sign up with the email
    address of your Supabase account to test it. Other people can only sign up after you connect
    your own email service (SMTP).
  - **Off:** new users can log in at once, but nobody checks that the email address is theirs.

## 4. Add the settings to the app

Copy the template. If you already have a `.env.local`, add the two Supabase lines to it instead.

```bash
cp -n .env.example .env.local
```

Open `.env.local` in your editor and fill in these public values from the project's
[Connect dialog](https://supabase.com/dashboard/project/_?showConnect=true):

| Variable                   | Value                                                       |
| -------------------------- | ----------------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`             | Project URL, such as `https://abcd1234.supabase.co`         |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key, which starts with `sb_publishable_`        |

After the database hardening migration is approved and applied, report completion and legacy report imports also need `SUPABASE_SERVICE_ROLE_KEY` in the server environment. Leave its template value blank; obtain/configure it yourself only in a trusted server environment. Never put it in a `NEXT_PUBLIC_` variable, a browser bundle, or a committed file. It is not required for ordinary user-scoped reads or unfinished interview progress.

Use only the publishable key (`sb_publishable_...`) for the two public settings. Don't put a secret
key (`sb_secret_...` or `service_role`) in either public variable; the app refuses that setup. The
separate service-role variable is server-only and must not be exposed. The `AI_`
settings are optional and can stay empty. Voice settings are optional too; `VOICE_AI_ENABLED`
is `false` in the template and the paid OpenAI voice routes stay disabled unless explicitly
enabled with a server-side key.

Then restart the app:

```bash
npm run dev
```

## 5. Try it

1. Open http://localhost:3000. You should land on the login page.
2. Sign up. If this browser has older interviews, the dashboard offers to import them.
3. Start an interview, answer a question, log out, and log in again. The dashboard should offer to
   continue it.
4. Sign up with a second account in a private window. It should see no interviews.

## If something doesn't work

| What you see                             | What to check                                                    |
| ---------------------------------------- | ---------------------------------------------------------------- |
| "Accounts aren't set up yet"             | Both values in `.env.local`, then restart the app                |
| "We couldn't load your interviews"       | Step 2. The terminal that runs the app shows the exact error     |
| "The app can't send email to this address yet" | "Confirm email" in step 3                                  |
| The email link opens the wrong page      | The redirect URL in step 3                                       |
| Nothing loads after time without use     | Check the project status and current plan limits in Supabase     |

## Future deployment prerequisites

This setup guide does not deploy the app or change production authentication settings. Before a
future deployment, use an HTTPS origin, set that origin as the Supabase **Site URL**, and add
the production email confirmation callback (for example, `https://your-domain.example/auth/confirm`)
to **Redirect URLs**. Keep the existing local redirect URL if local development is still needed.
Configure production Supabase values in the hosting provider's secret/environment settings;
never commit real values. The generic AI variables are optional, and voice variables should
remain unset/disabled unless provider use and possible usage charges are approved. Verify email
delivery settings separately if email confirmation is enabled. See the README deployment
prerequisites and manual checklist before allowing real users onto a deployment.
