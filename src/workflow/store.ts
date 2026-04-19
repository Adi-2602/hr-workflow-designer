import { create } from 'zustand'
import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  type Connection,
  type Edge,
  type EdgeChange,
  type Node,
  type NodeChange,
} from 'reactflow'
import type { WorkflowNodeData } from './types'

type RFNode = Node<WorkflowNodeData>

type WorkflowState = {
  nodes: RFNode[]
  edges: Edge[]
  selectedNodeId: string | null

  onNodesChange: (changes: NodeChange[]) => void
  onEdgesChange: (changes: EdgeChange[]) => void
  onConnect: (connection: Connection) => void

  selectNode: (id: string | null) => void
  updateNodeData: (id: string, patch: Partial<WorkflowNodeData>) => void
  addNode: (node: RFNode) => void

  deleteById: (id: string) => void
  deleteEdgeById: (edgeId: string) => void
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,

  onNodesChange: (changes) => {
    set({ nodes: applyNodeChanges(changes, get().nodes) })
  },

  onEdgesChange: (changes) => {
    set({ edges: applyEdgeChanges(changes, get().edges) })
  },

  onConnect: (connection) => {
    set({
      edges: addEdge({ ...connection, type: 'smoothstep' }, get().edges),
    })
  },

  selectNode: (id) => set({ selectedNodeId: id }),

  updateNodeData: (id, patch) => {
    const nodes = get().nodes.map((n) =>
      n.id === id ? ({ ...n, data: { ...(n.data as any), ...(patch as any) } } as RFNode) : n,
    )
    set({ nodes })
  },

  addNode: (node) => set({ nodes: [...get().nodes, node] }),

  deleteById: (id) => {
    const nodes = get().nodes.filter((n) => n.id !== id)
    const edges = get().edges.filter((e) => e.source !== id && e.target !== id)
    const selectedNodeId = get().selectedNodeId === id ? null : get().selectedNodeId
    set({ nodes, edges, selectedNodeId })
  },

  deleteEdgeById: (edgeId) => {
    set({ edges: get().edges.filter((e) => e.id !== edgeId) })
  },
}))
