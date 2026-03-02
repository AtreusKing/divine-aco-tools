import { useState } from 'react'

export default function CopyField({ label, value, mono = false }) {
  const [copied, setCopied] = useState(false)

  const copy = () => {
    const ta = document.createElement('textarea')
    ta.value = value
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    document.body.removeChild(ta)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const isMultiline = value && value.includes('\n')

  return (
    <div style={{
      background: '#0e0e1a',
      border: `1px solid ${copied ? '#e5292a' : '#1a1a2c'}`,
      borderRadius: '10px',
      padding: '13px 15px',
      marginBottom: '8px',
      transition: 'border-color 0.2s',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize: '10px',
            fontFamily: 'JetBrains Mono, monospace',
            letterSpacing: '1.5px',
            color: '#e5292a',
            textTransform: 'uppercase',
            marginBottom: '5px',
          }}>
            {label}
          </div>
          <div style={{
            fontSize: isMultiline ? '12px' : '13px',
            color: '#c9d1f0',
            fontFamily: mono || isMultiline ? 'JetBrains Mono, monospace' : 'DM Sans, sans-serif',
            whiteSpace: isMultiline ? 'pre-wrap' : 'normal',
            lineHeight: '1.65',
            wordBreak: 'break-word',
          }}>
            {value || <span style={{ color: '#3a3a55' }}>—</span>}
          </div>
        </div>
        <button onClick={copy} style={{
          flexShrink: 0,
          padding: '5px 13px',
          borderRadius: '6px',
          border: 'none',
          cursor: 'pointer',
          fontSize: '11px',
          fontWeight: '700',
          letterSpacing: '0.5px',
          background: copied ? '#57f287' : '#1a1a2c',
          color: copied ? '#000' : '#5a5a7a',
          transition: 'all 0.15s',
          marginTop: '2px',
          fontFamily: 'JetBrains Mono, monospace',
        }}>
          {copied ? '✓' : 'COPY'}
        </button>
      </div>
    </div>
  )
}
