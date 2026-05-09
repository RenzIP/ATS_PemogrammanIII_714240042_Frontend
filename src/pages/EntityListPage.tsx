import { useEffect, useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowRight, Database, Filter } from 'lucide-react'
import { Select } from '../components/atoms/Select'
import { SearchBar } from '../components/molecules/SearchBar'
import { Pagination } from '../components/molecules/Pagination'
import { EntityTable } from '../components/organisms/EntityTable'
import { getEntityConfig } from '../config/entities'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { useEntityList } from '../hooks/useEntityList'
import type { EntityRecord } from '../types/api'
import type { EntityConfig } from '../config/entities'

export function EntityListPage() {
  const { entityKey } = useParams()
  const config = getEntityConfig(entityKey)

  if (!config) return <Navigate to="/not-found" replace />

  return <EntityListContent config={config} entityKey={entityKey} />
}

function EntityListContent({ config, entityKey }: { config: EntityConfig<EntityRecord>; entityKey?: string }) {
  const [searchParams] = useSearchParams()
  const statusParam = searchParams.get('status') ?? ''
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState(statusParam)
  const debouncedSearch = useDebouncedValue(search, 350)

  useEffect(() => {
    setPage(1)
    setSearch('')
    setStatus(statusParam)
  }, [entityKey, statusParam])

  useEffect(() => {
    setPage(1)
  }, [debouncedSearch, status, limit])

  const list = useEntityList<EntityRecord>(config.path, {
    page,
    limit,
    search: debouncedSearch || undefined,
    status: status || undefined,
    sort: '-created_at',
  })

  return (
    <div className="page-stack">
      <section className="panel table-panel">
        <div className="section-heading">
          <div className="section-title-group">
            <div className="section-icon">{config.icon}</div>
            <div>
              <p className="eyebrow">GET All Data</p>
              <h2>{config.label}</h2>
            </div>
          </div>
          <Link to={`${config.route}/1`} className="text-link">
            Cek ID #1
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="list-summary">
          <span>
            <Database size={16} />
            {list.loading ? 'Memuat total data' : `${list.data?.meta.total ?? 0} data tersedia`}
          </span>
          <span>Endpoint: {config.path}</span>
        </div>

        <div className="toolbar">
          {config.searchPlaceholder ? (
            <SearchBar value={search} onChange={setSearch} placeholder={config.searchPlaceholder} />
          ) : (
            <div className="toolbar-spacer" />
          )}
          {config.filter ? (
            <label className="filter-control">
              <Filter size={17} />
              <Select value={status} onChange={(event) => setStatus(event.target.value)} options={config.filter.options} />
            </label>
          ) : null}
        </div>

        <EntityTable config={config} records={list.data?.data ?? []} loading={list.loading} error={list.error} />

        {list.data ? (
          <Pagination
            page={page}
            limit={limit}
            total={list.data.meta.total}
            onPageChange={setPage}
            onLimitChange={(nextLimit) => setLimit(nextLimit)}
          />
        ) : null}
      </section>
    </div>
  )
}
