do $$
declare
  child_table regclass;
  fragrance_fk record;
  cascade_definition text;
begin
  foreach child_table in array array[
    'public.fragrance_accords'::regclass,
    'public.fragrance_characters'::regclass,
    'public.reviews'::regclass
  ]
  loop
    select
      fk.conname as name,
      fk.confdeltype as delete_action,
      pg_get_constraintdef(fk.oid) as definition
    into strict fragrance_fk
    from pg_constraint fk
    join pg_attribute child_column
      on child_column.attrelid = fk.conrelid
      and child_column.attnum = fk.conkey[1]
    join pg_attribute parent_column
      on parent_column.attrelid = fk.confrelid
      and parent_column.attnum = fk.confkey[1]
    where fk.contype = 'f'
      and fk.conrelid = child_table
      and fk.confrelid = 'public.fragrances'::regclass
      and cardinality(fk.conkey) = 1
      and child_column.attname = 'fragrance_id'
      and parent_column.attname = 'id';

    if fragrance_fk.delete_action = 'c' then
      continue;
    end if;

    -- Keep the existing constraint name, update action, and deferral settings.
    cascade_definition := regexp_replace(
      fragrance_fk.definition,
      ' ON DELETE (NO ACTION|RESTRICT|SET NULL|SET DEFAULT)( \([^)]*\))?',
      ' ON DELETE CASCADE'
    );

    if cascade_definition = fragrance_fk.definition then
      cascade_definition := regexp_replace(
        cascade_definition,
        '(REFERENCES [^(]+\([^)]*\))',
        '\1 ON DELETE CASCADE'
      );
    end if;

    execute format(
      'alter table %s drop constraint %I, add constraint %I %s',
      child_table,
      fragrance_fk.name,
      fragrance_fk.name,
      cascade_definition
    );
  end loop;
end;
$$;
