import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useAuthModal } from "../../context/AuthModalContext";

export default function CTA() {
  const { openModal } = useAuthModal();

  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] px-6 py-28">
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-signal/[0.08] blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-3xl text-center"
      >
        <h2 className="font-display text-3xl leading-tight tracking-tight text-paper sm:text-4xl lg:text-5xl">
          Ready to build your portfolio?
        </h2>

        <p className="mx-auto mt-5 max-w-md text-lg text-muted">
          Join creators who already publish their work with a portfolio
          built in minutes, not weeks.
        </p>

        <button
          onClick={() => openModal("signup")}
          className="group mt-9 inline-flex items-center gap-2 rounded-lg bg-paper px-7 py-3.5 font-medium text-ink transition-colors hover:bg-white"
        >
          Create Free Portfolio

          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </button>
      </motion.div>
    </section>
  );
}