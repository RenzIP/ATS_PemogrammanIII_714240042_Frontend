import LinearProgress from '@mui/material/LinearProgress'
import { BarChart3, CircleDollarSign, FolderKanban, Users } from 'lucide-react'
import { Alert } from '../components/atoms/Alert'
import { Badge } from '../components/atoms/Badge'
import { Spinner } from '../components/atoms/Spinner'
import { freelancerConfig, pembayaranConfig, proyekConfig } from '../config/entities'
import { useEntityList } from '../hooks/useEntityList'
import type { Freelancer, Pembayaran, Proyek } from '../types/api'
import { formatCurrency } from '../utils/formatters'

function percentage(value: number, total: number) {
  if (total === 0) return 0
  return Math.round((value / total) * 100)
}

export function ReportsPage() {
  const freelancers = useEntityList<Freelancer>(freelancerConfig.path, { page: 1, limit: 100 })
  const projects = useEntityList<Proyek>(proyekConfig.path, { page: 1, limit: 100 })
  const payments = useEntityList<Pembayaran>(pembayaranConfig.path, { page: 1, limit: 100 })

  const loading = freelancers.loading || projects.loading || payments.loading
  const error = freelancers.error || projects.error || payments.error
  const projectRows = projects.data?.data ?? []
  const paymentRows = payments.data?.data ?? []
  const completedProjects = projectRows.filter((project) => project.status === 'completed').length
  const ongoingProjects = projectRows.filter((project) => project.status === 'ongoing').length
  const completedPayments = paymentRows.filter((payment) => payment.status === 'completed')
  const pendingPayments = paymentRows.filter((payment) => payment.status === 'pending').length
  const totalPaid = completedPayments.reduce((sum, payment) => sum + payment.jumlah, 0)
  const totalProjectBudget = projectRows.reduce((sum, project) => sum + project.budget, 0)
  const completionRate = percentage(completedProjects, projectRows.length)
  const paymentRate = percentage(completedPayments.length, paymentRows.length)

  return (
    <div className="page-stack">
      <section className="dashboard-hero">
        <div>
          <p className="eyebrow">Halaman Tambahan</p>
          <h2>Laporan operasional freelance</h2>
          <p className="muted-text">Ringkasan ini memakai endpoint GET yang sama untuk membantu pembacaan data proyek.</p>
        </div>
        <div className="hero-stat">
          <BarChart3 size={22} />
          <span>{loading ? '...' : completionRate}%</span>
          <small>Proyek selesai</small>
        </div>
      </section>

      {error ? <Alert message={error} /> : null}

      {loading ? (
        <div className="empty-state">
          <Spinner />
          <span>Memuat laporan</span>
        </div>
      ) : (
        <>
          <section className="ops-grid">
            <div className="panel metric-panel">
              <div className="metric-heading">
                <span className="metric-icon metric-blue">
                  <FolderKanban size={18} />
                </span>
                <div>
                  <p className="eyebrow">Proyek</p>
                  <h2>Kinerja Proyek</h2>
                </div>
              </div>
              <div className="report-progress">
                <div>
                  <span>Completion rate</span>
                  <Badge tone="green">{completionRate}%</Badge>
                </div>
                <LinearProgress variant="determinate" value={completionRate} />
              </div>
              <div className="metric-list">
                <div>
                  <span>Total budget proyek</span>
                  <strong>{formatCurrency(totalProjectBudget)}</strong>
                </div>
                <div>
                  <span>Proyek ongoing</span>
                  <strong>{ongoingProjects}</strong>
                </div>
                <div>
                  <span>Proyek completed</span>
                  <strong>{completedProjects}</strong>
                </div>
              </div>
            </div>

            <div className="panel metric-panel">
              <div className="metric-heading">
                <span className="metric-icon metric-amber">
                  <CircleDollarSign size={18} />
                </span>
                <div>
                  <p className="eyebrow">Pembayaran</p>
                  <h2>Status Pembayaran</h2>
                </div>
              </div>
              <div className="report-progress">
                <div>
                  <span>Paid rate</span>
                  <Badge tone="blue">{paymentRate}%</Badge>
                </div>
                <LinearProgress variant="determinate" value={paymentRate} color="secondary" />
              </div>
              <div className="metric-list">
                <div>
                  <span>Total pembayaran selesai</span>
                  <strong>{formatCurrency(totalPaid)}</strong>
                </div>
                <div>
                  <span>Pembayaran pending</span>
                  <strong>{pendingPayments}</strong>
                </div>
                <div>
                  <span>Total freelancer</span>
                  <strong>{freelancers.data?.meta.total ?? 0}</strong>
                </div>
              </div>
            </div>
          </section>

          <section className="panel report-note">
            <Users size={20} />
            <div>
              <p className="eyebrow">Indikator Tambahan</p>
              <h2>Search, filter, dan detail data sudah aktif</h2>
              <p className="muted-text">
                Halaman list menyediakan pencarian, filter status untuk proyek/pembayaran, pagination, dan klik baris untuk GET By ID.
              </p>
            </div>
          </section>
        </>
      )}
    </div>
  )
}
