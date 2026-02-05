"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";


export default function CategoryGrid() {
    const { products, categories } = useStore();

    // The logic to find the best display image for a category
    const getCategoryImage = (category: any) => {
        // 1. If category has a cover_image set (and it's not a generic placeholder/fallback)
        // Note: For newly created categories, this will be the uploaded URL.
        // For migrated ones, it might be the local path.
        if (category.cover_image && !category.cover_image.includes('placeholder')) {
            return category.cover_image;
        }

        // 2. Check if a product is marked as cover for this category
        const coverProduct = products.find(p =>
            p.frameType.toLowerCase() === category.name.toLowerCase() &&
            (p as any).is_category_cover
        );
        if (coverProduct) return coverProduct.imagePath;

        // 3. Last fallback: category's own cover_image (even if it's the migration default)
        return category.cover_image || "/categories/eyeglasses_cover.jpg";
    };

    return (
        <section id="categories" className="py-20 bg-softwhite">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-sans font-bold text-charcoal mb-4">
                        What Are You <span className="text-gold italic">Looking For?</span>
                    </h2>
                    <div className="w-20 h-1 bg-gold mx-auto mb-6 rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {categories.length > 0 ? (
                        categories.map((category) => {
                            const displayImage = getCategoryImage(category);
                            return (
                                <Link
                                    key={category.id}
                                    href={`/collections/${category.name}`}
                                    className="group relative overflow-hidden rounded-2xl aspect-[4/5] shadow-lg hover:shadow-2xl transition-all duration-500"
                                >
                                    <Image
                                        src={displayImage.startsWith('http') ? displayImage : (displayImage.startsWith('/') ? displayImage : `/${displayImage}`)}
                                        alt={category.name}
                                        fill
                                        quality={100}
                                        priority
                                        className="object-cover transition-transform duration-700 group-hover:scale-110 brightness-[1.05] contrast-[1.1]"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                        <h3 className="text-2xl font-bold text-white mb-1">{category.name}</h3>
                                        <p className="text-white/70 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">{category.description}</p>
                                        <div className="flex items-center gap-2 text-gold font-bold text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                            Explore <ArrowRight size={16} />
                                        </div>
                                    </div>
                                </Link>
                            );
                        })
                    ) : (
                        <div className="col-span-full py-10 text-center text-gray-500 italic">
                            Loading collections...
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
