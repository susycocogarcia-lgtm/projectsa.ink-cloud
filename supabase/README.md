# Supabase Storage setup

The dashboard uses a private Storage bucket named `projectsa-user-files`. Each
account's objects are stored under a folder named with its Supabase user ID.
The migration adds owner-only access policies, a 100 MB per-account quota,
a 20 MB image limit, and tables for pins, slideshows, and memories.

To enable cloud files:

1. Open the project's Supabase Dashboard and go to **SQL Editor**.
2. Open `migrations/20261128000000_projectsa_file_storage.sql`, copy its
   contents into a new SQL query, and run it.
3. Sign in to the dashboard and upload a file to confirm the bucket is ready.

Uploads, edits, and deletes are performed in Supabase Storage. Pins and
collections are saved in the account's Supabase database rows. Songs must be
uploaded as audio files before they can be attached to a slideshow or memory.
Existing demo media entries are not migrated; the built-in how-to tutorial
remains available in the app.
