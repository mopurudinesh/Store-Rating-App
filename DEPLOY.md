# Deploy Rate Store

Use the current project on GitHub. Keep backend/.env, node_modules, local uploads
and the Windows launcher out of the commit. The steps below create an empty
deployment. They do not copy local accounts, reviews or photos.

1. In [TiDB Cloud](https://tidbcloud.com/), create a MySQL-compatible Starter
   instance with free quota and no paid spending. Choose Singapore if available.
   In SQL Editor run `CREATE DATABASE store_rating;` on the new instance.
   Use Connect to get the public hostname, full username (including prefix)
   and password. Use TLS and port 4000. The app creates its tables on startup.
2. In [Render](https://dashboard.render.com/), choose New → Blueprint and
   connect mopurudinesh/Store-Rating-App on main. Use render.yaml from the root.
   Confirm one Free web service. Enter DB_HOST (hostname only), DB_USER and
   DB_PASSWORD from TiDB. Set ADMIN_EMAIL to your email and ADMIN_PASSWORD
   to a new random 16-character password with uppercase and punctuation.
   Render generates SESSION_SECRET. Keep all secrets in Render.
3. Check /api/health on the HTTPS Render URL. Expect `{"ok":true}`.
   Copy the origin without /api or a trailing slash.
4. In [Vercel](https://vercel.com/new), import the same repository on Hobby,
   select frontend as Root Directory and Vite as framework. Add RENDER_API_URL
   with the Render origin before deployment. Leave VITE_API_URL unset.
   Redeploy after changing RENDER_API_URL.
5. Visit /api/health on the Vercel site. Sign in, refresh to verify the session,
   and sign out. Test a store, customer review and photo after a Render restart.
   The free backend can take time to wake after inactivity.
