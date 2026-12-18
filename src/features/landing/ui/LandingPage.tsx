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
import { LanguageSwitch } from "./LanguageSwitch";
import { Prices } from "./Prices";
import { Process } from "./Process";
import { Services } from "./Services";

// The order of the page, agreed with Dima on 18.12.2026 (design/prototype.html is the approved draft).
export function LandingPage() {
  return (
    <>
      <Header />
      {/* On a phone, where there is no header, the language switch stays in the top corner of the screen. */}
      <LanguageSwitch className="fixed! end-4 top-[calc(env(safe-area-inset-top,0px)+1rem)] z-40 min-[701px]:hidden" />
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
