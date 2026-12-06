begin;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portal-photos', 'portal-photos', false, 4194304, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Keep this bucket server-only even if the project has broader Storage policies.
create policy portal_photos_server_only on storage.objects as restrictive
for all to anon, authenticated
using (bucket_id <> 'portal-photos') with check (bucket_id <> 'portal-photos');

create index portal_published_photo_refs on public.portal_content using gin (data jsonb_path_ops)
where status = 'published' and kind in ('leader', 'album');

create function public.portal_console_change(p_actor uuid, p_action text, p_id uuid, p_item jsonb)
returns uuid language plpgsql security invoker set search_path = '' as $$
declare result uuid; target_kind text; audit_action text;
begin
  case p_action
    when 'content.status' then
      update public.portal_content
      set status = p_item->>'status', updated_at = now()
      where id = p_id
      returning id, kind into result, target_kind;
      audit_action := p_action || '.' || (p_item->>'status');
    when 'membership.save' then
      target_kind := 'membership';
      if p_id is null then
        insert into public.portal_submissions (kind, payload, fingerprint)
        values ('membership', p_item, 'console:' || p_actor::text)
        returning id into result;
        audit_action := 'membership.added';
      else
        update public.portal_submissions
        set payload = (payload - 'website') || p_item
        where id = p_id and kind = 'membership'
        returning id into result;
        audit_action := 'membership.updated';
      end if;
    else
      raise exception using errcode = '22023', message = 'Unknown action';
  end case;
  if result is null then raise exception using errcode = 'PT404', message = 'Record not found'; end if;
  insert into public.portal_admin_audit (actor_id, action, target, target_id)
  values (p_actor, audit_action, target_kind, result);
  return result;
end
$$;

revoke all on function public.portal_console_change(uuid,text,uuid,jsonb) from public, anon, authenticated;
grant execute on function public.portal_console_change(uuid,text,uuid,jsonb) to service_role;

insert into public.portal_content (kind, slug, title, body, data, status) values
  ('resource', 'tapsa-constitution', 'TAPSA Constitution 2021 (Revised 2025)',
   'The supplied national TAPSA Constitution, revised in 2025.',
   '{"category":"Constitution & Guides","yearOfStudy":"All Years","fileType":"PDF","fileUrl":"/files/constitution.pdf"}',
   'published'),
  ('album', 'tapsa-day', 'TAPSA Day photo archive', '',
   jsonb_build_object('date', '', 'occasion', 'TAPSA Day', 'photos', (
     select jsonb_agg(jsonb_build_object('url', '/images/tapsa-day/' || filename, 'caption', 'TAPSA Day archive photo ' || position) order by position)
     from unnest(array[
       'picture-outside.webp', '2T7A1432.webp', '2T7A1453.webp', '2T7A1492.webp', '2T7A1573.webp',
       'picture-outide-pharmacy-tapsa.webp', 'tapsa-inside-image.webp', 'tapsa-pharamcy-image-3.webp',
       'tapsa-pharmacy-in-a-room.webp', 'tapsa-girls.webp'
     ]) with ordinality as source(filename, position)
   )),
   'published')
on conflict (kind, slug) do nothing;

-- Make supplied portraits editable immediately without assigning unverified names.
insert into public.portal_content (kind, slug, title, data, status)
select 'leader', source.slug, source.role,
  jsonb_build_object('role', source.role, 'term', '', 'image', '/images/leadership/' || source.filename), 'published'
from (values
  ('chairperson', 'Chairperson', 'chairperson.jpeg'),
  ('vice-chairperson', 'Vice Chairperson', 'vicechairperson.jpeg'),
  ('general-secretary', 'General Secretary', 'generalsecretary.jpeg'),
  ('treasurer', 'Treasurer', 'treasurer.jpeg')
) as source(slug, role, filename)
where not exists (select 1 from public.portal_content where kind = 'leader' and status in ('published', 'archived'))
on conflict (kind, slug) do nothing;

commit;
