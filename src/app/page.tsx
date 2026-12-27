import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Pricing } from "@/components/Pricing";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import {
  FloatingWhatsAppButton,
  WhatsAppContact,
} from "@/components/WhatsAppContact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <Pricing />
        <Testimonials />
        <WhatsAppContact />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </>
  );
}
