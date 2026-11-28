# Supabase Storage setup

The dashboard uses a private Storage bucket named `projectsa-user-files`. Each
account's objects are stored under a folder named with its Supabase user ID.
The migration adds owner-only access policies, a 100 MB per-object Storage cap,
and tables for pins, slideshows, memories, and account storage limits. Each
account's `storage_limit_mb` defaults to 20 MB and can be changed in the
`projectsa_storage_limits` table in Supabase Table Editor. The dashboard checks
this value before uploads; photos are separately limited to 20 MB. The account
quota check is enforced by the dashboard, while Storage enforces ownership and
the 100 MB per-object cap.

To enable cloud files:

1. Open the project's Supabase Dashboard and go to **SQL Editor**.
2. Open `migrations/20261128000000_projectsa_file_storage.sql`, copy its
   contents into a new SQL query, and run it. If you already ran an earlier
   version, run this updated script again to create the storage-limit table and
   replace the Storage policies.
3. Sign in to the dashboard and upload a file to confirm the bucket is ready.

Uploads, edits, and deletes are performed in Supabase Storage. Pins and
collections are saved in the account's Supabase database rows. Storage-limit
rows are created automatically for existing and new accounts. After changing a
limit in Table Editor, reload the dashboard to apply it. Songs must be uploaded
as audio files before they can be attached to a slideshow or memory.
The PDF and rich-text document editors use the pinned `pdf-lib` browser build
from jsDelivr.
Existing demo media entries are not migrated; the built-in how-to tutorial
remains available in the app.
