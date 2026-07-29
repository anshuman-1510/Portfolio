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
  <title>Portfolio - Build Your Professional Portfolio</title>

  <meta
    name="description"
    content="Create a beautiful developer portfolio with your own custom URL. Showcase projects, skills, experience and resume in minutes."
  />

  <meta
    name="keywords"
    content="portfolio builder, developer portfolio, portfolio website, resume, web developer"
  />

  <meta name="author" content="Anshuman" />

  <meta property="og:type" content="website" />

  <meta
    property="og:title"
    content="Portfolio - Build Your Professional Portfolio"
  />

  <meta
    property="og:description"
    content="Build, edit and publish your professional portfolio."
  />

  <meta property="og:image" content="/og-image.png" />

  <meta property="og:url" content="https://portfolio-1-client.vercel.app" />

  <meta name="twitter:card" content="summary_large_image" />

  <meta
    name="twitter:title"
    content="Portfolio - Build Your Professional Portfolio"
  />

  <meta
    name="twitter:description"
    content="Create your professional portfolio in minutes."
  />

  <meta name="twitter:image" content="/og-image.png" />

  <link rel="icon" href="/favicon.png" />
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