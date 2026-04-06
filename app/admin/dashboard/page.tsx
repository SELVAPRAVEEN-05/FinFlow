import { RouteGuard } from '@/components/RouteGuard'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { DashboardContent } from '@/components/dashboard/DashboardContent'

export default function AdminDashboardPage() {
  return (
    <RouteGuard requiredRole="admin">
      <DashboardLayout>
        <DashboardContent />
      </DashboardLayout>
    </RouteGuard>
  )
}
