import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServiceCards from "@/components/ServiceCards";
import WhoWeAre from "@/components/WhoWeAre";
import ServicesDetail from "@/components/ServicesDetail";
import FutureDriven from "@/components/FutureDriven";
import Comparison from "@/components/Comparison";
import Integrations from "@/components/Integrations";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <ServiceCards />
      <WhoWeAre />
      <ServicesDetail />
      <FutureDriven />
      <Comparison />
      <Integrations />
      <Process />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
