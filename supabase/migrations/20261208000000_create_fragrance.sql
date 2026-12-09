create function public.create_fragrance(
  fragrance_name text,
  fragrance_brand text,
  accord_ids bigint[],
  character_ids bigint[],
  brian_review text,
  cathy_review text
)
returns void
language plpgsql
security invoker
set search_path = ''
as $$
declare
  new_fragrance_id public.fragrances.id%type;
begin
  if coalesce(fragrance_name, '') !~ '[^[:space:]]'
    or coalesce(fragrance_brand, '') !~ '[^[:space:]]' then
    raise exception 'Name and brand are required.' using errcode = '22023';
  end if;

  insert into public.fragrances (name, brand)
  values (btrim(fragrance_name), btrim(fragrance_brand))
  returning id into new_fragrance_id;

  insert into public.fragrance_accords (fragrance_id, accord_id)
  select new_fragrance_id, accord_id
  from pg_catalog.unnest(accord_ids) as selected_accords(accord_id);

  insert into public.fragrance_characters (fragrance_id, character_id)
  select new_fragrance_id, character_id
  from pg_catalog.unnest(character_ids) as selected_characters(character_id);

  insert into public.reviews (fragrance_id, user_id, review)
  select new_fragrance_id, user_id, review
  from (values (1, brian_review), (2, cathy_review)) as comments(user_id, review)
  where review ~ '[^[:space:]]';
end;
$$;

revoke execute on function public.create_fragrance(text, text, bigint[], bigint[], text, text) from public;
grant execute on function public.create_fragrance(text, text, bigint[], bigint[], text, text) to anon, authenticated;
