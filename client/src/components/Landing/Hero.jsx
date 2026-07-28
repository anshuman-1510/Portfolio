import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PortfolioMockup from "./PortfolioMockup";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section id="top" className="relative pt-40 pb-24 px-6 overflow-hidden">
      <div className="pointer-events-none absolute top-[-10%] left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-signal/[0.08] blur-[120px]" />

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-xs tracking-widest text-signal/90 uppercase mb-5"
          >
            Your work, one URL away
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] tracking-tight text-paper"
          >
            Build your professional portfolio in minutes
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 text-lg text-muted max-w-lg leading-relaxed"
          >
            Create a beautiful personal portfolio without writing code.
            Showcase your projects, skills, education and experience —
            published to your own public URL.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              onClick={() => navigate("/auth")}
              className="group inline-flex items-center gap-2 bg-paper text-ink font-medium rounded-lg px-6 py-3.5 hover:bg-white transition-colors"
            >
              Get Started
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </button>

            <a
              href="#demo"
              className="inline-flex items-center gap-2 text-paper/90 border border-white/10 hover:border-white/25 rounded-lg px-6 py-3.5 transition-colors"
            >
              <PlayCircle size={17} />
              Explore Demo
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 text-xs text-muted/70 font-mono"
          >
            No credit card required · Live in under 5 minutes
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.7,
            delay: 0.2,
            ease: "easeOut",
          }}
        >
          <PortfolioMockup />
        </motion.div>
      </div>
    </section>
  );
}