begin;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('membership-receipts', 'membership-receipts', false, 4194304, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy membership_receipts_server_only on storage.objects as restrictive
for all to anon, authenticated
using (bucket_id <> 'membership-receipts') with check (bucket_id <> 'membership-receipts');

commit;
