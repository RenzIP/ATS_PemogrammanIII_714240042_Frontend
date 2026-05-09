import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Alert } from '../components/atoms/Alert'
import { Spinner } from '../components/atoms/Spinner'
import { DetailPanel } from '../components/organisms/DetailPanel'
import { getEntityConfig } from '../config/entities'
import { useEntityDetail } from '../hooks/useEntityDetail'
import type { EntityRecord } from '../types/api'
import type { EntityConfig } from '../config/entities'

export function EntityDetailPage() {
  const { entityKey, id } = useParams()
  const config = getEntityConfig(entityKey)

  if (!config) return <Navigate to="/not-found" replace />

  return <EntityDetailContent config={config} id={id} />
}

function EntityDetailContent({ config, id }: { config: EntityConfig<EntityRecord>; id?: string }) {
  const detail = useEntityDetail<EntityRecord>(config.path, id)

  return (
    <div className="page-stack">
      <Link to={config.route} className="back-link">
        <ArrowLeft size={17} />
        Kembali ke {config.label}
      </Link>

      {detail.error ? <Alert message={detail.error} /> : null}

      {detail.loading ? (
        <div className="empty-state">
          <Spinner />
          <span>Memuat detail data</span>
        </div>
      ) : detail.data ? (
        <DetailPanel config={config} record={detail.data} />
      ) : null}
    </div>
  )
}
