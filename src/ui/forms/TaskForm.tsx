import type { TaskData } from '../../workflow/types'
import { useWorkflowStore } from '../../workflow/store'
import KeyValueEditor from './KeyValueEditor'

export default function TaskForm({ nodeId, data }: { nodeId: string; data: TaskData }) {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData)

  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <label style={{ fontSize: 12, color: '#6b7280' }}>Title (required)</label>
      <input
        value={data.title}
        onChange={(e) => updateNodeData(nodeId, { title: e.target.value } as any)}
        style={{ padding: 10, border: '1px solid #e5e7eb', borderRadius: 10 }}
      />

      <label style={{ fontSize: 12, color: '#6b7280' }}>Description</label>
      <textarea
        value={data.description ?? ''}
        onChange={(e) => updateNodeData(nodeId, { description: e.target.value } as any)}
        style={{ padding: 10, border: '1px solid #e5e7eb', borderRadius: 10, minHeight: 80 }}
      />

      <label style={{ fontSize: 12, color: '#6b7280' }}>Assignee</label>
      <input
        value={data.assignee ?? ''}
        onChange={(e) => updateNodeData(nodeId, { assignee: e.target.value } as any)}
        style={{ padding: 10, border: '1px solid #e5e7eb', borderRadius: 10 }}
      />

      <label style={{ fontSize: 12, color: '#6b7280' }}>Due date</label>
      <input
        value={data.dueDate ?? ''}
        onChange={(e) => updateNodeData(nodeId, { dueDate: e.target.value } as any)}
        placeholder="YYYY-MM-DD"
        style={{ padding: 10, border: '1px solid #e5e7eb', borderRadius: 10 }}
      />

      <KeyValueEditor
        label="Custom fields"
        value={data.customFields ?? []}
        onChange={(next) => updateNodeData(nodeId, { customFields: next } as any)}
      />
    </div>
  )
}
