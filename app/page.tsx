import SiteChrome from "@/components/SiteChrome";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Areas from "@/components/Areas";
import CTABand from "@/components/CTABand";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <SiteChrome />
      <Nav />
      <Hero />
      <Services />
      <WhyUs />
      <Areas />
      <CTABand />
      <ContactForm />
      <Footer />
    </main>
  );
}
