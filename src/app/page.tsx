import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import InstagramProof from "@/components/sections/InstagramProof";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import WhyChoose from "@/components/sections/WhyChoose";
import FAQ from "@/components/sections/FAQ";
import Booking from "@/components/sections/Booking";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <InstagramProof />
        <About />
        <Services />
        <Testimonials />
        <WhyChoose />
        <FAQ />
        <Booking />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
