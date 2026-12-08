import type { DashboardSummary, Transaction } from '../types/dashboard'

export const dateRanges = ['7 days', '30 days', '12 months'] as const
export type DateRange = (typeof dateRanges)[number]

export const revenueByRange: Record<DateRange, DashboardSummary> = {
  '7 days': {
    chartData: [
      { label: 'Mon', revenue: 6200, sales: 4200 },
      { label: 'Tue', revenue: 8400, sales: 5800 },
      { label: 'Wed', revenue: 7100, sales: 5100 },
      { label: 'Thu', revenue: 10800, sales: 7600 },
      { label: 'Fri', revenue: 9200, sales: 6800 },
      { label: 'Sat', revenue: 13200, sales: 9400 },
      { label: 'Sun', revenue: 11900, sales: 8600 },
    ],
    comparison: 'vs. previous period',
    stats: {
      revenue: { change: 12.8 },
      orders: { value: 296, change: 8.2 },
      users: { value: 1940, change: 4.6 },
      growth: { value: 4.6, change: 0.8 },
    },
    sales: { change: 8.4 },
  },
  '30 days': {
    chartData: [
      { label: 'Week 1', revenue: 24600, sales: 18200 },
      { label: 'Week 2', revenue: 31800, sales: 22400 },
      { label: 'Week 3', revenue: 28400, sales: 19800 },
      { label: 'Week 4', revenue: 39200, sales: 27800 },
    ],
    comparison: 'vs. previous period',
    stats: {
      revenue: { change: 12.8 },
      orders: { value: 1284, change: 8.2 },
      users: { value: 8549, change: 4.6 },
      growth: { value: 12.8, change: 2.4 },
    },
    sales: { change: 8.4 },
  },
  '12 months': {
    chartData: [
      { label: 'Jan', revenue: 24800, sales: 18200 },
      { label: 'Feb', revenue: 29200, sales: 21300 },
      { label: 'Mar', revenue: 26400, sales: 19100 },
      { label: 'Apr', revenue: 35800, sales: 25900 },
      { label: 'May', revenue: 32400, sales: 23700 },
      { label: 'Jun', revenue: 41200, sales: 30100 },
      { label: 'Jul', revenue: 38600, sales: 28400 },
      { label: 'Aug', revenue: 47800, sales: 35200 },
      { label: 'Sep', revenue: 43600, sales: 31800 },
      { label: 'Oct', revenue: 55200, sales: 40900 },
      { label: 'Nov', revenue: 49800, sales: 36600 },
      { label: 'Dec', revenue: 62400, sales: 46100 },
    ],
    comparison: 'vs. previous period',
    stats: {
      revenue: { change: 12.8 },
      orders: { value: 15408, change: 8.2 },
      users: { value: 102588, change: 4.6 },
      growth: { value: 18.4, change: 3.2 },
    },
    sales: { change: 8.4 },
  },
}

export const transactions: Transaction[] = [
  { id: 'TX-10482', customer: 'Olivia Rhye', email: 'olivia@olivia.com', product: 'Pro plan · Annual', date: 'Nov 10, 2024', amount: 249, status: 'Completed' },
  { id: 'TX-10481', customer: 'Phoenix Baker', email: 'phoenix@baker.com', product: 'Workspace · 5 seats', date: 'Nov 10, 2024', amount: 120, status: 'Pending' },
  { id: 'TX-10480', customer: 'Lana Steiner', email: 'lana@steiner.com', product: 'Pro plan · Monthly', date: 'Nov 09, 2024', amount: 29, status: 'Completed' },
  { id: 'TX-10479', customer: 'Demi Wilkinson', email: 'demi@wilkinson.com', product: 'Starter plan · Annual', date: 'Nov 09, 2024', amount: 99, status: 'Refunded' },
  { id: 'TX-10478', customer: 'Candice Wu', email: 'candice@wu.com', product: 'Pro plan · Annual', date: 'Nov 08, 2024', amount: 249, status: 'Completed' },
  { id: 'TX-10477', customer: 'Natali Craig', email: 'natali@craig.com', product: 'Workspace · 3 seats', date: 'Nov 08, 2024', amount: 72, status: 'Completed' },
  { id: 'TX-10476', customer: 'Drew Cano', email: 'drew@cano.com', product: 'Pro plan · Monthly', date: 'Nov 07, 2024', amount: 29, status: 'Pending' },
  { id: 'TX-10475', customer: 'Andi Lane', email: 'andi@lane.com', product: 'Starter plan · Annual', date: 'Nov 07, 2024', amount: 99, status: 'Completed' },
]
