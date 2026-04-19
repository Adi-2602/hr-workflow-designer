import type { NodeProps } from 'reactflow'
import BaseNodeCard from './BaseNodeCard'
import type { AutomatedData } from '../../workflow/types'

export default function AutomatedNode({ data }: NodeProps<AutomatedData>) {
  return (
    <BaseNodeCard
      title={data.title || 'Automation'}
      subtitle={data.actionId ? `Action: ${data.actionId}` : 'Pick an action'}
      color="#7c3aed"
    >
      <div style={{ fontSize: 12, color: '#374151' }}>Params: {data.actionParams ? Object.keys(data.actionParams).length : 0}</div>
    </BaseNodeCard>
  )
}
