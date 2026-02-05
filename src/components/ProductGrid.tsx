"use client";

import React from "react";
import { useStore } from "@/context/StoreContext";
import ProductCard from "./ProductCard";
import Link from "next/link";

interface ProductGridProps {
    category?: string;
}

export default function ProductGrid({ category }: ProductGridProps) {
    const { products } = useStore();

    // Filter products if category is provided
    // Note: This matches frameType roughly for now, might need better normalization later
    const displayProducts = category
        ? products.filter(p => p.frameType.toLowerCase().includes(category.toLowerCase()) || (category.toLowerCase() === 'eyeglasses' && p.frameType === 'Frame'))
        : products;

    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-5xl font-sans font-bold text-charcoal mb-4">
                        {category ? (
                            <>
                                {category} <span className="text-gold italic">Collection</span>
                            </>
                        ) : (
                            <>
                                Shop by <span className="text-gold italic">Categories</span>
                            </>
                        )}
                    </h2>
                    <div className="w-20 h-1 bg-gold mx-auto mb-8 rounded-full" />
                    <p className="text-charcoal/50 max-w-lg mx-auto font-light text-lg">
                        {category
                            ? `Explore our premium selection of ${category}.`
                            : "Discover our meticulously crafted collections, designed to enhance your vision and signature style."
                        }
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                    {displayProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                {/* Dynamic Collections Section */}
                <div className="mt-32 pt-16 border-t border-charcoal/5">
                    <h3 className="text-2xl md:text-3xl font-sans font-bold text-charcoal mb-12 text-center">Trending <span className="text-gold">Collections</span></h3>

                    <div className="space-y-20">
                        {Array.from(new Set(products.map(p => p.frameType))).map((type) => {
                            const categoryProducts = products.filter(p => p.frameType === type);
                            // Skip if no type (shouldn't happen with valid data)
                            if (!type) return null;

                            return (
                                <div key={type} className="space-y-8">
                                    <div className="flex items-center gap-4">
                                        <h4 className="text-xl font-bold text-charcoal tracking-widest uppercase">{type}</h4>
                                        <div className="h-px flex-1 bg-charcoal/10"></div>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                        {categoryProducts.map((product) => (
                                            <ProductCard key={`${type}-${product.id}`} product={product} />
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
