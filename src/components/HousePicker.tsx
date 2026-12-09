import { HOUSES, type HouseId } from '../lib/houses'
import { useStore } from '../store'

export default function HousePicker({ compact = false }: { compact?: boolean }) {
  const { s, update } = useStore()
  const pick = (id: HouseId) => update(st => ({ ...st, house: id }))
  if (compact) {
    const cur = HOUSES.find(h => h.id === s.house) ?? HOUSES[1]
    return (
      <div className="shrink-0 px-3 py-2">
        <p className="mb-1 whitespace-nowrap text-xs text-mute">Sua casa: <b className="text-ink">{cur.name}</b></p>
        <div className="flex gap-1.5">
          {HOUSES.map(h => (
            <button key={h.id} onClick={() => pick(h.id)} title={`${h.name} — ${h.mascot}`} aria-label={`Escolher ${h.name}`} aria-pressed={s.house === h.id}
              className={`h-8 w-8 rounded-full border-2 transition-transform ${s.house === h.id ? 'scale-110 border-gold' : 'border-line'}`}
              style={{ background: `linear-gradient(135deg, ${h.primary}, ${h.deep})` }} />
          ))}
        </div>
      </div>
    )
  }
  return (
    <div className="w-full max-w-lg">
      <p className="mb-2 font-deco text-lg text-bright">Escolha sua casa</p>
      <div className="grid grid-cols-2 gap-2 text-left md:grid-cols-4">
        {HOUSES.map(h => {
          const sel = s.house === h.id
          return (
            <button key={h.id} onClick={() => pick(h.id)} aria-pressed={sel}
              className={`overflow-hidden rounded border bg-card text-left ${sel ? 'border-gold ring-2 ring-gold' : 'border-line'}`}>
              <span className="block h-10 w-full" style={{ background: `linear-gradient(135deg, ${h.primary}, ${h.deep})` }} />
              <span className="block p-2">
                <span className="block font-deco text-sm text-ink">{h.name}</span>
                <span className="block text-xs text-mute">{h.mascot}</span>
                <span className="mt-1 block text-xs italic text-mute">{h.trait}</span>
                {sel && <span className="mt-1 inline-block text-xs font-bold text-gold">✓ Escolhida</span>}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
