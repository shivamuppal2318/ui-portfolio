import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LoopSection } from "@/components/LoopSection";
import { OryzoInspiredSection } from "@/components/OryzoInspiredSection";
import { Preloader } from "@/components/Preloader";
import { ProgressBar } from "@/components/ProgressBar";
import { SelectedWork } from "@/components/SelectedWork";
import { Services } from "@/components/Services";
import { PhoneRevealSection } from "@/components/PhoneRevealSection";
import { TheMark } from "@/components/TheMark";
import { AIHandShowcase } from "@/components/AIHandShowcase";

export default function Home() {
  return (
    <>
      <Preloader />
      <main className="relative min-h-screen grain bg-[#fff8ef] text-[#211713]">
        <ProgressBar />
        <Header />
        <Hero />
        <OryzoInspiredSection />
        <Services />
        <SelectedWork />
        <PhoneRevealSection />
        <LoopSection />
        <AIHandShowcase />
        <TheMark />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
