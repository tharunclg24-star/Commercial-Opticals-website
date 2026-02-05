"use client";

import React from "react";
import { useParams } from "next/navigation";
import ProductGrid from "@/components/ProductGrid";
import Link from "next/link";

export default function CollectionPage() {
    const params = useParams();
    // Decode the category from URL (e.g. %20 -> space)
    const category = decodeURIComponent(params.category as string);

    return (
        <div className="min-h-screen bg-white pt-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
                <Link href="/" className="text-charcoal/50 hover:text-gold transition-colors text-sm">
                    &larr; Back to Home
                </Link>
            </div>

            <ProductGrid category={category} />
        </div>
    );
}
