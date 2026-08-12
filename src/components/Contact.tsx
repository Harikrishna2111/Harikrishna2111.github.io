import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GitBranch, Link, Mail, ArrowUpRight } from 'lucide-react';

const LINKS = [
  {
    label: 'GitHub',
    value: 'github.com/Harikrishna2111',
    href: 'https://github.com/Harikrishna2111',
    icon: GitBranch,
    disabled: false,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/harikrishna-s',
    href: '#',
    icon: Link,
    disabled: false,
  },
  {
    label: 'Email',
    value: 'Available on request',
    href: '#',
    icon: Mail,
    disabled: true,
  },
];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="contact"
      style={{
        background: 'var(--bg-surface)',
        paddingTop: 'var(--section-padding)',
        paddingBottom: 'var(--section-padding)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient glow */}
      <div
        className="glow-orb"
        style={{
          width: 600,
          height: 600,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 65%)',
        }}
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
            Contact
          </span>
        </motion.div>

        {/* CTA headline */}
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="font-display font-bold"
          style={{
            fontSize: 'clamp(2rem, 5vw, 3.25rem)',
            letterSpacing: '-0.035em',
            color: 'var(--text-primary)',
            lineHeight: 1.1,
            marginBottom: '1.25rem',
          }}
        >
          Have an interesting
          <br />
          <span className="gradient-text">problem to solve?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          style={{
            color: 'var(--text-secondary)',
            fontSize: '0.96rem',
            lineHeight: 1.8,
            maxWidth: '500px',
            marginBottom: '3rem',
          }}
        >
          I'm open to engineering internships, full-time roles, and interesting projects.
          If you're working on something at the intersection of AI, software, and data — let's talk.
        </motion.p>

        {/* Contact cards */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            marginBottom: '3rem',
          }}
          className="sm:flex-row"
        >
          {LINKS.map((link, i) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={link.label}
                href={link.disabled ? undefined : link.href}
                target={link.disabled ? undefined : '_blank'}
                rel={link.disabled ? undefined : 'noopener noreferrer'}
                initial={{ opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.45 }}
                className={link.disabled ? '' : 'hover-lift'}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.875rem',
                  padding: '1.125rem 1.375rem',
                  borderRadius: '14px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  textDecoration: 'none',
                  opacity: link.disabled ? 0.5 : 1,
                  cursor: link.disabled ? 'default' : 'pointer',
                  flex: 1,
                  transition: 'border-color 0.2s ease',
                }}
                onMouseEnter={(e) => { if (!link.disabled) (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent-border)'; }}
                onMouseLeave={(e) => { if (!link.disabled) (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; }}
                aria-label={link.disabled ? undefined : `${link.label} profile`}
              >
                <Icon size={16} style={{ color: link.disabled ? 'var(--text-muted)' : 'var(--accent-bright)', flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
                    {link.label}
                  </p>
                  <p style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {link.value}
                  </p>
                </div>
                {!link.disabled && (
                  <ArrowUpRight size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                )}
              </motion.a>
            );
          })}
        </div>

        {/* Resume CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.65, duration: 0.5 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.25rem',
            padding: '1.75rem 2rem',
            borderRadius: '18px',
            background: 'var(--accent-muted)',
            border: '1px solid var(--accent-border)',
          }}
        >
          <div>
            <p
              className="font-display font-semibold"
              style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '0.3rem' }}
            >
              Want the full picture?
            </p>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              Download my resume for a complete view of my experience, projects, and background.
            </p>
          </div>
          <a
            href="/resume.pdf"
            download
            style={{
              padding: '0.7rem 1.5rem',
              borderRadius: '10px',
              fontSize: '0.875rem',
              fontWeight: 600,
              background: 'var(--accent)',
              color: '#fff',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
              boxShadow: '0 0 24px rgba(99,102,241,0.35)',
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.88')}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            aria-label="Download Resume PDF"
          >
            Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
}
