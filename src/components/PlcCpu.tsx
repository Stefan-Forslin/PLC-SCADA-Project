import { useState } from 'react'
import type { Tag, ValueChangeHandler } from './scada.types'

type Props = { tag: Tag | undefined, onValueChange: ValueChangeHandler }

const PlcCpu = ({ tag, onValueChange }: Props) => {
  const [editing, setEditing] = useState(false)
  const [inputValue, setInputValue] = useState(tag?.value.toFixed(0) || '')

  if (!tag) return <div>Laddar...</div>
  
  const cpuPercent = Math.min(tag.value / 100, 1)
  const status = tag.value > 90 ? 'Alarm' : tag.value > 70 ? 'Varning' : 'OK'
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
      <h3 style={{ margin: '0 0 1rem 0', textAlign: 'center' }}>💻 PLC CPU Last</h3>
      
      <div style={{ 
        background: '#e9ecef', 
        borderRadius: '10px', 
        height: '30px', 
        overflow: 'hidden',
        marginBottom: '1rem'
      }}>
        <div style={{ 
          width: `${cpuPercent * 100}%`, 
          height: '100%', 
          background: `linear-gradient(90deg, ${statusColor}, ${statusColor}cc)`, 
          transition: 'width 0.3s ease',
          borderRadius: '10px'
        }} />
      </div>
      
      <div style={{ textAlign: 'center' }}>
        {editing ? (
          <input
            value={inputValue}
            onChange={handleChange}
            onBlur={() => setEditing(false)}
            onKeyDown={(e) => e.key === 'Enter' && setEditing(false)}
            style={{
              fontSize: '2rem', fontWeight: 'bold', width: '80px', textAlign: 'center',
              border: `2px solid ${statusColor}`, borderRadius: '4px', padding: '4px',
              fontFamily: 'monospace'
            }}
            autoFocus
          />
        ) : (
          <div 
            style={{ 
              fontSize: '2rem', fontWeight: 'bold', color: statusColor, cursor: 'pointer',
              fontFamily: 'monospace'
            }}
            onClick={() => setEditing(true)}
          >
            {tag.value.toFixed(0)}%
          </div>
        )}
        <div style={{ color: '#666', fontSize: '0.9rem', marginTop: '0.25rem' }}>
          {status} | Klicka för att ändra
        </div>
        {status === 'Alarm' && (
          <div style={{ color: '#dc3545', fontSize: '0.8rem', marginTop: '0.25rem' }}>
            ⚙️ Auto-throttle aktiverad!
          </div>
        )}
      </div>
    </div>
  )
}

export default PlcCpu
