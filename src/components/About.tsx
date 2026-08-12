import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Code2, Rocket, Trophy, Users } from 'lucide-react';

const HIGHLIGHTS = [
  { icon: GraduationCap, label: 'Dual Degrees',  value: 'PSG iTech + IIT Madras', sub: 'AI & DS · Programming & Data Science' },
  { icon: Code2,         label: 'Projects Built', value: '4+ Production Apps',     sub: 'Full-stack, AI/ML, Systems' },
  { icon: Trophy,        label: 'Hackathon',       value: '1st Runner Up',          sub: "SAP Hackfest '26" },
  { icon: Rocket,        label: 'Interned At',     value: 'Goldman Sachs',          sub: 'AI Solutions in Production' },
  { icon: Users,         label: 'Leadership',      value: 'VP · Coding Club',       sub: 'PSG iTech 2026' },
];

function HighlightCard({
  icon: Icon, label, value, sub, index,
}: {
  icon: typeof GraduationCap; label: string; value: string; sub: string; index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.09, duration: 0.5 }}
      className="glass-card hover-lift"
      style={{ borderRadius: '14px', padding: '1.125rem 1.25rem' }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.875rem' }}>
        <div
          style={{
            padding: '0.5rem',
            borderRadius: '8px',
            background: 'var(--accent-muted)',
            color: 'var(--accent-bright)',
            flexShrink: 0,
          }}
        >
          <Icon size={15} />
        </div>
        <div style={{ minWidth: 0 }}>
          <p className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
            {label}
          </p>
          <p
            className="font-display font-semibold"
            style={{ fontSize: '0.88rem', color: 'var(--text-primary)', lineHeight: 1.3 }}
          >
            {value}
          </p>
          <p
            style={{
              fontSize: '0.72rem',
              color: 'var(--text-secondary)',
              marginTop: '0.2rem',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {sub}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="about"
      className="relative overflow-hidden"
      style={{ background: 'var(--bg-surface)', paddingTop: 'var(--section-padding)', paddingBottom: 'var(--section-padding)' }}
    >
      <div
        className="absolute inset-0 grid-pattern"
        style={{ opacity: 0.35 }}
        aria-hidden="true"
      />

      <div className="section-container" style={{ position: 'relative', zIndex: 1 }} ref={ref}>
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="section-label"
        >
          <span className="accent-line" />
          <span className="font-mono" style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)' }}>
            About
          </span>
        </motion.div>

        {/* Editorial Layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0,1fr)',
            gap: '3rem',
            marginBottom: '3.5rem',
          }}
          className="lg:grid-cols-2"
        >
          {/* Left — Statement */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <h2
              className="font-display font-bold section-heading"
              style={{ fontSize: 'clamp(1.7rem, 3.8vw, 2.6rem)', marginBottom: 0 }}
            >
              Building intelligent systems at the intersection of{' '}
              <span className="gradient-text">AI, software and data.</span>
            </h2>
          </motion.div>

          {/* Right — Description */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
          >
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.8, marginBottom: '1.25rem' }}>
              I'm Harikrishna — an AI &amp; Data Science developer with hands-on experience across
              the full engineering stack, from training deep learning models and building backend
              APIs to shipping production applications.
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.8, marginBottom: '1.25rem' }}>
              I've interned at{' '}
              <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Goldman Sachs</span>,
              building AI-powered data pipelines, and contributed to{' '}
              <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>autonomous rover navigation</span>{' '}
              using computer vision and ROS.
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.8 }}>
              Currently pursuing a{' '}
              <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>B.Tech in AI &amp; DS</span> at
              PSG iTech alongside a{' '}
              <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>BS in Programming &amp; Data Science</span>{' '}
              from IIT Madras.
            </p>
          </motion.div>
        </div>

        {/* Highlights Grid — 2 cols on mobile, 3 on md, 5 on xl */}
        <div
          style={{
            display: 'grid',
            gap: '0.875rem',
            gridTemplateColumns: 'repeat(2, minmax(0,1fr))',
          }}
          className="md:grid-cols-3 xl:grid-cols-5"
        >
          {HIGHLIGHTS.map((h, i) => (
            <HighlightCard key={h.label} {...h} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
