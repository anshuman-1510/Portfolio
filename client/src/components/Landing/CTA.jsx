import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function CTA() {
  const navigate = useNavigate();

  return (
    <section className="relative py-28 px-6 border-t border-white/[0.06] overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-signal/[0.08] blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="relative max-w-3xl mx-auto text-center"
      >
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-paper tracking-tight leading-tight">
          Ready to build your portfolio?
        </h2>

        <p className="mt-5 text-muted text-lg max-w-md mx-auto">
          Join creators who already publish their work with a portfolio
          built in minutes, not weeks.
        </p>

        <button
          onClick={() => navigate("/auth")}
          className="group mt-9 inline-flex items-center gap-2 bg-paper text-ink font-medium rounded-lg px-7 py-3.5 hover:bg-white transition-colors"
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