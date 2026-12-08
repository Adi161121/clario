import { ArrowUpRight } from 'lucide-react'
import { TransactionsTable } from '../components/TransactionsTable'

interface TransactionsProps {
  searchQuery: string
}

export function Transactions({ searchQuery }: TransactionsProps) {
  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div><div className="eyebrow">ORDERS & PAYMENTS</div><h1>Transactions</h1><p>Track and manage all payments from your customers.</p></div>
        <button className="button button--primary" onClick={() => window.alert('New transaction flow coming soon.')}>
          <ArrowUpRight size={16} /> New transaction
        </button>
      </div>
      <section className="transaction-summary">
        <div><span>Total volume</span><strong>$48,294.00</strong><small>12.8% vs. last month</small></div>
        <div><span>Successful payments</span><strong>1,186</strong><small>92.4% of all transactions</small></div>
        <div><span>Pending</span><strong>24</strong><small>Awaiting confirmation</small></div>
        <div><span>Refunded</span><strong>$1,249.00</strong><small>Across 12 transactions</small></div>
      </section>
      <TransactionsTable searchQuery={searchQuery} />
    </div>
  )
}