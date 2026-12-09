import { useState } from 'react'
import Crest from './Crest'
export default function Gate() {
  const [go, setGo] = useState(false), [gone, setGone] = useState(false)
  if (gone) return null
  const cover = 'flex-1 border-2 border-[#B49A5A] bg-[radial-gradient(circle,#0B3D2E,#06251D)] duration-1000 transition-all '
  return (
    <div className="fixed inset-0 z-50 flex bg-[#06251D]" style={{ perspective: 1400 }}>
      <div className={cover + (go ? 'opacity-0 [transform:rotateY(-105deg)]' : '')} style={{ transformOrigin: 'left' }} />
      <div className={cover + (go ? 'opacity-0 [transform:rotateY(105deg)]' : '')} style={{ transformOrigin: 'right' }} />
      <div className={`absolute inset-0 flex flex-col items-center justify-center gap-3 text-center text-[#B49A5A] transition-opacity ${go ? 'opacity-0 pointer-events-none' : ''}`}>
        <Crest size={84} />
        <h1 className="font-deco text-4xl">Grimório da Ambição</h1>
        <p className="text-[#C0C0C0]">Planner 2027 · Casa Sonserina</p>
        <button className="btn" onClick={() => { setGo(true); setTimeout(() => setGone(true), 1100) }}>Abrir o grimório</button>
      </div>
    </div>
  )
}
