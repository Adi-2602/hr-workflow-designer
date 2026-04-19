import React from 'react'
import { Handle, Position } from 'reactflow'

export default function BaseNodeCard({
  title,
  subtitle,
  color,
  children,
  hasTarget = true,
  hasSource = true,
}: {
  title: string
  subtitle?: string
  color: string
  children?: React.ReactNode
  hasTarget?: boolean
  hasSource?: boolean
}) {
  return (
    <div
      style={{
        minWidth: 220,
        borderRadius: 12,
        border: '1px solid #e5e7eb',
        background: 'white',
        boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
      }}
    >
      {hasTarget && <Handle type="target" position={Position.Left} style={{ background: color }} />}
      <div style={{ padding: 12 }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ width: 10, height: 10, borderRadius: 99, background: color }} />
          <div style={{ fontWeight: 700 }}>{title}</div>
        </div>
        {subtitle ? <div style={{ marginTop: 6, fontSize: 12, color: '#6b7280' }}>{subtitle}</div> : null}
        {children ? <div style={{ marginTop: 10 }}>{children}</div> : null}
      </div>
      {hasSource && <Handle type="source" position={Position.Right} style={{ background: color }} />}
    </div>
  )
}
