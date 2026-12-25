-- غيّر الإيميل ده لإيميل المدير في السطرين قبل التشغيل
create table if not exists menu (
  id int primary key,
  data jsonb not null
);

alter table menu enable row level security;

create policy "read" on menu
  for select
  using (true);

create policy "admin" on menu
  for all
  to authenticated
  using (auth.jwt()->>'email' = 'admin@example.com')
  with check (auth.jwt()->>'email' = 'admin@example.com');

insert into storage.buckets (id, name, public)
values ('images', 'images', true)
on conflict do nothing;

create policy "upload" on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'images'
    and auth.jwt()->>'email' = 'admin@example.com'
  );
