import { useState } from 'react'
import type { Tag, ValueChangeHandler } from './scada.types'

type Props = { tag: Tag | undefined, onValueChange: ValueChangeHandler }

const PressureGauge = ({ tag, onValueChange }: Props) => {
  const [editing, setEditing] = useState(false)
  const [inputValue, setInputValue] = useState(tag?.value.toFixed(1) || '')

  if (!tag) return <div>Laddar...</div>
  
  const pressureNorm = Math.min((tag.value - 2.5) / 4, 1) * 180
  const status = tag.value > 6 ? 'Alarm' : tag.value > 4.5 ? 'Varning' : 'OK'
  const statusColor = status === 'Alarm' ? '#dc3545' : status === 'Varning' ? '#ffc107' : '#28a745'

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const num = parseFloat(e.target.value)
    if (!isNaN(num)) {
      setInputValue(e.target.value)
      onValueChange(tag.id, num)
    }
  }

  return (
    <div style={{ border: '1px solid #ddd', padding: '1rem', borderRadius: '8px' }}>
      <h3 style={{ margin: '0 0 1rem 0', textAlign: 'center' }}>📊 Tryck P1</h3>
      <svg width="200" height="140" viewBox="0 0 200 140">
        <circle cx="100" cy="70" r="55" fill="#f8f9fa" stroke="#333" strokeWidth="3"/>
        <path d="M 60 70 Q 100 20 140 70 Q 100 120 60 70" fill="none" stroke="#ddd" strokeWidth="12" strokeLinecap="round"/>
        <line 
          x1="100" y1="70" 
          x2={100 + 48 * Math.cos((pressureNorm - 90) * Math.PI / 180)} 
          y2={70 + 48 * Math.sin((pressureNorm - 90) * Math.PI / 180)}
          stroke={statusColor} strokeWidth="6" strokeLinecap="round"
        />
        <circle cx="100" cy="70" r="8" fill="#333"/>
        <text x="100" y="105" textAnchor="middle" fontSize="24" fontWeight="bold" fill="#333">
          {tag.value.toFixed(1)}
        </text>
        <text x="100" y="125" textAnchor="middle" fontSize="14" fill="#666">bar</text>
      </svg>
      <div style={{ textAlign: 'center', marginTop: '1rem' }}>
        {editing ? (
          <input
            value={inputValue}
            onChange={handleChange}
            onBlur={() => setEditing(false)}
            onKeyDown={(e) => e.key === 'Enter' && setEditing(false)}
            style={{
              fontSize: '1.5rem', fontWeight: 'bold', width: '80px', textAlign: 'center',
              border: `2px solid ${statusColor}`, borderRadius: '4px', padding: '4px'
            }}
            autoFocus
          />
        ) : (
          <div 
            style={{ fontSize: '1.5rem', fontWeight: 'bold', color: statusColor, cursor: 'pointer' }}
            onClick={() => setEditing(true)}
          >
            {tag.value.toFixed(1)} bar
          </div>
        )}
        <div style={{ color: '#666', fontSize: '0.9rem', marginTop: '0.25rem' }}>
          {status} | Klicka för att ändra
        </div>
        {status === 'Alarm' && (
          <div style={{ color: '#dc3545', fontSize: '0.8rem', marginTop: '0.25rem' }}>
            🔧 Auto-justering aktiverad!
          </div>
        )}
      </div>
    </div>
  )
}

export default PressureGauge
