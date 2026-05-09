import { useEffect, useState } from 'react'
import type { ApiList, EntityRecord } from '../types/api'
import type { ListQuery } from '../services/api'
import { getApiErrorMessage } from '../services/api'
import { listEntity } from '../services/entities'

export function useEntityList<T extends EntityRecord>(path: string, query: ListQuery) {
  const [data, setData] = useState<ApiList<T> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)

    listEntity<T>(path, query)
      .then((result) => {
        if (active) setData(result)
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
  }, [path, query.page, query.limit, query.search, query.sort, query.status, query.klien_id, query.freelancer_id, query.proyek_id])

  return { data, loading, error }
}
