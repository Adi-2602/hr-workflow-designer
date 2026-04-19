import type { Edge } from 'reactflow'

export function buildAdjacency(edges: Edge[]) {
  const out = new Map<string, string[]>()
  const incoming = new Map<string, string[]>()

  for (const e of edges) {
    if (!out.has(e.source)) out.set(e.source, [])
    out.get(e.source)!.push(e.target)

    if (!incoming.has(e.target)) incoming.set(e.target, [])
    incoming.get(e.target)!.push(e.source)
  }

  return { out, incoming }
}

export function detectCycle(nodeIds: string[], edges: Edge[]) {
  const { out } = buildAdjacency(edges)
  const visited = new Set<string>()
  const stack = new Set<string>()

  const dfs = (n: string): boolean => {
    if (stack.has(n)) return true
    if (visited.has(n)) return false
    visited.add(n)
    stack.add(n)
    for (const nxt of out.get(n) ?? []) {
      if (dfs(nxt)) return true
    }
    stack.delete(n)
    return false
  }

  return nodeIds.some(dfs)
}
