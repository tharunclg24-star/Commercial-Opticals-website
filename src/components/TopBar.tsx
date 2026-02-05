"use client";

import React from "react";
import { Phone, Truck, User } from "lucide-react";

export default function TopBar() {
    return (
        <div className="bg-charcoal text-softwhite/80 text-[10px] tracking-widest font-bold py-2 border-b border-softwhite/10 relative z-[60]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">

                {/* Left: Contact */}
                <div className="flex items-center gap-4">
                    <a href="tel:18002660123" className="flex items-center gap-2 hover:text-gold transition-colors">
                        <Phone size={12} className="text-gold" />
                        <span>NEED HELP? +91 98438 64605</span>
                    </a>
                </div>

                {/* Right: Actions (Hidden on mobile if needed, or simplified) */}
                <div className="flex items-center gap-6">
                    <a href="#" className="hidden sm:flex items-center gap-2 hover:text-gold transition-colors">
                        <Truck size={12} />
                        <span>TRACK ORDER</span>
                    </a>
                    <a href="/admin/products" className="flex items-center gap-2 hover:text-gold transition-colors">
                        <User size={12} />
                        <span>SIGN IN</span>
                    </a>
                </div>
            </div>
        </div>
    );
}
