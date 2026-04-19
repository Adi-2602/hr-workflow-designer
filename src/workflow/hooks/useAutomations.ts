import { useEffect, useState } from 'react'
import { getAutomations } from '../../api/automations'
import type { AutomationAction } from '../types'

export function useAutomations() {
  const [automations, setAutomations] = useState<AutomationAction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<unknown>(null)

  useEffect(() => {
    let active = true
    setLoading(true)
    getAutomations()
      .then((data) => {
        if (active) setAutomations(data)
      })
      .catch((e) => {
        if (active) setError(e)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  return { automations, loading, error }
}
