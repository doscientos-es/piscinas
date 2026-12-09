-- Keep generated monthly invoice concepts in Spanish for existing installations.

create or replace function public.localize_system_invoice_line()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.contract_id is not null then
    select
      'Mantenimiento piscina · ' || installation.name || ' · ' ||
        contract.visits_per_week || ' visita(s) por semana'
    into new.description
    from public.contracts as contract
    join public.installations as installation on installation.id = contract.installation_id
    where contract.id = new.contract_id;
  elsif new.visit_id is not null and new.unit_price = 0 and new.vat_rate = 0 then
    select
      'Mantenimiento incluido · ' ||
        to_char(intervention.completed_at at time zone 'Europe/Madrid', 'DD/MM/YYYY HH24:MI')
    into new.description
    from public.interventions as intervention
    where intervention.visit_id = new.visit_id
    order by intervention.completed_at desc
    limit 1;
  end if;

  return new;
end;
$$;

drop trigger if exists localize_system_invoice_line on public.invoice_lines;

create trigger localize_system_invoice_line
before insert or update of description, contract_id, visit_id on public.invoice_lines
for each row
execute function public.localize_system_invoice_line();

-- Re-save only system-generated sources so existing drafts are normalized too.
update public.invoice_lines
set description = description
where contract_id is not null
   or (visit_id is not null and unit_price = 0 and vat_rate = 0);