import type { NodeType } from '../../workflow/types'

const PALETTE: { type: NodeType; label: string }[] = [
  { type: 'start', label: 'Start' },
  { type: 'task', label: 'Task' },
  { type: 'approval', label: 'Approval' },
  { type: 'automated', label: 'Automated Step' },
  { type: 'end', label: 'End' },
]

export default function NodePalette() {
  return (
    <div style={{ padding: 12 }}>
      <h3 style={{ margin: '8px 0 12px' }}>Nodes</h3>
      {PALETTE.map((item) => (
        <div
          key={item.type}
          draggable
          onDragStart={(e) => {
            e.dataTransfer.setData('application/reactflow', item.type)
            e.dataTransfer.effectAllowed = 'move'
          }}
          style={{
            padding: 10,
            border: '1px solid #e5e7eb',
            borderRadius: 10,
            marginBottom: 8,
            cursor: 'grab',
            background: 'white',
          }}
        >
          {item.label}
        </div>
      ))}
      <p style={{ fontSize: 12, color: '#6b7280', marginTop: 12 }}>Drag a node onto the canvas</p>
    </div>
  )
}
