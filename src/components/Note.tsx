export default function Note({ label, value, onSave }: { label: string; value: string; onSave: (v: string) => void }) {
  return (
    <label className="mt-2 block text-sm">{label}
      <textarea className="field mt-1 min-h-20 w-full" defaultValue={value} onBlur={e => e.target.value !== value && onSave(e.target.value)} />
    </label>
  )
}
