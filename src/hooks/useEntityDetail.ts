import { useEffect, useState } from 'react'
import type { EntityRecord } from '../types/api'
import { getApiErrorMessage } from '../services/api'
import { getEntity } from '../services/entities'

export function useEntityDetail<T extends EntityRecord>(path: string, id?: string) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    let active = true
    setLoading(true)
    setError(null)

    getEntity<T>(path, id)
      .then((result) => {
        if (active) setData(result.data)
      })
      .catch((err) => {
        if (active) setError(getApiErrorMessage(err))
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [id, path])

  return { data, loading, error }
}
