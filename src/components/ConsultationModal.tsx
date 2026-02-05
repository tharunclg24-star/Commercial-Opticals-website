"use client";

import React, { useState } from "react";
import { X, ArrowRight, MessageCircle, Calendar, CheckCircle2, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import { supabase } from "@/lib/supabase";

export default function ConsultationModal() {
    const { isConsultationModalOpen, setIsConsultationModalOpen } = useStore();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        query: ""
    });

    const handleWhatsApp = () => {
        const message = encodeURIComponent("Hello MM Opticals, I would like to book a consultation.");
        window.open(`https://wa.me/919843864605?text=${message}`, "_blank");
        setIsConsultationModalOpen(false);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { error } = await supabase
                .from('consultations')
                .insert([formData]);

            if (error) throw error;

            setSubmitted(true);
            setTimeout(() => {
                setIsConsultationModalOpen(false);
                // Reset state after closing
                setSubmitted(false);
                setStep(1);
                setFormData({ name: "", email: "", phone: "", query: "" });
            }, 3000);
        } catch (err) {
            console.error(err);
            alert("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isConsultationModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsConsultationModalOpen(false)}
                        className="absolute inset-0 bg-charcoal/80 backdrop-blur-sm"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative bg-softwhite w-full max-w-xl overflow-hidden rounded-sm shadow-2xl"
                    >
                        <button
                            onClick={() => setIsConsultationModalOpen(false)}
                            className="absolute top-4 right-4 z-10 text-charcoal hover:text-gold transition-colors"
                        >
                            <X size={24} />
                        </button>

                        <div className="p-8 sm:p-12 text-center">
                            {submitted ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="py-10"
                                >
                                    <div className="flex justify-center mb-6 text-gold">
                                        <CheckCircle2 size={64} />
                                    </div>
                                    <h2 className="text-3xl font-serif text-charcoal mb-4">Request Received</h2>
                                    <p className="text-charcoal/60 max-w-sm mx-auto">
                                        Thank you, {formData.name}. Our specialists will contact you shortly to confirm your consultation.
                                    </p>
                                </motion.div>
                            ) : step === 1 ? (
                                <>
                                    <span className="text-gold tracking-[0.3em] text-[10px] font-bold block mb-4 uppercase">Consultation</span>
                                    <h2 className="text-4xl font-serif text-charcoal mb-4">How can we <span className="text-gold italic">assist you?</span></h2>
                                    <p className="text-charcoal/60 text-sm mb-10 max-w-md mx-auto">
                                        Expert eye care starts with a conversation. Choose your preferred way to connect with our specialists.
                                    </p>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <button
                                            onClick={handleWhatsApp}
                                            className="group p-8 border border-charcoal/10 hover:border-gold transition-all text-left flex flex-col justify-between aspect-square rounded-sm"
                                        >
                                            <MessageCircle className="text-gold mb-4 group-hover:scale-110 transition-transform" size={32} />
                                            <div>
                                                <h3 className="text-xl font-bold text-charcoal mb-2">WhatsApp</h3>
                                                <p className="text-xs text-charcoal/50 leading-relaxed">Instant messaging with our local store specialists.</p>
                                            </div>
                                        </button>
                                        <button
                                            onClick={() => setStep(2)}
                                            className="group p-8 bg-charcoal text-softwhite hover:bg-black transition-all text-left flex flex-col justify-between aspect-square rounded-sm"
                                        >
                                            <Calendar className="text-gold mb-4 group-hover:scale-110 transition-transform" size={32} />
                                            <div>
                                                <h3 className="text-xl font-bold mb-2">Book Slot</h3>
                                                <p className="text-xs text-softwhite/50 leading-relaxed">Schedule a free professional session at your convenience.</p>
                                            </div>
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <div className="text-left">
                                    <button
                                        onClick={() => setStep(1)}
                                        className="text-[10px] font-bold tracking-widest text-gold mb-6 hover:underline uppercase"
                                    >
                                        ← Back to options
                                    </button>
                                    <h2 className="text-3xl font-serif text-charcoal mb-2">Book Free Consultation</h2>
                                    <p className="text-charcoal/60 text-sm mb-8">Tell us about your requirements</p>

                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-[10px] font-bold tracking-widest text-charcoal/40 uppercase mb-2">Name</label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={formData.name}
                                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                                    className="w-full bg-softwhite border-b border-charcoal/20 py-2 focus:border-gold outline-none transition-colors text-charcoal"
                                                    placeholder="Your name"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] font-bold tracking-widest text-charcoal/40 uppercase mb-2">Phone</label>
                                                <input
                                                    type="tel"
                                                    required
                                                    value={formData.phone}
                                                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                                    className="w-full bg-softwhite border-b border-charcoal/20 py-2 focus:border-gold outline-none transition-colors text-charcoal"
                                                    placeholder="10-digit number"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-bold tracking-widest text-charcoal/40 uppercase mb-2">Email Address</label>
                                            <input
                                                type="email"
                                                required
                                                value={formData.email}
                                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                                className="w-full bg-softwhite border-b border-charcoal/20 py-2 focus:border-gold outline-none transition-colors text-charcoal"
                                                placeholder="email@example.com"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-bold tracking-widest text-charcoal/40 uppercase mb-2">Your Query</label>
                                            <textarea
                                                value={formData.query}
                                                onChange={e => setFormData({ ...formData, query: e.target.value })}
                                                className="w-full bg-softwhite border-b border-charcoal/20 py-2 focus:border-gold outline-none transition-colors text-charcoal min-h-[100px] resize-none"
                                                placeholder="How can we help you today?"
                                            />
                                        </div>
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full gold-gradient text-charcoal py-4 font-bold tracking-[0.2em] text-xs flex items-center justify-center gap-3 hover:brightness-110 transition-all rounded-sm disabled:opacity-50"
                                        >
                                            {loading ? <Loader2 size={16} className="animate-spin" /> : <>SUBMIT REQUEST <ArrowRight size={16} /></>}
                                        </button>
                                    </form>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
