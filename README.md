# Kitchanik

Arabic kitchenware catalogue for Assiut. Customers contact the store by phone or WhatsApp; an admin adds, edits, and deletes products. Built with Next.js (JavaScript) and Supabase.

## Requirements

- Node.js 22 or newer and npm
- A Supabase project and a Vercel account for deployment

## Configure Supabase

1. Create a project at https://supabase.com and open its SQL Editor.
2. For a new project, run `supabase/schema.sql` once. It creates the product table, admin access policies and the `products` image bucket. Existing Kitchanik projects do not need to run it again.
3. Under Authentication > Users, create your admin user with an email and password. Then run the following in the SQL Editor, replacing the email with your admin email:

   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'YOUR_ADMIN_EMAIL';
   ```

4. Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` to the Project URL and publishable (or legacy anon) key from the Supabase project. Never put a secret/service-role key in a `NEXT_PUBLIC_` variable.
5. Set `NEXT_PUBLIC_CONTACT_PHONE` to your call and WhatsApp number in international format, with the Egyptian country code `20` and no `+`, spaces, or punctuation. The call and WhatsApp links are hidden until a number is configured. Use a number registered with WhatsApp.
6. Install dependencies with `npm install` and run `npm run dev`. Visit http://localhost:3000 and http://localhost:3000/admin.
7. Sign in as the admin and add products. The homepage shows clearly labeled demonstration products only when Supabase environment variables are absent.

## Deploy to Vercel

Import this repository into Vercel, set Node.js 22 or newer, add the three public environment variables from `.env.local` in project settings, and deploy. Set them for each relevant environment and redeploy after changes. Supabase can also be connected using its Vercel integration.

The original order tables, if present, are not modified or deleted by the upgrade. For a public launch, review your Supabase security policies, backups and usage limits. The free plan does not include automatic backups.
