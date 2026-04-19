import type { EndData } from '../../workflow/types'
import { useWorkflowStore } from '../../workflow/store'

export default function EndForm({ nodeId, data }: { nodeId: string; data: EndData }) {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData)

  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <label style={{ fontSize: 12, color: '#6b7280' }}>End message</label>
      <input
        value={data.endMessage ?? ''}
        onChange={(e) => updateNodeData(nodeId, { endMessage: e.target.value } as any)}
        style={{ padding: 10, border: '1px solid #e5e7eb', borderRadius: 10 }}
      />

      <label style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <input
          type="checkbox"
          checked={data.summaryFlag ?? false}
          onChange={(e) => updateNodeData(nodeId, { summaryFlag: e.target.checked } as any)}
        />
        <span style={{ fontSize: 13 }}>Summary flag</span>
      </label>
    </div>
  )
}
