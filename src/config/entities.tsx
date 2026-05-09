import type { ReactNode } from 'react'
import { BriefcaseBusiness, CreditCard, FolderKanban, Users } from 'lucide-react'
import { Badge } from '../components/atoms/Badge'
import type { EntityRecord, Freelancer, Klien, Pembayaran, Proyek } from '../types/api'
import { formatCurrency, formatDate, formatText } from '../utils/formatters'

export interface ColumnConfig<T extends EntityRecord> {
  key: string
  header: string
  render: (record: T) => ReactNode
}

export interface DetailField<T extends EntityRecord> {
  label: string
  render: (record: T) => ReactNode
}

export interface FilterOption {
  key: 'status'
  label: string
  options: Array<{ label: string; value: string }>
}

export interface EntityConfig<T extends EntityRecord> {
  key: string
  label: string
  path: string
  route: string
  icon: ReactNode
  searchPlaceholder: string
  columns: ColumnConfig<T>[]
  detailFields: DetailField<T>[]
  filter?: FilterOption
}

function statusTone(status: string) {
  const tones: Record<string, 'neutral' | 'blue' | 'green' | 'red' | 'amber' | 'purple'> = {
    draft: 'neutral',
    ongoing: 'blue',
    completed: 'green',
    cancelled: 'red',
    pending: 'amber',
    failed: 'red',
    refunded: 'purple',
  }
  return tones[status] ?? 'neutral'
}

function Status({ value }: { value: string }) {
  return <Badge tone={statusTone(value)}>{value}</Badge>
}

export const freelancerConfig: EntityConfig<Freelancer> = {
  key: 'freelancers',
  label: 'Freelancers',
  path: '/api/freelancers',
  route: '/freelancers',
  icon: <Users size={18} />,
  searchPlaceholder: 'Cari nama, email, skill',
  columns: [
    { key: 'id', header: 'ID', render: (row) => row.id },
    { key: 'nama', header: 'Nama', render: (row) => row.nama },
    { key: 'email', header: 'Email', render: (row) => row.email },
    { key: 'telepon', header: 'Telepon', render: (row) => formatText(row.telepon) },
    { key: 'skill', header: 'Skill', render: (row) => formatText(row.skill) },
    { key: 'rate_per_hour', header: 'Rate / Jam', render: (row) => formatCurrency(row.rate_per_hour) },
    { key: 'created_at', header: 'Dibuat', render: (row) => formatDate(row.created_at) },
  ],
  detailFields: [
    { label: 'ID', render: (row) => row.id },
    { label: 'Nama', render: (row) => row.nama },
    { label: 'Email', render: (row) => row.email },
    { label: 'Telepon', render: (row) => formatText(row.telepon) },
    { label: 'Skill', render: (row) => formatText(row.skill) },
    { label: 'Rate Per Hour', render: (row) => formatCurrency(row.rate_per_hour) },
    { label: 'Created At', render: (row) => formatDate(row.created_at) },
    { label: 'Updated At', render: (row) => formatDate(row.updated_at) },
  ],
}

export const klienConfig: EntityConfig<Klien> = {
  key: 'klien',
  label: 'Klien',
  path: '/api/klien',
  route: '/klien',
  icon: <BriefcaseBusiness size={18} />,
  searchPlaceholder: 'Cari nama, email, alamat',
  columns: [
    { key: 'id', header: 'ID', render: (row) => row.id },
    { key: 'nama', header: 'Nama', render: (row) => row.nama },
    { key: 'email', header: 'Email', render: (row) => row.email },
    { key: 'telepon', header: 'Telepon', render: (row) => formatText(row.telepon) },
    { key: 'alamat', header: 'Alamat', render: (row) => formatText(row.alamat) },
    { key: 'created_at', header: 'Dibuat', render: (row) => formatDate(row.created_at) },
    { key: 'updated_at', header: 'Diubah', render: (row) => formatDate(row.updated_at) },
  ],
  detailFields: [
    { label: 'ID', render: (row) => row.id },
    { label: 'Nama', render: (row) => row.nama },
    { label: 'Email', render: (row) => row.email },
    { label: 'Telepon', render: (row) => formatText(row.telepon) },
    { label: 'Alamat', render: (row) => formatText(row.alamat) },
    { label: 'Created At', render: (row) => formatDate(row.created_at) },
    { label: 'Updated At', render: (row) => formatDate(row.updated_at) },
  ],
}

