export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { bg: 'var(--bg)', card: 'var(--card)', ink: 'var(--ink)', mute: 'var(--mute)', gold: 'var(--gold)', bright: 'var(--bright)', em: 'var(--em)', deep: 'var(--deep)', line: 'var(--line)' },
      fontFamily: { title: ['Cinzel', 'Georgia', 'serif'], deco: ['"Cinzel Decorative"', 'Georgia', 'serif'], body: ['Inter', 'system-ui', 'sans-serif'] }
    }
  }
}
