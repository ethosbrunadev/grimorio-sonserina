export type HouseId = 'grifinoria' | 'sonserina' | 'corvinal' | 'lufalufa'

export type House = {
  id: HouseId
  name: string
  mascot: string
  trait: string
  primary: string
  deep: string
  accent: string
}

export const HOUSES: House[] = [
  { id: 'grifinoria', name: 'Grifinória', mascot: 'Leão', trait: 'Coragem e ousadia', primary: '#7F1D1D', deep: '#5B1210', accent: '#D4AF37' },
  { id: 'sonserina', name: 'Sonserina', mascot: 'Serpente', trait: 'Ambição e astúcia', primary: '#0B3D2E', deep: '#06251D', accent: '#B49A5A' },
  { id: 'corvinal', name: 'Corvinal', mascot: 'Águia', trait: 'Sabedoria e criatividade', primary: '#1E3A5F', deep: '#0F1F38', accent: '#CD7F32' },
  { id: 'lufalufa', name: 'Lufa-Lufa', mascot: 'Texugo', trait: 'Lealdade e paciência', primary: '#E3A008', deep: '#2A2118', accent: '#1A1A1A' },
]

export const HOUSE_MAP: Record<HouseId, House> = Object.fromEntries(HOUSES.map(h => [h.id, h])) as Record<HouseId, House>
export const DEFAULT_HOUSE: HouseId = 'sonserina'
export const isHouseId = (v: unknown): v is HouseId => typeof v === 'string' && HOUSES.some(h => h.id === v)
