import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import type { User } from '@supabase/supabase-js'
import type { State } from './types'
import { points } from './lib/points'
import { supabase } from './lib/supabase'

const KEY = 'sonserina2027:v2'
const initial: State = { name: '', theme: 'dark', tasks: [], goals: [], c: {}, day: {}, mn: {}, hlog: {} }
type Ctx = { s: State; update: (fn: (s: State) => State, msg?: string) => void; toast: string; user: User | null }
const C = createContext<Ctx | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<State>(() => {
    try { return { ...initial, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') } } catch { return initial }
  })
  const [toast, setToast] = useState(''), [user, setUser] = useState<User | null>(null), ready = useRef(false)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { /* sem armazenamento */ } }, [s])
  useEffect(() => { document.documentElement.dataset.theme = s.theme }, [s.theme])
  useEffect(() => { if (!toast) return; const h = setTimeout(() => setToast(''), 2200); return () => clearTimeout(h) }, [toast])
  // sessão do Supabase
  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null))
    const { data } = supabase.auth.onAuthStateChange((_e, sess) => setUser(sess?.user ?? null))
    return () => data.subscription.unsubscribe()
  }, [])
  // ao entrar: se existe dado na nuvem, ele vale; se não, o dado local sobe
  useEffect(() => {
    ready.current = false
    if (!supabase || !user) return
    supabase.from('planner').select('data').eq('user_id', user.id).maybeSingle().then(({ data, error }) => {
      if (error) { setToast('Não foi possível sincronizar: ' + error.message); return }
      if (data?.data && Object.keys(data.data).length) setS({ ...initial, ...(data.data as Partial<State>) })
      ready.current = true; setToast('Sincronizado com a nuvem')
    })
  }, [user])
  // envio automático (último a gravar vence)
  useEffect(() => {
    if (!supabase || !user || !ready.current) return
    const h = setTimeout(() => { supabase!.from('planner').upsert({ user_id: user.id, data: s, updated_at: new Date().toISOString() }) }, 1500)
    return () => clearTimeout(h)
  }, [s, user])
  const update: Ctx['update'] = (fn, msg) => {
    const next = fn(s); setS(next)
    if (msg) { const d = points(next) - points(s); setToast(msg + (d ? ` ${d > 0 ? '+' : ''}${d} pontos` : '')) }
  }
  return <C.Provider value={{ s, update, toast, user }}>{children}</C.Provider>
}
export const useStore = () => useContext(C)!
