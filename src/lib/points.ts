import type { Kind, State } from '../types'
import type { HouseId } from './houses'
export const KIND: Record<Kind, number> = { projeto: 100, mensal: 200, trimestral: 500 }
export const LEVELS: [number, string][] = [[0, 'Aprendiz'], [100, 'Ambicioso'], [300, 'Estrategista'], [700, 'Astuto'], [1500, 'Mestre das Serpentes'], [3000, 'Mestre do Grimório']]
const LEVEL_1500: Record<HouseId, string> = { grifinoria: 'Mestre dos Leões', sonserina: 'Mestre das Serpentes', corvinal: 'Mestre das Águias', lufalufa: 'Mestre dos Texugos' }

/** Código da Serpente: os pontos são sempre derivados dos dados, nunca guardados. */
export function points(s: State): number {
  const byDate = new Map<string, boolean[]>()
  s.tasks.forEach(t => t.date && byDate.set(t.date, [...(byDate.get(t.date) ?? []), t.done]))
  const perfectDays = [...byDate.values()].filter(a => a.every(Boolean)).length
  const goals = s.goals.filter(g => g.done).reduce((a, g) => a + KIND[g.kind], 0)
  const projects = (s.c.proj ?? []).filter(p => p.status === 'Concluído').length * 100
  return s.tasks.filter(t => t.done).length * 10 + perfectDays * 20 + goals + projects
}
export function level(p: number, house: HouseId = 'sonserina') {
  const levels: [number, string][] = LEVELS.map(([n, name], k) => k === 4 ? [n, LEVEL_1500[house]] : [n, name])
  let i = 0
  levels.forEach((l, k) => { if (p >= l[0]) i = k })
  const next = levels[i + 1]
  return { i, name: levels[i][1], next, pct: next ? Math.round(((p - levels[i][0]) / (next[0] - levels[i][0])) * 100) : 100 }
}

export function medals(s: State): [string, boolean][] {
  const dt = s.tasks.filter(t => t.done).length, dg = s.goals.filter(g => g.done).length, p = points(s)
  const perfect = new Set(s.tasks.map(t => t.date).filter(Boolean)).size > 0 && [...new Set(s.tasks.map(t => t.date).filter(Boolean))].some(d => s.tasks.filter(t => t.date === d).every(t => t.done))
  return [['Primeira tarefa', dt >= 1], ['10 tarefas', dt >= 10], ['Dia perfeito', perfect], ['Primeira meta', dg >= 1], ['100 pontos', p >= 100], ['500 pontos', p >= 500]]
}
