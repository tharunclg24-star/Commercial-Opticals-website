"use client";

import React, { useState } from "react";
import { X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import { useRouter } from "next/navigation";

export default function RegistrationModal() {
    const { isModalOpen, setIsModalOpen, currentProduct, customerData, setCustomerData, addToCart } = useStore();
    const router = useRouter();
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!customerData.fullName) newErrors.fullName = "Name is required";
        if (!customerData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerData.email)) {
            newErrors.email = "Valid email is required";
        }
        if (!customerData.primaryPhone || !/^\d{10}$/.test(customerData.primaryPhone)) {
            newErrors.primaryPhone = "Valid 10-digit phone number is required";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleContinue = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            setIsModalOpen(false);
            router.push("/checkout/details");
        }
    };

    if (!currentProduct) return null;

    return (
        <AnimatePresence>
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsModalOpen(false)}
                        className="absolute inset-0 bg-charcoal/80 backdrop-blur-sm"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative bg-softwhite w-full max-w-lg overflow-hidden flex flex-col md:flex-row rounded-sm shadow-2xl"
                    >
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="absolute top-4 right-4 z-10 text-charcoal hover:text-gold transition-colors"
                        >
                            <X size={24} />
                        </button>

                        <div className="w-full p-8 sm:p-12">
                            <span className="text-gold tracking-[0.3em] text-[10px] font-bold block mb-2 uppercase">Step 01 / 02</span>
                            <h2 className="text-3xl font-serif text-charcoal mb-2">Reserve Your Vision</h2>
                            <p className="text-charcoal/60 text-sm mb-8">Personalize your order for <span className="font-bold text-charcoal">{currentProduct.name}</span></p>

                            <form onSubmit={handleContinue} className="space-y-6">
                                <div>
                                    <label className="block text-[10px] font-bold tracking-widest text-charcoal/40 uppercase mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        value={customerData.fullName}
                                        onChange={(e) => setCustomerData({ fullName: e.target.value })}
                                        className={`w-full bg-softwhite border-b ${errors.fullName ? "border-red-500" : "border-charcoal/20"} py-2 focus:border-gold outline-none transition-colors text-charcoal`}
                                        placeholder="Enter your name"
                                    />
                                    {errors.fullName && <span className="text-red-500 text-[10px] mt-1">{errors.fullName}</span>}
                                </div>

                                <div>
                                    <label className="block text-[10px] font-bold tracking-widest text-charcoal/40 uppercase mb-2">Email Address</label>
                                    <input
                                        type="email"
                                        value={customerData.email}
                                        onChange={(e) => setCustomerData({ email: e.target.value })}
                                        className={`w-full bg-softwhite border-b ${errors.email ? "border-red-500" : "border-charcoal/20"} py-2 focus:border-gold outline-none transition-colors text-charcoal`}
                                        placeholder="name@email.com"
                                    />
                                    {errors.email && <span className="text-red-500 text-[10px] mt-1">{errors.email}</span>}
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-[10px] font-bold tracking-widest text-charcoal/40 uppercase mb-2">Primary Phone</label>
                                        <input
                                            type="tel"
                                            value={customerData.primaryPhone}
                                            onChange={(e) => setCustomerData({ primaryPhone: e.target.value })}
                                            className={`w-full bg-softwhite border-b ${errors.primaryPhone ? "border-red-500" : "border-charcoal/20"} py-2 focus:border-gold outline-none transition-colors text-charcoal`}
                                            placeholder="10 digit number"
                                        />
                                        {errors.primaryPhone && <span className="text-red-500 text-[10px] mt-1">{errors.primaryPhone}</span>}
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-bold tracking-widest text-charcoal/40 uppercase mb-2">Secondary (Optional)</label>
                                        <input
                                            type="tel"
                                            value={customerData.secondaryPhone}
                                            onChange={(e) => setCustomerData({ secondaryPhone: e.target.value })}
                                            className="w-full bg-softwhite border-b border-charcoal/20 py-2 focus:border-gold outline-none transition-colors text-charcoal"
                                            placeholder="Alternative contact"
                                        />
                                    </div>
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (currentProduct) {
                                                addToCart(currentProduct);
                                                setIsModalOpen(false);
                                                // Optional: alert("Added to cart!");
                                            }
                                        }}
                                        className="flex-1 border border-charcoal text-charcoal py-4 font-bold tracking-[0.2em] text-xs hover:bg-charcoal hover:text-white transition-all rounded-sm"
                                    >
                                        ADD TO CART
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-[2] gold-gradient text-charcoal py-4 font-bold tracking-[0.2em] text-xs flex items-center justify-center gap-3 hover:brightness-110 transition-all rounded-sm"
                                    >
                                        BUY NOW <ArrowRight size={16} />
                                    </button>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
