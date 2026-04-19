import type { ApprovalData } from '../../workflow/types'
import { useWorkflowStore } from '../../workflow/store'

export default function ApprovalForm({ nodeId, data }: { nodeId: string; data: ApprovalData }) {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData)

  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <label style={{ fontSize: 12, color: '#6b7280' }}>Title</label>
      <input
        value={data.title}
        onChange={(e) => updateNodeData(nodeId, { title: e.target.value } as any)}
        style={{ padding: 10, border: '1px solid #e5e7eb', borderRadius: 10 }}
      />

      <label style={{ fontSize: 12, color: '#6b7280' }}>Approver role</label>
      <select
        value={data.approverRole}
        onChange={(e) => updateNodeData(nodeId, { approverRole: e.target.value } as any)}
        style={{ padding: 10, border: '1px solid #e5e7eb', borderRadius: 10 }}
      >
        <option value="Manager">Manager</option>
        <option value="HRBP">HRBP</option>
        <option value="Director">Director</option>
      </select>

      <label style={{ fontSize: 12, color: '#6b7280' }}>Auto-approve threshold</label>
      <input
        type="number"
        value={data.autoApproveThreshold ?? 0}
        onChange={(e) => updateNodeData(nodeId, { autoApproveThreshold: Number(e.target.value) } as any)}
        style={{ padding: 10, border: '1px solid #e5e7eb', borderRadius: 10 }}
      />
    </div>
  )
}
