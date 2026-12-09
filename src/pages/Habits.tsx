import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { useStore } from '../store'
import { iso, uid } from '../lib/dates'
const lastDays = (n: number) => Array.from({ length: n }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (n - 1 - i)); return iso(d) })
export default function Habits() {
  const { s, update } = useStore(), H = s.c.hab ?? [], today = iso(new Date()), [nome, setN] = useState(''), [freq, setF] = useState('diário')
  return (
    <section className="card">
      <h2 className="mb-2 font-title text-gold">Rastreador de hábitos</h2>
      {H.length === 0 && <p className="text-mute">Nenhum hábito. Crie o primeiro abaixo.</p>}
      {H.map(h => {
        const l = s.hlog[h.id] ?? {}; let streak = 0
        for (let i = 0; i < 400; i++) { const d = new Date(); d.setDate(d.getDate() - i); if (l[iso(d)]) streak++; else if (i) break }
        const pct = Math.round((lastDays(30).filter(d => l[d]).length / 30) * 100)
        return (
          <div className="row" key={h.id}>
            <input type="checkbox" checked={!!l[today]} aria-label="Feito hoje" onChange={e => update(st => ({ ...st, hlog: { ...st.hlog, [h.id]: { ...st.hlog[h.id], [today]: e.target.checked } } }), e.target.checked ? 'Hábito cumprido' : 'Hábito desmarcado')} />
            <span className="min-w-0 flex-1 break-words">{h.nome} <small className="text-mute">({h.freq})</small></span>
            <span className="chip">{streak} dias seguidos</span><span className="chip">{pct}% em 30 dias</span>
            <span aria-label="Últimos 14 dias">{lastDays(14).map(d => <i key={d} className={`mr-0.5 inline-block h-3 w-3 border border-line ${l[d] ? 'bg-gold' : ''}`} />)}</span>
            <button aria-label="Excluir hábito" onClick={() => update(st => ({ ...st, c: { ...st.c, hab: st.c.hab.filter(x => x.id !== h.id) } }), 'Hábito removido')}><Trash2 size={16} /></button>
          </div>
        )
      })}
      <form className="mt-3 flex flex-wrap gap-2" onSubmit={e => { e.preventDefault(); if (!nome.trim()) return; update(st => ({ ...st, c: { ...st.c, hab: [...(st.c.hab ?? []), { id: uid(), nome: nome.trim(), freq }] } }), 'Hábito criado'); setN('') }}>
        <input className="field min-w-0 flex-1" value={nome} onChange={e => setN(e.target.value)} placeholder="Novo hábito" aria-label="Novo hábito" />
        <select className="field" value={freq} onChange={e => setF(e.target.value)}><option>diário</option><option>semanal</option></select>
        <button className="btn">Adicionar</button>
      </form>
    </section>
  )
}
