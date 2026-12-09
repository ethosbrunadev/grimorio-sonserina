export default function Crest({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size * 1.12} viewBox="0 0 64 72" aria-hidden="true">
      <path d="M32 2 60 12v26c0 18-14 28-28 32C18 66 4 56 4 38V12z" style={{ fill: 'var(--em)', stroke: 'var(--bright)' }} strokeWidth="2.5" />
      <path d="M41 20C26 15 19 27 30 33c12 6 12 16-3 20" fill="none" style={{ stroke: 'var(--mute)' }} strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="42" cy="21" r="1.6" style={{ fill: 'var(--bright)' }} />
    </svg>
  )
}
