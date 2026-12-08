import { ArrowDownToLine, ArrowUpRight } from 'lucide-react'
import { transactions } from '../data/mockData'
import type { Transaction } from '../types/dashboard'

interface TransactionsTableProps {
  searchQuery: string
  limit?: number
  showViewAll?: boolean
  onViewAll?: () => void
}

function downloadTransactions(rows: Transaction[]) {
  const headers = ['ID', 'Customer', 'Email', 'Product', 'Date', 'Amount', 'Status']
  const csv = [
    headers.join(','),
    ...rows.map((row) =>
      [row.id, row.customer, row.email, row.product, row.date, row.amount, row.status]
        .map((value) => `"${String(value).replaceAll('"', '""')}"`)
        .join(','),
    ),
  ].join('\n')
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  link.download = 'clario-transactions.csv'
  link.click()
  URL.revokeObjectURL(link.href)
}

function initials(name: string) {
  return name.split(' ').map((part) => part[0]).join('')
}

export function TransactionsTable({ searchQuery, limit, showViewAll = false, onViewAll }: TransactionsTableProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase()
  const filteredTransactions = transactions.filter((transaction) =>
    [transaction.id, transaction.customer, transaction.email, transaction.product, transaction.status]
      .some((value) => value.toLowerCase().includes(normalizedQuery)),
  )
  const visibleTransactions = limit ? filteredTransactions.slice(0, limit) : filteredTransactions

  return (
    <section className="panel transactions-panel">
      <div className="panel-heading table-heading">
        <div><h2>Recent transactions</h2><p>A snapshot of your latest activity</p></div>
        <button className="button button--secondary export-button" onClick={() => downloadTransactions(visibleTransactions)}>
          <ArrowDownToLine size={16} /> <span>Export</span>
        </button>
      </div>
      <div className="table-scroll">
        <table className="transactions-table">
          <thead>
            <tr><th>Transaction</th><th>Product</th><th>Date</th><th>Amount</th><th>Status</th></tr>
          </thead>
          <tbody>
            {visibleTransactions.map((transaction) => (
              <tr key={transaction.id}>
                <td>
                  <div className="customer-cell">
                    <div className="avatar customer-avatar">{initials(transaction.customer)}</div>
                    <div className="customer-details">
                      <strong>{transaction.customer}</strong>
                      <div className="customer-meta">
                        <span className="customer-email">{transaction.email}</span>
                        <span aria-hidden="true" className="customer-meta-separator">·</span>
                        <span className="customer-id">{transaction.id}</span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="product-cell">{transaction.product}</td>
                <td className="date-cell">{transaction.date}</td>
                <td className="amount-cell">${transaction.amount.toLocaleString()}.00</td>
                <td><span className={`status-badge status-badge--${transaction.status.toLowerCase()}`}>{transaction.status}</span></td>
              </tr>
            ))}
            {visibleTransactions.length === 0 && (
              <tr><td className="empty-table" colSpan={5}>No transactions match “{searchQuery}”.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      {showViewAll && visibleTransactions.length > 0 && (
        <button className="view-all-button" onClick={onViewAll}>
          View all transactions <ArrowUpRight size={15} />
        </button>
      )}
    </section>
  )
}
