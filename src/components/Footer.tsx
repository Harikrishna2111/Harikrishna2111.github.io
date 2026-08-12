import { GitBranch, Link } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: 'var(--bg-base)',
        borderTop: '1px solid var(--border)',
        padding: '1.75rem 0',
      }}
    >
      <div
        className="section-container"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span
            className="font-display font-semibold"
            style={{ fontSize: '0.875rem', color: 'var(--text-primary)' }}
          >
            <span style={{ color: 'var(--accent)' }}>H</span>S
          </span>
          <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            · Harikrishna S · {year}
          </span>
        </div>

        {/* Credit */}
        <p
          className="font-mono"
          style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textAlign: 'center', flex: '1 1 auto' }}
        >
          Built with React · TypeScript · Tailwind CSS
        </p>

        {/* Social */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <a
            href="https://github.com/Harikrishna2111"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <GitBranch size={15} />
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <Link size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
