import { useStore } from '../store'
import Collection from '../components/Collection'
import { MONTHS } from '../lib/dates'
import type { Field } from '../types'
const ANN: Field[] = [
  { n: 'cat', t: 'sel', o: ['pessoal', 'profissional', 'financeira', 'acadêmica', 'conquista'] },
  { n: 'desc', t: 'text', l: 'Meta, projeto ou conquista' }, { n: 'tri', t: 'sel', o: ['T1', 'T2', 'T3', 'T4'] }, { n: 'status', t: 'sel', o: ['em andamento', 'concluída'] }
]
export default function Annual({ open }: { open: (m: number) => void }) {
  const { s } = useStore(), A = s.c.ann ?? []
  return (
    <div className="space-y-4">
      <section className="card"><h2 className="mb-2 font-title text-gold">Os 12 meses de 2027</h2>
        <div className="grid gap-2 [grid-template-columns:repeat(auto-fit,minmax(130px,1fr))]">
          {MONTHS.map((n, m) => { const T = s.tasks.filter(t => t.date.startsWith(`2027-${String(m + 1).padStart(2, '0')}`)); return <button key={n} className="btn btn-ghost" onClick={() => open(m)}>{n}<br /><small>{T.filter(t => t.done).length}/{T.length} tarefas</small></button> })}
        </div></section>
      <section className="card"><h2 className="mb-2 font-title text-gold">Planejamento trimestral</h2>
        <div className="grid gap-3 [grid-template-columns:repeat(auto-fit,minmax(150px,1fr))]">
          {['T1', 'T2', 'T3', 'T4'].map(q => { const L = A.filter(a => a.tri === q), d = L.filter(a => a.status === 'concluída').length; return <div key={q}><b>{q}</b> <small>{d}/{L.length} concluídas</small><div className="mt-1 h-2 overflow-hidden rounded bg-line"><i className="block h-full bg-gold" style={{ width: (L.length ? (d / L.length) * 100 : 0) + '%' }} /></div></div> })}
        </div></section>
      <section className="card"><h2 className="mb-2 font-title text-gold">Metas pessoais, profissionais, financeiras, acadêmicas e conquistas</h2><Collection k="ann" fields={ANN} /></section>
    </div>
  )
}
