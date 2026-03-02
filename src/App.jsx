import { useState } from 'react'
import IndividualForm from './IndividualForm'
import MonthlyForm from './MonthlyForm'

const ACCENT = '#e5292a'

export default function App() {
  const [tab, setTab] = useState('individual')

  return (
    <div style={{ minHeight: '100vh', background: '#08080f', padding: '32px 16px' }}>
      <div style={{ maxWidth: '620px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ marginBottom: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px' }}>
            <div style={{ width: '4px', height: '36px', background: ACCENT, borderRadius: '2px', flexShrink: 0 }} />
            <div>
              <div style={{
                fontSize: '10px', color: ACCENT, fontFamily: 'JetBrains Mono, monospace',
                letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '3px',
              }}>
                KingAtlas · ACO Admin
              </div>
              <div style={{ fontSize: '22px', fontWeight: '700', color: '#fff', fontFamily: 'DM Sans, sans-serif', letterSpacing: '-0.3px' }}>
                Divine ACO Tools
              </div>
            </div>
          </div>
          <div style={{ fontSize: '12px', color: '#3a3a55', marginLeft: '16px', fontFamily: 'DM Sans, sans-serif' }}>
            Generate copy-paste ready ACO forms for the bot
          </div>
        </div>

        {/* Tabs */}
        <div style={{
          display: 'flex', background: '#0e0e1a', borderRadius: '10px',
          padding: '4px', marginBottom: '24px', border: '1px solid #1a1a2c',
        }}>
          {[
            { id: 'individual', label: 'Individual Drop' },
            { id: 'monthly', label: 'Monthly Slot' },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex: 1, padding: '9px', borderRadius: '7px', border: 'none',
              background: tab === t.id ? ACCENT : 'transparent',
              color: tab === t.id ? '#fff' : '#5a5a7a',
              fontSize: '13px', fontWeight: '600', cursor: 'pointer',
              fontFamily: 'DM Sans, sans-serif', transition: 'all 0.15s',
            }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Form */}
        {tab === 'individual' ? <IndividualForm /> : <MonthlyForm />}

        {/* Footer */}
        <div style={{
          marginTop: '32px', paddingTop: '16px', borderTop: '1px solid #1a1a2c',
          fontSize: '11px', color: '#2a2a3a', textAlign: 'center',
          fontFamily: 'JetBrains Mono, monospace',
        }}>
          Divine ACO Tools · github.com/AtreusKing
        </div>

      </div>
    </div>
  )
}
