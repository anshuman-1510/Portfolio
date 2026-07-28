import { motion } from 'framer-motion';
import {
  Globe,
  Smartphone,
  Link2,
  LayoutDashboard,
  Eye,
  FolderKanban,
  TrendingUp,
  Mail,
  Moon,
  Zap,
} from 'lucide-react';

const features = [
  { icon: Globe, title: 'Personal Portfolio Website', desc: 'A dedicated site that presents your work the way you want it seen.' },
  { icon: Smartphone, title: 'Responsive Design', desc: 'Looks precise and considered on desktop, tablet, and phone alike.' },
  { icon: Link2, title: 'Custom Username URL', desc: 'Claim yourname.folio and share one link that always points to you.' },
  { icon: LayoutDashboard, title: 'Dashboard Editor', desc: 'Edit every section from a clean, focused dashboard — no code required.' },
  { icon: Eye, title: 'Live Preview', desc: 'Watch changes render instantly as you build, before you publish.' },
  { icon: FolderKanban, title: 'Project Showcase', desc: 'Feature your best work with images, links, and case-study detail.' },
  { icon: TrendingUp, title: 'Skills Timeline', desc: 'Lay out your skills and experience as a clear, readable timeline.' },
  { icon: Mail, title: 'Contact Section', desc: 'Give visitors a direct, simple way to reach you.' },
  { icon: Moon, title: 'Dark Mode', desc: 'A refined dark theme, on by default, easy on the eyes.' },
  { icon: Zap, title: 'Fast Deployment', desc: 'Publish changes in seconds — no build steps, no waiting.' },
];

export default function Features() {
  return (
    <section id="features" className="relative py-28 px-6 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-xl mb-16">
          <p className="font-mono text-xs tracking-widest text-signal/90 uppercase mb-3">Everything included</p>
          <h2 className="font-display text-3xl sm:text-4xl text-paper tracking-tight">
            Every piece your portfolio needs, built in
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              className="group rounded-2xl border border-white/[0.06] bg-surface/60 p-6 hover:border-signal/30 hover:bg-surface transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-signal/10 border border-signal/20 flex items-center justify-center mb-5 group-hover:bg-signal/15 transition-colors">
                <f.icon size={18} className="text-signal" strokeWidth={1.75} />
              </div>
              <h3 className="font-display text-base text-paper mb-1.5">{f.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
