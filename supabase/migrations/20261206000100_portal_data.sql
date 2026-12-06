begin;
create table public.portal_content (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('news','event','resource','album','leader')),
  slug text not null,
  title text not null,
  body text not null default '',
  data jsonb not null default '{}',
  status text not null default 'draft' check (status in ('draft','published','archived')),
  updated_at timestamptz not null default now(),
  unique (kind, slug)
);
create table public.portal_submissions (
  id uuid primary key default gen_random_uuid(),
  reference text unique not null default ('TAPSA-' || upper(replace(gen_random_uuid()::text, '-', ''))),
  kind text not null check (kind in ('membership','contact','feedback','newsletter','resource-request','mentorship','outreach')),
  payload jsonb not null,
  status text not null default 'new' check (status in ('new','reviewed','approved','rejected','archived')),
  fingerprint text not null,
  created_at timestamptz not null default now()
);
create unique index portal_membership_registration on public.portal_submissions (upper(payload->>'regNumber')) where kind='membership';
create unique index portal_newsletter_email on public.portal_submissions (lower(payload->>'email')) where kind='newsletter';
create index portal_rate_idx on public.portal_submissions(fingerprint, created_at desc);
create index portal_inbox_idx on public.portal_submissions(kind, created_at desc);
create index portal_publish_idx on public.portal_content(kind, status, updated_at desc);
create table public.portal_admin_audit (
  id bigint generated always as identity primary key,
  actor_id uuid not null,
  action text not null,
  target text not null,
  target_id uuid,
  created_at timestamptz not null default now()
);
alter table public.portal_content enable row level security;
alter table public.portal_submissions enable row level security;
alter table public.portal_admin_audit enable row level security;
revoke all on public.portal_content, public.portal_submissions, public.portal_admin_audit from public, anon, authenticated, service_role;
grant select, insert, update on public.portal_content, public.portal_submissions to service_role;
grant select, insert on public.portal_admin_audit to service_role;
grant usage on sequence public.portal_admin_audit_id_seq to service_role;

create function public.portal_submit(p_kind text, p_payload jsonb, p_fingerprint text)
returns text language plpgsql security invoker set search_path = '' as $$
declare result text;
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_fingerprint, 0));
  if (select count(*) from public.portal_submissions where fingerprint=p_fingerprint and created_at > now()-interval '15 minutes') >= 12 then
    raise exception using errcode='PT429', message='Too many requests';
  end if;
  insert into public.portal_submissions(kind,payload,fingerprint) values(p_kind,p_payload,p_fingerprint) returning reference into result;
  return result;
end
$$;

create function public.portal_manage(p_actor uuid,p_action text,p_id uuid,p_item jsonb)
returns uuid language plpgsql security invoker set search_path = '' as $$
declare result uuid; target_kind text;
begin
  if p_action='content.save' then
    target_kind:=p_item->>'kind';
    if p_id is null then
      insert into public.portal_content(kind,slug,title,body,data,status)
        values(target_kind,p_item->>'slug',p_item->>'title',p_item->>'body',p_item->'data',p_item->>'status')
        returning id into result;
    else
      update public.portal_content set slug=p_item->>'slug',title=p_item->>'title',body=p_item->>'body',data=p_item->'data',
        status=p_item->>'status',updated_at=now() where id=p_id and kind=target_kind returning id into result;
    end if;
  elsif p_action='content.archive' then
    update public.portal_content set status='archived',updated_at=now() where id=p_id returning id,kind into result,target_kind;
  elsif p_action='submission.status' then
    update public.portal_submissions set status=p_item->>'status' where id=p_id returning id,kind into result,target_kind;
  else
    raise exception using errcode='22023',message='Unknown action';
  end if;
  if result is null then raise exception using errcode='PT404',message='Record not found'; end if;
  insert into public.portal_admin_audit(actor_id,action,target,target_id)
    values(p_actor,p_action || case when p_action='submission.status' then '.' || (p_item->>'status') else '' end,target_kind,result);
  return result;
end
$$;
revoke all on function public.portal_submit(text,jsonb,text), public.portal_manage(uuid,text,uuid,jsonb) from public,anon,authenticated;
grant execute on function public.portal_submit(text,jsonb,text), public.portal_manage(uuid,text,uuid,jsonb) to service_role;
commit;