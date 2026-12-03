# Message to Hamza — Little Makers Astro + Keystatic go-live

Copy-paste this to Hamza (WhatsApp / message). It asks for the only 4 things
blocking the rebuilt site going live. Built 2026-12-03 from
~/workspace/little-makers-keystatic/README.md and .env.example — the rebuild
is complete and verified locally (79 articles: 30 published, 49 drafts,
same URLs, shop kept intact), but it cannot go live without Hamza, who owns
the hamzahameed945/SalRenTax repo.

---

Hi Hamza — Little Makers is rebuilt on Astro with Keystatic as the new
admin, and it's ready to go live on payrentax.me. I just need 4 things
from you, since you own the SalRenTax repo:

1. **Create a GitHub App** (GitHub → Settings → Developer settings →
   GitHub Apps → New GitHub App):
   - Homepage URL: https://payrentax.me
   - Callback URL: https://payrentax.me/api/keystatic/github/oauth/callback
   - Uncheck "Expire user authorization tokens"
   - Permissions: Contents — Read and write; Pull requests — Read and
     write; Metadata — Read-only
2. **Install that app on the hamzahameed945/SalRenTax repo.**
3. **Give me Write access to SalRenTax** (repo → Settings → Collaborators
   → Add people, role Write). Without this I can sign in to the admin but
   every save will fail.
4. **Send me these 4 values:** the App slug, the Client ID, the Client
   secret, and a KEYSTATIC_SECRET (any random 32+ character string, e.g.
   from `openssl rand -hex 32`).

Once I have those, I'll push the new code, set up the Cloudflare Pages
project, and switch payrentax.me over. One trade-off: saving in the new
admin makes a commit and the site rebuilds, so a change goes live in
about a minute instead of instantly.

Thanks!

---

## Notes for Shahwaiz (do not forward)

- Env vars needed on the Cloudflare Pages project (Production): 
  KEYSTATIC_GITHUB_CLIENT_ID, KEYSTATIC_GITHUB_CLIENT_SECRET,
  KEYSTATIC_SECRET, PUBLIC_KEYSTATIC_GITHUB_APP_SLUG, plus
  NODE_ENV=production as a build variable.
- The local-testing callback (http://127.0.0.1:4321/api/keystatic/github/oauth/callback)
  is optional — only add it if Hamza asks; the production callback above
  is the required one.
- Do NOT send Hamza any token/secret of yours in return; he supplies
  these four values, you hand them to Muse, Muse sets them in Pages.
- The old /admin/ panel and its counting bug go away with this move;
  the new admin is at /keystatic.