export const proyekConfig: EntityConfig<Proyek> = {
  key: 'proyek',
  label: 'Proyek',
  path: '/api/proyek',
  route: '/proyek',
  icon: <FolderKanban size={18} />,
  searchPlaceholder: 'Cari judul atau deskripsi',
  filter: {
    key: 'status',
    label: 'Status',
    options: [
      { label: 'Semua status', value: '' },
      { label: 'Draft', value: 'draft' },
      { label: 'Ongoing', value: 'ongoing' },
      { label: 'Completed', value: 'completed' },
      { label: 'Cancelled', value: 'cancelled' },
    ],
  },
  columns: [
    { key: 'id', header: 'ID', render: (row) => row.id },
    { key: 'judul', header: 'Judul', render: (row) => row.judul },
    { key: 'klien', header: 'Klien', render: (row) => formatText(row.klien?.nama ?? row.klien_id) },
    { key: 'freelancer', header: 'Freelancer', render: (row) => formatText(row.freelancer?.nama ?? row.freelancer_id) },
    { key: 'budget', header: 'Budget', render: (row) => formatCurrency(row.budget) },
    { key: 'status', header: 'Status', render: (row) => <Status value={row.status} /> },
    { key: 'created_at', header: 'Dibuat', render: (row) => formatDate(row.created_at) },
  ],
  detailFields: [
    { label: 'ID', render: (row) => row.id },
    { label: 'Judul', render: (row) => row.judul },
    { label: 'Deskripsi', render: (row) => formatText(row.deskripsi) },
    { label: 'Klien', render: (row) => formatText(row.klien?.nama ?? row.klien_id) },
    { label: 'Freelancer', render: (row) => formatText(row.freelancer?.nama ?? row.freelancer_id) },
    { label: 'Budget', render: (row) => formatCurrency(row.budget) },
    { label: 'Status', render: (row) => <Status value={row.status} /> },
    { label: 'Started At', render: (row) => formatDate(row.started_at) },
    { label: 'Ended At', render: (row) => formatDate(row.ended_at) },
  ],
}

export const pembayaranConfig: EntityConfig<Pembayaran> = {
  key: 'pembayaran',
  label: 'Pembayaran',
  path: '/api/pembayaran',
  route: '/pembayaran',
  icon: <CreditCard size={18} />,
  searchPlaceholder: '',
  filter: {
    key: 'status',
    label: 'Status',
    options: [
      { label: 'Semua status', value: '' },
      { label: 'Pending', value: 'pending' },
      { label: 'Completed', value: 'completed' },
      { label: 'Failed', value: 'failed' },
      { label: 'Refunded', value: 'refunded' },
    ],
  },
  columns: [
    { key: 'id', header: 'ID', render: (row) => row.id },
    { key: 'proyek', header: 'Proyek', render: (row) => formatText(row.proyek?.judul ?? row.proyek_id) },
    { key: 'freelancer', header: 'Freelancer', render: (row) => formatText(row.freelancer?.nama ?? row.freelancer_id) },
    { key: 'jumlah', header: 'Jumlah', render: (row) => formatCurrency(row.jumlah) },
    { key: 'status', header: 'Status', render: (row) => <Status value={row.status} /> },
    { key: 'paid_at', header: 'Paid At', render: (row) => formatDate(row.paid_at) },
    { key: 'created_at', header: 'Dibuat', render: (row) => formatDate(row.created_at) },
  ],
  detailFields: [
    { label: 'ID', render: (row) => row.id },
    { label: 'Proyek', render: (row) => formatText(row.proyek?.judul ?? row.proyek_id) },
    { label: 'Freelancer', render: (row) => formatText(row.freelancer?.nama ?? row.freelancer_id) },
    { label: 'Jumlah', render: (row) => formatCurrency(row.jumlah) },
    { label: 'Status', render: (row) => <Status value={row.status} /> },
    { label: 'Paid At', render: (row) => formatDate(row.paid_at) },
    { label: 'Created At', render: (row) => formatDate(row.created_at) },
    { label: 'Updated At', render: (row) => formatDate(row.updated_at) },
  ],
}

export const entityConfigs = [freelancerConfig, klienConfig, proyekConfig, pembayaranConfig] as const

export function getEntityConfig(key?: string): EntityConfig<EntityRecord> | undefined {
  return entityConfigs.find((entity) => entity.key === key) as EntityConfig<EntityRecord> | undefined
}
