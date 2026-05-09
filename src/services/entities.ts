import type { ListQuery } from './api'
import { getById, getList } from './api'
import type { EntityRecord } from '../types/api'

export function listEntity<T extends EntityRecord>(path: string, query: ListQuery) {
  return getList<T>(path, query)
}

export function getEntity<T extends EntityRecord>(path: string, id: string | number) {
  return getById<T>(path, id)
}
