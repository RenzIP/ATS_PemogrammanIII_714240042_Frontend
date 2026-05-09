import { ArrowRight, Banknote, CheckCircle2, Clock3, TableProperties, WalletCards } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Alert } from '../components/atoms/Alert'
import { Badge } from '../components/atoms/Badge'
import { Spinner } from '../components/atoms/Spinner'
import { EntityTable } from '../components/organisms/EntityTable'
import {
  entityConfigs,
  freelancerConfig,
  klienConfig,
  pembayaranConfig,
  proyekConfig,
  type EntityConfig,
} from '../config/entities'
import { useEntityList } from '../hooks/useEntityList'
import type { EntityRecord, Pembayaran, Proyek } from '../types/api'
import { formatCurrency } from '../utils/formatters'

function SummaryTile({ config }: { config: EntityConfig<EntityRecord> }) {
  const { data, loading, error } = useEntityList(config.path, { page: 1, limit: 1 })

  return (
    <Link to={config.route} className="summary-tile">
      <span className="summary-icon">{config.icon}</span>
      <span>
        <small>{config.label}</small>
        <strong>{loading ? '...' : error ? '-' : data?.meta.total ?? 0}</strong>
      </span>
      <ArrowRight size={17} />
    </Link>
  )
}

export function DashboardPage() {
  const freelancerList = useEntityList(freelancerConfig.path, { page: 1, limit: 1 })
  const clientList = useEntityList(klienConfig.path, { page: 1, limit: 1 })
  const projectList = useEntityList<Proyek>(proyekConfig.path, { page: 1, limit: 8, sort: '-created_at' })
  const paymentList = useEntityList<Pembayaran>(pembayaranConfig.path, { page: 1, limit: 50, sort: '-created_at' })

  const projects = projectList.data?.data ?? []
  const payments = paymentList.data?.data ?? []
  const activeProjects = projects.filter((project) => project.status === 'ongoing').length
  const completedProjects = projects.filter((project) => project.status === 'completed').length
  const pendingPayments = payments.filter((payment) => payment.status === 'pending').length
  const completedPaymentValue = payments
    .filter((payment) => payment.status === 'completed')
    .reduce((total, payment) => total + payment.jumlah, 0)

  return (
    <div className="page-stack">
      <section className="dashboard-hero">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h2>Ringkasan operasional proyek freelance</h2>
          <p className="muted-text">Data dashboard diambil dari endpoint GET backend dan ditampilkan langsung melalui Axios.</p>
        </div>
        <div className="hero-stat">
          <TableProperties size={22} />
          <span>{projectList.loading ? '...' : projectList.data?.meta.total ?? 0}</span>
          <small>Total proyek</small>
        </div>
      </section>

      <section className="summary-grid">
        {entityConfigs.map((config) => (
          <SummaryTile key={config.key} config={config as EntityConfig<EntityRecord>} />
        ))}
      </section>

      <section className="ops-grid">
        <div className="panel metric-panel">
          <div className="metric-heading">
            <span className="metric-icon metric-blue">
              <Clock3 size={18} />
            </span>
            <div>
              <p className="eyebrow">Status Proyek</p>
              <h2>Pipeline Aktif</h2>
            </div>
          </div>
          <div className="metric-list">
            <div>
              <span>Proyek ongoing</span>
              <strong>{projectList.loading ? '...' : activeProjects}</strong>
            </div>
            <div>
              <span>Proyek selesai</span>
              <strong>{projectList.loading ? '...' : completedProjects}</strong>
            </div>
            <div>
              <span>Freelancer tersedia</span>
              <strong>{freelancerList.loading ? '...' : freelancerList.data?.meta.total ?? 0}</strong>
            </div>
          </div>
        </div>

        <div className="panel metric-panel">
          <div className="metric-heading">
            <span className="metric-icon metric-amber">
              <WalletCards size={18} />
            </span>
            <div>
              <p className="eyebrow">Pembayaran</p>
              <h2>Arus Pembayaran</h2>
            </div>
          </div>
          <div className="metric-list">
            <div>
              <span>Nominal selesai</span>
              <strong>{paymentList.loading ? '...' : formatCurrency(completedPaymentValue)}</strong>
            </div>
            <div>
              <span>Pembayaran pending</span>
              <strong>{paymentList.loading ? '...' : pendingPayments}</strong>
            </div>
            <div>
              <span>Total klien</span>
              <strong>{clientList.loading ? '...' : clientList.data?.meta.total ?? 0}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="panel table-panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">GET All Data</p>
            <h2>Proyek Terbaru</h2>
          </div>
          <Link to="/proyek" className="text-link">
            Lihat semua
            <ArrowRight size={16} />
          </Link>
        </div>

        {projectList.error ? (
          <Alert message={projectList.error} />
        ) : projectList.loading ? (
          <div className="empty-state">
            <Spinner />
            <span>Memuat proyek</span>
          </div>
        ) : (
          <EntityTable config={proyekConfig} records={projects} loading={false} error={null} />
        )}
      </section>

      <section className="quick-grid">
        <Link to="/proyek?status=ongoing" className="quick-card">
          <CheckCircle2 size={19} />
          <span>Review proyek aktif</span>
          <Badge tone="blue">{activeProjects}</Badge>
        </Link>
        <Link to="/pembayaran?status=pending" className="quick-card">
          <Banknote size={19} />
          <span>Cek pembayaran pending</span>
          <Badge tone="amber">{pendingPayments}</Badge>
        </Link>
      </section>
    </div>
  )
}
