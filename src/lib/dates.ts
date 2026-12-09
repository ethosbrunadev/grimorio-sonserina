import { useEffect, useState } from 'react'
export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const MONTHS = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
export function useNow() {
  const [n, setN] = useState(new Date())
  useEffect(() => { const h = setInterval(() => setN(new Date()), 1000); return () => clearInterval(h) }, [])
  return n
}
export function daysLeft(today: string) {
  const D = 864e5, n = new Date(today + 'T00:00'), s = new Date('2027-01-01T00:00'), e = new Date('2027-12-31T00:00')
  if (n < s) return { n: Math.round((+s - +n) / D), label: 'dias até 2027 começar' }
  return { n: Math.max(0, Math.round((+e - +n) / D)), label: 'dias restantes em 2027' }
}
