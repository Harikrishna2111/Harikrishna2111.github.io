import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Calendar, Star } from 'lucide-react';

const EDUCATION = [
  {
    id: 'psg',
    degree: 'B.Tech Artificial Intelligence and Data Science',
    institution: 'PSG Institute of Technology and Applied Research',
    period: 'Sep 2023 – Present',
    cgpa: '8.39',
    highlight: 'Primary degree — AI & DS engineering, full-stack projects, hackathons, and team leadership.',
    color: '#6366f1',
  },
  {
    id: 'iit',
    degree: 'BS Programming and Data Science',
    institution: 'Indian Institute of Technology Madras',
    period: 'May 2023 – Present',
    cgpa: '8.05',
    highlight: 'Parallel online degree — algorithms, data science, and programming fundamentals.',
    color: '#818cf8',
  },
];

export default function Education() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="education"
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
            Education
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="section-heading"
          style={{ marginBottom: '2.5rem' }}
        >
          Academic background
        </motion.h2>

        <div
          style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr)', gap: '1.25rem', maxWidth: '800px' }}
          className="md:grid-cols-2"
        >
          {EDUCATION.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 22 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.14, duration: 0.55 }}
              className="glass-card hover-lift"
              style={{ borderRadius: '18px', padding: '1.75rem 2rem' }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  padding: '0.625rem',
                  borderRadius: '10px',
                  background: `${edu.color}18`,
                  border: `1px solid ${edu.color}30`,
                  marginBottom: '1.25rem',
                }}
              >
                <GraduationCap size={20} style={{ color: edu.color }} />
              </div>

              <h3
                className="font-display font-semibold"
                style={{
                  fontSize: '0.95rem',
                  color: 'var(--text-primary)',
                  lineHeight: 1.4,
                  marginBottom: '0.5rem',
                }}
              >
                {edu.degree}
              </h3>

              <p style={{ fontSize: '0.875rem', fontWeight: 500, color: edu.color, marginBottom: '1rem' }}>
                {edu.institution}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.125rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Calendar size={11} style={{ color: 'var(--text-muted)' }} />
                  <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    {edu.period}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Star size={11} style={{ color: edu.color }} />
                  <span className="font-mono" style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                    CGPA: {edu.cgpa}
                  </span>
                </div>
              </div>

              <p style={{ fontSize: '0.82rem', lineHeight: 1.7, color: 'var(--text-secondary)' }}>
                {edu.highlight}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
