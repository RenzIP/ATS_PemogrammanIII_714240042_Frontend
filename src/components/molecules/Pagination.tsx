import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '../atoms/Button'
import { Select } from '../atoms/Select'

interface PaginationProps {
  page: number
  limit: number
  total: number
  onPageChange: (page: number) => void
  onLimitChange: (limit: number) => void
}

export function Pagination({ page, limit, total, onPageChange, onLimitChange }: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const start = total === 0 ? 0 : (page - 1) * limit + 1
  const end = Math.min(page * limit, total)

  return (
    <div className="pagination">
      <span>
        {start}-{end} dari {total}
      </span>
      <Select
        aria-label="Rows per page"
        value={String(limit)}
        onChange={(event) => onLimitChange(Number(event.target.value))}
        options={[
          { label: '10', value: '10' },
          { label: '20', value: '20' },
          { label: '50', value: '50' },
        ]}
      />
      <Button variant="ghost" disabled={page <= 1} onClick={() => onPageChange(page - 1)} aria-label="Previous page">
        <ChevronLeft size={18} />
      </Button>
      <span>
        {page}/{totalPages}
      </span>
      <Button variant="ghost" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)} aria-label="Next page">
        <ChevronRight size={18} />
      </Button>
    </div>
  )
}
