export interface PaginationMeta {
  page: number
  limit: number
  total: number
}

export interface ApiList<T> {
  data: T[]
  meta: PaginationMeta
}

export interface ApiSingle<T> {
  data: T
  meta?: null
}

export interface ApiErrorEnvelope {
  error: {
    code: string
    message: string
    fields?: Record<string, string>
  }
}

export interface Freelancer {
  id: number
  nama: string
  email: string
  telepon?: string
  skill?: string
  rate_per_hour: number
  created_at: string
  updated_at: string
  proyek?: Proyek[]
  pembayaran?: Pembayaran[]
}

export interface Klien {
  id: number
  nama: string
  email: string
  telepon?: string
  alamat?: string
  created_at: string
  updated_at: string
  proyek?: Proyek[]
}

export type ProjectStatus = 'draft' | 'ongoing' | 'completed' | 'cancelled'
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded'

export interface Proyek {
  id: number
  judul: string
  deskripsi?: string
  klien_id: number
  freelancer_id?: number | null
  budget: number
  status: ProjectStatus
  started_at?: string | null
  ended_at?: string | null
  created_at: string
  updated_at: string
  klien?: Klien
  freelancer?: Freelancer | null
  pembayaran?: Pembayaran[]
}

export interface Pembayaran {
  id: number
  proyek_id: number
  freelancer_id: number
  jumlah: number
  status: PaymentStatus
  metadata?: unknown
  paid_at?: string | null
  created_at: string
  updated_at: string
  proyek?: Proyek
  freelancer?: Freelancer
}

export type EntityRecord = Freelancer | Klien | Proyek | Pembayaran
