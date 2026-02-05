# 👓 Madurai Meenakshi Optical - Admin Guide

Welcome to your store management guide. You can manage your products and business details without touching any complex code.

## 🚀 How to Add New Glasses to Your Store

Follow these 3 simple steps to update your collection:

### 1. Upload the Image
- Take a high-quality photo of your frames (Square **1:1 ratio** is best for the grid).
- Save it in the folder: `public/products/`
- Give it a simple name like `gold-aviator.webp` (or `.jpg`).

### 2. Update the Product List
- Open the file `products.json` in the main folder.
- Add a new entry (or edit an existing one) like this:

```json
{
  "id": 4,
  "name": "Luxury Gold Aviator",
  "price": 4500,
  "imagePath": "/products/gold-aviator.webp",
  "description": "Premium 24k gold-plated frames with UV400 protection.",
  "frameType": "Aviator"
}
```

### 3. Save and Refresh
- Save the file.
- The website will automatically create a new product card with your image, price, and description.

---

## 📞 Managing Customer Contact
To update your WhatsApp number or consultation message:
1. Open `src/components/Footer.tsx`.
2. Find the `whatsappUrl` variable at the top of the component.
3. Update the phone number and message as needed.

## 💳 Payment Setup
The store is integrated with **Razorpay**. To move from testing to live payments:
1. Get your **Key ID** and **Key Secret** from your Razorpay Dashboard.
2. Add them to your environment variables (`.env.local` file):
   ```
   NEXT_PUBLIC_RAZORPAY_KEY_ID=your_key_id
   RAZORPAY_KEY_ID=your_key_id
   RAZORPAY_KEY_SECRET=your_key_secret
   ```

---
*Developed with excellence by Antigravity for Madurai Meenakshi Optical.*
