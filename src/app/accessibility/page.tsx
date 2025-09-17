import { Suspense } from 'react'
import { AccessibilityTestPage } from '@/components/accessibility/accessibility-test-page'
import { LoadingSpinner } from '@/components/ui/loading-spinner'

export default function AccessibilityPage() {
  return (
    <Suspense fallback={<LoadingSpinner size="lg" />}>
      <AccessibilityTestPage />
    </Suspense>
  )
}
