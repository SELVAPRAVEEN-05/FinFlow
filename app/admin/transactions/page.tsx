import { RouteGuard } from '@/components/RouteGuard'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { TransactionsContent } from '@/components/transactions/TransactionsContent'

export default function AdminTransactionsPage() {
  return (
    <RouteGuard requiredRole="admin">
      <DashboardLayout>
        <TransactionsContent />
      </DashboardLayout>
    </RouteGuard>
  )
}
