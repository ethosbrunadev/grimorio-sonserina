import { createClient } from '@supabase/supabase-js'
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
/** null quando as variáveis não existem ou são inválidas: o app funciona só com localStorage. */
function connect() {
  if (!url || !key) return null
  try {
    return createClient(url, key)
  } catch {
    console.warn('Supabase ignorado: URL/chave inválidas — usando só localStorage.')
    return null
  }
}
export const supabase = connect()
