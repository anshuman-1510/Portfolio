import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import { useAuthModal } from "../../context/AuthModalContext";
import PortfolioMockup from "./PortfolioMockup";

export default function Hero() {
  const { openModal } = useAuthModal();

  return (
    <section id="top" className="relative overflow-hidden px-6 pb-24 pt-40">
      <div className="pointer-events-none absolute left-1/2 top-[-10%] h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-signal/[0.08] blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 font-mono text-xs uppercase tracking-widest text-signal/90"
          >
            Your work, one URL away
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-4xl leading-[1.08] tracking-tight text-paper sm:text-5xl lg:text-[3.4rem]"
          >
            Build your professional portfolio in minutes
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-muted"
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
              onClick={() => openModal("signup")}
              className="group inline-flex items-center gap-2 rounded-lg bg-paper px-6 py-3.5 font-medium text-ink transition-colors hover:bg-white"
            >
              Get Started
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </button>

            <a
              href="#demo"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-6 py-3.5 text-paper/90 transition-colors hover:border-white/25"
            >
              <PlayCircle size={17} />
              Explore Demo
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 font-mono text-xs text-muted/70"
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