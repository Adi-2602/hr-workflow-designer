import type { NodeProps } from 'reactflow'
import BaseNodeCard from './BaseNodeCard'
import type { EndData } from '../../workflow/types'

export default function EndNode({ data }: NodeProps<EndData>) {
  return (
    <BaseNodeCard title="End" subtitle={data.endMessage || 'Completion'} color="#ef4444" hasSource={false}>
      <div style={{ fontSize: 12, color: '#374151' }}>Summary: {data.summaryFlag ? 'On' : 'Off'}</div>
    </BaseNodeCard>
  )
}
