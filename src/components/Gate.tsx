import { useState } from 'react'
import Crest from './Crest'
import Auth from './Auth'
import Redeem from './Redeem'
import HousePicker from './HousePicker'
import { useStore } from '../store'

export default function Gate() {
  const { user, hasAccess, enterDemo } = useStore()
  const [go, setGo] = useState(false), [gone, setGone] = useState(false)
  if (gone) return null
  // As duas metades da capa do grimório. Cada metade tem borda só por fora:
  // a borda interna (direita da esquerda + esquerda da direita) formava uma
  // linha vertical no centro da tela, cortando brasão, título e as casas.
  const coverBase = 'flex-1 bg-[radial-gradient(circle,var(--em),var(--deep))] duration-1000 transition-all '
  const coverL = coverBase + 'border-y-2 border-l-2 border-bright '
  const coverR = coverBase + 'border-y-2 border-r-2 border-bright '
  const open = () => { setGo(true); setTimeout(() => setGone(true), 1100) }
  const demo = () => { enterDemo(); open() }
  return (
    <div className="fixed inset-0 z-50 flex bg-deep" style={{ perspective: 1400 }}>
      <div className={coverL + (go ? 'opacity-0 [transform:rotateY(-105deg)]' : '')} style={{ transformOrigin: 'left' }} />
      <div className={coverR + (go ? 'opacity-0 [transform:rotateY(105deg)]' : '')} style={{ transformOrigin: 'right' }} />
      <div className={`absolute inset-0 flex flex-col items-center justify-center gap-3 overflow-y-auto p-4 text-center text-bright transition-opacity ${go ? 'opacity-0 pointer-events-none' : ''}`}>
        <Crest size={84} />
        <h1 className="font-deco text-4xl">Grimório 2027</h1>
        <HousePicker />
        {user && hasAccess === true && (
          <>
            <p className="text-[#C0C0C0]">Seu planner mágico para 2027</p>
            <button className="btn" onClick={open}>Abrir o grimório</button>
          </>
        )}
        {user && hasAccess === null && <p className="text-[#C0C0C0]">Verificando seu acesso…</p>}
        {user && hasAccess === false && (
          <>
            <p className="max-w-sm text-[#C0C0C0]">Sua conta ainda não tem acesso completo.</p>
            <div className="w-full max-w-sm"><Redeem /></div>
            <button className="text-sm underline" onClick={demo}>Ver demonstração</button>
          </>
        )}
        {!user && (
          <>
            <p className="max-w-sm text-[#C0C0C0]">Seu planner mágico para 2027 — planeje o ano, o mês, a semana e o dia, cuide das finanças, dos estudos e dos hábitos, tudo em um só lugar.</p>
            <div className="w-full max-w-xs"><Auth /></div>
            <button className="text-sm underline" onClick={demo}>Ver demonstração</button>
          </>
        )}
      </div>
    </div>
  )
}
