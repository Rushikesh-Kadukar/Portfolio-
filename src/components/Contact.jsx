import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Send } from 'lucide-react';
import { useMagnetic } from '../hooks/useMagnetic';

const socials = [
  { name: 'GitHub', icon: Github, href: 'https://github.com/Rushikesh-Kadukar' },
  { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/in/rushikesh-kadukar' },
  { name: 'Email', icon: Twitter, href: 'mailto:rushikeshkadukar369@gmail.com' },
];

function FloatInput({ label, type = 'text', multiline = false }) {
  return (
    <div className="float-label-wrap">
      {multiline ? (
        <textarea
          className="float-input resize-none"
          placeholder=" "
          rows={4}
          style={{ paddingTop: '1.25rem' }}
        />
      ) : (
        <input type={type} className="float-input" placeholder=" " />
      )}
      <label className="float-label">{label}</label>
    </div>
  );
}

export default function Contact() {
  const [sent, setSent] = useState(false);
  const btnRef = useMagnetic(0.3);

  return (
    <section id="contact" className="py-32 relative overflow-hidden" style={{ background: 'var(--color-surface)' }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'var(--color-border)' }} />

      {/* Background accent orb */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: '-15%',
          bottom: '-20%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 65%)',
          filter: 'blur(1px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        {/* Giant heading */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="section-label mb-6">✦ Contact</p>
          <h2
            className="font-display leading-none"
            style={{
              fontSize: 'clamp(3rem, 8vw, 7rem)',
              fontWeight: 300,
              color: 'var(--color-text)',
              letterSpacing: '-0.02em',
            }}
          >
            Let's <span style={{ fontStyle: 'italic', color: 'var(--color-accent)' }}>Create</span>
            <br />
            <span style={{ opacity: 0.25 }}>Something</span>{' '}
            <span style={{ opacity: 0.5 }}>Real.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {sent ? (
              <div className="py-16 text-center">
                <div
                  className="text-6xl mb-4 font-display"
                  style={{ color: 'var(--color-accent)', fontStyle: 'italic' }}
                >
                  ✦
                </div>
                <p className="font-display text-2xl" style={{ color: 'var(--color-text)' }}>
                  Message received.
                </p>
                <p className="font-mono text-xs mt-2" style={{ color: 'var(--color-muted)' }}>
                  I'll be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="grid grid-cols-2 gap-8">
                  <FloatInput label="First Name" />
                  <FloatInput label="Last Name" />
                </div>
                <FloatInput label="Email Address" type="email" />
                <FloatInput label="Project / Budget" />
                <FloatInput label="Tell me about your project" multiline />

                <div ref={btnRef}>
                  <button
                    className="btn-primary mt-4 w-full justify-center"
                    onClick={() => setSent(true)}
                  >
                    Send Message <Send size={13} />
                  </button>
                </div>
              </div>
            )}
          </motion.div>

          {/* Info + Socials */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-12"
          >
            <div>
              <p className="leading-relaxed mb-8" style={{ color: 'var(--color-muted)', fontSize: '0.95rem' }}>
                I'm a CSE student actively looking for internship and full-time opportunities.
                If you're working on something exciting and need a dedicated frontend developer
                who cares about craft and clean code — let's connect. I respond within a day.
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs" style={{ color: 'var(--color-accent)' }}>Email</span>
                  <span className="font-mono text-xs" style={{ color: 'var(--color-muted)' }}>rushikeshkadukar369@gmail.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs" style={{ color: 'var(--color-accent)' }}>Phone</span>
                  <span className="font-mono text-xs" style={{ color: 'var(--color-muted)' }}>+91 914688070</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs" style={{ color: 'var(--color-accent)' }}>Based in</span>
                  <span className="font-mono text-xs" style={{ color: 'var(--color-muted)' }}>Sai Nagar, Amravati, Maharashtra</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs" style={{ color: 'var(--color-accent)' }}>Status</span>
                  <span className="flex items-center gap-2 font-mono text-xs" style={{ color: 'var(--color-muted)' }}>
                    <span className="w-1.5 h-1.5 rounded-full inline-block"
                      style={{ background: '#4ADE80', boxShadow: '0 0 6px #4ADE80' }} />
                    Open to Internships & Work
                  </span>
                </div>
              </div>
            </div>

            <div>
              <p className="section-label mb-6">Find me online</p>
              <div className="space-y-3">
                {socials.map(s => (
                  <a
                    key={s.name}
                    href={s.href}
                    className="flex items-center gap-4 group py-3 transition-all duration-300"
                    style={{ borderBottom: '1px solid var(--color-border)' }}
                  >
                    <s.icon size={16} style={{ color: 'var(--color-accent)' }} />
                    <span
                      className="font-display text-xl flex-1 transition-colors duration-300"
                      style={{ color: 'var(--color-text)', fontWeight: 300 }}
                    >
                      {s.name}
                    </span>
                    <span
                      className="font-mono text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ color: 'var(--color-accent)' }}
                    >
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
