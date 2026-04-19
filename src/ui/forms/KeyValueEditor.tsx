import type { KVPair } from '../../workflow/types'

export default function KeyValueEditor({
  value,
  onChange,
  label = 'Key/Value',
}: {
  value: KVPair[]
  onChange: (next: KVPair[]) => void
  label?: string
}) {
  return (
    <div>
      <div style={{ fontWeight: 600, marginBottom: 8 }}>{label}</div>
      {value.map((kv, idx) => (
        <div key={idx} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
          <input
            placeholder="key"
            value={kv.key}
            onChange={(e) => {
              const next = [...value]
              next[idx] = { ...next[idx], key: e.target.value }
              onChange(next)
            }}
            style={{ flex: 1, padding: 8, border: '1px solid #e5e7eb', borderRadius: 8 }}
          />
          <input
            placeholder="value"
            value={kv.value}
            onChange={(e) => {
              const next = [...value]
              next[idx] = { ...next[idx], value: e.target.value }
              onChange(next)
            }}
            style={{ flex: 1, padding: 8, border: '1px solid #e5e7eb', borderRadius: 8 }}
          />
          <button
            onClick={() => onChange(value.filter((_, i) => i !== idx))}
            style={{
              padding: '8px 10px',
              borderRadius: 8,
              border: '1px solid #e5e7eb',
              background: 'white',
            }}
            type="button"
          >
            ✕
          </button>
        </div>
      ))}
      <button
        onClick={() => onChange([...value, { key: '', value: '' }])}
        style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #e5e7eb', background: 'white' }}
        type="button"
      >
        + Add
      </button>
    </div>
  )
}
