import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { MONTHS, iso } from '../lib/dates'
export default function Calendar({ marked, selected, onSelect, m: pm, setM: psm }: { marked: Set<string>; selected: string; onSelect: (d: string) => void; m?: number; setM?: (m: number) => void }) {
  const [im, setIm] = useState(0), m = pm ?? im, setM = psm ?? setIm, today = iso(new Date())
  const first = new Date(2027, m, 1).getDay(), len = new Date(2027, m + 1, 0).getDate()
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <button aria-label="Mês anterior" onClick={() => setM((m + 11) % 12)}><ChevronLeft /></button>
        <h3 className="font-title">{MONTHS[m]} de 2027</h3>
        <button aria-label="Próximo mês" onClick={() => setM((m + 1) % 12)}><ChevronRight /></button>
      </div>
      <div className="grid grid-cols-7 gap-0.5 text-center text-sm">
        {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d, i) => <b key={i} className="text-xs font-normal text-mute">{d}</b>)}
        {Array.from({ length: first }, (_, i) => <span key={'e' + i} />)}
        {Array.from({ length: len }, (_, i) => {
          const k = `2027-${String(m + 1).padStart(2, '0')}-${String(i + 1).padStart(2, '0')}`
          return (
            <button key={k} onClick={() => onSelect(selected === k ? '' : k)}
              className={`rounded border py-1.5 ${k === selected ? 'bg-em text-white' : k === today ? 'border-gold text-gold' : 'border-transparent'}`}>
              {i + 1}{marked.has(k) && <span className="mx-auto block h-1 w-1 rounded-full bg-gold" />}
            </button>
          )
        })}
      </div>
    </div>
  )
}
