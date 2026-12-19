import { useState } from "react";
import type { DemoProject } from "./data/demos";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { LiveDemos } from "./components/LiveDemos";
import { Testimonials } from "./components/Testimonials";
import { HowWeWork } from "./components/HowWeWork";
import { FAQ } from "./components/FAQ";
import { ContactFooter } from "./components/ContactFooter";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { LiveDemoModal } from "./components/LiveDemoModal";

export default function App() {
  const [activeDemo, setActiveDemo] = useState<DemoProject | null>(null);

  return (
    <div className="min-h-screen bg-[#0F0B09] text-[#F7F2EB]" dir="rtl">
      <Navbar />

      <main>
        <Hero />
        <Services />
        <LiveDemos onSelectDemo={setActiveDemo} />
        <Testimonials onSelectDemo={setActiveDemo} />
        <HowWeWork />
        <FAQ />
      </main>

      <ContactFooter />
      <FloatingWhatsApp />

      <LiveDemoModal
        demo={activeDemo}
        onClose={() => setActiveDemo(null)}
      />
    </div>
  );
}
