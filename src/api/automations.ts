import { apiGet } from './client'
import type { AutomationAction } from '../workflow/types'

export const getAutomations = () => apiGet<AutomationAction[]>('/automations')
