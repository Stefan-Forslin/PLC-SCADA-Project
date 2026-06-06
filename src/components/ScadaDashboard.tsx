import { useEffect, useState } from 'react'
import MotorRpm from './MotorRpm'
import TankTemp from './TankTemp'
import PressureGauge from './PressureGauge'
import PlcCpu from './PlcCpu'
import type { Tag } from './scada.types'

const ScadaDashboard = () => {
  const [tags, setTags] = useState<Tag[]>([])

  // AUTO-KORRIGERING för kritiska larm
  const autoCorrect = (tag: Tag): Tag => {
    let correctedValue = tag.value
    
    // Tank: kyl ner vid >80°C (men inte under 50°C)
    if (tag.name === 'Tank Temperatur' && tag.value > 80) {
      correctedValue = Math.max(50, tag.value - 15) // Kyl 15°C, min 50°C
    }
    
    // Tryck: minska vid >6 bar (men inte under 3 bar)
    if (tag.name === 'Tryck P1' && tag.value > 6) {
      correctedValue = Math.max(3, tag.value - 1.2) // Minska 1.2 bar, min 3 bar
    }
    
    // PLC: throttle vid >90% (minska 20%)
    if (tag.name === 'PLC CPU Last' && tag.value > 90) {
      correctedValue = Math.max(60, tag.value * 0.8) // 80% av värdet, min 60%
    }
    
    return correctedValue === tag.value ? tag : { ...tag, value: correctedValue }
  }

  const updateTagValue = (id: number, newValue: number) => {
    setTags(prev => prev.map(tag => 
      tag.id === id 
        ? autoCorrect({ ...tag, value: newValue })
        : tag
    ))
  }

  useEffect(() => {
    const initial: Tag[] = [
      { id: 1, name: 'Motor 1 RPM', value: 1500, unit: 'rpm' },
      { id: 2, name: 'Tank Temperatur', value: 55, unit: '°C' },
      { id: 3, name: 'Tryck P1', value: 3.5, unit: 'bar' },
      { id: 4, name: 'PLC CPU Last', value: 35, unit: '%' }
    ]
    setTags(initial)
  }, [])

  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui' }}>
      <h1>🖥️ Interaktivt SCADA Dashboard</h1>
      <p style={{ color: '#666', marginBottom: '2rem' }}>
        Klicka på värdena för att redigera. Auto-korrigering vid kritiska larm!
      </p>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '2rem' 
      }}>
        <MotorRpm tag={tags.find(t => t.id === 1)} onValueChange={updateTagValue} />
        <TankTemp tag={tags.find(t => t.id === 2)} onValueChange={updateTagValue} />
        <PressureGauge tag={tags.find(t => t.id === 3)} onValueChange={updateTagValue} />
        <PlcCpu tag={tags.find(t => t.id === 4)} onValueChange={updateTagValue} />
      </div>
    </div>
  )
}

export default ScadaDashboard
