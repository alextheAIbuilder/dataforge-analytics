import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Integrations from "@/components/Integrations";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import ROICalculator from "@/components/ROICalculator";
import EnterpriseLogos from "@/components/EnterpriseLogos";
import Testimonials from "@/components/Testimonials";
import DemoForm from "@/components/DemoForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-zinc-950 min-h-screen">
      <Navbar />
      <Hero />
      <Integrations />
      <Features />
      <EnterpriseLogos />
      <Pricing />
      <ROICalculator />
      <Testimonials />
      <DemoForm />
      <Footer />
    </main>
  );
}
