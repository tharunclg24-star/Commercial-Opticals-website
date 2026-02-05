# Product Management Guide

This guide explains how to manage products (Add, Edit, Delete) on your Optical Store website.

## 🚀 Quick Start

1.  **Access the Dashboard**:
    Navigate to `http://localhost:3000/admin/products`.
    
2.  **Enter PIN**:
    The secure PIN is **`1234`**.

### Features

-   **View All Products**: The dashboard lists all current products with their prices and images.
-   **Add Product**: Click "+ Add New Product" top right.
-   **Edit Product**: Click "Edit" on any row to change price, name, or replace the image.
-   **Delete Product**: Click "Delete" to remove an item permanently.

## 🛠️ Prerequisites & Setup

### 1. Database Permissions (Critical)
For **Edit** and **Delete** to work, your RLS policy must allow `ALL` operations (Update, Delete, Insert, Select).

Run this in **Supabase -> SQL Editor**:

```sql
-- Reset policies
DROP POLICY IF EXISTS "Enable insert for authenticated users only" ON products;
DROP POLICY IF EXISTS "Enable read access for all" ON products;
DROP POLICY IF EXISTS "Allow Public Access" ON products;

-- Allow EVERYTHING for EVERYONE (Protected by PIN on frontend)
CREATE POLICY "Allow Public Access" 
ON products 
FOR ALL 
USING (true) 
WITH CHECK (true);
```
*(This allows SELECT, INSERT, UPDATE, DELETE)*

### 2. Storage Bucket Setup & Permissions
1.  **Create Bucket**: Ensure a public bucket named `product-images` exists.
2.  **Allow Uploads**:
    Run this in **SQL Editor** to allow public uploads to this bucket:

    ```sql
    -- Allow public uploads to storage
    CREATE POLICY "Allow Public Storage Uploads"
    ON storage.objects FOR INSERT
    WITH CHECK ( bucket_id = 'product-images' );
    
    -- Allow public reads (viewing images)
    CREATE POLICY "Allow Public Storage Reads"
    ON storage.objects FOR SELECT
    USING ( bucket_id = 'product-images' );
    ```

## ❓ Troubleshooting

-   **"Failed to delete product"**: You likely have an RLS policy that only allows INSERT. Run the SQL in Step 1.
-   **"Incorrect PIN"**: Default is `1234`.
