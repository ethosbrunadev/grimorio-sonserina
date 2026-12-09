export default function Crest({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size * 1.12} viewBox="0 0 64 72" aria-hidden="true">
      <path d="M32 2 60 12v26c0 18-14 28-28 32C18 66 4 56 4 38V12z" style={{ fill: 'var(--em)', stroke: 'var(--bright)' }} strokeWidth="2.5" />
      <path d="M32 20 L36.5 33.5 L50 38 L36.5 42.5 L32 56 L27.5 42.5 L14 38 L27.5 33.5 Z" style={{ fill: 'var(--bright)' }} />
    </svg>
  )
}
