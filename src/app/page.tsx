
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/home/Hero";
import Discover from "@/components/home/Discover";
import Services from "@/components/home/Services";
import WhyChoose from "@/components/home/WhyChoose";
import HowItWorks from "@/components/home/HowItWorks";
import Testimonials from "@/components/home/Testimonials";
import FinalCTA from "@/components/home/FinalCTA";

export default function Home() {
  return (
    <main>
      <Navbar />

      <Hero />
      <Discover />
      <Services />
      <WhyChoose />
      <HowItWorks />
      <Testimonials />
      <FinalCTA />

      <Footer />
    </main>
  );
}
