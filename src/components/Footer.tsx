"use client";

import React from "react";
import Image from "next/image";
import { Phone, Mail, MessageCircle, MapPin, Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
    const whatsappUrl = "https://wa.me/919843864605?text=Hi, I have a question about my prescription.";

    return (
        <footer className="bg-charcoal text-softwhite pt-24 pb-12 border-t border-gold/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Trust Card / Founder Section */}
                <div className="bg-gradient-to-br from-softwhite/5 to-transparent border border-gold/20 p-8 md:p-12 mb-24 rounded-sm">
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="relative w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border-2 border-gold p-1">
                            <div className="relative w-full h-full rounded-full overflow-hidden">
                                <Image
                                    src="/logo.jpg"
                                    alt="Founder"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                        <div className="flex-1 text-center md:text-left">
                            <span className="text-gold tracking-[0.3em] text-[10px] font-bold block mb-4 uppercase">Personalized Consultation</span>
                            <h3 className="text-3xl md:text-4xl font-serif mb-6 leading-tight">
                                "Buying eyewear is personal. If you have questions about your prescription or frame fit, reach me directly."
                            </h3>
                            <div className="space-y-4 mb-8">
                                <p className="text-lg font-medium">Founder: <span className="text-gold italic">Mr. Tharun Prakash</span></p>
                                <div className="flex flex-wrap justify-center md:justify-start gap-6 text-softwhite/60 text-sm">
                                    <span className="flex items-center gap-2"><Phone size={16} className="text-gold" /> +91 98438 64605</span>
                                    <span className="flex items-center gap-2"><Mail size={16} className="text-gold" /> reach@meenakshiopticals.com</span>
                                    <span className="flex items-center gap-2 border-l border-softwhite/20 pl-6">Response Time: Usually under 1 hour</span>
                                </div>
                            </div>
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 font-bold tracking-widest text-xs transition-colors rounded-sm shadow-xl shadow-emerald-900/40"
                            >
                                <MessageCircle size={18} /> MESSAGE ON WHATSAPP
                            </a>
                        </div>
                    </div>
                </div>

                {/* Normal Footer Links */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
                    <div className="col-span-1 md:col-span-2 space-y-8">
                        <div className="flex items-center space-x-3">
                            <Image src="/logo.jpg" alt="Logo" width={40} height={40} className="rounded-full border border-gold/30" />
                            <span className="font-serif text-xl tracking-wider">MADURAI <span className="text-gold">MEENAKSHI</span> OPTICAL</span>
                        </div>
                        <p className="text-softwhite/50 max-w-sm font-light leading-relaxed">
                            Madurai's premier destination for luxury eyewear. We combine state-of-the-art optical science with timeless global fashion.
                        </p>
                        <div className="flex gap-4">
                            <a
                                href="https://www.instagram.com/meenakshi_opticals?igsh=MTFsdWdibmUzdDEzdQ=="
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 bg-softwhite/5 hover:bg-gold hover:text-charcoal transition-all rounded-full"
                            >
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="p-3 bg-softwhite/5 hover:bg-gold hover:text-charcoal transition-all rounded-full"><Facebook size={18} /></a>
                            <a href="#" className="p-3 bg-softwhite/5 hover:bg-gold hover:text-charcoal transition-all rounded-full"><Twitter size={18} /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold tracking-[0.2em] text-[10px] uppercase mb-8 text-gold">VISIT US</h4>
                        <ul className="space-y-4 text-softwhite/60 font-light text-sm">
                            <li className="flex items-start gap-3">
                                <a
                                    href="https://share.google/jyuXvRprCTlfq81EC"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-start gap-3 hover:text-gold transition-all"
                                >
                                    <MapPin size={18} className="text-gold shrink-0" />
                                    <span>241/1, Nethaji Main Rd,<br />opposite to Deepam colour lab,<br />Periyar, Madurai - 625001</span>
                                </a>
                            </li>
                            <li>Mon - Sat: 10:00 AM - 9:00 PM</li>
                            <li>Sunday: 11:00 AM - 6:00 PM</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold tracking-[0.2em] text-[10px] uppercase mb-8 text-gold">SUPPORT</h4>
                        <ul className="space-y-4 text-softwhite/60 font-light text-sm">
                            <li><a href="#" className="hover:text-gold transition-colors">Shipping & Returns</a></li>
                            <li><a href="#" className="hover:text-gold transition-colors">Prescription Guide</a></li>
                            <li><a href="#" className="hover:text-gold transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-gold transition-colors">Care Instructions</a></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-12 border-t border-softwhite/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] tracking-[0.2em] text-softwhite/40 font-bold uppercase">
                    <p>© 2026 MADURAI MEENAKSHI OPTICAL. ALL RIGHTS RESERVED.</p>
                    <p>CRAFTED FOR EXCELLENCE IN MADURAI</p>
                </div>
            </div>
        </footer>
    );
}
