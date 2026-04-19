import type { NodeProps } from 'reactflow'
import BaseNodeCard from './BaseNodeCard'
import type { TaskData } from '../../workflow/types'

export default function TaskNode({ data }: NodeProps<TaskData>) {
  return (
    <BaseNodeCard title={data.title || 'Task'} subtitle={data.assignee ? `Assignee: ${data.assignee}` : 'Human task'} color="#2563eb">
      <div style={{ fontSize: 12, color: '#374151' }}>Due: {data.dueDate || '—'}</div>
    </BaseNodeCard>
  )
}
