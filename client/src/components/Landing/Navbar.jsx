import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const links = [
  { label: "Features", href: "#features" },
  { label: "Templates", href: "#templates" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 inset-x-0 z-40 border-b border-white/10 bg-black/70 backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="text-xl font-bold text-white">
          Folio
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-gray-300 hover:text-white transition"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex gap-3">
          <button
            onClick={() => navigate("/auth")}
            className="px-4 py-2 text-white hover:text-gray-300"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/auth")}
            className="px-4 py-2 rounded-lg bg-white text-black font-semibold"
          >
            Get Started
          </button>
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-black border-t border-white/10 p-5 space-y-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block text-gray-300"
            >
              {link.label}
            </a>
          ))}

          <button
            onClick={() => navigate("/auth")}
            className="w-full py-2 border border-white/20 rounded-lg text-white"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/auth")}
            className="w-full py-2 rounded-lg bg-white text-black font-semibold"
          >
            Get Started
          </button>
        </div>
      )}
    </motion.header>
  );
}