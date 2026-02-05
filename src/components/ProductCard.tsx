"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";

interface Product {
    id: number;
    name: string;
    price: number;
    imagePath: string;
    description: string;
    frameType: string;
}

export default function ProductCard({ product }: { product: Product }) {
    const { setCurrentProduct, setIsModalOpen } = useStore();

    const handleOrder = () => {
        setCurrentProduct(product);
        setIsModalOpen(true);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="group cursor-pointer bg-white p-4 rounded-xl border border-transparent hover:border-gold/10 hover:shadow-2xl hover:shadow-gold/5 transition-all duration-500"
        >
            <div className="relative aspect-[4/3] bg-[#f9f9f9] overflow-hidden mb-6 rounded-lg border border-charcoal/5">
                <Image
                    src={product.imagePath}
                    alt={product.name}
                    fill
                    className="object-contain p-4 transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                />

                {/* Quick Add Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <button
                        onClick={handleOrder}
                        className="w-full bg-charcoal text-softwhite py-3 rounded-full font-bold tracking-widest text-[10px] hover:bg-gold transition-colors shadow-lg shadow-charcoal/20"
                    >
                        ADD TO ORDER
                    </button>
                </div>
            </div>

            <div className="space-y-3 px-2">
                <div>
                    <h3 className="font-sans font-medium text-lg text-charcoal leading-tight group-hover:text-gold transition-colors">{product.name}</h3>
                    <p className="text-charcoal/40 text-[10px] tracking-[0.1em] font-bold uppercase mt-1">{product.frameType}</p>
                </div>

                <div className="flex items-center justify-between pt-2">
                    <span className="font-bold text-xl text-charcoal">₹{product.price.toLocaleString()}</span>
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-charcoal border border-charcoal/10" />
                        <div className="w-3 h-3 rounded-full bg-gold border border-charcoal/10" />
                        <div className="w-3 h-3 rounded-full bg-softwhite border border-charcoal/10" />
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
