# Deploying with Neon

The app reads from Postgres when `DATABASE_URL` is set. Without it, it builds an in-memory database from `content/` (fine for local work).

1. **Create a Neon project** (any region near your host). Copy the connection string for the default (admin) role.
2. **Create the table and load content** from your machine with the admin string. Never commit it; put it only in your shell:
   ```bash
   DATABASE_URL='postgresql://…' pnpm db:seed
   ```
3. **Make a read-only role for the app** (Neon console, or in the SQL editor), then grant it read access:
   ```sql
   CREATE ROLE app_reader LOGIN PASSWORD '<generate a long random one>';
   GRANT USAGE ON SCHEMA public TO app_reader;
   GRANT SELECT ON typefaces TO app_reader;
   ```
4. **Set `DATABASE_URL` on the host** to the `app_reader` connection string (keep `sslmode=require`). The app refuses `sslmode=disable`.
5. **Re-run step 2** with the admin string whenever `content/` changes. The deployed app never writes.

Notes
- The plate route reads font files from `public/fonts/` and content from `content/` at runtime only when there is no `DATABASE_URL`; with Neon it reads rows. Font files are still served from `public/`.
- If a connection string is ever pasted somewhere public, rotate that role's password in Neon straight away.
