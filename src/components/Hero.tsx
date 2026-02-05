"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";

export default function Hero() {
    const { setIsConsultationModalOpen } = useStore();

    return (
        <section className="relative h-screen w-full flex items-center overflow-hidden bg-charcoal">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
                <Image
                    src="/hero-v2-8k.png"
                    alt="Luxury Eyewear Hero 8k v2"
                    fill
                    className="object-cover opacity-70 scale-100"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/40 to-transparent" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="max-w-2xl"
                >
                    <span className="text-gold tracking-[0.4em] text-sm font-bold block mb-4">ESTABLISHED IN MADURAI</span>
                    <h1 className="text-6xl md:text-8xl font-serif text-softwhite leading-tight mb-6">
                        Visionary <br />
                        <span className="text-gold italic">Aesthetics.</span>
                    </h1>
                    <p className="text-softwhite/70 text-lg md:text-xl font-light leading-relaxed mb-10 max-w-lg">
                        Experience the fusion of traditional craftsmanship and modern precision.
                        Curated eyewear for the discerning eye.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <button
                            onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
                            className="gold-gradient text-charcoal px-10 py-4 font-bold tracking-widest text-sm hover:brightness-110 transition-all rounded-sm shadow-xl shadow-gold/20 flex items-center justify-center cursor-pointer"
                        >
                            EXPLORE COLLECTIONS
                        </button>
                        <button
                            onClick={() => setIsConsultationModalOpen(true)}
                            className="border border-softwhite/20 text-softwhite px-10 py-4 font-bold tracking-widest text-sm hover:bg-softwhite/10 transition-all rounded-sm"
                        >
                            BOOK CONSULTATION
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-softwhite/40 text-[10px] tracking-[0.3em] font-bold">SCROLL</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent" />
            </motion.div>
        </section>
    );
}
