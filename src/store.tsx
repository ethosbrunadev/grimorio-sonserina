import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import type { User } from '@supabase/supabase-js'
import type { State } from './types'
import { points } from './lib/points'
import { supabase } from './lib/supabase'
import { DEFAULT_HOUSE, isHouseId } from './lib/houses'

const KEY = 'grimorio2027:v2'
const OLD_KEY = 'sonserina2027:v2' // chave anterior: lida uma vez para não perder dados locais antigos
const HOUSE_KEY = 'grimorio2027:house'
const initial: State = { name: '', theme: 'dark', house: DEFAULT_HOUSE, tasks: [], goals: [], c: {}, day: {}, mn: {}, hlog: {} }
type Ctx = {
  s: State
  update: (fn: (s: State) => State, msg?: string) => void
  toast: string
  user: User | null
  hasAccess: boolean | null // null = verificando / sem login
  demoMode: boolean
  enterDemo: () => void
  redeem: (code: string) => Promise<string | null>
  showRedeem: boolean
  setShowRedeem: (b: boolean) => void
}
const C = createContext<Ctx | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<State>(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) ?? localStorage.getItem(OLD_KEY) ?? '{}')
      const savedHouse = localStorage.getItem(HOUSE_KEY)
      const house = isHouseId(raw.house) ? raw.house : (isHouseId(savedHouse) ? savedHouse : DEFAULT_HOUSE)
      return { ...initial, ...raw, house }
    } catch { return initial }
  })
  const [toast, setToast] = useState(''), [user, setUser] = useState<User | null>(null), ready = useRef(false)
  const [hasAccess, setHasAccess] = useState<boolean | null>(null)
  const [demoMode, setDemoMode] = useState(false)
  const [showRedeem, setShowRedeem] = useState(false)
  const prevUid = useRef<string | null>(null)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { /* sem armazenamento */ } }, [s])
  useEffect(() => { document.documentElement.dataset.theme = s.theme; document.documentElement.dataset.house = s.house; try { localStorage.setItem(HOUSE_KEY, s.house) } catch { /* sem armazenamento */ } }, [s.theme, s.house])
  useEffect(() => { if (!toast) return; const h = setTimeout(() => setToast(''), 2200); return () => clearTimeout(h) }, [toast])
  // sessão do Supabase
  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null))
    const { data } = supabase.auth.onAuthStateChange((_e, sess) => setUser(sess?.user ?? null))
    return () => data.subscription.unsubscribe()
  }, [])
  // ao entrar: verifica o acesso completo (tabela access_codes)
  useEffect(() => {
    if (!supabase || !user) { setHasAccess(null); prevUid.current = null; return }
    if (prevUid.current !== user.id) { prevUid.current = user.id; setDemoMode(false) }
    setHasAccess(null)
    supabase.from('access_codes').select('code').eq('used_by', user.id).limit(1).then(({ data, error }) => {
      if (error) {
        // tabela ainda não criada: libera o acesso até a versão paga estar configurada
        if (error.code === '42P01') { console.warn('Tabela access_codes ausente — acesso liberado até a configuração da versão paga.'); setHasAccess(true); return }
        setHasAccess(false); return
      }
      setHasAccess(!!data?.length)
    })
  }, [user])
  // ao entrar: se existe dado na nuvem, ele vale; se não, o dado local sobe (nunca no modo demonstração)
  useEffect(() => {
    ready.current = false
    if (!supabase || !user || demoMode) return
    supabase.from('planner').select('data').eq('user_id', user.id).maybeSingle().then(({ data, error }) => {
      if (error) { setToast('Não foi possível sincronizar: ' + error.message); return }
      if (data?.data && Object.keys(data.data).length) setS({ ...initial, ...(data.data as Partial<State>) })
      ready.current = true; setToast('Sincronizado com a nuvem')
    })
  }, [user, demoMode])
  // envio automático (último a gravar vence; nunca no modo demonstração)
  useEffect(() => {
    if (!supabase || !user || demoMode || !ready.current) return
    const h = setTimeout(() => { supabase!.from('planner').upsert({ user_id: user.id, data: s, updated_at: new Date().toISOString() }) }, 1500)
    return () => clearTimeout(h)
  }, [s, user, demoMode])
  const enterDemo = () => setDemoMode(true)
  const redeem = async (code: string): Promise<string | null> => {
    if (!supabase) return 'Sincronização indisponível no momento.'
    if (!user) return 'Entre com sua conta para resgatar o código.'
    const c = code.trim().toUpperCase()
    if (!c) return 'Digite o código de acesso.'
    const { data, error } = await supabase.from('access_codes').update({ used_by: user.id, used_at: new Date().toISOString() }).eq('code', c).is('used_by', null).select('code')
    if (error || !data?.length) return 'Código inválido ou já usado.'
    setHasAccess(true); setDemoMode(false); setShowRedeem(false)
    return null
  }
  const update: Ctx['update'] = (fn, msg) => {
    const next = fn(s); setS(next)
    if (msg) { const d = points(next) - points(s); setToast(msg + (d ? ` ${d > 0 ? '+' : ''}${d} pontos` : '')) }
  }
  return <C.Provider value={{ s, update, toast, user, hasAccess, demoMode, enterDemo, redeem, showRedeem, setShowRedeem }}>{children}</C.Provider>
}
export const useStore = () => useContext(C)!
