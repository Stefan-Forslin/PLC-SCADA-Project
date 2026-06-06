import { useState } from 'react'
import type { Tag, ValueChangeHandler } from './scada.types'

type Props = { tag: Tag | undefined, onValueChange: ValueChangeHandler }

const MotorRpm = ({ tag, onValueChange }: Props) => {
  const [editing, setEditing] = useState(false)
  const [inputValue, setInputValue] = useState(tag?.value.toFixed(0) || '')

  if (!tag) return <div>Laddar...</div>
  
  const rpmNorm = Math.max(0, Math.min((tag.value - 1200) / 600, 1)) * 180
  const status = tag.value < 1200 || tag.value > 1800 ? 'Varning' : 'OK'
  const statusColor = status === 'Varning' ? '#ffc107' : '#28a745'

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const num = parseFloat(e.target.value)
    if (!isNaN(num)) {
      setInputValue(e.target.value)
      onValueChange(tag.id, num)
    }
  }

  return (
    <div style={{ border: '1px solid #ddd', padding: '1rem', borderRadius: '8px' }}>
      <h3 style={{ margin: '0 0 1rem 0', textAlign: 'center' }}>⚙️ Motor 1 RPM</h3>
      <svg width="200" height="120" viewBox="0 0 200 120">
        <circle cx="100" cy="60" r="45" fill="none" stroke="#ddd" strokeWidth="8"/>
        <circle cx="100" cy="60" r="45" fill="none" stroke={statusColor} 
                strokeWidth="8" strokeDasharray="283" strokeDashoffset={283 - rpmNorm}/>
        <text x="100" y="65" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#333">
          {tag.value.toFixed(0)}
        </text>
        <text x="100" y="85" textAnchor="middle" fontSize="12" fill="#666">RPM</text>
      </svg>
      <div style={{ textAlign: 'center', marginTop: '1rem' }}>
        {editing ? (
          <input
            value={inputValue}
            onChange={handleChange}
            onBlur={() => setEditing(false)}
            onKeyDown={(e) => e.key === 'Enter' && setEditing(false)}
            style={{
              fontSize: '1.5rem', fontWeight: 'bold', width: '100px', textAlign: 'center',
              border: `2px solid ${statusColor}`, borderRadius: '4px', padding: '4px'
            }}
            autoFocus
          />
        ) : (
          <div 
            style={{ fontSize: '1.5rem', fontWeight: 'bold', color: statusColor, cursor: 'pointer' }}
            onClick={() => setEditing(true)}
          >
            {tag.value.toFixed(0)} rpm
          </div>
        )}
        <div style={{ color: '#666', fontSize: '0.9rem', marginTop: '0.25rem' }}>
          {status} | Klicka för att ändra
        </div>
      </div>
    </div>
  )
}

export default MotorRpm
