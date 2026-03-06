import { useState } from 'react';
import { motion } from 'framer-motion';

const skills = [
  { name: 'React',      category: 'Frontend', level: 85, svg: 'https://cdn.simpleicons.org/react/C9A84C' },
  { name: 'JavaScript', category: 'Language', level: 80, svg: 'https://cdn.simpleicons.org/javascript/C9A84C' },
  { name: 'Python',     category: 'Language', level: 75, svg: 'https://cdn.simpleicons.org/python/C9A84C' },
  { name: 'HTML5',      category: 'Frontend', level: 90, svg: 'https://cdn.simpleicons.org/html5/C9A84C' },
  { name: 'CSS3',       category: 'Frontend', level: 85, svg: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-plain.svg', forceGold: true },
  { name: 'Java',       category: 'Language', level: 70, svg: 'https://cdn.simpleicons.org/openjdk/C9A84C' },
  { name: 'MySQL',      category: 'Database', level: 72, svg: 'https://cdn.simpleicons.org/mysql/C9A84C' },
  { name: 'Vite',       category: 'Tool',     level: 80, svg: 'https://cdn.simpleicons.org/vite/C9A84C' },
  { name: 'Git',        category: 'Tool',     level: 78, svg: 'https://cdn.simpleicons.org/git/C9A84C' },
  { name: 'GitHub',     category: 'Tool',     level: 80, svg: 'https://cdn.simpleicons.org/github/F5F0E8' },
  { name: 'Claude AI',  category: 'AI',       level: 80, svg: 'https://cdn.simpleicons.org/claude/C9A84C' },
  { name: 'Gemini AI',  category: 'AI',       level: 65, svg: 'https://cdn.simpleicons.org/googlegemini/C9A84C' },
];

const categories = ['All', 'Frontend', 'Language', 'Database', 'Tool', 'AI'];

const coursework = [
  'Data Structures', 'Algorithms Analysis', 'Artificial Intelligence',
  'Machine Learning', 'Operating Systems', 'Database Management',
  'Computer Networks', 'Software Engineering',
];

function SkillCard({ skill, index }) {
  const [hovered, setHovered] = useState(false);
  const [mouse, setMouse] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setMouse({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };

  // forceGold icons need sepia+saturate to turn their colors gold
  const goldify = 'sepia(1) saturate(3) hue-rotate(5deg) brightness(0.9)';
  const iconFilter = skill.forceGold
    ? hovered
      ? `${goldify} drop-shadow(0 0 8px rgba(201,168,76,0.7)) brightness(1.3)`
      : `${goldify} brightness(0.75)`
    : hovered
      ? 'drop-shadow(0 0 8px rgba(201,168,76,0.7)) brightness(1.2)'
      : 'brightness(0.75)';

  return (
    <motion.div
      className="relative overflow-hidden"
      style={{
        background: hovered ? 'var(--color-accent-dim)' : 'var(--color-surface)',
        border: `1px solid ${hovered ? 'var(--color-accent)' : 'var(--color-border)'}`,
        borderRadius: '3px',
        transition: 'background 0.35s ease, border-color 0.35s ease',
        cursor: 'none',
      }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      data-cursor="hover"
    >
      {/* Subtle spotlight */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${mouse.x}% ${mouse.y}%, rgba(201,168,76,0.1) 0%, transparent 70%)`,
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}
      />

      {/* Top gold sweep line */}
      <motion.div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, var(--color-accent), transparent)', transformOrigin: 'left' }}
        animate={{ scaleX: hovered ? 1 : 0, opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      />

      <div className="p-5 flex flex-col items-center gap-3 relative">
        {/* Icon — gold tinted, glows on hover */}
        <motion.div
          animate={{ scale: hovered ? 1.1 : 1, y: hovered ? -2 : 0 }}
          transition={{ duration: 0.3, ease: 'backOut' }}
        >
          <img src={skill.svg} alt={skill.name} width={34} height={34}
            style={{ filter: iconFilter, transition: 'filter 0.35s ease' }}
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
          <div style={{
            display: 'none', width: 34, height: 34,
            alignItems: 'center', justifyContent: 'center',
            color: 'var(--color-accent)', fontFamily: 'JetBrains Mono',
            fontSize: '0.65rem', fontWeight: 600,
          }}>
            {skill.name.slice(0, 2).toUpperCase()}
          </div>
        </motion.div>

        {/* Name */}
        <span className="font-mono text-xs tracking-wide text-center transition-colors duration-300"
          style={{ color: hovered ? 'var(--color-accent)' : 'var(--color-muted)' }}>
          {skill.name}
        </span>

        {/* Proficiency bar */}
        <div className="w-full h-px rounded-full overflow-hidden"
          style={{ background: 'var(--color-border)' }}>
          <motion.div className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, var(--color-accent-dim), var(--color-accent))' }}
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: index * 0.05 + 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        {/* % badge on hover */}
        <motion.span className="absolute bottom-2 right-2.5 font-mono"
          style={{ fontSize: '0.55rem', color: 'var(--color-accent)' }}
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 4 }}
          transition={{ duration: 0.2 }}>
          {skill.level}%
        </motion.span>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? skills : skills.filter(s => s.category === active);

  return (
    <section id="skills" className="py-32 relative" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Header */}
        <motion.p className="section-label mb-4"
          initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}>
          ✦ Technologies
        </motion.p>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <motion.h2 className="font-display"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 300, color: 'var(--color-text)' }}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            Tools of the{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--color-accent)' }}>craft</span>
          </motion.h2>

          {/* Filter pills */}
          <motion.div className="flex flex-wrap gap-2"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>
            {categories.map(cat => (
              <button key={cat} onClick={() => setActive(cat)} data-cursor="hover"
                className="font-mono text-xs px-3 py-1.5 transition-all duration-300 relative overflow-hidden"
                style={{
                  border: `1px solid ${active === cat ? 'var(--color-accent)' : 'var(--color-border)'}`,
                  color: active === cat ? '#0A0A0A' : 'var(--color-muted)',
                  background: active === cat ? 'var(--color-accent)' : 'transparent',
                }}>
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Cards */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-20">
          {filtered.map((s, i) => <SkillCard key={s.name} skill={s} index={i} />)}
        </motion.div>

        {/* Divider */}
        <div className="w-full h-px mb-16"
          style={{ background: 'linear-gradient(90deg, transparent, var(--color-border), transparent)' }} />

        {/* Coursework */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <p className="section-label mb-6">✦ Relevant Coursework</p>
          <div className="flex flex-wrap gap-3">
            {coursework.map((c, i) => (
              <motion.span key={c}
                className="font-mono text-xs px-4 py-2"
                style={{ border: '1px solid var(--color-border)', color: 'var(--color-muted)' }}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                whileHover={{ borderColor: 'var(--color-accent)', color: 'var(--color-accent)', transition: { duration: 0.2 } }}>
                {c}
              </motion.span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}