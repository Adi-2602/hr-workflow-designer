import React, { useCallback, useMemo, useRef } from 'react'
import ReactFlow, { Background, Controls, MiniMap, type Node, type ReactFlowInstance } from 'reactflow'
import 'reactflow/dist/style.css'
import { nanoid } from 'nanoid'

import { nodeTypes, defaultDataByType } from '../../workflow/nodeRegistry'
import type { NodeType, WorkflowNodeData } from '../../workflow/types'
import { useWorkflowStore } from '../../workflow/store'

const rfStyle: React.CSSProperties = { width: '100%', height: '100%' }

export default function WorkflowCanvas() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const rfInstanceRef = useRef<ReactFlowInstance | null>(null)

  const nodes = useWorkflowStore((s) => s.nodes)
  const edges = useWorkflowStore((s) => s.edges)
  const onNodesChange = useWorkflowStore((s) => s.onNodesChange)
  const onEdgesChange = useWorkflowStore((s) => s.onEdgesChange)
  const onConnect = useWorkflowStore((s) => s.onConnect)
  const addNode = useWorkflowStore((s) => s.addNode)
  const selectNode = useWorkflowStore((s) => s.selectNode)
  const deleteEdgeById = useWorkflowStore((s) => s.deleteEdgeById)
  const deleteById = useWorkflowStore((s) => s.deleteById)

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault()
      const type = event.dataTransfer.getData('application/reactflow') as NodeType
      if (!type) return

      const bounds = wrapperRef.current?.getBoundingClientRect()
      const position = rfInstanceRef.current?.project({
        x: event.clientX - (bounds?.left ?? 0),
        y: event.clientY - (bounds?.top ?? 0),
      })

      const newNode: Node<WorkflowNodeData> = {
        id: nanoid(),
        type,
        position: position ?? { x: 100, y: 100 },
        data: structuredClone(defaultDataByType[type]),
      }

      addNode(newNode)
    },
    [addNode],
  )

  const onSelectionChange = useCallback(
    (params: any) => {
      const node = params?.nodes?.[0]
      selectNode(node?.id ?? null)
    },
    [selectNode],
  )

  const onKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key !== 'Backspace' && e.key !== 'Delete') return
    const selectedNodeId = useWorkflowStore.getState().selectedNodeId
    if (selectedNodeId) deleteById(selectedNodeId)
  }, [deleteById])

  React.useEffect(() => {
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onKeyDown])

  const nodeTypesMemo = useMemo(() => nodeTypes, [])

  return (
    <div ref={wrapperRef} style={rfStyle}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypesMemo}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={(rf) => (rfInstanceRef.current = rf)}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onSelectionChange={onSelectionChange}
        onEdgeClick={(_, edge) => deleteEdgeById(edge.id)}
        fitView
      >
        <Background gap={18} size={1} />
        <Controls />
        <MiniMap pannable zoomable />
      </ReactFlow>
    </div>
  )
}
