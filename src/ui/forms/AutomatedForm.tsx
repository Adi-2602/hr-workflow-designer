import React, { useEffect, useMemo } from 'react'
import type { AutomatedData } from '../../workflow/types'
import { useWorkflowStore } from '../../workflow/store'
import { useAutomations } from '../../workflow/hooks/useAutomations'

export default function AutomatedForm({ nodeId, data }: { nodeId: string; data: AutomatedData }) {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData)
  const { automations, loading, error } = useAutomations()

  const selectedAction = useMemo(
    () => automations.find((a) => a.id === data.actionId),
    [automations, data.actionId],
  )

  // Ensure params object matches selected action definition
  useEffect(() => {
    if (!selectedAction) return
    const nextParams: Record<string, string> = { ...(data.actionParams ?? {}) }
    selectedAction.params.forEach((p) => {
      if (nextParams[p] === undefined) nextParams[p] = ''
    })
    Object.keys(nextParams).forEach((k) => {
      if (!selectedAction.params.includes(k)) delete nextParams[k]
    })
    updateNodeData(nodeId, { actionParams: nextParams } as any)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.actionId])

  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <label style={{ fontSize: 12, color: '#6b7280' }}>Title</label>
      <input
        value={data.title}
        onChange={(e) => updateNodeData(nodeId, { title: e.target.value } as any)}
        style={{ padding: 10, border: '1px solid #e5e7eb', borderRadius: 10 }}
      />

      <label style={{ fontSize: 12, color: '#6b7280' }}>Action</label>
      {loading ? (
        <div style={{ fontSize: 13 }}>Loading actions…</div>
      ) : error ? (
        <div style={{ fontSize: 13, color: '#ef4444' }}>Failed to load automations</div>
      ) : (
        <select
          value={data.actionId ?? ''}
          onChange={(e) => updateNodeData(nodeId, { actionId: e.target.value } as any)}
          style={{ padding: 10, border: '1px solid #e5e7eb', borderRadius: 10 }}
        >
          <option value="" disabled>
            Select an action
          </option>
          {automations.map((a) => (
            <option key={a.id} value={a.id}>
              {a.label}
            </option>
          ))}
        </select>
      )}

      {selectedAction ? (
        <div style={{ marginTop: 6 }}>
          <div style={{ fontWeight: 600, marginBottom: 8 }}>Action parameters</div>
          <div style={{ display: 'grid', gap: 10 }}>
            {selectedAction.params.map((param) => (
              <div key={param}>
                <label style={{ fontSize: 12, color: '#6b7280' }}>{param}</label>
                <input
                  value={data.actionParams?.[param] ?? ''}
                  onChange={(e) => {
                    updateNodeData(nodeId, {
                      actionParams: { ...(data.actionParams ?? {}), [param]: e.target.value },
                    } as any)
                  }}
                  style={{ width: '100%', padding: 10, border: '1px solid #e5e7eb', borderRadius: 10 }}
                />
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}
