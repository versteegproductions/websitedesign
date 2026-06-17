import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Process from "@/components/Process";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-dvh overflow-hidden">
      {/* Global ambient glow blobs */}
      <div
        aria-hidden
        className="glow-dot w-[700px] h-[700px] bg-electric/10 top-[-200px] left-[-200px]"
      />
      <div
        aria-hidden
        className="glow-dot w-[500px] h-[500px] bg-violet/10 top-[30%] right-[-150px]"
      />

      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <Process />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
