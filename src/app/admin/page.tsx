import { Suspense } from 'react'
import { AdminDashboard } from '@/components/admin/admin-dashboard'
import { LoadingSpinner } from '@/components/ui/loading-spinner'

export default function AdminPage() {
  return (
    <Suspense fallback={<LoadingSpinner size="lg" />}>
      <AdminDashboard />
    </Suspense>
  )
}
