import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { useStore } from '../store'
import { KIND, level, medals, points } from '../lib/points'
import { daysLeft, iso, uid, useNow } from '../lib/dates'
import Calendar from '../components/Calendar'
import type { Kind } from '../types'

const QUOTES = ['A ambição é a lamparina que acende os corredores mais fundos das masmorras.', 'Quem planeja com astúcia não precisa correr; já chega primeiro.', 'Grandeza se constrói em silêncio, tarefa após tarefa.', 'Disciplina é a magia que não depende de varinha.', 'A serpente não tem pressa, mas nunca perde o rumo.']

export default function Dashboard() {
  const { s, update } = useStore()
  const now = useNow(), today = iso(now), p = points(s), L = level(p, s.house), dl = daysLeft(today)
  const [sel, setSel] = useState(''), [t, setT] = useState(''), [g, setG] = useState(''), [kind, setKind] = useState<Kind>('projeto')
  const h = now.getHours(), greet = h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'
  const prog = s.goals.length ? Math.round(s.goals.reduce((a, x) => a + (x.done ? 100 : x.progress), 0) / s.goals.length) : 0
  const tasks = [...s.tasks].sort((a, b) => +a.done - +b.done || (a.date || '9').localeCompare(b.date || '9'))
  const soon = tasks.filter(x => !x.done && x.date >= today && x.date).slice(0, 5)
  return (
    <div className="space-y-4">
      <section className="relative overflow-hidden border border-gold bg-deep p-6 text-[#e8ebe6]">
        {[['18%', 20], ['30%', 14], ['9%', 24]].map(([r, hh], i) => <span key={i} className="candle absolute top-3 w-1.5 rounded-sm bg-[#d8d2bd]" style={{ right: r as string, height: hh as number, animationDelay: `-${i * 1.7}s` }} />)}
        <h1 className="font-deco text-3xl text-bright">{greet}, {s.name || 'aspirante'}</h1>
        <p className="mt-1 max-w-prose italic text-[#C0C0C0]">{QUOTES[now.getDate() % QUOTES.length]}</p>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <span className="font-title text-3xl text-white">{now.toLocaleTimeString('pt-BR')}</span>
          <span>{now.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
          <input className="field w-36 bg-transparent" placeholder="Seu nome" value={s.name} onChange={e => update(st => ({ ...st, name: e.target.value }))} aria-label="Seu nome" />
        </div>
        <svg className="snake pointer-events-none absolute bottom-0 right-0 h-16 w-3/5 opacity-75" viewBox="0 0 400 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50C40 10 70 10 100 40S160 70 200 35 270 5 310 38 370 62 400 25" /></svg>
      </section>
      <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(290px,1fr))]">
        <section className="card">
          <h2 className="mb-2 font-title text-gold">Pontos de Ambição</h2>
          <div className="font-title text-4xl font-bold text-gold">{p}</div>
          <div>Nível: <b>{L.name}</b></div>
          <div className="my-1.5 h-2 overflow-hidden rounded bg-line"><i className="block h-full bg-gold transition-all" style={{ width: L.pct + '%' }} /></div>
          <small>{L.next ? `Faltam ${L.next[0] - p} pontos para ${L.next[1]}` : 'Nível máximo alcançado'}</small>
        </section>
        <section className="card">
          <h2 className="mb-2 font-title text-gold">Calendário de 2027</h2>
          <div className="font-title text-4xl font-bold text-gold">{dl.n}</div><small>{dl.label}</small>
          <div className="mt-3"><Calendar marked={new Set(s.tasks.map(x => x.date))} selected={sel} onSelect={setSel} /></div>
        </section>
        <section className="card">
          <h2 className="mb-2 font-title text-gold">Metas do ano <small className="font-body text-mute">({prog}%)</small></h2>
          {s.goals.map(x => (
            <div className="row" key={x.id}>
              <input type="checkbox" checked={x.done} aria-label="Concluir meta" onChange={e => update(st => ({ ...st, goals: st.goals.map(y => y.id === x.id ? { ...y, done: e.target.checked, progress: e.target.checked ? 100 : y.progress } : y) }), e.target.checked ? 'Meta cumprida' : 'Meta reaberta')} />
              <span className={`flex-1 ${x.done ? 'line-through text-mute' : ''}`}>{x.t}</span><span className="chip">+{KIND[x.kind]}</span>
              <button aria-label="Excluir meta" onClick={() => update(st => ({ ...st, goals: st.goals.filter(y => y.id !== x.id) }), 'Meta removida')}><Trash2 size={16} /></button>
            </div>
          ))}
          <form className="mt-3 flex flex-wrap gap-2" onSubmit={e => { e.preventDefault(); if (!g.trim()) return; update(st => ({ ...st, goals: [...st.goals, { id: uid(), t: g.trim(), kind, progress: 0, done: false }] }), 'Meta adicionada'); setG('') }}>
            <input className="field min-w-0 flex-1" value={g} onChange={e => setG(e.target.value)} placeholder="Nova meta" aria-label="Nova meta" />
            <select className="field" value={kind} onChange={e => setKind(e.target.value as Kind)}><option value="projeto">Projeto (100)</option><option value="mensal">Mensal (200)</option><option value="trimestral">Trimestral (500)</option></select>
            <button className="btn">Adicionar meta</button>
          </form>
        </section>
        <section className="card col-span-full">
          <h2 className="mb-2 font-title text-gold">Tarefas</h2>
          {tasks.length === 0 && <p className="text-mute">Sem tarefas. Escolha um dia no calendário e registre a primeira.</p>}
          {tasks.map(x => (
            <div className="row" key={x.id}>
              <input type="checkbox" checked={x.done} aria-label="Concluir tarefa" onChange={e => update(st => ({ ...st, tasks: st.tasks.map(y => y.id === x.id ? { ...y, done: e.target.checked } : y) }), e.target.checked ? 'Tarefa concluída' : 'Tarefa reaberta')} />
              <span className={`min-w-0 flex-1 break-words ${x.done ? 'line-through text-mute' : ''}`} contentEditable suppressContentEditableWarning onBlur={e => { const v = e.currentTarget.textContent?.trim(); if (v && v !== x.t) update(st => ({ ...st, tasks: st.tasks.map(y => y.id === x.id ? { ...y, t: v } : y) }), 'Salvo') }}>{x.t}</span>
              {x.date && <span className="chip">{x.date.slice(8)}/{x.date.slice(5, 7)}</span>}
              <button aria-label="Excluir tarefa" onClick={() => update(st => ({ ...st, tasks: st.tasks.filter(y => y.id !== x.id) }), 'Tarefa removida')}><Trash2 size={16} /></button>
            </div>
          ))}
          <form className="mt-3 flex flex-wrap gap-2" onSubmit={e => { e.preventDefault(); if (!t.trim()) return; update(st => ({ ...st, tasks: [...st.tasks, { id: uid(), t: t.trim(), date: sel, done: false }] }), 'Tarefa adicionada'); setT('') }}>
            <input className="field min-w-0 flex-1" value={t} onChange={e => setT(e.target.value)} placeholder="Nova tarefa" aria-label="Nova tarefa" />
            <input className="field" type="date" min="2027-01-01" max="2027-12-31" value={sel} onChange={e => setSel(e.target.value)} aria-label="Data" />
            <button className="btn">Adicionar tarefa</button>
          </form>
        </section>
        <section className="card">
          <h2 className="mb-2 font-title text-gold">Próximos compromissos</h2>
          {soon.length ? soon.map(x => <div className="row" key={i}><span className="chip">{x.date.slice(8)}/{x.date.slice(5, 7)}</span><span>{x.t}</span></div>) : <p className="text-mute">Nada agendado. Dê uma data a um dia no calendário e registre a primeira.</p>}
        </section>
        <section className="card">
          <h2 className="mb-2 font-title text-gold">Conquistas</h2>
          <div className="flex flex-wrap gap-2">{medals(s).map(([n, ok]) => <span key={n} className={`rounded border border-line px-2 py-1 text-sm ${ok ? '' : 'opacity-40 grayscale'}`}>{n}</span>)}</div>
          <p className="mt-3 text-sm text-mute">Tarefa +10, dia com tudo feito +20, projeto +100, meta mensal +200, trimestral +500.</p>
        </section>
      </div>
    </div>
  )
}
