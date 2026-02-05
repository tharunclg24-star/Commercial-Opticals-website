# Supabase Integration Guide for Opticals

This guide explains how to transition from `products.json` to a real-time PostgreSQL database using Supabase.

## 1. Create a Supabase Project
1. Go to [Supabase.com](https://supabase.com) and sign up/login.
2. Click **"New Project"**.
3. Select your organization, name the project (e.g., `Opticals`), create a password, and select a region close to you.
4. Click **"Create new project"** and wait for it to initialize.

## 2. Get Your API Keys
1. Once the project is ready, go to **Project Settings** (cog icon at the bottom left).
2. Click on **API** in the sidebar.
3. You will see `Project URL` and `Project API keys` (anon/public).
4. Create a file named `.env.local` in your project root (d:\Opticals\.env.local) and add these keys:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

## 3. Create the Database Tables

### A. Create Products Table
Run this SQL in the **SQL Editor** to create and populate the products table:

```sql
-- Create the products table
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  price NUMERIC NOT NULL,
  "imagePath" TEXT NOT NULL,
  description TEXT,
  "frameType" TEXT
);

-- Enable RLS for prodcuts
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public products are viewable by everyone" 
ON products FOR SELECT 
TO anon 
USING (true);

-- Insert initial data
INSERT INTO products (name, price, "imagePath", description, "frameType") VALUES
  ('Classic Rectangular Noir', 500, '/products/classic-black-rect.png', 'Essential black rectangular frames designed for comfort and everyday professional style.', 'Full Rim'),
  ('Retro Round Midnight', 500, '/products/retro-round-black.jpg', 'Vintage-inspired round frames with a modern matte finish. Perfect for a scholarly look.', 'Round'),
  ('FlexLite Color Series', 500, '/products/colorful-collection.png', 'A versatile collection of lightweight frames in vibrant colors. Durability meets expression.', 'Flexible'),
  ('Royal Gold Aviator', 500, '/products/gold-aviator-8k.png', 'Exquisite 8k resolution gold-rimmed frames featuring premium polarized lenses.', 'Aviator'),
  ('Obsidian Stealth Pro', 500, '/products/black-square-8k.png', 'Architectural matte black frames crafted for unparalleled lightness and a bold profile.', 'Square'),
  ('Prism Glass Wayfarer', 500, '/products/crystal-wayfarer-8k.png', 'Ultra-clear crystal frames with adaptive blue-light filtration.', 'Wayfarer'),
  ('Minimalist Slate Square', 500, '/products/classic-black-rect.png', 'Clean lines and a slim profile for a modern, understated aesthetic.', 'Full Rim'),
  ('Academic Circle Frame', 500, '/products/retro-round-black.jpg', 'Traditional round spectacles updated with contemporary materials for all-day wear.', 'Round'),
  ('Golden Age Pilot', 500, '/products/gold-aviator-8k.png', 'A tribute to the classic pilot shape, rendered in high-polish gold finish.', 'Aviator'),
  ('Shadow Box Rectangle', 500, '/products/black-square-8k.png', 'Bold, thick-rimmed frames that make a statement while maintaining professional elegance.', 'Square');
```

### B. Create Orders Table
Run this SQL script to create the table where orders will be saved:

```sql
-- Create the orders table
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  product_id INTEGER,
  product_name TEXT,
  price NUMERIC,
  customer_name TEXT,
  email TEXT,
  phone TEXT,
  secondary_phone TEXT,
  address TEXT,
  prescription_type TEXT,
  status TEXT DEFAULT 'Pending'
);

-- Enable RLS for orders
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Allow anyone (anon) to INSERT orders
CREATE POLICY "Enable insert for everyone" 
ON orders FOR INSERT 
TO anon 
WITH CHECK (true);

-- Allow anyone to read their own orders (optional, simplified for now)
-- For admin dashboard, you would create a restricted policy.
```

## 4. Connect Your Website
I have already installed the `@supabase/supabase-js` library and created the client file at `src/lib/supabase.ts`.

To switch your app to use Supabase data instead of the JSON file, update `src/context/StoreContext.tsx`:

**1. Import the client at the top:**
```typescript
import { supabase } from "@/lib/supabase";
```

**2. Update the useEffect hook:**
Replace your existing `useEffect` with this one:

```typescript
  useEffect(() => {
    async function fetchProducts() {
      // Try to fetch from Supabase
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('id', { ascending: true });
        
      if (error) {
        console.error('Error fetching from Supabase:', error);
        // Fallback to local JSON if DB fails
        fetch("/products.json")
          .then((res) => res.json())
          .then((data) => setProducts(data));
      } else {
        if (data) setProducts(data);
      }
    }

    fetchProducts();
  }, []);
```

## Summary
Once you set up these tables, your "Place Order" button will save data directly to your new `orders` table!
