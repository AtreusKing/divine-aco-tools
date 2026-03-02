import { useState, useMemo } from 'react'
import { DROP_TYPES, MONTHLY_DROPS, MONTHS } from './dropTypes'
import { endOfMonth } from './timeUtils'
import CopyField from './CopyField'

const ACCENT = '#e5292a'

function Input({ label, value, onChange, placeholder, hint }) {
  return (
    <div style={{ marginBottom: '14px' }}>
      <label style={{
        display: 'block', fontSize: '10px', fontFamily: 'JetBrains Mono, monospace',
        letterSpacing: '1.5px', color: ACCENT, textTransform: 'uppercase', marginBottom: '6px',
      }}>{label}{hint && <span style={{ color: '#3a3a55', marginLeft: '8px', letterSpacing: '0' }}>{hint}</span>}</label>
      <input
        type="text" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{
          width: '100%', background: '#0e0e1a', border: '1px solid #1a1a2c',
          borderRadius: '8px', padding: '10px 13px', color: '#c9d1f0',
          fontSize: '13px', fontFamily: 'DM Sans, sans-serif', outline: 'none',
        }}
      />
    </div>
  )
}

export default function MonthlyForm() {
  const [dropTypeId, setDropTypeId] = useState('walmart_monthly')
  const [month, setMonth] = useState(MONTHS[new Date().getMonth()])
  const [year, setYear] = useState(String(new Date().getFullYear()))
  const [customNotes, setCustomNotes] = useState('')
  const [generated, setGenerated] = useState(false)
  const [allCopied, setAllCopied] = useState(false)

  const dropType = DROP_TYPES[dropTypeId]

  const releasecode = useMemo(() => {
    return dropType.releasecodeFormat
      .replace('[MON]', month.toUpperCase().slice(0, 3))
      .replace('[YEAR]', year)
  }, [dropType, month, year])

  const description = useMemo(() => {
    return dropType.descriptionTemplate({ month, year, notes: customNotes })
  }, [dropType, month, year, customNotes])

  const closebyStr = endOfMonth(month, year)
  const releasedateStr = `01/${String(MONTHS.indexOf(month) + 1).padStart(2,'0')}/${year} 10:00 PM`

  const fields = [
    { label: 'name', value: `${dropType.label.replace(' Monthly', '')} - ${month}` },
    { label: 'subtitle', value: 'Divine Free ACO' },
    { label: 'description', value: description },
    { label: 'sizes', value: dropType.defaultSizes },
    { label: 'releasecode', value: releasecode },
    { label: 'closeby', value: closebyStr },
    { label: 'releasedate', value: releasedateStr },
    { label: 'field1name', value: dropType.field1 },
    ...(dropType.field2 ? [{ label: 'field2name', value: dropType.field2 }] : []),
  ]

  const copyAll = () => {
    const text = fields.map(f => `${f.label}: ${f.value}`).join('\n')
    const ta = document.createElement('textarea')
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'
    document.body.appendChild(ta); ta.select()
    document.execCommand('copy'); document.body.removeChild(ta)
    setAllCopied(true)
    setTimeout(() => setAllCopied(false), 2000)
  }

  return (
    <div>
      {/* Drop type selector */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{
          fontSize: '10px', fontFamily: 'JetBrains Mono, monospace',
          letterSpacing: '1.5px', color: ACCENT, textTransform: 'uppercase', marginBottom: '8px',
        }}>Slot Type</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {MONTHLY_DROPS.map(dt => (
            <button key={dt.id} onClick={() => { setDropTypeId(dt.id); setGenerated(false) }} style={{
              padding: '7px 14px', borderRadius: '7px',
              border: `1px solid ${dropTypeId === dt.id ? ACCENT : '#1a1a2c'}`,
              background: dropTypeId === dt.id ? '#1a0505' : '#0e0e1a',
              color: dropTypeId === dt.id ? '#fff' : '#5a5a7a',
              fontSize: '12px', fontWeight: '600', cursor: 'pointer',
              fontFamily: 'DM Sans, sans-serif', transition: 'all 0.15s',
            }}>{dt.label}</button>
          ))}
        </div>
      </div>

      {/* Month + Year */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '12px', marginBottom: '14px' }}>
        <div>
          <div style={{
            fontSize: '10px', fontFamily: 'JetBrains Mono, monospace',
            letterSpacing: '1.5px', color: ACCENT, textTransform: 'uppercase', marginBottom: '6px',
          }}>Month</div>
          <select value={month} onChange={e => { setMonth(e.target.value); setGenerated(false) }} style={{
            width: '100%', background: '#0e0e1a', border: '1px solid #1a1a2c',
            borderRadius: '8px', padding: '10px 13px', color: '#c9d1f0',
            fontSize: '13px', fontFamily: 'DM Sans, sans-serif', outline: 'none', cursor: 'pointer',
          }}>
            {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
        <Input label="Year" value={year} onChange={v => { setYear(v); setGenerated(false) }} placeholder="2026" />
      </div>

      <Input label="Additional Notes" value={customNotes} onChange={setCustomNotes} placeholder="Optional — appended to description" hint="(optional)" />

      {/* Timing preview */}
      <div style={{
        background: '#0e0e1a', border: '1px solid #1a1a2c', borderRadius: '8px',
        padding: '10px 14px', marginBottom: '18px', display: 'flex', gap: '24px', flexWrap: 'wrap',
      }}>
        <div>
          <div style={{ fontSize: '10px', color: '#3a3a55', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '1px', textTransform: 'uppercase' }}>closeby</div>
          <div style={{ fontSize: '13px', color: '#c9d1f0', fontFamily: 'JetBrains Mono, monospace' }}>{closebyStr}</div>
        </div>
        <div>
          <div style={{ fontSize: '10px', color: '#3a3a55', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '1px', textTransform: 'uppercase' }}>releasedate</div>
          <div style={{ fontSize: '13px', color: '#c9d1f0', fontFamily: 'JetBrains Mono, monospace' }}>{releasedateStr}</div>
        </div>
      </div>

      <button onClick={() => setGenerated(true)} style={{
        width: '100%', padding: '13px', borderRadius: '9px', border: 'none',
        background: ACCENT, color: '#fff', fontSize: '13px', fontWeight: '700',
        letterSpacing: '1px', cursor: 'pointer', marginBottom: '24px',
        fontFamily: 'JetBrains Mono, monospace', transition: 'all 0.2s',
      }}>
        GENERATE FORM
      </button>

      {generated && (
        <>
          <div style={{
            background: '#0a0a12', border: '1px solid #1a1a2c', borderRadius: '8px',
            padding: '9px 13px', marginBottom: '14px', fontSize: '11px',
            color: '#3a3a55', fontFamily: 'JetBrains Mono, monospace',
          }}>
            sku: 0 · price: 0 · retail: 0 · stock: 9999 · limitperuser: 0 · status: true · discordonly: true · hidden: false · sendwebhook: true
          </div>

          {fields.map(f => <CopyField key={f.label} label={f.label} value={f.value} />)}

          <button onClick={copyAll} style={{
            width: '100%', marginTop: '12px', padding: '13px', borderRadius: '9px',
            border: `1px solid ${allCopied ? '#57f287' : ACCENT}`,
            background: allCopied ? '#57f287' : 'transparent',
            color: allCopied ? '#000' : ACCENT,
            fontSize: '13px', fontWeight: '700', letterSpacing: '1px',
            cursor: 'pointer', fontFamily: 'JetBrains Mono, monospace', transition: 'all 0.2s',
          }}>
            {allCopied ? '✓ ALL FIELDS COPIED' : 'COPY ALL FIELDS'}
          </button>
        </>
      )}
    </div>
  )
}
