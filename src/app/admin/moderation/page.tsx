import { Suspense } from 'react'
import { ModerationPanel } from '@/components/admin/moderation-panel'
import { LoadingSpinner } from '@/components/ui/loading-spinner'

export default function AdminModerationPage() {
  return (
    <Suspense fallback={<LoadingSpinner size="lg" />}>
      <ModerationPanel />
    </Suspense>
  )
}
