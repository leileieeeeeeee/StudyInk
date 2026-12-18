begin;
create table public.studyink_owners (
  user_id uuid primary key references auth.users(id) on delete cascade,
  singleton boolean not null default true unique check (singleton)
);
create table public.studyink_submissions (
  owner_id uuid not null default auth.uid() references public.studyink_owners(user_id) on delete cascade,
  item_id text not null check (item_id ~ '^[a-z0-9]{6,16}-[a-z0-9]{5,16}$'),
  lesson smallint not null check (lesson between 1 and 86),
  sent_at bigint not null check (sent_at > 0),
  feedback jsonb check (jsonb_typeof(feedback)='object' and octet_length(feedback::text)<64000),
  primary key (owner_id,item_id)
);
create table public.studyink_requests (
  owner_id uuid not null default auth.uid() references public.studyink_owners(user_id) on delete cascade,
  request_id uuid not null,
  requested_at timestamptz not null default now(),
  primary key (owner_id,request_id)
);
create index studyink_requests_time on public.studyink_requests (owner_id,requested_at desc);
alter table public.studyink_owners enable row level security;
alter table public.studyink_submissions enable row level security;
alter table public.studyink_requests enable row level security;
revoke all on public.studyink_owners,public.studyink_submissions,public.studyink_requests from anon,authenticated,public;
grant select on public.studyink_owners,public.studyink_submissions,public.studyink_requests to authenticated;
grant insert(item_id,lesson,sent_at,feedback),update(feedback) on public.studyink_submissions to authenticated;
grant insert(request_id) on public.studyink_requests to authenticated;
create policy studyink_membership on public.studyink_owners for select to authenticated using (user_id=(select auth.uid()));
create policy studyink_read on public.studyink_submissions for select to authenticated using (owner_id=(select auth.uid()));
create policy studyink_submit on public.studyink_submissions for insert to authenticated
  with check (owner_id=(select auth.uid()) and owner_id in (select user_id from public.studyink_owners));
create policy studyink_feedback on public.studyink_submissions for update to authenticated
  using (owner_id=(select auth.uid()) and feedback is null)
  with check (owner_id=(select auth.uid()) and feedback is not null);
create policy studyink_usage on public.studyink_requests for select to authenticated using (owner_id=(select auth.uid()));
create policy studyink_attempt on public.studyink_requests for insert to authenticated
  with check (owner_id=(select auth.uid()) and owner_id in (select user_id from public.studyink_owners));
create function public.studyink_check_limit() returns trigger language plpgsql security invoker set search_path='' as $$
begin
  perform pg_advisory_xact_lock(hashtextextended('studyink:' || new.owner_id::text,0));
  if exists (select 1 from public.studyink_requests where owner_id=new.owner_id and requested_at>now()-interval '24 hours'
    having count(*)>=30 or count(*) filter(where requested_at>now()-interval '1 minute')>=8)
  then raise sqlstate 'PT429' using message='StudyInk quota'; end if;
  return new;
end $$;
revoke execute on function public.studyink_check_limit() from public,anon,authenticated;
create trigger studyink_limit before insert on public.studyink_requests for each row execute function public.studyink_check_limit();
create policy studyink_object_read on storage.objects for select to authenticated using (
  bucket_id='studyink-pages' and (storage.foldername(name))[1]=(select auth.uid()::text)
  and (select auth.uid()) in (select user_id from public.studyink_owners)
);
create policy studyink_object_create on storage.objects for insert to authenticated with check (
  bucket_id='studyink-pages' and (storage.foldername(name))[1]=(select auth.uid()::text)
  and name ~ '^[a-f0-9-]{36}/[a-z0-9]{6,16}-[a-z0-9]{5,16}\.json$'
  and (select auth.uid()) in (select user_id from public.studyink_owners)
);
-- Grant the approved Auth user membership separately in a trusted SQL session.
commit;
