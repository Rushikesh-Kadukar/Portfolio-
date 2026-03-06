import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import profileImg from '../assets/profile.jpeg';

const stats = [
  { value: 200, label: 'DSA Problems Solved', suffix: '+' },
  { value: 10, label: 'Certifications', suffix: '' },
  { value: 5, label: 'Projects Shipped', suffix: '+' },
];

function CountUp({ target, suffix, inView }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let startTime = null;
    const duration = 2000; // ms

    const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

    const tick = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutQuart(progress);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
      else setCount(target);
    };

    const raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);
  return <>{count}{suffix}</>;
}

export default function About() {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const fadeUp = {
    hidden: { opacity: 0, y: 32 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section id="about" className="py-32 relative" style={{ background: 'var(--color-surface)' }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'var(--color-border)' }} />
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.p className="section-label mb-16"
          initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}>
          ✦ About Me
        </motion.p>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Photo col */}
          <motion.div
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center"
          >
            {/* Outer rotating gold border */}
            <motion.div
              className="absolute pointer-events-none"
              style={{
                inset: '-12px',
                border: '1px solid var(--color-accent)',
                opacity: 0.25,
              }}
              animate={{ rotate: [0, 1.5, 0, -1.5, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Inner offset gold border */}
            <motion.div
              className="absolute pointer-events-none"
              style={{
                inset: '-5px',
                border: '1px solid var(--color-accent)',
                opacity: 0.5,
              }}
              animate={{ rotate: [0, -1, 0, 1, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            />

            {/* Corner accents — animated */}
            {[
              { top: -8, left: -8, borderTop: '2px solid var(--color-accent)', borderLeft: '2px solid var(--color-accent)', width: 24, height: 24 },
              { top: -8, right: -8, borderTop: '2px solid var(--color-accent)', borderRight: '2px solid var(--color-accent)', width: 24, height: 24 },
              { bottom: -8, left: -8, borderBottom: '2px solid var(--color-accent)', borderLeft: '2px solid var(--color-accent)', width: 24, height: 24 },
              { bottom: -8, right: -8, borderBottom: '2px solid var(--color-accent)', borderRight: '2px solid var(--color-accent)', width: 24, height: 24 },
            ].map((style, i) => (
              <motion.div
                key={i}
                className="absolute pointer-events-none"
                style={{ ...style, position: 'absolute' }}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.6, ease: 'backOut' }}
              />
            ))}

            {/* Glowing backdrop */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(201,168,76,0.08) 0%, transparent 70%)',
                transform: 'scale(1.2)',
              }}
            />

            {/* Photo frame */}
            <div className="relative overflow-hidden" style={{ width: '100%', maxWidth: '420px' }}>
              <img
                src={profileImg}
                alt="Rushikesh Kadukar"
                className="w-full block"
                style={{
                  aspectRatio: '3/4',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                  display: 'block',
                  filter: 'contrast(1.05) brightness(0.95)',
                }}
              />

              {/* Subtle gold overlay gradient */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(180deg, transparent 60%, rgba(10,10,10,0.6) 100%)',
                }}
              />

              {/* Bottom gold bar */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-0.5"
                style={{ background: 'linear-gradient(90deg, transparent, var(--color-accent), transparent)' }}
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>

            {/* Education badge */}
            <motion.div
              className="absolute -bottom-6 -right-2 glass-card px-4 py-3"
              style={{ transform: 'rotate(1.5deg)' }}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <p className="font-mono text-xs" style={{ color: 'var(--color-accent)' }}>B.Tech CSE · PRMITR</p>
              <p className="font-mono text-xs mt-1" style={{ color: 'var(--color-muted)' }}>2023 – 2027 · CGPA 8.34</p>
              <div className="mt-1.5 flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#4ADE80', boxShadow: '0 0 6px #4ADE80' }} />
                <span className="font-mono text-xs" style={{ color: 'var(--color-muted)' }}>Open to work</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Text col */}
          <motion.div
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
            initial="hidden" whileInView="show" viewport={{ once: true }}
          >
            <motion.blockquote variants={fadeUp} className="font-display mb-8 leading-tight"
              style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)', fontStyle: 'italic', fontWeight: 300,
                color: 'var(--color-text)', borderLeft: '2px solid var(--color-accent)', paddingLeft: '1.5rem' }}>
              "I write code that solves real problems — clean, fast, and built to last."
            </motion.blockquote>

            <motion.p variants={fadeUp} className="leading-relaxed mb-5" style={{ color: 'var(--color-muted)' }}>
              I'm Rushikesh Kadukar, a Computer Science Engineering student at Prof. Ram Meghe
              Institute of Technology & Research, Amravati (2023–2027). I specialize in building
              responsive, dynamic web interfaces using React, HTML/CSS, and JavaScript.
            </motion.p>

            <motion.p variants={fadeUp} className="leading-relaxed mb-5" style={{ color: 'var(--color-muted)' }}>
              Building
              cross-browser compatible UIs, reusable React components, and optimized front-end
              code structures. I'm ranked in the Top 100 in college on GeeksforGeeks and have
              solved 200+ DSA problems across LeetCode and GFG.
            </motion.p>

            <motion.p variants={fadeUp} className="leading-relaxed mb-12" style={{ color: 'var(--color-muted)' }}>
              Certified in Java (GeeksforGeeks), JavaScript Essentials (Cisco), Data Analytics
              Essentials (Cisco), OCI AI Foundation (Oracle), and AI Agent n8n (Simplilearn).
            </motion.p>

            {/* Stats */}
            <motion.div ref={ref} variants={fadeUp} className="grid grid-cols-3 gap-8 pt-8"
              style={{ borderTop: '1px solid var(--color-border)' }}>
              {stats.map(s => (
                <div key={s.label}>
                  <div className="stat-number">
                    <CountUp target={s.value} suffix={s.suffix} inView={inView} />
                  </div>
                  <p className="font-mono text-xs mt-2 leading-tight" style={{ color: 'var(--color-muted)' }}>
                    {s.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'var(--color-border)' }} />
    </section>
  );
}