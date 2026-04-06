import { RouteGuard } from '@/components/RouteGuard'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { InsightsContent } from '@/components/dashboard/InsightsContent'

export default function UserInsightsPage() {
  return (
    <RouteGuard requiredRole="user">
      <DashboardLayout>
        <InsightsContent />
      </DashboardLayout>
    </RouteGuard>
  )
}
