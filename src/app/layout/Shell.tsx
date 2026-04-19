import WorkflowCanvas from '../../ui/canvas/WorkflowCanvas'
import NodePalette from '../../ui/canvas/NodePalette'
import NodeInspector from '../../ui/panels/NodeInspector'
import SandboxPanel from '../../ui/panels/SandboxPanel'

export default function Shell() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr 340px', height: '100vh' }}>
      <aside style={{ borderRight: '1px solid #e5e7eb', background: '#fafafa' }}>
        <div style={{ padding: 12, borderBottom: '1px solid #e5e7eb' }}>
          <div style={{ fontWeight: 800 }}>HR Workflow Designer</div>
          <div style={{ fontSize: 12, color: '#6b7280' }}>Prototype</div>
        </div>
        <NodePalette />
      </aside>

      <main style={{ position: 'relative', display: 'grid', gridTemplateRows: '1fr auto' }}>
        <div style={{ minHeight: 0 }}>
          <WorkflowCanvas />
        </div>
        <SandboxPanel />
      </main>

      <aside style={{ borderLeft: '1px solid #e5e7eb', background: 'white' }}>
        <NodeInspector />
      </aside>
    </div>
  )
}
