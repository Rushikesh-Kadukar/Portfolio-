import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const experiences = [
  {
    id: 1,
    role: 'Web Developer Intern',
    company: 'Krutanic Solutions',
    period: 'June 2025 — Sept 2025',
    location: 'Amravati, Maharashtra',
    type: 'Internship',
    description:
      `Developed responsive web interfaces using HTML, CSS, and JavaScript to improve user experience and ensure cross-browser compatibility. Implemented reusable components and optimized front-end code structure to enhance maintainability and scalability.`,
    achievements: [
      'Built dynamic UI components using React, enabling efficient rendering and improved application performance',
      'Implemented reusable components and optimized front-end code for maintainability and scalability',
      'Tested and debugged web applications to ensure smooth functionality and overall performance',
    ],
    stack: ['React', 'HTML', 'CSS', 'JavaScript'],
  },
];

const certifications = [
  { name: 'Java Certification', issuer: 'GeeksforGeeks' },
  { name: 'Javascript Essentials', issuer: 'Cisco Networking Academy' },
  { name: 'Data Analytics Essentials', issuer: 'Cisco Networking Academy' },
  { name: 'OCI AI Foundation', issuer: 'Oracle University' },
  { name: 'AI Agent n8n Certification', issuer: 'Simplilearn' },
];


function ExperienceNode({ exp, index, isLast }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="relative flex gap-8">
      <div className="flex flex-col items-center" style={{ minWidth: '24px' }}>
        <div className="relative z-10 w-3 h-3 rounded-full mt-1.5 shrink-0 transition-all duration-300"
          style={{
            background: open ? 'var(--color-accent)' : 'var(--color-border)',
            boxShadow: open ? '0 0 12px var(--color-accent)' : 'none',
            border: '2px solid var(--color-accent)',
          }} />
        {!isLast && (
          <div className="w-px flex-1 mt-2" style={{ background: 'var(--color-border)', minHeight: '60px' }} />
        )}
      </div>

      <motion.div className="flex-1 pb-12"
        initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}>
        <button onClick={() => setOpen(o => !o)}
          className="w-full flex items-start justify-between gap-4 text-left group"
          data-cursor="hover">
          <div>
            <div className="flex items-center gap-3 flex-wrap mb-1">
              <h3 className="font-display"
                style={{ fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)', fontWeight: 400, color: 'var(--color-text)' }}>
                {exp.role}
              </h3>
              <span className="font-mono text-xs px-2 py-0.5"
                style={{ color: 'var(--color-accent)', border: '1px solid var(--color-accent)', opacity: 0.7 }}>
                {exp.type}
              </span>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="font-mono text-sm" style={{ color: 'var(--color-accent)' }}>{exp.company}</span>
              <span className="font-mono text-xs" style={{ color: 'var(--color-muted)' }}>{exp.period}</span>
              <span className="font-mono text-xs" style={{ color: 'var(--color-muted)' }}>{exp.location}</span>
            </div>
          </div>
          <div className="w-7 h-7 flex items-center justify-center shrink-0 mt-1 transition-all duration-300"
            style={{ border: '1px solid var(--color-border)', color: 'var(--color-muted)' }}>
            {open ? <Minus size={12} /> : <Plus size={12} />}
          </div>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: 'hidden' }}>
              <p className="mt-5 leading-relaxed text-sm" style={{ color: 'var(--color-muted)' }}>
                {exp.description}
              </p>
              <ul className="mt-4 space-y-2">
                {exp.achievements.map((a, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm" style={{ color: 'var(--color-muted)' }}>
                    <span style={{ color: 'var(--color-accent)', marginTop: '0.2rem' }}>✦</span>
                    {a}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mt-5">
                {exp.stack.map(t => (
                  <span key={t} className="font-mono text-xs px-2.5 py-1"
                    style={{ background: 'var(--color-accent-dim)', color: 'var(--color-accent)' }}>
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-32 relative" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.p className="section-label mb-4"
          initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          ✦ Experience
        </motion.p>
        <motion.h2 className="font-display mb-16"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 300, color: 'var(--color-text)' }}
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          Where I've <span style={{ fontStyle: 'italic', color: 'var(--color-accent)' }}>worked</span>
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Timeline */}
          <div>
            {experiences.map((exp, i) => (
              <ExperienceNode key={exp.id} exp={exp} index={i} isLast={i === experiences.length - 1} />
            ))}


          </div>

          {/* Certifications */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            <p className="section-label mb-8">✦ Certifications</p>
            <div className="space-y-3">
              {certifications.map((cert, i) => (
                <motion.div key={cert.name}
                  className="relative overflow-hidden px-5 py-4 flex items-center gap-4 group"
                  style={{ background: 'var(--color-accent-dim)' }}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  whileHover={{ x: 4 }}
                  data-cursor="hover"
                >
                  {/* Animated SVG border */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
                    <motion.rect
                      x="0.5" y="0.5"
                      width="calc(100% - 1px)" height="calc(100% - 1px)"
                      fill="none"
                      stroke="var(--color-accent)"
                      strokeWidth="1"
                      strokeDasharray="20 6"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 0.6 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 + 0.2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                      style={{
                        width: '100%', height: '100%',
                      }}
                    />
                    {/* Running ant border on hover */}
                    <motion.rect
                      x="0.5" y="0.5"
                      width="calc(100% - 1px)" height="calc(100% - 1px)"
                      fill="none"
                      stroke="var(--color-accent)"
                      strokeWidth="1.5"
                      strokeDasharray="40 200"
                      strokeDashoffset="0"
                      opacity="0"
                      className="group-hover:opacity-100"
                      style={{ transition: 'opacity 0.3s ease' }}
                    >
                      <animate attributeName="stroke-dashoffset" from="0" to="-240" dur={`${1.8 + i * 0.1}s`} repeatCount="indefinite" />
                    </motion.rect>
                  </svg>

                  {/* Sweep shine on hover */}
                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.06), transparent)',
                      translateX: '-100%',
                    }}
                    whileHover={{ translateX: '100%' }}
                    transition={{ duration: 0.6, ease: 'easeInOut' }}
                  />

                  {/* Gold star icon */}
                  <motion.span
                    className="font-display shrink-0"
                    style={{ color: 'var(--color-accent)', fontSize: '1rem', lineHeight: 1 }}
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3, ease: 'easeInOut' }}
                  >
                    ✦
                  </motion.span>

                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-base transition-colors duration-300"
                      style={{ color: 'var(--color-text)', fontWeight: 400 }}>
                      {cert.name}
                    </p>
                    <p className="font-mono text-xs mt-0.5" style={{ color: 'var(--color-muted)' }}>
                      {cert.issuer}
                    </p>
                  </div>

                  {/* Arrow on hover */}
                  <motion.span
                    className="font-mono text-xs shrink-0"
                    style={{ color: 'var(--color-accent)' }}
                    initial={{ opacity: 0, x: -4 }}
                    whileHover={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    ↗
                  </motion.span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}