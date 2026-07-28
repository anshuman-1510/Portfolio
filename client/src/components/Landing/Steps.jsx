import { motion } from 'framer-motion';
import { UserPlus, LayoutGrid, Rocket, Share2 } from 'lucide-react';

const steps = [
  { n: '01', icon: UserPlus, title: 'Create Account', desc: 'Sign up in seconds — just an email and a password.' },
  { n: '02', icon: LayoutGrid, title: 'Build Portfolio', desc: 'Add your projects, skills, and experience from the dashboard.' },
  { n: '03', icon: Rocket, title: 'Publish', desc: 'Go live with one click — no deploy scripts, no waiting.' },
  { n: '04', icon: Share2, title: 'Share Your URL', desc: 'Send your link anywhere — resumes, LinkedIn, email signatures.' },
];

export default function Steps() {
  return (
    <section id="templates" className="relative py-28 px-6 border-t border-white/[0.06] bg-surface/30">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-xl mb-16">
          <p className="font-mono text-xs tracking-widest text-signal/90 uppercase mb-3">The process</p>
          <h2 className="font-display text-3xl sm:text-4xl text-paper tracking-tight">
            From blank page to published in four steps
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="relative"
            >
              <div className="font-mono text-xs text-muted/60 mb-4">{step.n}</div>
              <div className="w-11 h-11 rounded-xl bg-signal/10 border border-signal/20 flex items-center justify-center mb-5">
                <step.icon size={18} className="text-signal" strokeWidth={1.75} />
              </div>
              <h3 className="font-display text-lg text-paper mb-2">{step.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{step.desc}</p>

              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-[3.35rem] left-[calc(100%-0.75rem)] w-6 h-px bg-white/10" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
