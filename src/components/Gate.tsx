import { useState } from 'react'
import Crest from './Crest'
import Auth from './Auth'
import Redeem from './Redeem'
import { useStore } from '../store'

export default function Gate() {
  const { user, hasAccess, enterDemo } = useStore()
  const [go, setGo] = useState(false), [gone, setGone] = useState(false)
  if (gone) return null
  const cover = 'flex-1 border-2 border-[#B49A5A] bg-[radial-gradient(circle,#0B3D2E,#06251D)] duration-1000 transition-all '
  const open = () => { setGo(true); setTimeout(() => setGone(true), 1100) }
  const demo = () => { enterDemo(); open() }
  return (
    <div className="fixed inset-0 z-50 flex bg-[#06251D]" style={{ perspective: 1400 }}>
      <div className={cover + (go ? 'opacity-0 [transform:rotateY(-105deg)]' : '')} style={{ transformOrigin: 'left' }} />
      <div className={cover + (go ? 'opacity-0 [transform:rotateY(105deg)]' : '')} style={{ transformOrigin: 'right' }} />
      <div className={`absolute inset-0 flex flex-col items-center justify-center gap-3 overflow-y-auto p-4 text-center text-[#B49A5A] transition-opacity ${go ? 'opacity-0 pointer-events-none' : ''}`}>
        <Crest size={84} />
        <h1 className="font-deco text-4xl">Grimório 2027</h1>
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
