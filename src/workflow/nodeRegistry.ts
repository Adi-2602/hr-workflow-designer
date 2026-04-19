import type { NodeType, WorkflowNodeData } from './types'
import StartNode from '../ui/nodes/StartNode'
import TaskNode from '../ui/nodes/TaskNode'
import ApprovalNode from '../ui/nodes/ApprovalNode'
import AutomatedNode from '../ui/nodes/AutomatedNode'
import EndNode from '../ui/nodes/EndNode'

export const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode,
}

export const defaultDataByType: Record<NodeType, WorkflowNodeData> = {
  start: { type: 'start', title: 'Start', metadata: [] },
  task: { type: 'task', title: 'Task', description: '', assignee: '', dueDate: '', customFields: [] },
  approval: { type: 'approval', title: 'Approval', approverRole: 'Manager', autoApproveThreshold: 0 },
  automated: { type: 'automated', title: 'Automation', actionId: undefined, actionParams: {} },
  end: { type: 'end', endMessage: 'Done', summaryFlag: true },
}
