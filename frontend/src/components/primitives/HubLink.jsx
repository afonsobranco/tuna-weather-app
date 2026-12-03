// Back to the hub of all tools. Glass pill that matches the other chips (language, unit toggle).
export default function HubLink({ style = {} }) {
  return (
    <a
      href="https://afonsobranco.github.io/"
      aria-label="All tools"
      title="All tools"
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        height: 40, minWidth: 40, padding: '0 14px 0 12px', borderRadius: 999, flexShrink: 0,
        boxSizing: 'border-box', textDecoration: 'none', cursor: 'pointer',
        fontFamily: '"Geist", system-ui, sans-serif', fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap',
        color: 'rgba(255,255,255,0.95)',
        background: 'var(--chip-bg, rgba(255,255,255,0.10))', border: '1px solid rgba(255,255,255,0.18)',
        backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
        ...style,
      }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
      <span>All tools</span>
    </a>
  )
}
