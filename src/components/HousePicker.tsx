import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react'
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

  // Carrossel horizontal: uma casa por vez (versão da capa)
  const startIdx = Math.max(0, HOUSES.findIndex(h => h.id === s.house))
  const [idx, setIdx] = useState(startIdx)
  const trackRef = useRef<HTMLDivElement>(null)
  const drag = useRef({ on: false, moved: false, x: 0, scroll: 0 })

  // Começa no cartão da casa já escolhida
  useEffect(() => {
    const el = trackRef.current
    if (el) el.scrollTo({ left: startIdx * el.clientWidth, behavior: 'auto' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const goTo = (i: number) => {
    const el = trackRef.current
    const n = Math.max(0, Math.min(HOUSES.length - 1, i))
    setIdx(n)
    if (el) el.scrollTo({ left: n * el.clientWidth, behavior: 'smooth' })
  }

  const onScroll = () => {
    const el = trackRef.current
    if (!el || drag.current.on) return
    const i = Math.round(el.scrollLeft / el.clientWidth)
    if (i !== idx) setIdx(Math.max(0, Math.min(HOUSES.length - 1, i)))
  }

  // Arrastar com o mouse (no toque, a rolagem nativa já funciona)
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    const el = trackRef.current
    if (!el) return
    drag.current = { on: true, moved: false, x: e.clientX, scroll: el.scrollLeft }
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current.on) return
    const el = trackRef.current
    if (!el) return
    const dx = e.clientX - drag.current.x
    if (Math.abs(dx) > 6) drag.current.moved = true
    el.scrollLeft = drag.current.scroll - dx
  }
  const endDrag = () => {
    if (!drag.current.on) return
    drag.current.on = false
    const el = trackRef.current
    if (el) goTo(Math.round(el.scrollLeft / el.clientWidth))
  }
  // Um arraste não pode virar um clique no cartão
  const onClickCapture = (e: MouseEvent<HTMLDivElement>) => {
    if (drag.current.moved) {
      e.preventDefault()
      e.stopPropagation()
      drag.current.moved = false
    }
  }
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(idx - 1) }
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(idx + 1) }
  }

  return (
    <div className="w-full max-w-sm">
      <p className="mb-2 font-deco text-lg text-bright">Escolha sua casa</p>
      <div className="relative">
        <div ref={trackRef} role="region" aria-roledescription="carrossel" aria-label="Escolha sua casa"
          tabIndex={0} onScroll={onScroll} onPointerDown={onPointerDown} onPointerMove={onPointerMove}
          onPointerUp={endDrag} onPointerLeave={endDrag} onClickCapture={onClickCapture} onKeyDown={onKeyDown}
          className="no-scrollbar flex snap-x snap-mandatory select-none overflow-x-auto scroll-smooth">
          {HOUSES.map(h => {
            const sel = s.house === h.id
            return (
              <button key={h.id} onClick={() => pick(h.id)} aria-pressed={sel}
                className={`w-full shrink-0 snap-center overflow-hidden rounded border bg-card text-left ${sel ? 'border-gold ring-2 ring-gold' : 'border-line'}`}>
                <span className="flex h-20 w-full items-center justify-center" style={{ background: `linear-gradient(135deg, ${h.primary}, ${h.deep})` }}>
                  <span aria-hidden="true" className="font-deco text-5xl text-white/30">{h.name[0]}</span>
                </span>
                <span className="block px-14 py-4">
                  <span className="block font-deco text-xl text-ink">{h.name}</span>
                  <span className="block text-sm text-mute">{h.mascot} — {h.trait}</span>
                  <span className="mt-2 block text-sm italic text-mute">“{h.motto}”</span>
                  <span className={`mt-3 inline-block text-xs font-bold ${sel ? 'text-gold' : 'text-mute'}`}>{sel ? '✓ Escolhida' : 'Toque para escolher'}</span>
                </span>
              </button>
            )
          })}
        </div>
        <button type="button" onClick={() => goTo(idx - 1)} aria-label="Casa anterior"
          className={`absolute left-1 top-1/2 -translate-y-1/2 rounded-full border border-gold bg-deep/80 px-3 py-1 text-xl text-bright ${idx === 0 ? 'opacity-40' : ''}`}>‹</button>
        <button type="button" onClick={() => goTo(idx + 1)} aria-label="Próxima casa"
          className={`absolute right-1 top-1/2 -translate-y-1/2 rounded-full border border-gold bg-deep/80 px-3 py-1 text-xl text-bright ${idx === HOUSES.length - 1 ? 'opacity-40' : ''}`}>›</button>
      </div>
      <div className="mt-3 flex items-center justify-center gap-2">
        {HOUSES.map((h, i) => (
          <button key={h.id} onClick={() => goTo(i)} aria-label={`Ir para ${h.name}`} aria-current={i === idx || undefined}
            className={`h-2 rounded-full transition-all ${i === idx ? 'w-6 bg-gold' : 'w-2 bg-line'}`} />
        ))}
        <span className="ml-2 text-xs text-mute">{idx + 1} de {HOUSES.length}</span>
      </div>
    </div>
  )
}
