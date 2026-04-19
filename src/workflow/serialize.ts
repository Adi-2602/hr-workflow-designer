import type { Edge, Node } from 'reactflow'
import type { WorkflowNodeData } from './types'
import { buildAdjacency } from './graph'

export function serializeWorkflow(nodes: Node<WorkflowNodeData>[], edges: Edge[]) {
  return {
    nodes: nodes.map((n) => ({ id: n.id, type: n.type, position: n.position, data: n.data })),
    edges: edges.map((e) => ({ id: e.id, source: e.source, target: e.target })),
  }
}

// Prototype ordering: traverse from Start following the first outgoing edge.
export function orderedSteps(nodes: Node<WorkflowNodeData>[], edges: Edge[]) {
  const start = nodes.find((n) => n.type === 'start')
  if (!start) return []

  const { out } = buildAdjacency(edges)
  const nodeMap = new Map(nodes.map((n) => [n.id, n]))

  const steps: Array<{ nodeId: string; nodeType: any; title?: string }> = []
  const visited = new Set<string>()

  let cur: string | undefined = start.id
  while (cur && !visited.has(cur)) {
    visited.add(cur)
    const node = nodeMap.get(cur)
    if (!node) break
    const title = (node.data as any)?.title
    steps.push({ nodeId: node.id, nodeType: node.type, title })

    // const nexts = out.get(cur) ?? []
    const nexts: string[] = out.get(cur) ?? []   
    cur = nexts[0]
  }

  return steps
}
