# Supabase Storage Ready

Effective mode: browser-ready

## Foundation
- Plan upload helpers separately from CRUD helpers.
- Reserve public buckets for publicly shareable assets.
- Use signed URLs or server-side handling for private files.
- Keep image/file metadata next to the data model.

## Ready-to-use helper ideas
- uploadFile(bucket, path, file)
- publicUrl(bucket, path)
- storage metadata rows for asset references
