import React, { useMemo, useState } from 'react'
import { useWorkflowStore } from '../../workflow/store'
import { validateWorkflow } from '../../workflow/validate'
import { orderedSteps, serializeWorkflow } from '../../workflow/serialize'
import { simulateWorkflow } from '../../api/simulate'

export default function SandboxPanel() {
  const nodes = useWorkflowStore((s) => s.nodes)
  const edges = useWorkflowStore((s) => s.edges)

  const issues = useMemo(() => validateWorkflow(nodes as any, edges), [nodes, edges])
  const [log, setLog] = useState<any>(null)
  const [busy, setBusy] = useState(false)

  const payload = useMemo(() => {
    const base = serializeWorkflow(nodes as any, edges)
    return { ...base, orderedSteps: orderedSteps(nodes as any, edges) }
  }, [nodes, edges])

  const run = async () => {
    setBusy(true)
    setLog(null)
    try {
      const resp = await simulateWorkflow(payload)
      setLog(resp)
    } finally {
      setBusy(false)
    }
  }

  const hasErrors = issues.some((i) => i.level === 'error')

  return (
    <div style={{ borderTop: '1px solid #e5e7eb', padding: 12, background: '#fafafa' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
        <div>
          <div style={{ fontWeight: 700 }}>Sandbox</div>
          <div style={{ fontSize: 12, color: '#6b7280' }}>Validate & simulate workflow execution.</div>
        </div>

        <button
          onClick={run}
          disabled={busy || hasErrors}
          style={{
            padding: '8px 12px',
            borderRadius: 10,
            border: '1px solid #111827',
            background: hasErrors ? '#e5e7eb' : '#111827',
            color: hasErrors ? '#6b7280' : 'white',
            cursor: hasErrors ? 'not-allowed' : 'pointer',
          }}
          type="button"
        >
          {busy ? 'Running…' : 'Run Simulation'}
        </button>
      </div>

      <div style={{ marginTop: 10 }}>
        {issues.length ? (
          <div style={{ display: 'grid', gap: 6 }}>
            {issues.map((i, idx) => (
              <div key={idx} style={{ fontSize: 13, color: i.level === 'error' ? '#b91c1c' : '#92400e' }}>
                • {i.message}
                {i.nodeId ? ` (node: ${i.nodeId})` : ''}
              </div>
            ))}
          </div>
        ) : (
          <div style={{ fontSize: 13, color: '#166534' }}>No validation issues.</div>
        )}
      </div>

      {log ? (
        <div
          style={{
            marginTop: 12,
            background: 'white',
            border: '1px solid #e5e7eb',
            borderRadius: 12,
            padding: 12,
          }}
        >
          <div style={{ fontWeight: 700 }}>Execution Log</div>
          <div style={{ fontSize: 12, color: '#6b7280' }}>
            Run ID: {log.runId} • {new Date(log.startedAt).toLocaleString()}
          </div>
          <div style={{ marginTop: 10, display: 'grid', gap: 8 }}>
            {log.steps.map((s: any, idx: number) => (
              <div key={idx} style={{ fontSize: 13 }}>
                <b>{idx + 1}.</b> [{s.status}] {s.message}{' '}
                <span style={{ color: '#6b7280' }}>({s.nodeType} / {s.nodeId})</span>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <details style={{ marginTop: 10 }}>
        <summary style={{ cursor: 'pointer', fontSize: 13 }}>View serialized workflow JSON</summary>
        <pre
          style={{
            fontSize: 12,
            overflow: 'auto',
            maxHeight: 240,
            background: '#0b1020',
            color: '#d1d5db',
            padding: 12,
            borderRadius: 12,
          }}
        >
          {JSON.stringify(payload, null, 2)}
        </pre>
      </details>
    </div>
  )
}
