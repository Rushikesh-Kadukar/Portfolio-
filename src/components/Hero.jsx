import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { useMagnetic } from '../hooks/useMagnetic';

const roles = ['Web Developer', 'Problem Solver', 'CSE Student', 'UI Builder'];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [visible, setVisible] = useState(true);
  const orbRef = useRef(null);
  const btnPrimary = useMagnetic(0.3);
  const btnGhost = useMagnetic(0.3);

  // Role cycling with fade
  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setRoleIdx(i => (i + 1) % roles.length);
        setVisible(true);
      }, 350);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  // Parallax orb
  useEffect(() => {
    const handler = () => {
      if (orbRef.current) {
        orbRef.current.style.transform = `translateY(${window.scrollY * 0.3}px)`;
      }
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
  };
  const item = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: 'var(--color-bg)' }}
    >
      {/* Glowing Orb */}
      <div
        ref={orbRef}
        className="absolute pointer-events-none"
        style={{
          right: '-10%',
          top: '15%',
          width: 'clamp(320px, 45vw, 680px)',
          height: 'clamp(320px, 45vw, 680px)',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,168,76,0.22) 0%, rgba(201,168,76,0.06) 50%, transparent 75%)',
          animation: 'pulse-glow 4s ease-in-out infinite, float 8s ease-in-out infinite',
          filter: 'blur(1px)',
        }}
      />

      {/* Decorative grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(var(--color-text) 1px, transparent 1px), linear-gradient(90deg, var(--color-text) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full pt-24 pb-12">
        <motion.div variants={container} initial="hidden" animate="show">

          {/* Label */}
          <motion.p variants={item} className="section-label mb-6">
            ✦ Portfolio 2026
          </motion.p>

          {/* Name */}
          <motion.h1
            variants={item}
            className="font-display leading-[0.9] tracking-tight"
            style={{
              fontSize: 'clamp(3.5rem, 10vw, 9rem)',
              fontWeight: 300,
              color: 'var(--color-text)',
            }}
          >
            Rushikesh<br />
            <span style={{ color: 'var(--color-accent)', fontStyle: 'italic' }}>Kadukar</span>
          </motion.h1>

          {/* Role Cycling */}
          <motion.div
            variants={item}
            className="mt-4 flex items-center gap-4"
          >
            <div
              className="w-12 h-px"
              style={{ background: 'var(--color-accent)' }}
            />
            <div style={{ minWidth: '200px', height: '2rem', overflow: 'hidden' }}>
              <p
                className="font-mono text-sm tracking-widest uppercase"
                style={{
                  color: 'var(--color-muted)',
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(-8px)',
                  transition: 'opacity 0.35s ease, transform 0.35s ease',
                  lineHeight: '2rem',
                }}
              >
                Full-Stack {roles[roleIdx]}
              </p>
            </div>
          </motion.div>

          {/* Bio */}
          <motion.p
            variants={item}
            className="mt-8 max-w-md leading-relaxed"
            style={{
              fontSize: '1rem',
              color: 'var(--color-muted)',
              fontFamily: 'DM Sans, sans-serif',
            }}
          >
            CSE undergrad at PRMITR Amravati, building responsive web apps
            and solving 200+ DSA problems. Based in Maharashtra, open to opportunities worldwide.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="mt-12 flex flex-wrap items-center gap-5">
            <div ref={btnPrimary}>
              <a href="#projects" className="btn-primary">
                View Work <ArrowDown size={14} />
              </a>
            </div>
            <div ref={btnGhost}>
              <a href="#" className="btn-ghost">
                Download CV <Download size={14} />
              </a>
            </div>
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            variants={item}
            className="mt-20 flex items-center gap-3"
          >
            <div
              className="w-px h-12 relative overflow-hidden"
              style={{ background: 'var(--color-border)' }}
            >
              <div
                className="absolute top-0 left-0 w-full"
                style={{
                  height: '40%',
                  background: 'var(--color-accent)',
                  animation: 'line-grow 1.5s ease infinite alternate',
                }}
              />
            </div>
            <span className="font-mono text-xs tracking-widest uppercase" style={{ color: 'var(--color-muted)' }}>
              Scroll
            </span>
          </motion.div>

        </motion.div>
      </div>

      {/* Bottom edge accent */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, var(--color-accent), transparent)' }}
      />
    </section>
  );
}
