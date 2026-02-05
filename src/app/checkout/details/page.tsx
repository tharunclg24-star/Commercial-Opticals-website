"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import { ChevronLeft, ShieldCheck, Truck, CreditCard } from "lucide-react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

declare global {
    interface Window {
        Razorpay: any;
    }
}

export default function CheckoutDetails() {
    const { currentProduct, customerData, setCustomerData } = useStore();
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!currentProduct || !customerData.fullName) {
            router.push("/");
        }
    }, [currentProduct, customerData, router]);

    const handlePayment = async () => {
        setLoading(true);

        try {
            // Import supabase dynamically or import at top if possible (using dynamic to avoid top-level issues if any)
            // But standard is top level. We'll rely on global import or added import.
            // Let's assume user has `supabase` available or we add the import.
            // Wait, I need to add the import statement first.
            // I will add the import in a separate edit, but for this block:

            const { data, error } = await supabase
                .from('orders')
                .insert([
                    {
                        product_id: currentProduct!.id,
                        product_name: currentProduct!.name,
                        price: currentProduct!.price,
                        customer_name: customerData.fullName,
                        email: customerData.email,
                        phone: customerData.primaryPhone,
                        secondary_phone: customerData.secondaryPhone,
                        address: customerData.address,
                        prescription_type: customerData.prescriptionType,
                        status: 'Pending'
                    }
                ]);

            if (error) throw error;

            alert(`Order Placed Successfully! We will contact you at ${customerData.primaryPhone} for confirmation.`);
            router.push("/");
        } catch (err) {
            console.error("Order submission failed:", err);
            alert("Failed to create order. Please check console or try again.");
        } finally {
            setLoading(false);
        }
    };

    if (!currentProduct) return null;

    const isFormComplete = customerData.address.length > 10;

    return (
        <div className="min-h-screen bg-white">
            {/* Background script for Razorpay */}
            <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />

            <nav className="h-20 bg-white/95 backdrop-blur-md flex items-center px-8 border-b border-charcoal/5 sticky top-0 z-50">
                <Link href="/" className="text-charcoal flex items-center gap-2 hover:text-gold transition-colors">
                    <ChevronLeft size={20} /> <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Return to Boutique</span>
                </Link>
            </nav>

            <main className="max-w-7xl mx-auto px-4 py-16">
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-16"
                >
                    {/* Form Side */}
                    <div className="space-y-12">
                        <div>
                            <span className="text-gold tracking-[0.3em] text-[10px] font-bold block mb-2 uppercase">Step 02 / 02</span>
                            <h1 className="text-4xl font-serif text-charcoal mb-4">Finalize Order</h1>
                            <p className="text-charcoal/60 font-light">Complete your shipping and prescription details to secure your frames.</p>
                        </div>

                        <div className="space-y-8">
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 text-charcoal mb-2">
                                    <Truck size={20} className="text-gold" />
                                    <h3 className="font-bold tracking-widest text-xs uppercase">Shipping Address</h3>
                                </div>
                                <textarea
                                    value={customerData.address}
                                    onChange={(e) => setCustomerData({ address: e.target.value })}
                                    className="w-full bg-white border border-charcoal/10 p-4 min-h-[120px] focus:border-gold outline-none transition-colors text-charcoal rounded-sm"
                                    placeholder="Street Address, Area, Landmark, City, Pincode"
                                />
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center gap-3 text-charcoal mb-2">
                                    <ShieldCheck size={20} className="text-gold" />
                                    <h3 className="font-bold tracking-widest text-xs uppercase">Prescription Type</h3>
                                </div>
                                <select
                                    value={customerData.prescriptionType}
                                    onChange={(e) => setCustomerData({ prescriptionType: e.target.value })}
                                    className="w-full bg-white border border-charcoal/10 p-4 focus:border-gold outline-none transition-colors text-charcoal rounded-sm appearance-none"
                                >
                                    <option value="Single Vision">Single Vision (Distance or Near)</option>
                                    <option value="Bifocal">Bifocal (Split Lens)</option>
                                    <option value="Zero Power">Zero Power (Fashion/Blue Light)</option>
                                    <option value="Unknown">I will provide later via WhatsApp</option>
                                </select>
                            </div>

                            <div className="pt-8 border-t border-charcoal/5">
                                <button
                                    disabled={!isFormComplete || loading}
                                    onClick={handlePayment}
                                    className={`w-full flex items-center justify-center gap-4 py-5 font-bold tracking-[0.3em] text-sm transition-all rounded-sm ${isFormComplete
                                        ? "gold-gradient text-charcoal hover:brightness-110 shadow-xl shadow-gold/20"
                                        : "bg-charcoal/10 text-charcoal/30 cursor-not-allowed"
                                        }`}
                                >
                                    <CreditCard size={18} /> {loading ? "PROCESSING..." : "PLACE ORDER"}
                                </button>
                                {!isFormComplete && (
                                    <p className="text-center text-[10px] text-charcoal/40 mt-4 tracking-widest uppercase">
                                        Please provide full delivery address to activate payment
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Order Summary Side */}
                    <div className="lg:sticky lg:top-28 h-fit">
                        <div className="bg-charcoal p-8 md:p-12 text-softwhite rounded-sm shadow-2xl">
                            <h3 className="font-serif text-2xl mb-8 pb-4 border-b border-softwhite/10">Order Summary</h3>

                            <div className="flex gap-6 mb-8">
                                <div className="relative w-24 h-24 bg-softwhite/5 overflow-hidden rounded-sm border border-softwhite/10">
                                    <Image
                                        src={currentProduct.imagePath}
                                        alt={currentProduct.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-serif text-lg">{currentProduct.name}</h4>
                                    <p className="text-softwhite/50 text-xs tracking-widest uppercase mt-1">{currentProduct.frameType}</p>
                                </div>
                                <span className="font-bold text-gold italic">₹{currentProduct.price.toLocaleString()}</span>
                            </div>

                            <div className="space-y-4 text-sm font-light">
                                <div className="flex justify-between">
                                    <span className="text-softwhite/50">Shipping</span>
                                    <span className="text-emerald-400 uppercase tracking-widest text-[10px] font-bold">Complimentary</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-softwhite/50">Tax (GST 12%)</span>
                                    <span>Included</span>
                                </div>
                            </div>

                            <div className="mt-12 pt-8 border-t border-softwhite/20">
                                <div className="flex justify-between items-end">
                                    <span className="text-softwhite/50 uppercase tracking-widest text-xs font-bold">Total Amount</span>
                                    <span className="text-4xl font-serif text-gold">₹{currentProduct.price.toLocaleString()}</span>
                                </div>
                            </div>

                            <div className="mt-12 p-4 bg-softwhite/5 border border-softwhite/10 text-[10px] tracking-widest uppercase text-softwhite/40 space-y-2">
                                <p>• Secured by Razorpay 256-bit encryption</p>
                                <p>• 7-Day Hassle-Free Exchange Policy</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </main>
        </div>
    );
}
