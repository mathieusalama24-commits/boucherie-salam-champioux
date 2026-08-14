import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Gallery } from "@/components/sections/Gallery";
import { Reassurance } from "@/components/sections/Reassurance";
import { Reviews } from "@/components/sections/Reviews";
import { Contact } from "@/components/sections/Contact";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <Reassurance />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
