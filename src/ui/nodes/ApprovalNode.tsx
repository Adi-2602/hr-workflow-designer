import type { NodeProps } from 'reactflow'
import BaseNodeCard from './BaseNodeCard'
import type { ApprovalData } from '../../workflow/types'

export default function ApprovalNode({ data }: NodeProps<ApprovalData>) {
  return (
    <BaseNodeCard title={data.title || 'Approval'} subtitle={`Approver: ${data.approverRole || '—'}`} color="#f59e0b">
      <div style={{ fontSize: 12, color: '#374151' }}>Auto-approve ≥ {data.autoApproveThreshold ?? 0}</div>
    </BaseNodeCard>
  )
}
