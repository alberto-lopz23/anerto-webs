import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Product from "@/components/Product";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Landing() {
  return (
    <div className="bg-[#0B0F19] text-white min-h-screen font-sans selection:bg-indigo-500/30 selection:text-indigo-200 overflow-x-hidden">
      <Navbar />
      <Navbar />
      <Hero />
      <Features />
      <Product />
      <Pricing />
      <CTA />
      <Footer />
    </div>
  );
}
