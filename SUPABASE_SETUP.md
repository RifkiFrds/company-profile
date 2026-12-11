# Supabase setup — PT. Sorong Energi Tbk. contact form

## Status

| Step | State |
| --- | --- |
| Client integration (`submit_corporate_inquiry` RPC + error handling + demo fallback) | ✅ done, built & tested |
| Migration SQL (`supabase/migrations/20261211_create_corporate_inquiries.sql`) | ✅ written, ready to apply |
| Supabase project | ⚠️ **blocked** — your org hit the free-plan limit (2 active free projects) |

Error returned by Supabase:

```
The following organization members have reached their maximum limits for the number of
active free projects within organizations where they are an administrator or owner:
muhamadrifkifirdaus22@gmail.com (2 project limit)
```

Active free projects: `janjiKuMoney`, `sales-crm` — plus `padel-book` which is `INACTIVE`.

Nothing was created or modified on any existing project.

## Option A — proceed in demo mode for now

The site is fully interactive without a backend: the contact form validates, shows a
loading state, then a success screen with a generated reference, and the card badge
reads **DEMO MODE**. No data leaves the browser.

## Option B — create a dedicated project (pick one)

1. **Pause an unused free project** (e.g. `padel-book` if it is no longer needed — it is
   already `INACTIVE`) or upgrade the org plan, then I create
   `sorong-energi-corporate` in `ap-southeast-1` (Singapore).
2. **Use an existing project** — I apply the migration to `sales-crm` or `janjiKuMoney`.
   The table is namespaced `public.corporate_inquiries` and write-only from the browser,
   but it does live in that project's database.

## Once a project exists, the remaining steps are:

```bash
# 1. apply schema + RLS + rate limit
supabase link --project-ref <ref>
supabase db push          # or paste the migration into the SQL editor

# 2. wire the browser
printf 'VITE_SUPABASE_URL=https://<ref>.supabase.co\n'  > .env
printf 'VITE_SUPABASE_ANON_KEY=<publishable anon key>\n' >> .env

# 3. rebuild the single-file prototype
npm run build && cp dist/index.html ../sorong-energi-prototype.html
```

Then submit the form once and confirm the row:

```sql
select reference, full_name, company, category, status, submitted_at
from public.corporate_inquiries
order by submitted_at desc limit 5;
```

## Security model (as implemented)

- `corporate_inquiries` has **RLS enabled and forced**.
- Only policy: `INSERT` for role `anon`, restricted to `status = 'new'` and
  `source = 'corporate_profile_web'`. There is **no SELECT/UPDATE/DELETE** policy —
  browsers cannot read, alter or enumerate inquiries.
- The form calls `public.submit_corporate_inquiry(...)` (SECURITY DEFINER) which inserts
  and returns **only** `reference` + `submitted_at`, so the reference number reaches the
  visitor without exposing the table.
- Server-side guards: `CHECK` constraints on every field (length, email pattern, category
  enum), a BEFORE INSERT trigger that trims/normalises and forces server timestamps, and a
  rate limit of **5 submissions per email per hour**.
- The publishable/anon key is safe to inline in the static build because of the above;
  the service-role key is never used client-side.

## Rotating the key

If you ever need to revoke the embedded key, create a replacement in the Supabase
dashboard (**Project Settings → API keys**), rebuild with the new value, and delete the old
key. No server code changes required.
