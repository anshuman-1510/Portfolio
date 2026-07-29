export default function Footer() {
  return (
    <footer id="about" className="border-t border-white/[0.06] py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2 font-display text-paper">
          <span className="w-1.5 h-1.5 rounded-full bg-signal" />
          Portfolio
        </a>
        <p className="text-xs text-muted font-mono">© {new Date().getFullYear()} Portfolio. Built for people who make things.</p>
      </div>
    </footer>
  );
}
