import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, Code2 } from 'lucide-react';
import experiences from '../data/experience';

const TYPE_STYLES: Record<string, { bg: string; text: string; border: string; label: string }> = {
  internship: { bg: 'rgba(99,102,241,0.1)',  text: '#818cf8', border: 'rgba(99,102,241,0.25)', label: 'Internship' },
  role:        { bg: 'rgba(16,185,129,0.09)', text: '#34d399', border: 'rgba(16,185,129,0.25)', label: 'Role' },
  research:    { bg: 'rgba(245,158,11,0.09)', text: '#fbbf24', border: 'rgba(245,158,11,0.25)', label: 'Research' },
};

function ExperienceItem({
  exp, index, isLast,
}: {
  exp: (typeof experiences)[0]; index: number; isLast: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-70px' });
  const tc = TYPE_STYLES[exp.type];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -18 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.5 }}
      style={{ position: 'relative', paddingLeft: '2.5rem', marginBottom: isLast ? 0 : '2rem' }}
    >
      {/* Vertical line */}
      {!isLast && (
        <div
          style={{
            position: 'absolute',
            left: '0.6875rem',
            top: '2rem',
            bottom: '-2rem',
            width: '1px',
            background: 'linear-gradient(to bottom, rgba(99,102,241,0.3) 0%, transparent 100%)',
          }}
        />
      )}

      {/* Timeline dot */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: '1.25rem',
          width: '1.375rem',
          height: '1.375rem',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--bg-card)',
          border: '1px solid var(--accent-border)',
        }}
      >
        <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--accent)' }} />
      </div>

      {/* Card */}
      <div
        className="glass-card"
        style={{
          borderRadius: '16px',
          padding: '1.75rem 2rem',
          transition: 'border-color 0.2s ease',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--accent-border)')}
        onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
      >
        {/* Header row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '0.75rem',
            marginBottom: '1.25rem',
          }}
        >
          <div>
            <span
              style={{
                display: 'inline-block',
                padding: '0.2rem 0.65rem',
                borderRadius: '4px',
                fontSize: '0.7rem',
                fontFamily: 'JetBrains Mono, monospace',
                background: tc.bg,
                color: tc.text,
                border: `1px solid ${tc.border}`,
                marginBottom: '0.6rem',
              }}
            >
              {tc.label}
            </span>
            <h3
              className="font-display font-semibold"
              style={{ fontSize: '1.15rem', color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: '0.3rem' }}
            >
              {exp.role}
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Briefcase size={11} style={{ color: 'var(--accent)' }} />
              <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--accent-bright)' }}>
                {exp.organization}
              </span>
            </div>
          </div>
          <span
            className="font-mono"
            style={{ fontSize: '0.75rem', color: 'var(--text-muted)', paddingTop: '0.15rem', whiteSpace: 'nowrap' }}
          >
            {exp.period}
          </span>
        </div>

        {/* Responsibilities */}
        {exp.responsibilities.length > 0 && exp.responsibilities[0] !== 'Contributing to design and product work at Orangy Design' && (
          <ul style={{ marginBottom: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {exp.responsibilities.map((r, i) => (
              <li
                key={i}
                style={{ display: 'flex', alignItems: 'flex-start', gap: '0.625rem', fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}
              >
                <span style={{ color: 'var(--accent)', marginTop: '0.3rem', flexShrink: 0, fontSize: '0.65rem' }}>▸</span>
                {r}
              </li>
            ))}
          </ul>
        )}

        {/* Tech tags */}
        {exp.technologies.length > 0 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              flexWrap: 'wrap',
              paddingTop: '1rem',
              borderTop: '1px solid var(--border)',
            }}
          >
            <Code2 size={11} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            {exp.technologies.map((tech) => (
              <span key={tech} className="tag">{tech}</span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="experience"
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
            Experience
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="section-heading"
          style={{ marginBottom: '3rem' }}
        >
          Where I've worked
        </motion.h2>

        <div style={{ maxWidth: '720px' }}>
          {experiences.map((exp, i) => (
            <ExperienceItem key={exp.id} exp={exp} index={i} isLast={i === experiences.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
