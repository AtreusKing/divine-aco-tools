import { useState, useMemo } from 'react'
import { DROP_TYPES, INDIVIDUAL_DROPS } from './dropTypes'
import { toETString, subtractOneHour, addThirtyMin } from './timeUtils'
import CopyField from './CopyField'

const ACCENT = '#e5292a'

function Input({ label, value, onChange, placeholder, type = 'text', hint }) {
  return (
    <div style={{ marginBottom: '14px' }}>
      <label style={{
        display: 'block',
        fontSize: '10px',
        fontFamily: 'JetBrains Mono, monospace',
        letterSpacing: '1.5px',
        color: ACCENT,
        textTransform: 'uppercase',
        marginBottom: '6px',
      }}>{label}{hint && <span style={{ color: '#3a3a55', marginLeft: '8px', letterSpacing: '0' }}>{hint}</span>}</label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: '100%',
          background: '#0e0e1a',
          border: '1px solid #1a1a2c',
          borderRadius: '8px',
          padding: '10px 13px',
          color: '#c9d1f0',
          fontSize: '13px',
          fontFamily: 'DM Sans, sans-serif',
          outline: 'none',
        }}
      />
    </div>
  )
}

export default function IndividualForm() {
  const [dropTypeId, setDropTypeId] = useState('topps')
  const [name, setName] = useState('')
  const [site, setSite] = useState('')
  const [sizes, setSizes] = useState('')
  const [notes, setNotes] = useState('')
  const [releaseDate, setReleaseDate] = useState('')
  const [releaseTime, setReleaseTime] = useState('')
  const [generated, setGenerated] = useState(false)
  const [allCopied, setAllCopied] = useState(false)

  const dropType = DROP_TYPES[dropTypeId]

  const closebyTime = releaseTime ? subtractOneHour(releaseTime) : ''
  const releasedateTime = releaseTime ? addThirtyMin(releaseTime) : ''

  const closebyStr = toETString(releaseDate, closebyTime)
  const releasedateStr = toETString(releaseDate, releasedateTime)

  const releasecode = useMemo(() => {
    if (!name) return ''
    const slug = name.toUpperCase().replace(/\s+/g, '-').replace(/[^A-Z0-9-]/g, '')
    const year = releaseDate ? releaseDate.split('-')[0] : new Date().getFullYear()
    return dropType.releasecodeFormat
      .replace('[NAME]', slug)
      .replace('[YEAR]', year)
      .replace('[SITE]', site.toUpperCase().replace(/\s+/g, '-') || 'SITE')
      .replace('[NUM]', '')
  }, [name, releaseDate, dropType, site])

  const description = useMemo(() => {
    return dropType.descriptionTemplate({ name, site, notes })
  }, [dropType, name, site, notes])

  const fields = [
    { label: 'name', value: name },
    { label: 'subtitle', value: 'Divine Free ACO' },
    { label: 'description', value: description },
    { label: 'sizes', value: sizes || dropType.defaultSizes },
    { label: 'releasecode', value: releasecode },
    { label: 'closeby', value: closebyStr },
    { label: 'releasedate', value: releasedateStr },
    { label: 'field1name', value: dropType.field1 },
    ...(dropType.field2 ? [{ label: 'field2name', value: dropType.field2 }] : []),
  ]

  const copyAll = () => {
    const text = fields.map(f => `${f.label}: ${f.value}`).join('\n')
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'; ta.style.opacity = '0'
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
        }}>Drop Type</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {INDIVIDUAL_DROPS.map(dt => (
            <button key={dt.id} onClick={() => { setDropTypeId(dt.id); setGenerated(false) }} style={{
              padding: '7px 14px',
              borderRadius: '7px',
              border: `1px solid ${dropTypeId === dt.id ? ACCENT : '#1a1a2c'}`,
              background: dropTypeId === dt.id ? '#1a0505' : '#0e0e1a',
              color: dropTypeId === dt.id ? '#fff' : '#5a5a7a',
              fontSize: '12px',
              fontWeight: '600',
              cursor: 'pointer',
              fontFamily: 'DM Sans, sans-serif',
              transition: 'all 0.15s',
            }}>{dt.label}</button>
          ))}
        </div>
      </div>

      {/* Slot badge */}
      <div style={{
        display: 'inline-block',
        padding: '4px 10px',
        borderRadius: '5px',
        fontSize: '11px',
        fontFamily: 'JetBrains Mono, monospace',
        fontWeight: '700',
        marginBottom: '18px',
        background: dropType.slot === 'divine' ? '#1a0505' : '#05051a',
        color: dropType.slot === 'divine' ? '#e5292a' : '#5865f2',
        border: `1px solid ${dropType.slot === 'divine' ? '#3a0808' : '#1a1a4a'}`,
      }}>
        {dropType.slot === 'divine' ? 'divineslot: true' : 'strikeslot: true'}
      </div>

      {/* Inputs */}
      <Input label="Product Name" value={name} onChange={setName} placeholder="2025 Topps Chrome Deadpool" />
      {(dropTypeId === 'shopify') && (
        <Input label="Site Name" value={site} onChange={setSite} placeholder="Kith, Union, etc." />
      )}
      <Input label="Sizes / Variants" value={sizes} onChange={setSizes} placeholder={dropType.defaultSizes || 'Hobby Box, Singles'} hint="(leave blank for default)" />
      <Input label="Additional Notes" value={notes} onChange={setNotes} placeholder="Optional — added to description" />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <Input label="Release Date (ET)" value={releaseDate} onChange={setReleaseDate} type="date" />
        <Input label="Release Time (ET)" value={releaseTime} onChange={setReleaseTime} type="time" />
      </div>

      {/* Time preview */}
      {closebyStr && (
        <div style={{
          background: '#0e0e1a', border: '1px solid #1a1a2c', borderRadius: '8px',
          padding: '10px 14px', marginBottom: '18px', display: 'flex', gap: '24px',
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
      )}

      {/* Generate button */}
      <button
        onClick={() => setGenerated(true)}
        disabled={!name}
        style={{
          width: '100%',
          padding: '13px',
          borderRadius: '9px',
          border: 'none',
          background: !name ? '#1a1a2c' : ACCENT,
          color: !name ? '#3a3a55' : '#fff',
          fontSize: '13px',
          fontWeight: '700',
          letterSpacing: '1px',
          cursor: !name ? 'not-allowed' : 'pointer',
          marginBottom: '24px',
          fontFamily: 'JetBrains Mono, monospace',
          transition: 'all 0.2s',
        }}
      >
        GENERATE FORM
      </button>

      {/* Output fields */}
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
