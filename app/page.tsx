import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ClientLogoScroller } from "@/components/ClientLogoScroller";
import { Fleet } from "@/components/Fleet";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-primary overflow-x-hidden">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Hero />
        <ClientLogoScroller />
        <Services />
        <Fleet />
        <About />

        <CTA />
      </main>
      <div className="w-full bg-black pt-12">
        <Footer />
      </div>
    </div>
  );
}
