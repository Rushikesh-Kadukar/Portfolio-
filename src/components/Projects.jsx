import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Electricity Usage Prediction',
    description:
      'A data analytics model that predicts electricity consumption based on the number of appliances. Performed data preprocessing, exploratory analysis, and pattern recognition using Python. Gained deep insight into usage patterns and data-driven decision making.',
    stack: ['Python', 'Data Analytics', 'Pandas', 'Matplotlib'],
    year: '2024',
    featured: true,
    color: '#C9A84C',
    link: 'https://github.com/Rushikesh-Kadukar',
    github: 'https://github.com/Rushikesh-Kadukar',
    accent: 'rgba(201,168,76,0.18)',
  },
  {
    id: 2,
    title: 'Investment Return Calculator',
    description:
      'A web-based financial calculator that computes investment returns using both Simple and Compound Interest formulas. Features interactive input fields for principal, interest rate, and time period — built with pure HTML, CSS and JavaScript.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    year: '2024',
    featured: false,
    color: '#C9A84C',
    link: 'https://github.com/Rushikesh-Kadukar',
    github: 'https://github.com/Rushikesh-Kadukar',
    accent: 'rgba(201,168,76,0.14)',
  },
];

function ProjectCard({ project, featured }) {
  const cardRef = useRef(null);

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    const mx = ((e.clientX - rect.left) / rect.width) * 100;
    const my = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.transform = `perspective(800px) rotateX(${dy * -8}deg) rotateY(${dx * 8}deg) scale(1.03)`;
    el.style.setProperty('--mx', `${mx}%`);
    el.style.setProperty('--my', `${my}%`);
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
    el.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
    setTimeout(() => { if (el) el.style.transition = ''; }, 500);
  };

  return (
    <motion.div
      ref={cardRef}
      className="project-card relative group"
      style={{
        background: project.accent,
        gridColumn: featured ? 'span 2' : 'span 1',
        minHeight: featured ? '420px' : '300px',
        borderRadius: '2px',
        overflow: 'hidden',
      }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* SVG animated border */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ overflow: 'visible', zIndex: 2 }}>
        {/* Draw-in border on scroll */}
        <motion.rect
          x="0.5" y="0.5"
          width="99%" height="99%"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="1"
          opacity="0.4"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        />
        {/* Marching segment — top */}
        <line x1="0" y1="0.5" x2="100%" y2="0.5"
          stroke="var(--color-accent)" strokeWidth="1.5"
          strokeDasharray="60 9999" strokeDashoffset="0" opacity="0.9">
          <animate attributeName="stroke-dashoffset" from="0" to="-2000" dur="4s" repeatCount="indefinite" />
        </line>
        {/* Marching segment — bottom (opposite) */}
        <line x1="100%" y1="99.5%" x2="0" y2="99.5%"
          stroke="var(--color-accent)" strokeWidth="1.5"
          strokeDasharray="60 9999" strokeDashoffset="0" opacity="0.9">
          <animate attributeName="stroke-dashoffset" from="0" to="-2000" dur="4s" repeatCount="indefinite" />
        </line>
        {/* Corner glow dots */}
        {[[1,1],[99,1],[1,99],[99,99]].map(([cx, cy], i) => (
          <motion.circle key={i} cx={`${cx}%`} cy={`${cy}%`} r="3"
            fill="var(--color-accent)"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 + i * 0.1, duration: 0.4, ease: 'backOut' }}>
            <animate attributeName="opacity" values="0.4;1;0.4" dur="2.5s" repeatCount="indefinite" begin={`${i * 0.6}s`} />
          </motion.circle>
        ))}
      </svg>

      <div className="shine-overlay rounded-[2px]" />
      <div className="relative p-8 h-full flex flex-col justify-between" style={{ zIndex: 3 }}>
        <div>
          <div className="flex items-start justify-between mb-6">
            <span className="font-mono text-xs tracking-widest" style={{ color: '#C9A84C', opacity: 0.9 }}>
              {project.year}
            </span>
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <a href={project.github} target="_blank" rel="noreferrer"
                className="w-8 h-8 flex items-center justify-center"
                style={{ border: '1px solid var(--color-border)' }}>
                <Github size={13} style={{ color: 'var(--color-text)' }} />
              </a>
              <a href={project.link} target="_blank" rel="noreferrer"
                className="w-8 h-8 flex items-center justify-center"
                style={{ background: 'var(--color-accent)', color: '#0A0A0A' }}>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          <h3 className="font-display mb-4 leading-tight"
            style={{
              fontSize: featured ? 'clamp(1.8rem, 3vw, 2.5rem)' : '1.4rem',
              fontWeight: 400,
              color: 'var(--color-text)',
              textShadow: '0 1px 12px rgba(0,0,0,0.5)',
            }}>
            {project.title}
          </h3>

          <p className="leading-relaxed"
            style={{
              fontSize: '0.9rem',
              color: '#D4CFC6',
              maxWidth: featured ? '560px' : '100%',
              textShadow: '0 1px 8px rgba(0,0,0,0.4)',
            }}>
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mt-6">
          {project.stack.map(t => (
            <span key={t} className="font-mono text-xs px-3 py-1"
              style={{
                border: `1px solid rgba(201,168,76,0.5)`,
                color: '#E8D5A3',
                background: 'rgba(201,168,76,0.08)',
              }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(135deg, transparent 50%, ${project.color}22 100%)` }} />
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-32 relative" style={{ background: 'var(--color-surface)' }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'var(--color-border)' }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-end justify-between mb-16 flex-wrap gap-4">
          <div>
            <motion.p className="section-label mb-4"
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              ✦ Selected Work
            </motion.p>
            <motion.h2 className="font-display"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 300, color: 'var(--color-text)' }}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
              Things I've <span style={{ fontStyle: 'italic', color: 'var(--color-accent)' }}>built</span>
            </motion.h2>
          </div>
          <motion.a href="https://github.com/Rushikesh-Kadukar" target="_blank" rel="noreferrer"
            className="btn-ghost flex items-center gap-2"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            View GitHub <ArrowUpRight size={14} />
          </motion.a>
        </div>

        {/* Bento Grid */}
        <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
          {projects.map(p => (
            <ProjectCard key={p.id} project={p} featured={p.featured} />
          ))}
        </div>

        {/* Achievements section */}
        <motion.div className="mt-12 relative p-8"
          style={{ background: 'var(--color-accent-dim)' }}
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>

          {/* SVG animated border */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ overflow: 'visible' }}>
            {/* Draw-in border on scroll */}
            <motion.rect
              x="0.5" y="0.5"
              width="99%" height="99%"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="1"
              opacity="0.4"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            />
            {/* Marching gold segment — top edge */}
            <motion.line
              x1="0" y1="0.5" x2="100%" y2="0.5"
              stroke="var(--color-accent)"
              strokeWidth="1.5"
              strokeDasharray="60 9999"
              strokeDashoffset="0"
              opacity="0.9"
            >
              <animate attributeName="stroke-dashoffset" from="0" to="-2000" dur="4s" repeatCount="indefinite" />
            </motion.line>
            {/* Marching gold segment — bottom edge (opposite dir) */}
            <motion.line
              x1="100%" y1="99.5%" x2="0" y2="99.5%"
              stroke="var(--color-accent)"
              strokeWidth="1.5"
              strokeDasharray="60 9999"
              strokeDashoffset="0"
              opacity="0.9"
            >
              <animate attributeName="stroke-dashoffset" from="0" to="-2000" dur="4s" repeatCount="indefinite" />
            </motion.line>
            {/* Corner glow dots */}
            {[[1,1],[99,1],[1,99],[99,99]].map(([cx,cy], i) => (
              <motion.circle key={i} cx={`${cx}%`} cy={`${cy}%`} r="3"
                fill="var(--color-accent)"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 + i * 0.1, duration: 0.4, ease: 'backOut' }}
              >
                <animate attributeName="opacity" values="0.4;1;0.4" dur="2.5s" repeatCount="indefinite" begin={`${i * 0.6}s`} />
              </motion.circle>
            ))}
          </svg>

          <p className="section-label mb-6 relative">✦ Achievements</p>
          <div className="grid md:grid-cols-2 gap-4 relative">
            {[
              { text: 'Solved 200+ DSA problems across LeetCode & GeeksforGeeks', link: 'https://leetcode.com', label: 'LeetCode' },
              { text: 'Ranked Top 100 in college on GeeksforGeeks', link: 'https://geeksforgeeks.org', label: 'GFG Profile' },
            ].map((a, i) => (
              <div key={i} className="flex items-start gap-4">
                <span style={{ color: 'var(--color-accent)', marginTop: '0.15rem' }}>✦</span>
                <div>
                  <p className="text-sm" style={{ color: '#D4CFC6' }}>{a.text}</p>
                  <a href={a.link} target="_blank" rel="noreferrer"
                    className="font-mono text-xs mt-1 inline-block transition-colors duration-300"
                    style={{ color: 'var(--color-accent)' }}>
                    {a.label} ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'var(--color-border)' }} />
    </section>
  );
}