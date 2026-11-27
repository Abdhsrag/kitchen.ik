-- For projects using the original Kitchanik schema. Keeps existing products,
-- orders, categories and images intact; only adds the simplified category field.
alter table public.products add column if not exists category text not null default '';
update public.products p set category = c.name from public.categories c where p.category_id = c.id and p.category = '';
