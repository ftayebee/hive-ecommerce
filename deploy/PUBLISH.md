# Publishing to hiveecommerce.com (Hostinger)

> **Normal updates no longer use this page.** Site changes go live by pushing to `main` (the `site-publish` GitHub workflow builds and uploads the site), or by pressing **Publish changes** / **Rebuild site** in the admin at https://admin.hiveecommerce.com. Server setup and cutover are in `docs/deploy/ADMIN-PHASE1-RUNBOOK.md`. The manual zip path below is kept as the **fallback** (and the rollback) only.

The upload package is in `deploy/package/`:

| File | Goes to |
|---|---|
| `hive-ecommerce-public_html.zip` | Extract into `public_html/` |
| `hive-config.php` | The folder **above** `public_html` (edit it first) |

## Steps (hPanel, about 5 minutes)

1. **hPanel → Websites → hiveecommerce.com → File Manager**, then open `public_html/`.
2. **Remove the "Coming soon" placeholder:** delete the existing default files in `public_html/` (typically `default.php` or `index.php`). Leave nothing else from the parking page.
3. **Upload** `hive-ecommerce-public_html.zip` into `public_html/`, right-click it → **Extract** → into `public_html/` (not a subfolder). Then delete the zip.
   - Check that `public_html/index.html`, `public_html/.htaccess` and `public_html/api/submit.php` exist. Enable "Show hidden files" to see `.htaccess`.
4. **Form settings:** go up one level from `public_html` (the domain root folder) and upload `hive-config.php`. Edit it there:
   - `to`: the inbox that should receive leads
   - `from` and `smtp.user`: a mailbox you create in **hPanel → Emails** (e.g. `website@hiveecommerce.com`)
   - `smtp.pass`: that mailbox's password
5. **hPanel → Advanced → PHP Configuration:** choose PHP **8.1 or newer**.
6. **hPanel → Security → SSL:** make sure SSL is active. The site forces `https://hiveecommerce.com`.
7. **Test:** open https://hiveecommerce.com, then submit the forms at `/growth-audit/` and `/contact/` and confirm the emails arrive.
8. **Google Search Console:** add the domain and submit `https://hiveecommerce.com/sitemap.xml`.

## Updating later (manual fallback)

Run `npm run generate`, rebuild the zip (or upload `.output/public/` by FTP), delete the old `public_html/_nuxt/` folder, then extract the new files over the top. `hive-config.php` stays where it is.
