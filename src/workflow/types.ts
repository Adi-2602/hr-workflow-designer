export type NodeType = 'start' | 'task' | 'approval' | 'automated' | 'end'

export type KVPair = { key: string; value: string }

export type StartData = {
  type: 'start'
  title: string
  metadata?: KVPair[]
}

export type TaskData = {
  type: 'task'
  title: string
  description?: string
  assignee?: string
  dueDate?: string
  customFields?: KVPair[]
}

export type ApprovalData = {
  type: 'approval'
  title: string
  approverRole: 'Manager' | 'HRBP' | 'Director' | string
  autoApproveThreshold?: number
}

export type AutomationAction = {
  id: string
  label: string
  params: string[]
}

export type AutomatedData = {
  type: 'automated'
  title: string
  actionId?: string
  actionParams?: Record<string, string>
}

export type EndData = {
  type: 'end'
  endMessage?: string
  summaryFlag?: boolean
}

export type WorkflowNodeData = StartData | TaskData | ApprovalData | AutomatedData | EndData

export type SimulationStep = {
  nodeId: string
  nodeType: NodeType
  title?: string
  status: 'ok' | 'skipped' | 'error'
  message: string
}

export type SimulationResponse = {
  runId: string
  startedAt: string
  steps: SimulationStep[]
}

export type ValidationIssue = {
  level: 'error' | 'warning'
  nodeId?: string
  message: string
}
