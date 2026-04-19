import type { AutomationAction, SimulationResponse } from '../workflow/types'

const mockAutomations: AutomationAction[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
]

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms))
}

async function localMockGet<T>(url: string): Promise<T> {
  await sleep(250)
  if (url === '/automations') return mockAutomations as any
  throw new Error(`No local mock for GET ${url}`)
}

async function localMockPost<T>(url: string, body: any): Promise<T> {
  await sleep(350)
  if (url === '/simulate') {
    const steps = (body?.orderedSteps ?? []).map((s: any, idx: number) => ({
      nodeId: s.nodeId,
      nodeType: s.nodeType,
      title: s.title,
      status: 'ok' as const,
      message: `Step ${idx + 1}: executed ${s.nodeType}`,
    }))

    const resp: SimulationResponse = {
      runId: `run_${Math.random().toString(16).slice(2)}`,
      startedAt: new Date().toISOString(),
      steps:
        steps.length > 0
          ? steps
          : [
              {
                nodeId: 'n/a',
                nodeType: 'start',
                status: 'error',
                message: 'No executable steps provided.',
              },
            ],
    }
    return resp as any
  }
  throw new Error(`No local mock for POST ${url}`)
}

export async function apiGet<T>(url: string): Promise<T> {
  if (import.meta.env.DEV) {
    return localMockGet<T>(url)
  }
  const res = await fetch(url)
  if (!res.ok) throw new Error(`GET ${url} failed`)
  return res.json()
}

export async function apiPost<T>(url: string, body: unknown): Promise<T> {
  if (import.meta.env.DEV) {
    return localMockPost<T>(url, body)
  }
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`POST ${url} failed`)
  return res.json()
}
