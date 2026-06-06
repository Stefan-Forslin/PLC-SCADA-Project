export type AlarmStatus = 'OK' | 'Varning' | 'Alarm'
export type Tag = {
  id: number
  name: string
  value: number
  unit: string
  status?: AlarmStatus
}

export type ValueChangeHandler = (id: number, value: number) => void
