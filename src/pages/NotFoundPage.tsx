import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export function NotFoundPage() {
  return (
    <section className="panel not-found">
      <p className="eyebrow">404</p>
      <h2>Halaman tidak ditemukan</h2>
      <Link to="/" className="text-link">
        <ArrowLeft size={16} />
        Kembali ke dashboard
      </Link>
    </section>
  )
}
