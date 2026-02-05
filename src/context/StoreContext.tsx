"use client";

import { supabase } from "@/lib/supabase";


import React, { createContext, useContext, useState, useEffect } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  imagePath: string;
  description: string;
  frameType: string;
}

interface CustomerData {
  fullName: string;
  email: string;
  primaryPhone: string;
  secondaryPhone?: string;
  address: string;
  prescriptionType: string;
}

interface Category {
  id: number;
  name: string;
  description: string;
  cover_image: string;
}

interface StoreContextType {
  products: Product[];
  categories: Category[];
  currentProduct: Product | null;
  setCurrentProduct: (product: Product | null) => void;
  customerData: CustomerData;
  setCustomerData: (data: Partial<CustomerData>) => void;
  isModalOpen: boolean;
  setIsModalOpen: (isOpen: boolean) => void;
  isConsultationModalOpen: boolean;
  setIsConsultationModalOpen: (isOpen: boolean) => void;
  cart: CartItem[];
  addToCart: (product: Product) => void;
}

export interface CartItem extends Product {
  quantity: number;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [customerData, setCustomerDataState] = useState<CustomerData>({
    fullName: "",
    email: "",
    primaryPhone: "",
    secondaryPhone: "",
    address: "",
    prescriptionType: "Single Vision",
  });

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

    async function fetchCategories() {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name', { ascending: true });

      if (error) {
        console.error('Error fetching categories:', error);
      } else if (data) {
        setCategories(data);
      }
    }

    fetchProducts();
    fetchCategories();
  }, []);

  const setCustomerData = (data: Partial<CustomerData>) => {
    setCustomerDataState((prev) => ({ ...prev, ...data }));
  };

  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        currentProduct,
        setCurrentProduct,
        customerData,
        setCustomerData,
        isModalOpen,
        setIsModalOpen,
        isConsultationModalOpen,
        setIsConsultationModalOpen,
        cart,
        addToCart,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
};
