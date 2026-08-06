import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Vehicles from "@/components/Vehicles";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />

      <main className="w-full overflow-x-hidden">
        <Hero />
        <Services />
        <Vehicles />
        <Gallery />
        <Contact />
      </main>

      <Footer />
    </>
  );
}