import { useState, type ReactNode } from 'react'
import { BookOpen, CalendarDays, CalendarRange, Download, Flame, GraduationCap, KanbanSquare, LayoutDashboard, Moon, Target, Wallet } from 'lucide-react'
import { StoreProvider, useStore } from './store'
import Crest from './components/Crest'
import Gate from './components/Gate'
import Auth from './components/Auth'
import Dashboard from './pages/Dashboard'
import Finance from './pages/Finance'
import Annual from './pages/Annual'
import Month from './pages/Month'
import DayPage from './pages/DayPage'
import Habits from './pages/Habits'
import { Journal, Projects, Study } from './pages/Modules'

const LABELS: [string, string, ReactNode][] = [
  ['home', 'Painel', <LayoutDashboard size={18} />], ['ann', 'Anual', <Target size={18} />], ['mes', 'Mês', <CalendarRange size={18} />],
  ['dia', 'Semana e dia', <CalendarDays size={18} />], ['fin', 'Finanças', <Wallet size={18} />], ['est', 'Estudos', <GraduationCap size={18} />],
  ['proj', 'Projetos', <KanbanSquare size={18} />], ['gri', 'Grimório pessoal', <BookOpen size={18} />], ['hab', 'Hábitos', <Flame size={18} />]
]
const MODS: Record<string, string> = { fin: 'Finanças', est: 'Estudos', proj: 'Projetos', gri: 'Grimório', hab: 'Hábitos', ann: 'Anual' }

function Shell() {
  const { s, update, toast } = useStore(), [v, setV] = useState('home'), [m, setM] = useState(0), [q, setQ] = useState('')
  const pages: Record<string, ReactNode> = {
    home: <Dashboard />, ann: <Annual open={i => { setM(i); setV('mes') }} />, mes: <Month m={m} setM={setM} />, dia: <DayPage />,
    fin: <Finance />, est: <Study />, proj: <Projects />, gri: <Journal />, hab: <Habits />
  }
  const needle = q.trim().toLowerCase()
  const hits: [string, string][] = needle ? [
    ...s.tasks.map(t => ['Tarefa', t.t] as [string, string]), ...s.goals.map(g => ['Meta', g.t] as [string, string]),
    ...Object.entries(s.c).flatMap(([k, L]) => L.map(r => [MODS[k] ?? k, Object.entries(r).filter(([f]) => f !== 'id').map(([, x]) => x).join(' · ')] as [string, string]))
  ].filter(([, t]) => t.toLowerCase().includes(needle)).slice(0, 8) : []
  const exp = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(s, null, 2)], { type: 'application/json' })); a.download = 'grimorio-2027.json'; a.click() }
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="flex gap-1 overflow-x-auto border-b border-line bg-deep p-3 text-[#C0C0C0] md:w-56 md:flex-none md:flex-col md:border-b-0 md:border-r">
        <div className="flex items-center gap-2 pr-3 md:mb-3"><Crest size={34} /><b className="hidden font-deco text-[#B49A5A] md:block">Grimório<br />2027</b></div>
        {LABELS.map(([k, label, icon]) => (
          <button key={k} onClick={() => setV(k)} aria-current={v === k ? 'page' : undefined} className={`flex items-center gap-2 whitespace-nowrap rounded px-3 py-2 text-left ${v === k ? 'bg-[#B49A5A]/20 text-white' : ''}`}>{icon}{label}</button>
        ))}
        <button className="flex items-center gap-2 whitespace-nowrap px-3 py-2 md:mt-auto" onClick={() => update(st => ({ ...st, theme: st.theme === 'dark' ? 'light' : 'dark' }))}><Moon size={18} />Claro / escuro</button>
        <button className="flex items-center gap-2 whitespace-nowrap px-3 py-2" onClick={exp}><Download size={18} />Exportar dados</button>
        <Auth />
      </aside>
      <main className="min-w-0 flex-1 p-4 md:p-8">
        <div className="relative mb-4">
          <input type="search" className="field w-full" placeholder="Buscar em tarefas, metas e módulos" aria-label="Buscar" value={q} onChange={e => setQ(e.target.value)} />
          {needle && <div className="card absolute z-10 mt-1 w-full shadow-lg">{hits.length ? hits.map(([l, t], i) => <div className="row" key={i}><span className="chip">{l}</span><span className="min-w-0 break-words">{t}</span></div>) : <p className="text-mute">Nenhum resultado.</p>}</div>}
        </div>
        {pages[v]}
      </main>
      {toast && <div role="status" className="fixed bottom-5 left-1/2 -translate-x-1/2 border border-gold bg-deep px-4 py-2 text-[#B49A5A]">{toast}</div>}
    </div>
  )
}
export default function App() { return <StoreProvider><Gate /><Shell /></StoreProvider> }
