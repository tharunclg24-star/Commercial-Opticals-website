import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import RegistrationModal from "@/components/RegistrationModal";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-softwhite selection:bg-gold selection:text-charcoal relative">
      <Suspense fallback={<nav className="h-20 bg-white" />}>
        <Navbar />
      </Suspense>
      <Hero />
      <CategoryGrid />
      <RegistrationModal />
      <Footer />
    </main>
  );
}
