import Navbar from "../components/Landing/Navbar";
import Hero from "../components/Landing/Hero";
import Features from "../components/Landing/Features";
import Steps from "../components/Landing/Steps";
import CTA from "../components/Landing/CTA";
import Footer from "../components/Landing/Footer";
import AuthModal from "../components/auth/AuthModal";

export default function LandingPage() {
  return (
    <>
      <div className="min-h-screen bg-ink text-paper font-body antialiased">
        <Navbar />

        <main>
          <Hero />
          <Features />
          <Steps />
          <CTA />
        </main>

        <Footer />
      </div>

      {/* Authentication Modal */}
      <AuthModal />
    </>
  );
}