import { useStore } from '../store'
import Collection from '../components/Collection'
import type { Field } from '../types'

const EST: Field[] = [
  { n: 'tipo', t: 'sel', o: ['matéria', 'disciplina', 'horário de estudo', 'prova', 'trabalho', 'leitura', 'livro', 'nota'] },
  { n: 'desc', t: 'text', l: 'Descrição' }, { n: 'data', t: 'date' }, { n: 'nota', t: 'num', l: 'Nota' }, { n: 'status', t: 'sel', o: ['pendente', 'feito'] }
]
const GRI: Field[] = [
  { n: 'tipo', t: 'sel', o: ['diário', 'anotação', 'sonho', 'ideia', 'reflexão', 'aprendizado', 'referência'] },
  { n: 'titulo', t: 'text', l: 'Título' }, { n: 'texto', t: 'text', l: 'Texto' }
]
const COLS = ['A fazer', 'Em andamento', 'Concluído']
const PROJ: Field[] = [
  { n: 'nome', t: 'text', l: 'Nome do projeto' }, { n: 'prazo', t: 'date' }, { n: 'prio', t: 'sel', o: ['alta', 'média', 'baixa'] },
  { n: 'status', t: 'sel', o: COLS }, { n: 'pct', t: 'num', l: '% concluído' }
]
const Box = ({ title, children }: { title: string; children: React.ReactNode }) => <section className="card"><h2 className="mb-2 font-title text-gold">{title}</h2>{children}</section>

export function Study() {
  const { s } = useStore(), L = s.c.est ?? [], done = L.filter(r => r.status === 'feito').length
  return <div className="space-y-4"><Box title="Progresso acadêmico"><div>{done} de {L.length} itens feitos</div><div className="mt-1 h-2 overflow-hidden rounded bg-line"><i className="block h-full bg-gold" style={{ width: (L.length ? (done / L.length) * 100 : 0) + '%' }} /></div></Box><Box title="Matérias, provas, trabalhos, notas e biblioteca"><Collection k="est" fields={EST} /></Box></div>
}
export function Journal() { return <Box title="Grimório pessoal"><Collection k="gri" fields={GRI} /></Box> }
export function Projects() {
  const { s } = useStore(), L = s.c.proj ?? []
  return (
    <div className="space-y-4">
      <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
        {COLS.map(c => <Box key={c} title={`${c} (${L.filter(p => p.status === c).length})`}><Collection k="proj" fields={PROJ.slice(0, 1).concat(PROJ.slice(2))} items={L.filter(p => (p.status ?? COLS[0]) === c)} /></Box>)}
      </div>
      <Box title="Novo projeto"><p className="mb-2 text-mute">Mude o status para mover o cartão. Concluir um projeto vale 100 pontos.</p><Collection k="proj" fields={PROJ} items={[]} /></Box>
    </div>
  )
}
