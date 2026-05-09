import { Eye } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Alert } from '../atoms/Alert'
import { Spinner } from '../atoms/Spinner'
import type { EntityConfig } from '../../config/entities'
import type { EntityRecord } from '../../types/api'

interface EntityTableProps<T extends EntityRecord> {
  config: EntityConfig<T>
  records: T[]
  loading: boolean
  error: string | null
}

export function EntityTable<T extends EntityRecord>({ config, records, loading, error }: EntityTableProps<T>) {
  const navigate = useNavigate()

  if (error) return <Alert message={error} />

  if (loading) {
    return (
      <div className="empty-state">
        <Spinner />
        <span>Memuat data {config.label.toLowerCase()}</span>
      </div>
    )
  }

  if (records.length === 0) {
    return <div className="empty-state">Data tidak ditemukan.</div>
  }

  const openDetail = (id: number) => navigate(`${config.route}/${id}`)

  return (
    <div className="table-shell">
      <table className="data-table">
        <thead>
          <tr>
            {config.columns.map((column) => (
              <th key={column.key}>{column.header}</th>
            ))}
            <th aria-label="Aksi" />
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr
              key={record.id}
              tabIndex={0}
              onClick={() => openDetail(record.id)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') openDetail(record.id)
              }}
            >
              {config.columns.map((column) => (
                <td key={column.key}>{column.render(record)}</td>
              ))}
              <td className="table-action">
                <span className="icon-action" title="Lihat detail">
                  <Eye size={16} />
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mobile-list">
        {records.map((record) => (
          <button key={record.id} className="mobile-row" onClick={() => openDetail(record.id)}>
            {config.columns.slice(0, 6).map((column, index) => (
              <span key={column.key} className={index === 1 ? 'mobile-row-title' : ''}>
                <small>{column.header}</small>
                {column.render(record)}
              </span>
            ))}
          </button>
        ))}
      </div>
    </div>
  )
}
