-- Charte d'engagement des participants ENVOL : signatures en ligne
create table public.charte_signatures (
  id bigint generated always as identity primary key,
  nom text not null check (length(trim(nom)) between 2 and 150),
  telephone text not null check (length(trim(telephone)) between 6 and 30),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and length(email) <= 200),
  age smallint not null check (age between 10 and 99),
  sexe text not null check (sexe in ('Femme','Homme')),
  projet text check (projet is null or length(projet) <= 200),
  droit_image boolean not null,
  accepte boolean not null check (accepte),
  version text not null default 'ENVOL-2026-12',
  created_at timestamptz not null default now()
);
alter table public.charte_signatures enable row level security;
-- Aucun accès direct : tout passe par les fonctions ci-dessous.

create or replace function public.charte_submit(p_nom text, p_telephone text, p_email text, p_age int, p_sexe text, p_projet text, p_droit_image boolean, p_accepte boolean)
returns boolean language plpgsql security definer set search_path to '' as $$
begin
  if p_accepte is not true then raise exception 'conditions non acceptees'; end if;
  if p_droit_image is null then raise exception 'droit a l image non renseigne'; end if;
  insert into public.charte_signatures(nom,telephone,email,age,sexe,projet,droit_image,accepte)
  values (trim(p_nom), trim(p_telephone), lower(trim(p_email)), p_age, p_sexe, nullif(trim(p_projet),''), p_droit_image, true);
  return true;
end $$;
revoke all on function public.charte_submit(text,text,text,int,text,text,boolean,boolean) from public;
grant execute on function public.charte_submit(text,text,text,int,text,text,boolean,boolean) to anon, authenticated;

create or replace function public.charte_admin_data(pin text)
returns jsonb language plpgsql security definer set search_path to '' as $$
begin
  perform private.eval_check_pin(pin);
  return coalesce((select jsonb_agg(to_jsonb(s) order by s.created_at desc) from public.charte_signatures s), '[]'::jsonb);
end $$;
revoke all on function public.charte_admin_data(text) from public;
grant execute on function public.charte_admin_data(text) to anon, authenticated;

create or replace function public.charte_admin_delete(pin text, p_id bigint)
returns boolean language plpgsql security definer set search_path to '' as $$
begin
  perform private.eval_check_pin(pin);
  delete from public.charte_signatures where id = p_id;
  return found;
end $$;
revoke all on function public.charte_admin_delete(text,bigint) from public;
grant execute on function public.charte_admin_delete(text,bigint) to anon, authenticated;
