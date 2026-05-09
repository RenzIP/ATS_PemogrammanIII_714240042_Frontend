import axios, { AxiosError } from 'axios'
import type { ApiErrorEnvelope, ApiList, ApiSingle } from '../types/api'

const baseURL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080'

export const apiClient = axios.create({
  baseURL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

export interface ListQuery {
  page?: number
  limit?: number
  search?: string
  sort?: string
  status?: string
  klien_id?: number
  freelancer_id?: number
  proyek_id?: number
}

export async function getList<T>(path: string, params: ListQuery): Promise<ApiList<T>> {
  const response = await apiClient.get<ApiList<T>>(path, { params })
  return response.data
}

export async function getById<T>(path: string, id: string | number): Promise<ApiSingle<T>> {
  const response = await apiClient.get<ApiSingle<T>>(`${path}/${id}`)
  return response.data
}

export function getApiErrorMessage(error: unknown): string {
  const axiosError = error as AxiosError<ApiErrorEnvelope>
  if (axiosError.response?.data?.error?.message) {
    return axiosError.response.data.error.message
  }
  if (axiosError.code === 'ERR_NETWORK') {
    return `API backend tidak dapat diakses di ${baseURL}`
  }
  return 'Terjadi kesalahan saat memuat data'
}

export { baseURL }
