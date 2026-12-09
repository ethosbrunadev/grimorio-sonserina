import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { useStore } from '../store'
import { uid } from '../lib/dates'
import type { Task } from '../types'
export default function TaskList({ tasks, defaultDate }: { tasks: Task[]; defaultDate: string }) {
  const { update } = useStore(), [t, setT] = useState(''), [d, setD] = useState(defaultDate)
  const patch = (id: string, p: Partial<Task>, msg: string) => update(st => ({ ...st, tasks: st.tasks.map(x => (x.id === id ? { ...x, ...p } : x)) }), msg)
  return (
    <div>
      {tasks.length === 0 && <p className="text-mute">Sem tarefas aqui.</p>}
      {tasks.map(x => (
        <div className="row" key={x.id}>
          <input type="checkbox" checked={x.done} aria-label="Concluir tarefa" onChange={e => patch(x.id, { done: e.target.checked }, e.target.checked ? 'Tarefa concluída' : 'Tarefa reaberta')} />
          <span className={`min-w-0 flex-1 break-words ${x.done ? 'text-mute line-through' : ''}`} contentEditable suppressContentEditableWarning onBlur={e => { const v = e.currentTarget.textContent?.trim(); if (v && v !== x.t) patch(x.id, { t: v }, 'Salvo') }}>{x.t}</span>
          <button aria-label="Excluir tarefa" onClick={() => update(st => ({ ...st, tasks: st.tasks.filter(y => y.id !== x.id) }), 'Tarefa removida')}><Trash2 size={16} /></button>
        </div>
      ))}
      <form className="mt-3 flex flex-wrap gap-2" onSubmit={e => { e.preventDefault(); if (!t.trim()) return; update(st => ({ ...st, tasks: [...st.tasks, { id: uid(), t: t.trim(), date: d, done: false }] }), 'Tarefa adicionada'); setT('') }}>
        <input className="field min-w-0 flex-1" value={t} onChange={e => setT(e.target.value)} placeholder="Nova tarefa" aria-label="Nova tarefa" />
        <input className="field" type="date" min="2027-01-01" max="2027-12-31" value={d} onChange={e => setD(e.target.value)} aria-label="Data" />
        <button className="btn">Adicionar tarefa</button>
      </form>
    </div>
  )
}
