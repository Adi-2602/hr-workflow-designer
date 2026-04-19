import type { Edge, Node } from 'reactflow'
import type { ValidationIssue, WorkflowNodeData } from './types'
import { buildAdjacency, detectCycle } from './graph'

export function validateWorkflow(nodes: Node<WorkflowNodeData>[], edges: Edge[]): ValidationIssue[] {
  const issues: ValidationIssue[] = []

  const startNodes = nodes.filter((n) => n.type === 'start')
  const endNodes = nodes.filter((n) => n.type === 'end')

  if (startNodes.length !== 1) {
    issues.push({ level: 'error', message: 'Workflow must have exactly 1 Start node.' })
  }
  if (endNodes.length < 1) {
    issues.push({ level: 'warning', message: 'Workflow should have at least 1 End node.' })
  }

  const { out, incoming } = buildAdjacency(edges)

  for (const n of nodes) {
    const inCount = (incoming.get(n.id) ?? []).length
    const outCount = (out.get(n.id) ?? []).length

    if (n.type === 'start' && inCount > 0) {
      issues.push({ level: 'error', nodeId: n.id, message: 'Start node cannot have incoming connections.' })
    }
    if (n.type === 'end' && outCount > 0) {
      issues.push({ level: 'error', nodeId: n.id, message: 'End node cannot have outgoing connections.' })
    }
    if (n.type !== 'end' && outCount === 0) {
      issues.push({ level: 'warning', nodeId: n.id, message: 'Node has no outgoing connection.' })
    }
    if (n.type !== 'start' && inCount === 0) {
      issues.push({ level: 'warning', nodeId: n.id, message: 'Node has no incoming connection.' })
    }

    // Minimal required fields
    if (n.data?.type === 'task' && !n.data.title?.trim()) {
      issues.push({ level: 'error', nodeId: n.id, message: 'Task title is required.' })
    }
  }

  const nodeIds = nodes.map((n) => n.id)
  if (detectCycle(nodeIds, edges)) {
    issues.push({ level: 'error', message: 'Workflow has a cycle. Cycles are not allowed in this prototype.' })
  }

  return issues
}
