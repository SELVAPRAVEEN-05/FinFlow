import { RouteGuard } from '@/components/RouteGuard'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { DashboardContent } from '@/components/dashboard/DashboardContent'

export default function UserDashboardPage() {
  return (
    <RouteGuard requiredRole="user">
      <DashboardLayout>
        <DashboardContent />
      </DashboardLayout>
    </RouteGuard>
  )
}
