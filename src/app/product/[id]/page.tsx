"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useStore } from "@/context/StoreContext";
import { Heart, Share2, ShoppingBag, Truck, ShieldCheck, ArrowRight, Camera } from "lucide-react";

interface Product {
    id: number;
    name: string;
    price: number;
    imagePath: string;
    description: string;
    frameType: string;
}

export default function ProductPage() {
    const { id } = useParams();
    const router = useRouter();
    const { addToCart, setCurrentProduct, setIsModalOpen, products } = useStore(); // Access global products for "Similar"
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [similarProducts, setSimilarProducts] = useState<Product[]>([]);

    useEffect(() => {
        const fetchProduct = async () => {
            if (!id) return;

            // 1. Check if we already have it in store (optimization)
            const existing = products.find(p => p.id === Number(id));
            if (existing) {
                setProduct(existing);
                setLoading(false);
                // Filter similar
                const similar = products.filter(p => p.frameType === existing.frameType && p.id !== existing.id).slice(0, 4);
                setSimilarProducts(similar);
                return;
            }

            // 2. Fallback fetch
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .eq('id', id)
                .single();

            if (data) {
                setProduct(data);
                // Fetch similar logic if needed, or rely on global store eventually
            } else {
                // JSON fallback handled in StoreContext usually, but here we might need manual fetch if direct entry
                fetch("/products.json")
                    .then(res => res.json())
                    .then(allProducts => {
                        const found = allProducts.find((p: Product) => p.id === Number(id));
                        if (found) setProduct(found);
                    });
            }
            setLoading(false);
        };

        fetchProduct();
    }, [id, products]);

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    if (!product) return <div className="min-h-screen flex items-center justify-center">Product not found.</div>;

    const handleBuyNow = () => {
        setCurrentProduct(product);
        setIsModalOpen(true); // Re-use the modal for "Buy Now" data collection
    };

    return (
        <div className="min-h-screen bg-[#111] text-white pt-10 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Breadcrumb / Back */}
                <button onClick={() => router.back()} className="text-white/50 hover:text-white mb-8 text-sm">
                    &larr; Back to Collections
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                    {/* Left: Image Section */}
                    <div className="space-y-6">
                        <div className="relative aspect-[4/3] bg-white rounded-2xl overflow-hidden flex items-center justify-center p-8 group">
                            {/* Try On Badge */}
                            <div className="absolute top-4 left-4 bg-gray-100 text-charcoal px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 cursor-pointer hover:bg-gold hover:text-white transition-colors">
                                <Camera size={14} />
                                <span>TRY ON</span>
                            </div>

                            {/* Wishlist/Share */}
                            <div className="absolute top-4 right-4 flex flex-col gap-3">
                                <button className="p-2 rounded-full bg-white/80 hover:bg-gold hover:text-white text-charcoal transition-colors shadow-sm">
                                    <Heart size={18} />
                                </button>
                                <button className="p-2 rounded-full bg-white/80 hover:bg-gold hover:text-white text-charcoal transition-colors shadow-sm">
                                    <Share2 size={18} />
                                </button>
                            </div>

                            <Image
                                src={product.imagePath}
                                alt={product.name}
                                width={600}
                                height={400}
                                className="object-contain group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>

                        {/* Thumbnails (Dummy for now, using same image) */}
                        <div className="grid grid-cols-4 gap-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className={`aspect-square bg-white rounded-lg p-2 cursor-pointer border-2 ${i === 1 ? 'border-gold' : 'border-transparent hover:border-white/20'}`}>
                                    <div className="relative w-full h-full">
                                        <Image src={product.imagePath} alt="View" fill className="object-contain" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Details Section */}
                    <div className="flex flex-col">
                        <h1 className="text-3xl lg:text-4xl font-bold mb-2">{product.name}</h1>
                        <p className="text-white/50 text-lg mb-6">{product.frameType} Frame</p>

                        <div className="flex items-baseline gap-4 mb-8">
                            <span className="text-3xl font-bold text-gold">₹{product.price}</span>
                            <span className="text-white/30 line-through text-sm">₹{product.price + 500}</span>
                            <span className="text-green-400 text-xs font-bold px-2 py-0.5 bg-green-400/10 rounded">SAVE 15%</span>
                        </div>

                        {/* Specs Grid */}
                        <div className="bg-[#1a1a1a] rounded-xl p-6 mb-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
                            <div className="text-center">
                                <div className="text-white/40 text-[10px] uppercase tracking-wider mb-1">Lens Width</div>
                                <div className="font-bold flex items-center justify-center gap-1">
                                    <div className="w-8 h-3 border border-white/20 rounded-sm relative"></div>
                                    53 mm
                                </div>
                            </div>
                            <div className="text-center border-l border-white/5">
                                <div className="text-white/40 text-[10px] uppercase tracking-wider mb-1">Bridge</div>
                                <div className="font-bold flex items-center justify-center gap-1">
                                    <div className="w-3 h-1 bg-white/20 rounded-full"></div>
                                    18 mm
                                </div>
                            </div>
                            <div className="text-center border-l border-white/5">
                                <div className="text-white/40 text-[10px] uppercase tracking-wider mb-1">Temple</div>
                                <div className="font-bold">142 mm</div>
                            </div>
                            <div className="text-center border-l border-white/5">
                                <div className="text-white/40 text-[10px] uppercase tracking-wider mb-1">Height</div>
                                <div className="font-bold">45 mm</div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <button
                                onClick={() => addToCart(product)}
                                className="flex-1 border border-white text-white py-4 font-bold tracking-[0.2em] text-xs hover:bg-white hover:text-black transition-all rounded-sm flex items-center justify-center gap-2"
                            >
                                <ShoppingBag size={16} /> ADD TO CART
                            </button>
                            <button
                                onClick={handleBuyNow}
                                className="flex-[1.5] bg-gradient-to-r from-orange-500 to-amber-500 text-white py-4 font-bold tracking-[0.2em] text-xs flex items-center justify-center gap-3 hover:brightness-110 transition-all rounded-sm shadow-lg shadow-orange-500/20"
                            >
                                BUY NOW <ArrowRight size={16} />
                            </button>
                        </div>

                        {/* Assurance */}
                        <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-8">
                            <div className="flex items-center gap-3">
                                <div className="bg-white/5 p-2 rounded-full"><Truck size={20} className="text-gold" /></div>
                                <div>
                                    <div className="font-bold text-sm">7 Days Returns</div>
                                    <div className="text-xs text-white/40">No questions asked</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="bg-white/5 p-2 rounded-full"><ShieldCheck size={20} className="text-gold" /></div>
                                <div>
                                    <div className="font-bold text-sm">100% Genuine</div>
                                    <div className="text-xs text-white/40">Brand warranty included</div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8">
                            <h3 className="font-bold mb-2">Description</h3>
                            <p className="text-white/60 text-sm leading-relaxed">{product.description || `Premium ${product.frameType} eyewear designed for comfort and style. Features high-quality materials and precision engineering.`}</p>
                        </div>
                    </div>
                </div>

                {/* Similar Products */}
                {similarProducts.length > 0 && (
                    <div className="mt-32 border-t border-white/10 pt-16">
                        <h3 className="text-2xl font-bold mb-8">Similar Products</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {similarProducts.map(fp => (
                                <div key={fp.id} onClick={() => router.push(`/product/${fp.id}`)} className="bg-white rounded-xl p-4 cursor-pointer group hover:bg-gray-50 transition-colors">
                                    <div className="relative aspect-[4/3] mb-4">
                                        <Image src={fp.imagePath} alt={fp.name} fill className="object-contain" />
                                    </div>
                                    <h4 className="font-bold text-black group-hover:text-gold transition-colors">{fp.name}</h4>
                                    <p className="text-sm text-gray-500">₹{fp.price}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
