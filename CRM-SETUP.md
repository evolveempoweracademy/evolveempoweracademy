# Academy sales CRM

The Tailoring Turba sales CRM has been adapted for Evolve & Empower Academy at `/crm`, with the academy logo, navy/ivory/gold palette, course interests and admissions wording. Its dashboard, leads, pipeline, tasks, file attachments, CSV import, email campaigns, WhatsApp, settings and help screens are retained. The academy uses a separate database and staff accounts; no Tailoring Turba leads or credentials were imported.

## Current state

- Supabase project: [evolve-empower-crm](https://supabase.com/dashboard/project/eejwhoxebtzudwojrhgp), Mumbai, in evolveempoweracademy's Org.
- The local app connects through the transaction pooler using the dedicated `eea_crm_server` database role.
- Open `http://localhost:3000/crm/login` and sign in with employee code `EEA-ADMIN`. The generated password is in the local, git-ignored `.env.crm-admin-access` file. Do not publish that file.
- Website enquiry persistence and Google/Meta attribution are implemented. Platform webhook handlers are implemented; actual ad accounts have not been connected.
- The CRM code and its environment configuration have not been deployed to Vercel yet.

## Architecture and database access

Prisma connects to Supabase PostgreSQL from the server. Staff sign in through Auth.js credentials sessions; this implementation does not use Supabase Auth or browser Data API access. Every private CRM page and API checks an active academy sales/admin account. The server rechecks the persisted role and active employee status on requests.

All 12 tables have RLS enabled, with no grants to `anon` or `authenticated`. The dedicated backend login has CRUD rights and a role-specific RLS policy, but no schema creation or administration rights. Staff permissions are enforced by the application's API; this CRM retains the source CRM's shared sales-team visibility rather than implementing per-representative row isolation.

`CRM_DATABASE_URL` uses port 6543 with `pgbouncer=true`, TLS and a small connection limit. `CRM_DIRECT_URL` uses port 5432. Both are server-only. The project-owner database password and Supabase service key are unnecessary for normal runtime access.

## Configuration and deployment

Use `.env.example` as the variable reference. Existing `.env.local` already contains this workspace's private runtime configuration. Store secrets in Vercel's environment settings and never commit them.

For production, configure `CRM_DATABASE_URL`, `CRM_DIRECT_URL`, `AUTH_SECRET`, and `AUTH_URL=https://www.evolveempoweracademy.com`, then build and deploy. Preview deployments should use their own AUTH_URL and preferably a separate test database. Do not run test lead submissions against the production database unless you will remove those specific test records afterwards.

The website saves enquiries before attempting notification email. Email delivery failure does not discard a saved lead. When CRM storage is configured but unavailable, the form returns an error with a WhatsApp fallback rather than claiming the enquiry was saved. Optional `RESEND_API_KEY`, `INQUIRY_FROM_EMAIL` and `INQUIRY_TO_EMAIL` enable notification delivery. `EMAIL_FROM` controls campaign sender identity and must be verified in Resend.

CRM pages are authenticated and marked noindex, nofollow, noarchive. They are excluded from the public sitemap. Public website SEO metadata remains in place.

## Advertising integrations

| Channel | Production webhook | Required configuration |
| --- | --- | --- |
| Meta lead ads | `https://www.evolveempoweracademy.com/api/crm/webhooks/meta` | `META_APP_SECRET`, `META_PAGE_ACCESS_TOKEN`, `META_WEBHOOK_VERIFY_TOKEN`; subscribe the relevant Page's leadgen events and grant lead retrieval access |
| Google Ads lead forms | `https://www.evolveempoweracademy.com/api/crm/webhooks/google` | Set matching `GOOGLE_LEAD_FORM_KEY` in the server and Google Ads form webhook setup |
| WhatsApp Cloud API | `https://www.evolveempoweracademy.com/api/crm/webhooks/whatsapp` | WhatsApp token, phone/business IDs, app secret and verify token listed in `.env.example` |

After deployment and credential configuration, use each platform's test delivery, check the lead in `/crm/leads`, and confirm repeat delivery does not create another lead. Live delivery has not yet been tested. Meta signatures and Google webhook keys are checked; missing configuration fails closed. Failed lead saves return retryable errors.

For ads landing on website forms, use UTMs such as `utm_source=google&utm_medium=cpc&utm_campaign=aviation` or `utm_source=meta&utm_medium=paid_social&utm_campaign=aviation`. UTMs and Google click IDs are retained for the browser session and stored with the lead activity. A Facebook click ID alone does not imply paid traffic. This is lead-source attribution, not a Google conversion tag or Meta Pixel/Conversions API implementation.

The WhatsApp queue's daily Vercel cron requires `CRON_SECRET`. Messaging requires configured providers and approved templates where applicable. No test emails, WhatsApp messages or campaigns were sent during implementation.

## Staff and attachments

To create another staff login, set `CRM_STAFF_PASSWORD` privately in your local environment (12+ characters, at most 72 UTF-8 bytes) and run `npm run crm:create-staff`. The prompt collects name, email, employee code and ADMIN/EMPLOYEE role. It refuses to overwrite an existing account. Remove the temporary password variable afterwards. There is no public staff registration.

Task files up to 4 MB can be stored in PostgreSQL and downloaded through authenticated routes. The upload limit is 4 MB. Configure Cloudinary for avatars and optional attachment CDN storage. Local filesystem uploads are not used for persistent production storage.

## Schema migrations

Committed migrations live in `supabase/migrations`; Prisma's schema generates the application client, not migration history. Do not use `prisma migrate deploy` or `prisma db push` for this database because those do not preserve the SQL role/RLS setup.

The two SQL migrations have already been applied to the project through Supabase's migration tool. For a new empty project, apply them in timestamp order with Supabase's migration tooling. The role migration intentionally creates `eea_crm_server` with NOLOGIN: provision a strong role password and enable LOGIN through a trusted administrative connection as a separate private operation, then configure runtime URLs. Never place that password in a migration.

For future changes, create a file with `supabase migration new <name>`, review its SQL, apply through the same migration workflow, update `prisma/schema.prisma`, and run `npm run crm:generate`. Before switching to CLI-managed pushes, reconcile remote migration version IDs with the files; MCP-applied versions may differ. Do not blindly replay the initial migrations on the existing project.

## Verification

Run `npm run test:crm`, `npm run lint`, `npm run build`, then `python scripts/verify-seo.py`.

Automated coverage includes inbound deduplication, ad webhook authentication and failure responses, website attribution/persistence, CSV mapping, dashboard KPIs, junk stage and task-file access. Browser checks cover sign-in, anonymous access denial, desktop/mobile layout, lead creation/status updates, follow-ups and the main CRM screens. Supabase's security advisor returned no findings after the RLS setup. The in-memory login/contact rate limits are per process; use platform or shared-store rate limits for stronger protection across serverless instances.
