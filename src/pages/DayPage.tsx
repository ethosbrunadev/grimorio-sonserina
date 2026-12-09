import { useState } from 'react'
import { useStore } from '../store'
import TaskList from '../components/TaskList'
import Note from '../components/Note'
import { iso } from '../lib/dates'
import type { Day } from '../types'
const MOODS = ['😞', '😐', '🙂', '😄', '🤩']
export default function DayPage() {
  const { s, update } = useStore(), [sd, setSd] = useState(iso(new Date()))
  const dt = new Date(sd + 'T00:00'), dw = (dt.getDay() + 6) % 7
  const week = Array.from({ length: 7 }, (_, i) => { const x = new Date(dt); x.setDate(dt.getDate() - dw + i); return iso(x) })
  const d: Day = s.day[sd] ?? {}, water = d.water ?? 0, top = d.top ?? []
  const patch = (p: Partial<Day>, msg?: string) => update(st => ({ ...st, day: { ...st.day, [sd]: { ...st.day[sd], ...p } } }), msg)
  return (
    <div key={sd} className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
      <section className="card col-span-full">
        <div className="flex flex-wrap gap-2">
          {week.map(k => <button key={k} onClick={() => setSd(k)} className={`btn btn-ghost px-2 py-1 text-sm ${k === sd ? '!bg-em !text-white' : ''}`}>{new Date(k + 'T00:00').toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric' })} ({s.tasks.filter(t => t.date === k).length})</button>)}
        </div>
        <h2 className="mt-3 font-title text-xl">{dt.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</h2>
      </section>
      <section className="card">
        <h2 className="mb-2 font-title text-gold">Top 3 prioridades</h2>
        {[0, 1, 2].map(i => <input key={i} className="field mb-2 w-full" defaultValue={top[i] ?? ''} placeholder={`Prioridade ${i + 1}`} aria-label={`Prioridade ${i + 1}`} onBlur={e => { const t = [...top]; t[i] = e.target.value; patch({ top: t }) }} />)}
        <h3 className="mt-2 font-title">Tarefas do dia</h3><TaskList tasks={s.tasks.filter(t => t.date === sd)} defaultDate={sd} />
      </section>
      <section className="card">
        <h2 className="mb-2 font-title text-gold">Bem-estar</h2>
        <div>Água: {water} de 8 copos</div>
        <div className="my-1 flex gap-1">{[1, 2, 3, 4, 5, 6, 7, 8].map(n => <button key={n} aria-label={`${n} copos`} onClick={() => patch({ water: n === water ? n - 1 : n })} className={`btn btn-ghost px-2 py-1 ${n <= water ? '!bg-em !text-white' : ''}`}>{n}</button>)}</div>
        <h3 className="mt-2 font-title">Humor</h3>
        <div className="flex gap-1">{MOODS.map(m => <button key={m} onClick={() => patch({ mood: m }, 'Humor registrado')} className={`btn btn-ghost ${d.mood === m ? '!bg-em' : ''}`}>{m}</button>)}</div>
        <Note label="Gratidão" value={d.grat ?? ''} onSave={v => patch({ grat: v }, 'Salvo')} />
      </section>
      <section className="card">
        <h2 className="mb-2 font-title text-gold">Agenda por horário</h2>
        <div className="max-h-96 overflow-auto">{Array.from({ length: 17 }, (_, i) => i + 6).map(h => <div className="row" key={h}><span className="chip">{String(h).padStart(2, '0')}:00</span><input className="field min-w-0 flex-1" defaultValue={d.ag?.[h] ?? ''} aria-label={`Agenda ${h}h`} onBlur={e => patch({ ag: { ...d.ag, [h]: e.target.value } })} /></div>)}</div>
      </section>
      <section className="card col-span-full"><h2 className="mb-1 font-title text-gold">Anotações e reflexão</h2><Note label="Anotações, lembretes e observações" value={d.notes ?? ''} onSave={v => patch({ notes: v }, 'Salvo')} /><Note label="Reflexão do dia" value={d.refl ?? ''} onSave={v => patch({ refl: v }, 'Salvo')} /></section>
    </div>
  )
}
