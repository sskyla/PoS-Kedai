create or replace function public.create_transaction(
  p_code text,
  p_customer text,
  p_order_type text,
  p_payment_method text,
  p_subtotal integer,
  p_discount integer,
  p_total integer,
  p_cash integer,
  p_change integer,
  p_items jsonb
) returns uuid
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_transaction_id uuid;
begin
  if p_items is null or jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then
    raise exception 'Keranjang masih kosong';
  end if;

  insert into public.transactions (
    code,
    customer,
    order_type,
    payment_method,
    subtotal,
    discount,
    total,
    cash,
    change
  )
  values (
    p_code,
    p_customer,
    p_order_type,
    p_payment_method,
    p_subtotal,
    p_discount,
    p_total,
    p_cash,
    p_change
  )
  returning id into v_transaction_id;

  insert into public.transaction_items (
    transaction_id,
    product_name,
    unit_price,
    quantity,
    line_total
  )
  select
    v_transaction_id,
    item->>'name',
    (item->>'price')::integer,
    (item->>'quantity')::integer,
    (item->>'line_total')::integer
  from jsonb_array_elements(p_items) as elem(item);

  return v_transaction_id;
end;
$$;

revoke all on function public.create_transaction(text, text, text, text, integer, integer, integer, integer, integer, jsonb) from public;
revoke all on function public.create_transaction(text, text, text, text, integer, integer, integer, integer, integer, jsonb) from anon;
grant execute on function public.create_transaction(text, text, text, text, integer, integer, integer, integer, integer, jsonb) to authenticated;

notify pgrst, 'reload schema';
