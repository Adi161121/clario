export type TransactionStatus = 'Completed' | 'Pending' | 'Refunded'

export interface Transaction {
  id: string
  customer: string
  email: string
  product: string
  date: string
  amount: number
  status: TransactionStatus
}

export interface ChartDataPoint {
  label: string
  revenue: number
  sales: number
}

export type PageName = 'Dashboard' | 'Analytics' | 'Transactions'

export interface DashboardMetricSummary {
  value: number
  change: number
}

export interface DashboardSummary {
  chartData: ChartDataPoint[]
  comparison: string
  stats: {
    revenue: Pick<DashboardMetricSummary, 'change'>
    orders: DashboardMetricSummary
    users: DashboardMetricSummary
    growth: DashboardMetricSummary
  }
  sales: Pick<DashboardMetricSummary, 'change'>
}
