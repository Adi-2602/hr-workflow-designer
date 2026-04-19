import { apiPost } from './client'
import type { SimulationResponse } from '../workflow/types'

export const simulateWorkflow = (payload: unknown) => apiPost<SimulationResponse>('/simulate', payload)
