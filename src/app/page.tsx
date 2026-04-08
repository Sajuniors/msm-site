import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Trust from "@/components/Trust";
import Services from "@/components/Services";
import Differential from "@/components/Differential";
import CaseStudy from "@/components/CaseStudy";
import Process from "@/components/Process";
import CTASection from "@/components/CTASection";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Trust />
        <Services />
        <Differential />
        <CaseStudy />
        <Process />
        <CTASection />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
