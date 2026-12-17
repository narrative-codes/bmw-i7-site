import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/layout/ScrollProgress";
import Film from "@/components/sections/Film";
import Manifesto from "@/components/sections/Manifesto";
import Performance from "@/components/sections/Performance";
import Charging from "@/components/sections/Charging";
import Specs from "@/components/sections/Specs";
import Gallery from "@/components/sections/Gallery";
import CallToAction from "@/components/sections/CallToAction";

export default function Page() {
  return (
    <>
      <Navbar />
      {/* Film first: its pin must exist before the sections below measure themselves. */}
      <main id="main" tabIndex={-1} className="outline-none">
        <Film />
        <Manifesto />
        <Performance />
        <Charging />
        <Specs />
        <Gallery />
        <CallToAction />
      </main>
      <Footer />
      <ScrollProgress />
    </>
  );
}