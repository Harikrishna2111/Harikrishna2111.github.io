import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';
import projects, { type Project } from '../data/projects';

function ArchFlow({ steps }: { steps: string[] }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
      {steps.map((step, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span
            style={{
              padding: '0.25rem 0.6rem',
              borderRadius: '5px',
              fontSize: '0.7rem',
              fontFamily: 'JetBrains Mono, monospace',
              background: 'var(--accent-muted)',
              color: 'var(--accent-bright)',
              border: '1px solid var(--accent-border)',
              whiteSpace: 'nowrap',
            }}
          >
            {step}
          </span>
          {i < steps.length - 1 && (
            <ArrowRight size={10} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          )}
        </div>
      ))}
    </div>
  );
}

function FeaturedProject({ project, reverse }: { project: Project; reverse: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-70px' });

  const archSteps =
    project.id === 'foodhub'      ? ['React UI', 'Flask API', 'PostgreSQL', 'Razorpay'] :
    project.id === 'footyauction' ? ['React UI', 'Flask API', 'PostgreSQL', '~18K Players'] :
    [];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65 }}
      style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1fr)',
        gap: '2.5rem',
        alignItems: 'stretch',
        marginBottom: '5rem',
      }}
      className="lg:grid-cols-2"
    >
      {/* Text side */}
      <div style={{ order: reverse ? 2 : 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.875rem' }}>
          <span
            style={{
              padding: '0.2rem 0.65rem',
              borderRadius: '4px',
              fontSize: '0.68rem',
              fontFamily: 'JetBrains Mono, monospace',
              background: 'rgba(99,102,241,0.15)',
              color: 'var(--accent-bright)',
              border: '1px solid var(--accent-border)',
            }}
          >
            ★ Featured
          </span>
          <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            {project.period}
          </span>
        </div>

        <h3
          className="font-display font-bold"
          style={{
            fontSize: 'clamp(1.4rem, 3vw, 1.9rem)',
            letterSpacing: '-0.025em',
            color: 'var(--text-primary)',
            marginBottom: '0.4rem',
            lineHeight: 1.2,
          }}
        >
          {project.title}
        </h3>

        <p style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--accent-bright)', marginBottom: '1rem', fontStyle: 'italic' }}>
          {project.tagline}
        </p>

        <p style={{ fontSize: '0.9rem', lineHeight: 1.75, color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
          {project.description}
        </p>

        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginBottom: '1.5rem' }}>
          {project.features.map((f, i) => (
            <li
              key={i}
              style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}
            >
              <span style={{ color: 'var(--accent)', marginTop: '0.3rem', flexShrink: 0, fontSize: '0.6rem' }}>▸</span>
              {f}
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
          {project.stack.map((tech) => (
            <span key={tech} className="tag">{tech}</span>
          ))}
        </div>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.875rem',
              fontWeight: 500,
              color: 'var(--accent-bright)',
              textDecoration: 'none',
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.75')}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            aria-label={`View ${project.title} project`}
          >
            View Project <ExternalLink size={12} />
          </a>
        )}
      </div>

      {/* Visual panel */}
      <div
        className="glass-card"
        style={{
          order: reverse ? 1 : 2,
          borderRadius: '20px',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '1.75rem',
          minHeight: '320px',
          borderColor: 'var(--accent-border)',
          background: 'rgba(10,10,20,0.9)',
        }}
      >
        {archSteps.length > 0 && (
          <div>
            <p className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
              // architecture_flow
            </p>
            <ArchFlow steps={archSteps} />
          </div>
        )}

        <div>
          <p className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
            // key_features
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            {project.features.slice(0, 3).map((f, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--accent)', marginTop: '0.45rem', flexShrink: 0 }} />
                {f}
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginBottom: '0.625rem' }}>
            // tech_stack
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {project.stack.map((tech) => (
              <span key={tech} className="tag">{tech}</span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="glass-card hover-lift"
      style={{ borderRadius: '16px', padding: '1.75rem', display: 'flex', flexDirection: 'column', minHeight: '280px' }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
        <div>
          <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
            {project.period}
          </span>
          <h3
            className="font-display font-semibold"
            style={{ fontSize: '1.1rem', color: 'var(--text-primary)', letterSpacing: '-0.01em', lineHeight: 1.25 }}
          >
            {project.title}
          </h3>
        </div>
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '0.35rem',
              color: 'var(--text-muted)',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-bright)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
            aria-label={`View ${project.title}`}
          >
            <ExternalLink size={14} />
          </a>
        )}
      </div>

      <p style={{ fontSize: '0.82rem', fontWeight: 500, color: 'var(--accent-bright)', marginBottom: '0.875rem' }}>
        {project.tagline}
      </p>

      <p style={{ fontSize: '0.875rem', lineHeight: 1.7, color: 'var(--text-secondary)', flex: 1, marginBottom: '1.25rem' }}>
        {project.description}
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: 'auto' }}>
        {project.stack.map((tech) => (
          <span key={tech} className="tag">{tech}</span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const featured = projects.filter((p) => p.featured);
  const other = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      style={{
        background: 'var(--bg-surface)',
        paddingTop: 'var(--section-padding)',
        paddingBottom: 'var(--section-padding)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        className="glow-orb"
        style={{ width: 700, height: 700, top: '15%', left: '-20%', background: 'radial-gradient(circle, rgba(99,102,241,0.04) 0%, transparent 70%)' }}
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
            Projects
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="section-heading"
          style={{ marginBottom: '0.75rem' }}
        >
          Things I've built
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.5 }}
          style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', marginBottom: '4rem', maxWidth: '520px', lineHeight: 1.7 }}
        >
          End-to-end projects spanning full-stack web, AI/ML systems, and embedded intelligence.
        </motion.p>

        {/* Featured */}
        <div>
          {featured.map((project, i) => (
            <FeaturedProject key={project.id} project={project} reverse={i % 2 !== 0} />
          ))}
        </div>

        {/* Other */}
        {other.length > 0 && (
          <>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="font-mono"
              style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}
            >
              // other_projects
            </motion.p>
            <div
              style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr)', gap: '1.25rem' }}
              className="md:grid-cols-2"
            >
              {other.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
