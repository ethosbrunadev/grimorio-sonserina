import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { useStore } from '../store'
export default function Auth() {
  const { user } = useStore(), [email, setE] = useState(''), [pw, setP] = useState(''), [msg, setMsg] = useState('')
  if (!supabase) return <p className="px-3 text-xs text-[#C0C0C0]/70">Modo local: dados só neste navegador.</p>
  if (user) return <div className="px-3 text-xs"><div className="truncate">{user.email}</div><button className="underline" onClick={() => supabase!.auth.signOut()}>Sair</button></div>
  const go = async (up: boolean) => {
    const r = up ? await supabase!.auth.signUp({ email, password: pw }) : await supabase!.auth.signInWithPassword({ email, password: pw })
    setMsg(r.error ? r.error.message : up ? 'Conta criada. Confirme o e-mail, se pedido, e entre.' : '')
  }
  return (
    <form className="space-y-1 px-3 text-xs" onSubmit={e => { e.preventDefault(); go(false) }}>
      <input className="field w-full bg-transparent" type="email" placeholder="E-mail" value={email} onChange={e => setE(e.target.value)} aria-label="E-mail" />
      <input className="field w-full bg-transparent" type="password" placeholder="Senha" value={pw} onChange={e => setP(e.target.value)} aria-label="Senha" />
      <div className="flex gap-1"><button className="btn px-2 py-1">Entrar</button><button type="button" className="btn btn-ghost px-2 py-1 text-[#C0C0C0]" onClick={() => go(true)}>Criar conta</button></div>
      {msg && <p>{msg}</p>}
    </form>
  )
}
