import { useMemo } from 'react'
import { useWorkflowStore } from '../../workflow/store'
import type { WorkflowNodeData } from '../../workflow/types'
import StartForm from '../forms/StartForm'
import TaskForm from '../forms/TaskForm'
import ApprovalForm from '../forms/ApprovalForm'
import AutomatedForm from '../forms/AutomatedForm'
import EndForm from '../forms/EndForm'

export default function NodeInspector() {
  const selectedId = useWorkflowStore((s) => s.selectedNodeId)
  const nodes = useWorkflowStore((s) => s.nodes)
  const deleteById = useWorkflowStore((s) => s.deleteById)

  const selected = useMemo(() => nodes.find((n) => n.id === selectedId), [nodes, selectedId])

  if (!selected) {
    return (
      <div style={{ padding: 12 }}>
        <h3 style={{ margin: '8px 0' }}>Inspector</h3>
        <p style={{ fontSize: 13, color: '#6b7280' }}>Select a node to edit.</p>
      </div>
    )
  }

  const data = selected.data as WorkflowNodeData

  return (
    <div style={{ padding: 12, height: '100%', overflow: 'auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: '8px 0' }}>Edit: {data.type}</h3>
        <button
          onClick={() => deleteById(selected.id)}
          style={{
            border: '1px solid #ef4444',
            color: '#ef4444',
            padding: '6px 10px',
            borderRadius: 8,
            background: 'white',
          }}
          type="button"
        >
          Delete
        </button>
      </div>

      {data.type === 'start' && <StartForm nodeId={selected.id} data={data} />}
      {data.type === 'task' && <TaskForm nodeId={selected.id} data={data} />}
      {data.type === 'approval' && <ApprovalForm nodeId={selected.id} data={data} />}
      {data.type === 'automated' && <AutomatedForm nodeId={selected.id} data={data} />}
      {data.type === 'end' && <EndForm nodeId={selected.id} data={data} />}
    </div>
  )
}
