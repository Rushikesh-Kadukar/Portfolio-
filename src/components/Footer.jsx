import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer
      className="relative py-10"
      style={{ background: 'var(--color-bg)', borderTop: '1px solid var(--color-border)' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        <motion.a href="#hero" className="font-display text-lg tracking-widest"
          style={{ color: 'var(--color-accent)' }}
          whileHover={{ letterSpacing: '0.3em' }} transition={{ duration: 0.4 }}>
          RK.
        </motion.a>
        <p className="font-mono text-xs text-center" style={{ color: 'var(--color-muted)' }}>
          Crafted with obsession — © {new Date().getFullYear()} Rushikesh Kadukar
        </p>

        <p className="font-mono text-xs" style={{ color: 'var(--color-muted)', opacity: 0.4 }}>
          v2024.1
        </p>
      </div>
    </footer>
  );
}
