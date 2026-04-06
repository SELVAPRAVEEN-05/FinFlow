import { RouteGuard } from '@/components/RouteGuard'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { InsightsContent } from '@/components/dashboard/InsightsContent'

export default function AdminInsightsPage() {
  return (
    <RouteGuard requiredRole="admin">
      <DashboardLayout>
        <InsightsContent />
      </DashboardLayout>
    </RouteGuard>
  )
}
