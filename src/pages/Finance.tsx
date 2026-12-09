import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useStore } from '../store'
import Collection from '../components/Collection'
import { MONTHS } from '../lib/dates'
import type { Field } from '../types'

export const FIN: Field[] = [
  { n: 'tipo', t: 'sel', o: ['receita', 'despesa fixa', 'despesa variável', 'cartão', 'parcelamento'] },
  { n: 'desc', t: 'text', l: 'Descrição' }, { n: 'valor', t: 'num', l: 'Valor' }, { n: 'data', t: 'date' },
  { n: 'status', t: 'sel', o: ['a pagar', 'pago'] }
]
const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export default function Finance() {
  const { s } = useStore(), L = s.c.fin ?? []
  const data = MONTHS.map((m, i) => {
    const mk = `2027-${String(i + 1).padStart(2, '0')}`, of = L.filter(r => r.data?.startsWith(mk))
    const sum = (f: (r: typeof L[number]) => boolean) => of.filter(f).reduce((a, r) => a + (+r.valor || 0), 0)
    return { mes: m.slice(0, 3), Receitas: sum(r => r.tipo === 'receita'), Despesas: sum(r => r.tipo !== 'receita') }
  })
  const rec = L.filter(r => r.tipo === 'receita').reduce((a, r) => a + (+r.valor || 0), 0)
  const paid = L.filter(r => r.tipo !== 'receita' && r.status === 'pago').reduce((a, r) => a + (+r.valor || 0), 0)
  return (
    <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
      <section className="card"><h2 className="mb-2 font-title text-gold">Resumo</h2><div>Receitas: <b>{brl(rec)}</b></div><div>Despesas pagas: <b>{brl(paid)}</b></div><div className="mt-2 font-title text-3xl text-gold">{brl(rec - paid)}</div><small>saldo</small></section>
      <section className="card col-span-full">
        <h2 className="mb-2 font-title text-gold">Receitas e despesas por mês</h2>
        <div className="h-60"><ResponsiveContainer><BarChart data={data}><CartesianGrid strokeDasharray="3 3" stroke="var(--line)" /><XAxis dataKey="mes" stroke="var(--mute)" /><YAxis stroke="var(--mute)" /><Tooltip /><Legend /><Bar dataKey="Receitas" fill="var(--em)" /><Bar dataKey="Despesas" fill="var(--gold)" /></BarChart></ResponsiveContainer></div>
      </section>
      <section className="card col-span-full"><h2 className="mb-2 font-title text-gold">Lançamentos</h2><Collection k="fin" fields={FIN} /></section>
    </div>
  )
}
