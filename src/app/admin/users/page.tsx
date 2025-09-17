import { Suspense } from 'react'
import { UserManagement } from '@/components/admin/user-management'
import { LoadingSpinner } from '@/components/ui/loading-spinner'

export default function AdminUsersPage() {
  return (
    <Suspense fallback={<LoadingSpinner size="lg" />}>
      <UserManagement />
    </Suspense>
  )
}
