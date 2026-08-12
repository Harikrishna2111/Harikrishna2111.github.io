import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Trophy, Star, Users } from 'lucide-react';
import achievements from '../data/achievements';

const TYPE_ICONS = { hackathon: Trophy, competition: Star, showcase: Star, certification: Star, position: Users };

const TYPE_STYLES: Record<string, { bg: string; text: string; border: string; label: string }> = {
  hackathon:    { bg: 'rgba(245,158,11,0.09)',  text: '#fbbf24', border: 'rgba(245,158,11,0.25)',  label: 'Hackathon' },
  competition:  { bg: 'rgba(99,102,241,0.1)',   text: '#818cf8', border: 'rgba(99,102,241,0.25)',  label: 'Competition' },
  showcase:     { bg: 'rgba(16,185,129,0.09)',  text: '#34d399', border: 'rgba(16,185,129,0.25)',  label: 'Showcase' },
  certification:{ bg: 'rgba(99,102,241,0.1)',   text: '#818cf8', border: 'rgba(99,102,241,0.25)',  label: 'Certification' },
  position:     { bg: 'rgba(236,72,153,0.09)',  text: '#f472b6', border: 'rgba(236,72,153,0.25)',  label: 'Leadership' },
};

export default function Achievements() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const mainAchievements = achievements.filter((a) => a.type !== 'position');
  const positions = achievements.filter((a) => a.type === 'position');

  return (
    <section
      id="achievements"
      style={{ background: 'var(--bg-surface)', paddingTop: 'var(--section-padding)', paddingBottom: 'var(--section-padding)' }}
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
            Achievements
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="section-heading"
          style={{ marginBottom: '3rem' }}
        >
          Recognition &amp; leadership
        </motion.h2>

        {/* Main achievement cards */}
        <div
          style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr)', gap: '1.25rem', marginBottom: '3rem' }}
          className="md:grid-cols-2"
        >
          {mainAchievements.map((ach, i) => {
            const Icon = TYPE_ICONS[ach.type];
            const style = TYPE_STYLES[ach.type];
            return (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.14, duration: 0.55 }}
                className="glass-card hover-lift"
                style={{ borderRadius: '20px', padding: '2rem' }}
              >
                {/* Card header */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                  <div
                    style={{
                      padding: '0.75rem',
                      borderRadius: '12px',
                      background: style.bg,
                      border: `1px solid ${style.border}`,
                    }}
                  >
                    <Icon size={20} style={{ color: style.text }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.4rem' }}>
                    <span
                      style={{
                        padding: '0.2rem 0.65rem',
                        borderRadius: '4px',
                        fontSize: '0.68rem',
                        fontFamily: 'JetBrains Mono, monospace',
                        background: style.bg,
                        color: style.text,
                        border: `1px solid ${style.border}`,
                      }}
                    >
                      {style.label}
                    </span>
                    <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      {ach.period}
                    </span>
                  </div>
                </div>

                <h3
                  className="font-display font-bold"
                  style={{ fontSize: '1.2rem', color: 'var(--text-primary)', letterSpacing: '-0.015em', marginBottom: '0.3rem' }}
                >
                  {ach.title}
                </h3>
                <p style={{ fontSize: '0.875rem', fontWeight: 500, color: style.text, marginBottom: '0.875rem' }}>
                  {ach.event}
                </p>
                <p style={{ fontSize: '0.875rem', lineHeight: 1.75, color: 'var(--text-secondary)', marginBottom: ach.technologies ? '1.25rem' : 0 }}>
                  {ach.description}
                </p>

                {ach.technologies && ach.technologies.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                    {ach.technologies.map((tech) => (
                      <span key={tech} className="tag">{tech}</span>
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Positions */}
        {positions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.35, duration: 0.5 }}
            style={{ marginBottom: '2.5rem' }}
          >
            <p className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              // positions_of_responsibility
            </p>
            <div
              style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr)', gap: '0.875rem' }}
              className="md:grid-cols-2"
            >
              {positions.map((pos) => {
                const style = TYPE_STYLES[pos.type];
                return (
                  <div
                    key={pos.id}
                    className="glass-card"
                    style={{ borderRadius: '12px', padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}
                  >
                    <div
                      style={{
                        padding: '0.6rem',
                        borderRadius: '10px',
                        background: style.bg,
                        border: `1px solid ${style.border}`,
                        flexShrink: 0,
                      }}
                    >
                      <Users size={16} style={{ color: style.text }} />
                    </div>
                    <div>
                      <p className="font-semibold" style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.15rem' }}>
                        {pos.title}
                      </p>
                      <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{pos.event}</p>
                      <p className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>
                        {pos.period}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <p className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            // certifications
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            {['Developing Websites and Front-Ends with Bootstrap', 'React Basics'].map((cert) => (
              <div
                key={cert}
                className="glass-card"
                style={{ borderRadius: '10px', padding: '0.7rem 1.125rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}
              >
                <Star size={12} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{cert}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
