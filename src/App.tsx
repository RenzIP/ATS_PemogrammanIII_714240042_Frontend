import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/layouts/AppLayout'
import { DashboardPage } from './pages/DashboardPage'
import { EntityDetailPage } from './pages/EntityDetailPage'
import { EntityListPage } from './pages/EntityListPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ReportsPage } from './pages/ReportsPage'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="laporan" element={<ReportsPage />} />
          <Route path="not-found" element={<NotFoundPage />} />
          <Route path=":entityKey" element={<EntityListPage />} />
          <Route path=":entityKey/:id" element={<EntityDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
