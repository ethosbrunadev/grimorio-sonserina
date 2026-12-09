import { useState } from 'react'
import { useStore } from '../store'
import Calendar from '../components/Calendar'
import TaskList from '../components/TaskList'
import Note from '../components/Note'
import { MONTHS } from '../lib/dates'
export default function Month({ m, setM }: { m: number; setM: (m: number) => void }) {
  const { s, update } = useStore(), [sel, setSel] = useState('')
  const mk = `2027-${String(m + 1).padStart(2, '0')}`, T = s.tasks.filter(t => t.date.startsWith(mk)), done = T.filter(t => t.done).length
  const len = new Date(2027, m + 1, 0).getDate(), n = s.mn[m] ?? {}
  const save = (f: string) => (v: string) => update(st => ({ ...st, mn: { ...st.mn, [m]: { ...st.mn[m], [f]: v } } }), 'Salvo')
  return (
    <div key={m} className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
      <section className="card"><Calendar m={m} setM={setM} marked={new Set(T.map(t => t.date))} selected={sel} onSelect={setSel} /></section>
      <section className="card">
        <h2 className="mb-2 font-title text-gold">Produtividade em {MONTHS[m]}</h2>
        <div>{done} de {T.length} tarefas concluídas</div>
        <div className="my-1.5 h-2 overflow-hidden rounded bg-line"><i className="block h-full bg-gold" style={{ width: (T.length ? (done / T.length) * 100 : 0) + '%' }} /></div>
        <h3 className="mt-3 font-title">Hábitos no mês</h3>
        {(s.c.hab ?? []).map(h => <div className="row" key={h.id}><span className="flex-1">{h.nome}</span><span className="chip">{Object.entries(s.hlog[h.id] ?? {}).filter(([d, v]) => v && d.startsWith(mk)).length}/{len} dias</span></div>)}
        {!(s.c.hab ?? []).length && <p className="text-mute">Crie hábitos na página Hábitos.</p>}
      </section>
      <section className="card"><h2 className="mb-2 font-title text-gold">Tarefas e compromissos</h2><TaskList key={sel + m} tasks={T} defaultDate={sel.startsWith(mk) ? sel : mk + '-01'} /></section>
      <section className="card"><h2 className="mb-1 font-title text-gold">Objetivos e datas</h2><Note label="Objetivos do mês" value={n.obj ?? ''} onSave={save('obj')} /><Note label="Datas importantes e eventos" value={n.datas ?? ''} onSave={save('datas')} /></section>
      <section className="card col-span-full"><h2 className="mb-1 font-title text-gold">Anotações e revisão</h2><Note label="Anotações livres" value={n.notas ?? ''} onSave={save('notas')} /><Note label="Revisão mensal" value={n.rev ?? ''} onSave={save('rev')} /></section>
    </div>
  )
}
