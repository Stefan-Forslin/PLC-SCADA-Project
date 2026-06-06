import { useState } from 'react'
import type { Tag, ValueChangeHandler } from './scada.types'

type Props = { tag: Tag | undefined, onValueChange: ValueChangeHandler }

const TankTemp = ({ tag, onValueChange }: Props) => {
  const [editing, setEditing] = useState(false)
  const [inputValue, setInputValue] = useState(tag?.value.toFixed(1) || '')

  if (!tag) return <div>Laddar...</div>
  
  const level = Math.min((tag.value - 40) / 50, 1)
  const status = tag.value > 80 ? 'Alarm' : tag.value > 60 ? 'Varning' : 'OK'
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
      <h3 style={{ margin: '0 0 1rem 0', textAlign: 'center' }}>🌡️ Tank Temperatur</h3>
      <div style={{ position: 'relative', height: '200px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
        <svg width="120" height="180" viewBox="0 0 120 180">
          <rect x="15" y="20" width="90" height="140" rx="8" fill="none" stroke="#333" strokeWidth="3"/>
          <rect 
            x="20" y={20 + (140 * (1 - level))} 
            width="80" height={140 * level} 
            rx="5" fill={statusColor} stroke="#fff" strokeWidth="2"
          />
          <rect x="15" y="15" width="90" height="8" rx="4" fill="#666"/>
          <g stroke="#999" strokeWidth="1">
            <line x1="10" y1="40" x2="15" y2="40"/>
            <line x1="10" y1="90" x2="15" y2="90"/>
            <line x1="10" y1="140" x2="15" y2="140"/>
          </g>
        </svg>
      </div>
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
            {tag.value.toFixed(1)}°C
          </div>
        )}
        <div style={{ color: '#666', fontSize: '0.9rem', marginTop: '0.25rem' }}>
          {status} | Klicka för att ändra
        </div>
        {status === 'Alarm' && (
          <div style={{ color: '#dc3545', fontSize: '0.8rem', marginTop: '0.25rem' }}>
            ❄️ Auto-kylning aktiverad!
          </div>
        )}
      </div>
    </div>
  )
}

export default TankTemp
