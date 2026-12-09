import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import type { Field, Rec } from '../types'
import { useStore } from '../store'
import { uid } from '../lib/dates'

/** CRUD genérico: cada módulo só declara seus campos. */
export default function Collection({ k, fields, items }: { k: string; fields: Field[]; items?: Rec[] }) {
  const { s, update } = useStore()
  const list = items ?? s.c[k] ?? []
  const [draft, setDraft] = useState<Record<string, string>>({})
  const save = (id: string, f: string, v: string) =>
    update(st => ({ ...st, c: { ...st.c, [k]: (st.c[k] ?? []).map(r => (r.id === id ? { ...r, [f]: v } : r)) } }), 'Salvo')
  const input = (f: Field, value: string, onChange: (v: string) => void) =>
    f.t === 'sel' ? (
      <select className="field" value={value || f.o![0]} onChange={e => onChange(e.target.value)} aria-label={f.n}>{f.o!.map(o => <option key={o}>{o}</option>)}</select>
    ) : (
      <input className="field min-w-0 flex-1" type={f.t === 'num' ? 'number' : f.t} step="0.01" value={value ?? ''} placeholder={f.l} aria-label={f.l ?? f.n} onChange={e => onChange(e.target.value)} />
    )
  return (
    <div>
      {list.length === 0 && <p className="text-mute">Nada registrado ainda. Use o formulário abaixo.</p>}
      {list.map(r => (
        <div className="row" key={r.id}>
          {fields.map(f => f.t === 'text'
            ? <span key={f.n} className="min-w-0 flex-1 break-words" contentEditable suppressContentEditableWarning onBlur={e => e.currentTarget.textContent !== (r[f.n] ?? '') && save(r.id, f.n, e.currentTarget.textContent ?? '')}>{r[f.n]}</span>
            : <span key={f.n}>{input(f, r[f.n], v => save(r.id, f.n, v))}</span>)}
          <button aria-label="Excluir" onClick={() => update(st => ({ ...st, c: { ...st.c, [k]: st.c[k].filter(x => x.id !== r.id) } }), 'Removido')}><Trash2 size={16} /></button>
        </div>
      ))}
      <form className="mt-3 flex flex-wrap gap-2" onSubmit={e => {
        e.preventDefault()
        update(st => ({ ...st, c: { ...st.c, [k]: [...(st.c[k] ?? []), { id: uid(), ...Object.fromEntries(fields.map(f => [f.n, draft[f.n] ?? (f.t === 'sel' ? f.o![0] : '')])) }] } }), 'Registro adicionado')
        setDraft({})
      }}>
        {fields.map(f => <span key={f.n} className="flex">{input(f, draft[f.n] ?? '', v => setDraft({ ...draft, [f.n]: v }))}</span>)}
        <button className="btn">Adicionar</button>
      </form>
    </div>
  )
}
