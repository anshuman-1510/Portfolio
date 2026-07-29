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
    content="Create your professional portfolio in minutes. Showcase your skills, projects and experience with a beautiful portfolio website."
  />

  <meta
    name="keywords"
    content="portfolio, portfolio builder, developer portfolio, resume website, personal website"
  />

  <meta name="author" content="Anshuman" />

  {/* Open Graph */}
  <meta
    property="og:title"
    content="Portfolio - Build Your Professional Portfolio"
  />

  <meta
    property="og:description"
    content="Create your professional portfolio in minutes."
  />

  <meta property="og:type" content="website" />

  <meta
    property="og:url"
    content="https://portfolio-1-client.vercel.app/"
  />

  <meta
    property="og:image"
    content="https://portfolio-1-client.vercel.app/og-image.png"
  />

  {/* Twitter */}
  <meta name="twitter:card" content="summary_large_image" />

  <meta
    name="twitter:title"
    content="Portfolio - Build Your Professional Portfolio"
  />

  <meta
    name="twitter:description"
    content="Create your professional portfolio in minutes."
  />

  <meta
    name="twitter:image"
    content="https://portfolio-1-client.vercel.app/og-image.png"
  />

  {/* Favicon */}
  <link
    rel="icon"
    type="image/png"
    href="https://portfolio-1-client.vercel.app/favicon.png"
  />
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