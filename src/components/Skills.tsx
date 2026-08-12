import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Brain, Layout, Server, Database, Wrench } from 'lucide-react';
import skillCategories from '../data/skills';

const ICON_MAP: Record<string, React.ElementType> = {
  code: Code2, brain: Brain, layout: Layout,
  server: Server, database: Database, wrench: Wrench,
};

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const visible = skillCategories.filter((c) => !activeCategory || c.id === activeCategory);

  return (
    <section
      id="skills"
      style={{ background: 'var(--bg-base)', paddingTop: 'var(--section-padding)', paddingBottom: 'var(--section-padding)' }}
    >
      <div className="section-container" ref={ref}>
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="section-label"
        >
          <span className="accent-line" />
          <span className="font-mono" style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)' }}>
            Skills
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="section-heading"
          style={{ marginBottom: '0.75rem' }}
        >
          Technical toolkit
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.5 }}
          style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', marginBottom: '2.5rem', maxWidth: '500px', lineHeight: 1.7 }}
        >
          Technologies I work with across the full stack — from model training to production deployment.
        </motion.p>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2.5rem' }}
        >
          {[{ id: null, label: 'All', icon: null }, ...skillCategories.map(c => ({ id: c.id, label: c.label, icon: c.icon }))].map((cat, i) => {
            const isActive = activeCategory === cat.id;
            const Icon = cat.icon ? ICON_MAP[cat.icon] : null;
            return (
              <button
                key={String(cat.id)}
                onClick={() => setActiveCategory(isActive && cat.id !== null ? null : cat.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.4rem 0.875rem',
                  borderRadius: '8px',
                  fontSize: '0.78rem',
                  fontFamily: 'JetBrains Mono, monospace',
                  background: isActive ? 'var(--accent-muted)' : 'var(--bg-card)',
                  color: isActive ? 'var(--accent-bright)' : 'var(--text-muted)',
                  border: `1px solid ${isActive ? 'var(--accent-border)' : 'var(--border)'}`,
                  cursor: 'pointer',
                  transition: 'all 0.18s ease',
                }}
              >
                {Icon && <Icon size={11} />}
                {cat.label}
              </button>
            );
          })}
        </motion.div>

        {/* Skills grid */}
        <div
          style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr)', gap: '1.125rem' }}
          className="md:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((cat, catIdx) => {
            const Icon = ICON_MAP[cat.icon] || Code2;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 22 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + catIdx * 0.07, duration: 0.45 }}
                className="glass-card"
                style={{ borderRadius: '16px', padding: '1.5rem 1.75rem' }}
              >
                {/* Category header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                  <div
                    style={{
                      padding: '0.5rem',
                      borderRadius: '8px',
                      background: 'var(--accent-muted)',
                      color: 'var(--accent-bright)',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={14} />
                  </div>
                  <span
                    className="font-display font-semibold"
                    style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}
                  >
                    {cat.label}
                  </span>
                </div>

                {/* Skill chips */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {cat.skills.map((skill, si) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.25 + catIdx * 0.05 + si * 0.03 }}
                      className="skill-chip"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9 }}
          className="font-mono"
          style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '2.5rem', textAlign: 'center' }}
        >
          // skills grouped by category — no fabricated proficiency percentages
        </motion.p>
      </div>
    </section>
  );
}
