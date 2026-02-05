# Email System Integration Guide

This guide explains how to deploy the automated email confirmation system we've built.

## Prerequisites
1. **Supabase CLI**: You need to handle this via terminal.
   - Run `npm install -g supabase` or use `npx supabase`.
2. **Resend Account**: 
   - Sign up at [Resend.com](https://resend.com).
   - Get your **API Key**.
   - Verify your **Sender Domain** (or use `onboarding@resend.dev` for testing).

## Step 1: Create the Logs Table
1. Go to your Supabase **SQL Editor**.
2. Open the file `supabase/email_logs.sql` in your project (I created it for you).
3. Copy its content and **Run** it in the SQL Editor.
   - This creates the `email_logs` table to track sent emails.

## Step 2: Deploy the Edge Function
We need to deploy the code located in `supabase/functions/send-order-confirmation`.

1. **Login to Supabase CLI** (if not already):
   ```bash
   npx supabase login
   ```
2. **Link your project** (Get your Reference ID from Project Settings > General):
   ```bash
   npx supabase link --project-ref <your-project-id>
   ```
3. **Set Environment Variables** (Secrets):
   Run these commands in your terminal to securely store keys for the function:
   ```bash
   npx supabase secrets set RESEND_API_KEY=re_123456789
   npx supabase secrets set SUPABASE_URL=https://your-project.supabase.co
   npx supabase secrets set SUPABASE_SERVICE_ROLE_KEY=eyJ... (Get this from Settings > API > service_role)
   ```
4. **Deploy the Function**:
   ```bash
   npx supabase functions deploy send-order-confirmation --no-verify-jwt
   ```
   *Note: `--no-verify-jwt` is important if you want the Database Webhook (which is internal) to trigger it without needing a user session token manually passed.*

## Step 3: Configure the Database Webhook
Now we tell Supabase to run that function whenever a new Order is created.

1. Go to **Database > Webhooks** in your Supabase Dashboard.
2. Click **Create a new webhook**.
3. **Name**: `send-email-on-order`
4. **Table**: Select `orders`.
5. **Events**: Check `INSERT`.
6. **Type**: `HTTP Request`.
7. **HTTP Method**: `POST`.
8. **URL**: Enter your Function URL. 
   - To find it, go to the **Edge Functions** tab in dashboard.
   - It looks like: `https://<project-ref>.supabase.co/functions/v1/send-order-confirmation`.
9. **HTTP Headers**:
   - Add `Authorization`: `Bearer <your-anon-key>`.
10. Click **Confirm**.

## Verification
1. Place a new order on your website.
2. Check the `email_logs` table in Supabase. You should see a new row with `status: success`.
3. Check the email inbox provided in the order.

---
**Note:** If you are using the free Resend plan, you can only send emails to **your own email address** until you verify a domain. Make sure to use your registered email when placing test orders!
