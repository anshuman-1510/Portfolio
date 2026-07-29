import { Helmet } from "react-helmet-async";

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
      <Helmet>
        <title>Folio - Build Your Professional Portfolio</title>

        <meta
          name="description"
          content="Create a beautiful portfolio website in minutes. Showcase your projects, resume, skills and experience."
        />

        <meta
          name="keywords"
          content="portfolio builder, developer portfolio, personal website, portfolio, resume website"
        />

        <meta
          property="og:title"
          content="Folio - Build Your Professional Portfolio"
        />

        <meta
          property="og:description"
          content="Create your professional portfolio in minutes."
        />

        <meta property="og:type" content="website" />
      </Helmet>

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