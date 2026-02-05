"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Search, Menu, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const { products, setCurrentProduct, setIsModalOpen, cart } = useStore();
    const [query, setQuery] = useState("");
    const [showResults, setShowResults] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const router = useRouter();
    const searchParams = useSearchParams();

    // Removed Deep Linking useEffect as we now have dedicated pages

    const filteredProducts = query.length > 0
        ? products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.frameType.toLowerCase().includes(query.toLowerCase()))
        : [];

    const handleSearchSelect = (product: any) => {
        // Redirect to dedicated product page
        router.push(`/product/${product.id}`);
        setQuery("");
        setShowResults(false);
        setIsMobileMenuOpen(false);
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-charcoal/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="flex items-center space-x-3 z-50">
                        <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gold/50 shadow-lg shadow-gold/20">
                            <Image
                                src="/logo.jpg"
                                alt="Madurai Meenakshi Optical"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <span className="font-serif text-xl tracking-wider text-charcoal">
                            MADURAI <span className="text-gold">MEENAKSHI</span> OPTICAL
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8 text-charcoal/80 font-bold text-[10px] tracking-[0.2em]">
                        <Link href="/#categories" className="hover:text-gold transition-colors">COLLECTIONS</Link>
                        <Link href="/" className="hover:text-gold transition-colors">EYECARE</Link>
                        <a
                            href="https://share.google/jyuXvRprCTlfq81EC"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-gold transition-colors uppercase"
                        >
                            STORES
                        </a>
                        <Link href="/" className="hover:text-gold transition-colors">OUR STORY</Link>
                    </div>

                    <div className="flex items-center space-x-6 text-charcoal/80">
                        {/* Search Bar Container (Desktop) */}
                        <div className="relative hidden lg:block">
                            <div className="flex items-center border border-gold/20 rounded-full px-4 py-1.5 bg-white shadow-sm focus-within:border-gold/50 focus-within:shadow-md transition-all">
                                <Search size={16} className="text-gold" />
                                <input
                                    type="text"
                                    placeholder="Search for..."
                                    className="bg-transparent border-none outline-none text-xs ml-2 w-48 font-medium placeholder:text-charcoal/30"
                                    value={query}
                                    onChange={(e) => {
                                        setQuery(e.target.value);
                                        setShowResults(true);
                                    }}
                                    onBlur={() => setTimeout(() => setShowResults(false), 200)} // Delay to allow click
                                />
                            </div>

                            {/* Search Results Dropdown */}
                            {showResults && query.length > 0 && (
                                <div className="absolute top-full right-0 mt-4 w-80 bg-white rounded-lg shadow-xl border border-charcoal/5 overflow-hidden py-2">
                                    {filteredProducts.length > 0 ? (
                                        <>
                                            <div className="px-4 py-2 text-[10px] uppercase font-bold text-charcoal/40 tracking-widest">
                                                Recommendations
                                            </div>
                                            {filteredProducts.slice(0, 5).map(product => (
                                                <div
                                                    key={product.id}
                                                    onClick={() => handleSearchSelect(product)}
                                                    className="px-4 py-3 flex items-center gap-4 hover:bg-gold/5 cursor-pointer transition-colors group"
                                                >
                                                    <div className="relative w-10 h-10 rounded-full bg-charcoal/5 overflow-hidden flex-shrink-0">
                                                        <Image
                                                            src={product.imagePath}
                                                            alt={product.name}
                                                            fill
                                                            className="object-cover"
                                                        />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium text-charcoal group-hover:text-gold transition-colors line-clamp-1">{product.name}</p>
                                                        <p className="text-[10px] text-charcoal/50 uppercase tracking-wider">{product.frameType}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </>
                                    ) : (
                                        <div className="px-4 py-4 text-center text-xs text-charcoal/50">
                                            No products found matching "{query}"
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        <div className="flex items-center space-x-5 z-50">
                            {/* Mobile Search Icon (toggles menu for now or could open distinct search) */}
                            <button
                                onClick={() => setIsMobileMenuOpen(true)}
                                className="hover:text-gold transition-colors block md:hidden"
                            >
                                <Search size={22} />
                            </button>

                            <button className="relative hover:text-gold transition-colors">
                                <ShoppingBag size={22} />
                                <span className="absolute -top-1 -right-2 bg-gold text-charcoal text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{cart.length}</span>
                            </button>

                            {/* Mobile Hamburger */}
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="md:hidden hover:text-gold transition-colors"
                            >
                                {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 top-20 bg-white z-40 md:hidden overflow-y-auto"
                    >
                        <div className="p-6 space-y-8">
                            {/* Mobile Search */}
                            <div className="relative">
                                <div className="flex items-center border border-charcoal/10 rounded-lg px-4 py-3 bg-gray-50 focus-within:border-gold/50 transition-all">
                                    <Search size={20} className="text-charcoal/50" />
                                    <input
                                        type="text"
                                        placeholder="Search products..."
                                        className="bg-transparent border-none outline-none text-base ml-3 w-full font-medium placeholder:text-charcoal/30"
                                        value={query}
                                        onChange={(e) => {
                                            setQuery(e.target.value);
                                            setShowResults(true);
                                        }}
                                    />
                                </div>
                                {/* Mobile Search Results */}
                                {query.length > 0 && (
                                    <div className="mt-4 bg-white rounded-lg shadow-sm border border-charcoal/5 overflow-hidden">
                                        {filteredProducts.length > 0 ? (
                                            filteredProducts.slice(0, 5).map(product => (
                                                <div
                                                    key={product.id}
                                                    onClick={() => handleSearchSelect(product)}
                                                    className="px-4 py-3 flex items-center gap-4 border-b last:border-0 border-charcoal/5 hover:bg-gray-50"
                                                >
                                                    <div className="relative w-10 h-10 rounded-md bg-charcoal/5 overflow-hidden flex-shrink-0">
                                                        <Image
                                                            src={product.imagePath}
                                                            alt={product.name}
                                                            fill
                                                            className="object-cover"
                                                        />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium text-charcoal">{product.name}</p>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="p-4 text-center text-sm text-charcoal/50">No results</div>
                                        )}
                                    </div>
                                )}
                            </div>

                            <div className="space-y-6 text-xl font-serif text-charcoal">
                                <Link href="/#categories" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 border-b border-charcoal/5">Collections</Link>
                                <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 border-b border-charcoal/5">Eyecare</Link>
                                <a
                                    href="https://share.google/jyuXvRprCTlfq81EC"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="block py-2 border-b border-charcoal/5"
                                >
                                    Stores
                                </a>
                                <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 border-b border-charcoal/5">Our Story</Link>
                            </div>

                            <div className="mt-8 p-6 bg-gold/5 rounded-xl border border-gold/10 text-center">
                                <p className="text-xs font-bold tracking-widest text-gold uppercase mb-2">Need Help?</p>
                                <p className="text-charcoal/70 text-sm font-light">Call us at <br /><span className="font-semibold text-charcoal">+91 98438 64605</span></p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
