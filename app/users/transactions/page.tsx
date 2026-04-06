import { RouteGuard } from '@/components/RouteGuard'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { TransactionsContent } from '@/components/transactions/TransactionsContent'

export default function UserTransactionsPage() {
  return (
    <RouteGuard requiredRole="user">
      <DashboardLayout>
        <TransactionsContent />
      </DashboardLayout>
    </RouteGuard>
  )
}
