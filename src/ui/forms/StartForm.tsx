import type { StartData } from '../../workflow/types'
import { useWorkflowStore } from '../../workflow/store'
import KeyValueEditor from './KeyValueEditor'

export default function StartForm({ nodeId, data }: { nodeId: string; data: StartData }) {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData)

  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <label style={{ fontSize: 12, color: '#6b7280' }}>Start title</label>
      <input
        value={data.title}
        onChange={(e) => updateNodeData(nodeId, { title: e.target.value } as any)}
        style={{ padding: 10, border: '1px solid #e5e7eb', borderRadius: 10 }}
      />

      <KeyValueEditor
        label="Metadata"
        value={data.metadata ?? []}
        onChange={(next) => updateNodeData(nodeId, { metadata: next } as any)}
      />
    </div>
  )
}
