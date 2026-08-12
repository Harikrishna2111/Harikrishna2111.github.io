import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FolderOpen,
  Code2,
  Download,
  GitBranch,
  Link,
  Mail,
  X,
  Terminal,
} from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

const COMMANDS = [
  {
    group: 'Navigate',
    items: [
      { label: 'Go to Projects', icon: FolderOpen, action: 'scroll', target: 'projects' },
      { label: 'Go to Skills', icon: Code2, action: 'scroll', target: 'skills' },
      { label: 'Go to Experience', icon: Terminal, action: 'scroll', target: 'experience' },
      { label: 'Go to Achievements', icon: Terminal, action: 'scroll', target: 'achievements' },
      { label: 'Go to Contact', icon: Mail, action: 'scroll', target: 'contact' },
    ],
  },
  {
    group: 'Actions',
    items: [
      { label: 'Download Resume', icon: Download, action: 'download', target: '/resume.pdf' },
      { label: 'Open GitHub', icon: GitBranch, action: 'link', target: 'https://github.com/Harikrishna2111' },
      { label: 'Open LinkedIn', icon: Link, action: 'link', target: '#' },
    ],
  },
];

export default function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const firstItemRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => firstItemRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleCommand = (action: string, target: string) => {
    onClose();
    if (action === 'scroll') {
      setTimeout(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else if (action === 'link') {
      window.open(target, '_blank', 'noopener,noreferrer');
    } else if (action === 'download') {
      const a = document.createElement('a');
      a.href = target;
      a.download = '';
      a.click();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="command-backdrop"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="w-full max-w-md mx-4 rounded-2xl overflow-hidden"
            style={{
              background: 'rgba(14, 14, 24, 0.98)',
              border: '1px solid rgba(99, 102, 241, 0.3)',
              boxShadow: '0 24px 80px rgba(0,0,0,0.6), 0 0 40px rgba(99,102,241,0.1)',
              backdropFilter: 'blur(24px)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div
              className="flex items-center gap-3 px-4 py-3.5"
              style={{ borderBottom: '1px solid var(--border)' }}
            >
              <Terminal size={14} style={{ color: 'var(--accent)' }} />
              <span className="font-mono text-sm flex-1" style={{ color: 'var(--text-secondary)' }}>
                command_palette
              </span>
              <div className="flex items-center gap-1.5">
                <span
                  className="px-1.5 py-0.5 rounded text-xs font-mono"
                  style={{
                    background: 'var(--accent-muted)',
                    color: 'var(--text-muted)',
                    border: '1px solid var(--border)',
                  }}
                >
                  esc
                </span>
                <button
                  onClick={onClose}
                  className="p-1 rounded"
                  style={{ color: 'var(--text-muted)' }}
                  aria-label="Close command palette"
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            {/* Commands */}
            <div className="py-2 max-h-80 overflow-y-auto">
              {COMMANDS.map((group, gi) => (
                <div key={gi} className="mb-1">
                  <p
                    className="px-4 py-1.5 font-mono text-xs"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {group.group}
                  </p>
                  {group.items.map((item, ii) => {
                    const Icon = item.icon;
                    const isFirst = gi === 0 && ii === 0;
                    return (
                      <button
                        key={item.label}
                        ref={isFirst ? firstItemRef : undefined}
                        onClick={() => handleCommand(item.action, item.target)}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors duration-150"
                        style={{ color: 'var(--text-secondary)' }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLElement).style.background = 'var(--accent-muted)';
                          (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)';
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLElement).style.background = 'transparent';
                          (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)';
                        }}
                      >
                        <Icon size={14} style={{ color: 'var(--accent-bright)', flexShrink: 0 }} />
                        <span className="text-sm">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Footer */}
            <div
              className="px-4 py-3 flex items-center justify-between"
              style={{ borderTop: '1px solid var(--border)' }}
            >
              <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                ↑↓ navigate · enter select · esc close
              </span>
              <span className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                ⌘K
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
