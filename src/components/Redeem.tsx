import { useState } from 'react'
import { useStore } from '../store'

export default function Redeem({ onDone }: { onDone?: () => void }) {
  const { redeem } = useStore()
  const [code, setCode] = useState(''), [msg, setMsg] = useState(''), [ok, setOk] = useState(false)
  const go = async () => {
    setMsg('')
    const err = await redeem(code)
    if (err) { setMsg(err); return }
    setOk(true); setMsg('Código resgatado! Acesso completo liberado.')
    if (onDone) setTimeout(onDone, 1200)
  }
  return (
    <div className="w-full space-y-2 text-center">
      <p className="text-sm text-[#C0C0C0]">Você recebeu um código ao comprar o Grimório 2027. Digite-o abaixo para liberar o acesso completo.</p>
      <input className="field w-full text-center uppercase" placeholder="GRIM-XXXX-XXXX" value={code} onChange={e => setCode(e.target.value.toUpperCase())} aria-label="Código de acesso" />
      <button className="btn w-full" onClick={go}>Resgatar código</button>
      {msg && <p className={ok ? 'text-sm text-[#B49A5A]' : 'text-sm'}>{msg}</p>}
      {onDone && !ok && <button className="text-xs underline" onClick={onDone}>Fechar</button>}
    </div>
  )
}
