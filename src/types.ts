import type { HouseId } from './lib/houses'

export type Kind = 'projeto' | 'mensal' | 'trimestral'
export type Task = { id: string; t: string; date: string; done: boolean }
export type Goal = { id: string; t: string; kind: Kind; progress: number; done: boolean }
export type Rec = { id: string; [field: string]: string }
export type Day = { top?: string[]; water?: number; mood?: string; ag?: Record<string, string>; grat?: string; notes?: string; refl?: string }
export type State = {
  name: string
  theme: 'light' | 'dark'
  house: HouseId
  tasks: Task[]
  goals: Goal[]
  c: Record<string, Rec[]> // coleções: fin, est, proj, gri, hab, ann
  day: Record<string, Day> // por data ISO
  mn: Record<string, Record<string, string>> // por mês (0-11)
  hlog: Record<string, Record<string, boolean>> // hábito -> data -> feito
}
export type Field = { n: string; t: 'text' | 'num' | 'date' | 'sel'; o?: string[]; l?: string; r?: boolean }
