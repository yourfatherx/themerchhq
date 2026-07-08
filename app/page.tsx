import Header from "@/components/Header";
import Backdrop from "@/components/Backdrop";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import QuoteBand from "@/components/QuoteBand";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";
import Journal from "@/components/Journal";
import CtaBand from "@/components/CtaBand";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Backdrop />
      {/* Content sits above the Spline canvas (z-0). Empty areas of <main>
          fall through (pointer-events) so the scene still tracks the cursor. */}
      <div className="content-layer relative z-10">
        <Header />
        <main>
          <Hero />
          <About />
          <Services />
          <Process />
          <QuoteBand />
          <Projects />
          <Testimonials />
          <Journal />
          <CtaBand />
        </main>
        <Footer />
      </div>
    </>
  );
}
