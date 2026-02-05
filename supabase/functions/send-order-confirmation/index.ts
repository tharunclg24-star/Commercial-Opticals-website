
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

const EMAIL_FROM = "MM Opticals <orders@mmopticals.com>"; // Update this after verification!
const OWNER_PHONE = "919876543210"; // Update with real owner phone

// Email Template Function
const generateEmailHtml = (order: any) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 40px auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
    .header { background-color: #1A1A1A; padding: 40px 20px; text-align: center; }
    .header h1 { color: #C5A059; margin: 0; font-family: serif; font-size: 28px; letter-spacing: 2px; }
    .content { padding: 40px 30px; color: #333333; }
    .greeting { font-size: 20px; font-weight: bold; margin-bottom: 20px; color: #1A1A1A; }
    .order-details { width: 100%; border-collapse: collapse; margin: 30px 0; }
    .order-details th { text-align: left; padding: 10px; border-bottom: 2px solid #f4f4f4; color: #888; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; }
    .order-details td { padding: 15px 10px; border-bottom: 1px solid #f4f4f4; font-size: 16px; }
    .total-row td { font-weight: bold; color: #C5A059; font-size: 18px; border-top: 2px solid #1A1A1A; border-bottom: none; }
    .cta-button { display: inline-block; background-color: #1A1A1A; color: #C5A059; padding: 15px 30px; text-decoration: none; border-radius: 4px; font-weight: bold; margin-top: 20px; width: 100%; text-align: center; box-sizing: border-box; }
    .footer { background-color: #f9f9f9; padding: 30px; text-align: center; font-size: 12px; color: #888; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>MM OPTICALS</h1>
    </div>
    <div class="content">
      <div class="greeting">Thank You, ${order.customer_name}</div>
      <p>Your vision is our priority. We have received your order and are preparing it with care.</p>
      
      <table class="order-details">
        <thead>
          <tr>
            <th>Item</th>
            <th align="right">Price</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>${order.product_name}</strong><br>
              <span style="font-size: 14px; color: #666;">${order.prescription_type}</span>
            </td>
            <td align="right">₹${order.price}</td>
          </tr>
           <tr>
            <td>
              <span style="font-size: 14px; color: #666;">Shipping to: ${order.address}</span>
            </td>
            <td align="right">-</td>
          </tr>
          <tr class="total-row">
            <td>TOTAL</td>
            <td align="right">₹${order.price}</td>
          </tr>
        </tbody>
      </table>

      <a href="https://wa.me/${OWNER_PHONE}?text=Hi, I have a query regarding my order #${order.id}" class="cta-button">
        CONTACT OWNER ON WHATSAPP
      </a>
    </div>
    <div class="footer">
      <p>Order ID: #${order.id}<br>
      © 2026 MM Opticals. All rights reserved.</p>
    </div>
  </div>
</body>
</html>
`;

serve(async (req) => {
    if (req.method !== "POST") {
        return new Response("Method Not Allowed", { status: 405 });
    }

    try {
        const payload = await req.json();
        console.log("Webhook payload received:", payload);

        // The webhook payload structure depends on how it's triggered.
        // Usually: { type: 'INSERT', table: 'orders', record: { ... }, schema: 'public', old_record: null }
        const order = payload.record;

        if (!order || !order.email) {
            console.warn("No order record or email found in payload.");
            return new Response("Skipped: No valid order data", { status: 200 });
        }

        // 1. Send Email via Resend
        const res = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${RESEND_API_KEY}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                from: EMAIL_FROM,
                to: order.email,
                subject: `Order Confirmation #${order.id} - MM Opticals`,
                html: generateEmailHtml(order),
            }),
        });

        const emailResult = await res.json();
        let status = "success";
        let errorMessage = "";

        if (!res.ok) {
            status = "failed";
            errorMessage = JSON.stringify(emailResult);
            console.error("Resend API Error:", emailResult);
        } else {
            console.log("Email sent successfully:", emailResult.id);
        }

        // 2. Log to Database (using Service Role Key to bypass RLS if needed, although insert is usually open)
        // We can use standard fetch to Supabase REST API
        const logRes = await fetch(`${SUPABASE_URL}/rest/v1/email_logs`, {
            method: "POST",
            headers: {
                "apikey": SUPABASE_SERVICE_ROLE_KEY!,
                "Authorization": `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
                "Content-Type": "application/json",
                "Prefer": "return=minimal"
            },
            body: JSON.stringify({
                order_id: order.id,
                recipient: order.email,
                status: status,
                error_message: errorMessage
            })
        });

        if (!logRes.ok) {
            console.error("Failed to log email status:", await logRes.text());
        }

        return new Response(JSON.stringify({ success: true, status }), {
            headers: { "Content-Type": "application/json" },
            status: 200,
        });

    } catch (error) {
        console.error("Function Error:", error);
        return new Response(JSON.stringify({ error: error.message }), {
            headers: { "Content-Type": "application/json" },
            status: 500,
        });
    }
});
