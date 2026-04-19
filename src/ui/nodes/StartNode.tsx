import type { NodeProps } from 'reactflow'
import BaseNodeCard from './BaseNodeCard'
import type { StartData } from '../../workflow/types'

export default function StartNode({ data }: NodeProps<StartData>) {
  return (
    <BaseNodeCard title={data.title || 'Start'} subtitle="Entry point" color="#16a34a" hasTarget={false}>
      <div style={{ fontSize: 12, color: '#374151' }}>Metadata: {data.metadata?.length ?? 0}</div>
    </BaseNodeCard>
  )
}
