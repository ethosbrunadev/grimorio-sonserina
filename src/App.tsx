import { useState, type ReactNode } from 'react'
import { BookOpen, CalendarDays, CalendarRange, Download, Flame, GraduationCap, KanbanSquare, LayoutDashboard, Moon, Target, Wallet } from 'lucide-react'
import { StoreProvider, useStore } from './store'
import Crest from './components/Crest'
import Gate from './components/Gate'
import Auth from './components/Auth'
import Redeem from './components/Redeem'
import HousePicker from './components/HousePicker'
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

const DEMO_OK = ['home', 'dia'] // módulos abertos no modo demonstração

function Shell() {
  const { s, update, toast, user, hasAccess, demoMode, showRedeem, setShowRedeem } = useStore(), [v, setV] = useState('home'), [m, setM] = useState(0), [q, setQ] = useState('')
  const isDemo = demoMode || !user || hasAccess === false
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
  const locked = (
    <div className="card mx-auto max-w-md text-center">
      <p className="font-deco text-xl text-gold">Conteúdo completo</p>
      <p className="mt-2 text-sm text-mute">Este módulo faz parte da versão completa do Grimório 2027. Resgate seu código de acesso para liberar tudo.</p>
      {user && <button className="btn mt-3" onClick={() => setShowRedeem(true)}>Resgatar código</button>}
      {!user && <p className="mt-3 text-sm text-mute">Entre com sua conta no menu ao lado para resgatar seu código.</p>}
    </div>
  )
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="flex gap-1 overflow-x-auto border-b border-line bg-deep p-3 text-[#C0C0C0] md:w-56 md:flex-none md:flex-col md:border-b-0 md:border-r">
        <div className="flex items-center gap-2 pr-3 md:mb-3"><Crest size={34} /><b className="hidden font-deco text-bright md:block">Grimório<br />2027</b>{isDemo && <span className="chip text-gold">Demonstração</span>}</div>
        {LABELS.map(([k, label, icon]) => (
          <button key={k} onClick={() => setV(k)} aria-current={v === k ? 'page' : undefined} className={`flex items-center gap-2 whitespace-nowrap rounded px-3 py-2 text-left ${v === k ? 'bg-gold/20 text-white' : ''}`}>{icon}{label}</button>
        ))}
        <HousePicker compact />
        <button className="flex items-center gap-2 whitespace-nowrap px-3 py-2 md:mt-auto" onClick={() => update(st => ({ ...st, theme: st.theme === 'dark' ? 'light' : 'dark' }))}><Moon size={18} />Claro / escuro</button>
        <button className="flex items-center gap-2 whitespace-nowrap px-3 py-2" onClick={exp}><Download size={18} />Exportar dados</button>
        <Auth />
        {user && hasAccess === false && <button className="btn btn-ghost mt-1 px-2 py-1 text-xs" onClick={() => setShowRedeem(true)}>Resgatar código</button>}
      </aside>
      <main className="min-w-0 flex-1 p-4 md:p-8">
        <div className="relative mb-4">
          <input type="search" className="field w-full" placeholder="Buscar em tarefas, metas e módulos" aria-label="Buscar" value={q} onChange={e => setQ(e.target.value)} />
          {needle && <div className="card absolute z-10 mt-1 w-full shadow-lg">{hits.length ? hits.map(([l, t], i) => <div className="row" key={i}><span className="chip">{l}</span><span className="min-w-0 break-words">{t}</span></div>) : <p className="text-mute">Nenhum resultado.</p>}</div>}
        </div>
        {isDemo && !DEMO_OK.includes(v) ? locked : pages[v]}
      </main>
      {showRedeem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" role="dialog" aria-label="Resgatar código">
          <div className="card w-full max-w-sm">
            <p className="mb-3 text-center font-deco text-xl text-gold">Resgatar código de acesso</p>
            <Redeem onDone={() => setShowRedeem(false)} />
          </div>
        </div>
      )}
      {toast && <div role="status" className="fixed bottom-5 left-1/2 -translate-x-1/2 border border-gold bg-deep px-4 py-2 text-bright">{toast}</div>}
    </div>
  )
}

export default function App() { return <StoreProvider><Gate /><Shell /></StoreProvider> }
