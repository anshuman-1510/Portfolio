import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useAuthModal } from "../../context/AuthModalContext";

const links = [
  { label: "Features", href: "#features" },
  { label: "Templates", href: "#templates" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const { openModal } = useAuthModal();

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/70 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a href="#top" className="text-xl font-bold text-white">
          Portfolio
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-gray-300 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden gap-3 md:flex">
          <button
            onClick={() => openModal("login")}
            className="px-4 py-2 text-white transition hover:text-gray-300"
          >
            Login
          </button>

          <button
            onClick={() => openModal("signup")}
            className="rounded-lg bg-white px-4 py-2 font-semibold text-black transition hover:bg-gray-200"
          >
            Get Started
          </button>
        </div>

        <button
          className="text-white md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="space-y-4 border-t border-white/10 bg-black p-5 md:hidden">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block text-gray-300"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}

          <button
            onClick={() => {
              setMobileOpen(false);
              openModal("login");
            }}
            className="w-full rounded-lg border border-white/20 py-2 text-white"
          >
            Login
          </button>

          <button
            onClick={() => {
              setMobileOpen(false);
              openModal("signup");
            }}
            className="w-full rounded-lg bg-white py-2 font-semibold text-black"
          >
            Get Started
          </button>
        </div>
      )}
    </motion.header>
  );
}