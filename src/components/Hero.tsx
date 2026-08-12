import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, GitBranch, Link } from 'lucide-react';

const NODES = [
  { label: 'AI / ML',   x: 72, y: 18, delay: 0   },
  { label: 'Backend',   x: 88, y: 50, delay: 0.3  },
  { label: 'Data',      x: 72, y: 82, delay: 0.6  },
  { label: 'Cloud',     x: 30, y: 82, delay: 0.9  },
  { label: 'Systems',   x: 12, y: 50, delay: 1.2  },
  { label: 'Frontend',  x: 30, y: 18, delay: 1.5  },
];

const LINES = NODES.map((n) => ({
  x1: 50, y1: 50, x2: n.x, y2: n.y, delay: n.delay + 0.2,
}));

interface HeroProps {
  onViewProjects: () => void;
}

export default function Hero({ onViewProjects }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const particles: { x: number; y: number; vx: number; vy: number; r: number; alpha: number }[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 48; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.2 + 0.4,
        alpha: Math.random() * 0.35 + 0.08,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99, 102, 241, ${p.alpha})`;
        ctx.fill();
      });
      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach((q) => {
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.05 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden grid-pattern"
      style={{ background: 'var(--bg-base)' }}
    >
      {/* Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.55 }}
        aria-hidden="true"
      />

      {/* Glow orbs */}
      <div
        className="glow-orb"
        style={{
          width: 600,
          height: 600,
          top: '-5%',
          right: '-12%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />
      <div
        className="glow-orb"
        style={{
          width: 400,
          height: 400,
          bottom: '5%',
          left: '-8%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.04) 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      {/* Main content */}
      <div
        className="section-container relative z-10"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '3rem',
          alignItems: 'center',
          paddingTop: '6rem',
          paddingBottom: '4rem',
        }}
      >
        {/* On large screens: two-column */}
        <div style={{ display: 'contents' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0,1fr)',
              gap: '3rem',
              alignItems: 'center',
            }}
            className="lg:grid-cols-[1fr_340px]"
          >
            {/* Left — Text */}
            <div>
              {/* Status pill */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '2rem',
                  padding: '0.35rem 0.875rem',
                  borderRadius: '100px',
                  border: '1px solid rgba(34,197,94,0.25)',
                  background: 'rgba(34,197,94,0.07)',
                }}
              >
                <span className="status-dot" aria-hidden="true" />
                <span
                  className="font-mono text-xs tracking-wider uppercase"
                  style={{ color: 'rgba(134,239,172,0.85)' }}
                >
                  Available for opportunities
                </span>
              </motion.div>

              {/* Name */}
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18, duration: 0.6 }}
                className="font-display font-bold"
                style={{
                  fontSize: 'clamp(3rem, 7.5vw, 5.75rem)',
                  letterSpacing: '-0.04em',
                  lineHeight: 0.95,
                  marginBottom: '1.25rem',
                }}
              >
                <span style={{ color: 'var(--text-primary)' }}>Hari</span>
                <span className="gradient-text">krishna</span>
                <br />
                <span
                  style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.5em',
                    letterSpacing: '-0.02em',
                    fontWeight: 500,
                  }}
                >
                  S.
                </span>
              </motion.h1>

              {/* Role line */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  marginBottom: '1.5rem',
                  flexWrap: 'wrap',
                }}
              >
                <span className="font-mono text-sm" style={{ color: 'var(--accent)' }}>{'<'}</span>
                <span className="font-mono text-sm" style={{ color: 'var(--text-secondary)' }}>
                  AI Engineer · Full-Stack Developer · Data Science
                </span>
                <span className="font-mono text-sm" style={{ color: 'var(--accent)' }}>{'/>'}</span>
              </motion.div>

              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '1rem',
                  lineHeight: 1.75,
                  maxWidth: '500px',
                  marginBottom: '2.5rem',
                }}
              >
                Building intelligent, full-stack systems — from gesture-driven learning platforms
                to real-time multiplayer apps and autonomous rover navigation.
                Dual degrees in AI &amp; Data Science from PSG iTech and IIT Madras.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  marginBottom: '2.5rem',
                }}
              >
                <button
                  onClick={onViewProjects}
                  className="hover-lift"
                  style={{
                    padding: '0.75rem 1.75rem',
                    borderRadius: '10px',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    background: 'var(--accent)',
                    color: '#fff',
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 0 28px rgba(99,102,241,0.4)',
                    fontFamily: 'Inter, sans-serif',
                  }}
                >
                  View Projects
                </button>
                <a
                  href="/resume.pdf"
                  download
                  style={{
                    padding: '0.75rem 1.75rem',
                    borderRadius: '10px',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    background: 'transparent',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-hover)',
                    cursor: 'pointer',
                    textDecoration: 'none',
                    display: 'inline-block',
                    transition: 'border-color 0.2s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--accent-border)')}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border-hover)')}
                >
                  Download Resume
                </a>
              </motion.div>

              {/* Social links */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.65, duration: 0.5 }}
                style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}
              >
                <a
                  href="https://github.com/Harikrishna2111"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'var(--text-muted)',
                    textDecoration: 'none',
                    fontSize: '0.82rem',
                    fontFamily: 'JetBrains Mono, monospace',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                  aria-label="GitHub profile"
                >
                  <GitBranch size={15} />
                  GitHub
                </a>
                <span style={{ color: 'var(--border-hover)', fontSize: '0.75rem' }}>·</span>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'var(--text-muted)',
                    textDecoration: 'none',
                    fontSize: '0.82rem',
                    fontFamily: 'JetBrains Mono, monospace',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                  aria-label="LinkedIn profile"
                >
                  <Link size={15} />
                  LinkedIn
                </a>
              </motion.div>
            </div>

            {/* Right — Node Visualization */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.35, duration: 0.9, ease: 'easeOut' }}
              aria-hidden="true"
              style={{
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              className="lg:flex"
            >
              <div style={{ width: '100%', maxWidth: '320px', aspectRatio: '1' }}>
                <svg
                  viewBox="0 0 100 100"
                  style={{ width: '100%', height: '100%', overflow: 'visible' }}
                >
                  {/* Connection lines */}
                  {LINES.map((line, i) => (
                    <motion.line
                      key={i}
                      x1={`${line.x1}%`} y1={`${line.y1}%`}
                      x2={`${line.x2}%`} y2={`${line.y2}%`}
                      stroke="rgba(99,102,241,0.2)"
                      strokeWidth="0.4"
                      strokeDasharray="300"
                      initial={{ strokeDashoffset: 300, opacity: 0 }}
                      animate={{ strokeDashoffset: 0, opacity: 1 }}
                      transition={{ delay: line.delay, duration: 0.9, ease: 'easeOut' }}
                    />
                  ))}

                  {/* Satellite nodes */}
                  {NODES.map((node, i) => (
                    <motion.g
                      key={i}
                      initial={{ opacity: 0, scale: 0.4 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: node.delay, duration: 0.4 }}
                      style={{ transformOrigin: `${node.x}% ${node.y}%` }}
                    >
                      <circle
                        cx={`${node.x}%`} cy={`${node.y}%`}
                        r="5.5"
                        fill="rgba(99,102,241,0.08)"
                        stroke="rgba(99,102,241,0.38)"
                        strokeWidth="0.5"
                      />
                      <text
                        x={`${node.x}%`} y={`${node.y + 9.5}%`}
                        textAnchor="middle"
                        fontSize="3.8"
                        fill="rgba(255,255,255,0.4)"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {node.label}
                      </text>
                    </motion.g>
                  ))}

                  {/* Center node */}
                  <motion.g
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.08, duration: 0.5 }}
                    style={{ transformOrigin: '50% 50%' }}
                  >
                    <circle
                      cx="50%" cy="50%"
                      r="9"
                      fill="rgba(99,102,241,0.12)"
                      stroke="rgba(99,102,241,0.65)"
                      strokeWidth="0.7"
                    />
                    <circle cx="50%" cy="50%" r="5.5" fill="rgba(99,102,241,0.22)" />
                    <text
                      x="50%" y="50%"
                      textAnchor="middle" dominantBaseline="middle"
                      fontSize="4"
                      fill="rgba(255,255,255,0.85)"
                      fontFamily="Space Grotesk, sans-serif"
                      fontWeight="600"
                    >
                      HS
                    </text>
                  </motion.g>
                </svg>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.4rem',
        }}
      >
        <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowDown size={13} />
        </motion.div>
      </motion.div>
    </section>
  );
}
