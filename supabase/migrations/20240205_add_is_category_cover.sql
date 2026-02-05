-- Migration to add category cover field to products
ALTER TABLE products ADD COLUMN is_category_cover BOOLEAN DEFAULT false;

-- Optional: Create an index for faster category cover searching
CREATE INDEX idx_products_category_cover ON products(frameType, is_category_cover) WHERE is_category_cover = true;
