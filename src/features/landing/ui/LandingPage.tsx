import { About } from "./About";
import { CallBar } from "./CallBar";
import { Conditions } from "./Conditions";
import { Contact } from "./Contact";
import { CtaBanner } from "./CtaBanner";
import { Faq } from "./Faq";
import { Footer } from "./Footer";
import { Gallery } from "./Gallery";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Prices } from "./Prices";
import { Process } from "./Process";
import { Services } from "./Services";

// The order of the page, agreed with Dima on 18.12.2026 (design/prototype.html is the approved draft).
export function LandingPage() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Conditions />
        <Services />
        <CtaBanner />
        <Process />
        <Gallery />
        <About />
        <Prices />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <CallBar />
    </>
  );
}
