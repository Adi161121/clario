import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownToLine, ArrowUpRight, CreditCard, DollarSign, ShoppingBag, Users } from 'lucide-react'
import { toast } from 'sonner'
import type { KeyboardEvent as ReactKeyboardEvent } from 'react'
import { RevenueChart, SalesChart } from '../components/Charts'
import { StatCard } from '../components/StatCard'
import { TransactionsTable } from '../components/TransactionsTable'
import { dateRanges, revenueByRange } from '../data/mockData'
import type { DateRange } from '../data/mockData'

interface DashboardProps {
  searchQuery: string
  onViewAll: () => void
  onViewDetails: (dateRange: DateRange) => void
}

const formatCurrency = (value: number) => `$${value.toLocaleString()}`
const statsGridVariants = {
  hidden: {},
  visible: {},
}

export function Dashboard({ searchQuery, onViewAll, onViewDetails }: DashboardProps) {
  const today = new Date()
  const [dateRange, setDateRange] = useState<DateRange>('12 months')
  const [isSalesMenuOpen, setIsSalesMenuOpen] = useState(false)
  const salesMenuRef = useRef<HTMLDivElement>(null)
  const salesMenuButtonRef = useRef<HTMLButtonElement>(null)
  const shouldReduceMotion = useReducedMotion() ?? false
  const summary = revenueByRange[dateRange]
  const chartData = summary.chartData
  const totals = chartData.reduce(
    (result, point) => ({
      revenue: result.revenue + point.revenue,
      sales: result.sales + point.sales,
    }),
    { revenue: 0, sales: 0 },
  )
  const statCards = [
    { accent: 'brand' as const, change: summary.stats.revenue.change, icon: <DollarSign size={19} />, title: 'Revenue', value: formatCurrency(totals.revenue) },
    { accent: 'neutral' as const, change: summary.stats.orders.change, icon: <ShoppingBag size={19} />, title: 'Orders', value: summary.stats.orders.value.toLocaleString() },
    { accent: 'amber' as const, change: summary.stats.users.change, icon: <Users size={19} />, title: 'Total Users', value: summary.stats.users.value.toLocaleString() },
    { accent: 'green' as const, change: summary.stats.growth.change, icon: <CreditCard size={19} />, title: 'Growth', value: `${summary.stats.growth.value}%` },
  ]

  useEffect(() => {
    if (!isSalesMenuOpen) {
      return
    }

    salesMenuRef.current?.querySelector<HTMLButtonElement>('[role="menuitem"]')?.focus()

    const closeOnPointerDown = (event: PointerEvent) => {
      const menu = salesMenuRef.current
      if (menu && !event.composedPath().includes(menu)) {
        setIsSalesMenuOpen(false)
      }
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsSalesMenuOpen(false)
        salesMenuButtonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', closeOnPointerDown)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnPointerDown)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [isSalesMenuOpen])

  const handleSalesMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="menuitem"]'))
    const activeItem = items.find((item) => item === document.activeElement)
    const currentIndex = activeItem ? items.indexOf(activeItem) : -1

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const direction = event.key === 'ArrowDown' ? 1 : -1
      const nextIndex = (currentIndex + direction + items.length) % items.length
      items.at(nextIndex)?.focus()
    } else if (event.key === 'Tab') {
      setIsSalesMenuOpen(false)
    } else if (event.key === 'Home') {
      event.preventDefault()
      items[0]?.focus()
    } else if (event.key === 'End') {
      event.preventDefault()
      items.at(-1)?.focus()
    }
  }

  const exportSalesCsv = () => {
    const rows = [
      ['Period', 'Revenue', 'Sales'],
      ...chartData.map(({ label, revenue, sales }) => [label, revenue, sales]),
    ]
    const csv = rows
      .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(','))
      .join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `sales-overview-${dateRange.replaceAll(' ', '-')}.csv`
    document.body.append(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 0)
    setIsSalesMenuOpen(false)
    toast.success('Sales data exported.')
  }

  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div>
          <h1>Good morning, Jordan</h1>
          <p>
            Today's store activity <span aria-hidden="true">·</span>{' '}
            <time dateTime={`${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`}>
              {today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
            </time>
          </p>
        </div>
        <button className="button button--primary" onClick={() => toast.info('Your report is being prepared.')}>
          <ArrowDownToLine size={16} /> Download report
        </button>
      </div>
      <motion.section
        animate="visible"
        aria-label="Key performance indicators"
        className="stats-grid"
        initial="hidden"
        variants={statsGridVariants}
      >
        {statCards.map((stat, index) => (
          <StatCard
            accent={stat.accent}
            change={stat.change}
            comparison={summary.comparison}
            entryIndex={index}
            icon={stat.icon}
            key={stat.title}
            reduceMotion={shouldReduceMotion}
            title={stat.title}
            value={stat.value}
          />
        ))}
      </motion.section>
      <section className="charts-grid">
        <article className="panel revenue-panel">
          <div className="panel-heading chart-heading">
            <div>
              <h2>Revenue over time</h2>
              <p><strong className="chart-total">{formatCurrency(totals.revenue)}</strong><span className="chart-change"><ArrowUpRight size={14} /> {summary.stats.revenue.change}%</span> vs. previous period</p>
            </div>
            <div aria-label="Revenue chart date range" className="range-selector" role="group">
              {dateRanges.map((range) => (
                <button
                  aria-pressed={dateRange === range}
                  className={dateRange === range ? 'range-button range-button--active' : 'range-button'}
                  key={range}
                  onClick={() => setDateRange(range)}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
          <RevenueChart data={chartData} />
        </article>
        <article className="panel sales-panel">
          <div className="panel-heading">
            <div><h2>Sales overview</h2><p>Sales performance for {dateRange.toLowerCase()}</p></div>
            <div className="menu-anchor sales-options-anchor" ref={salesMenuRef}>
              <button
                aria-controls="sales-options-menu"
                aria-expanded={isSalesMenuOpen}
                aria-haspopup="menu"
                aria-label="View sales options"
                className="more-button"
                onClick={() => setIsSalesMenuOpen((isOpen) => !isOpen)}
                ref={salesMenuButtonRef}
              >
                •••
              </button>
              {isSalesMenuOpen && (
                <div
                  aria-label="Sales options"
                  className="popover sales-options-menu"
                  id="sales-options-menu"
                  onKeyDown={handleSalesMenuKeyDown}
                  role="menu"
                >
                  <button onClick={exportSalesCsv} role="menuitem">Export CSV</button>
                  <button
                    onClick={() => {
                      setIsSalesMenuOpen(false)
                      onViewDetails(dateRange)
                    }}
                    role="menuitem"
                  >
                    View details
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="sales-total-row"><strong>{formatCurrency(totals.sales)}</strong><span><ArrowUpRight size={14} /> {summary.sales.change}%</span></div>
          <SalesChart data={chartData} />
          <div className="chart-legend"><span /> Sales <span className="legend-note">Compared to revenue</span></div>
        </article>
      </section>
      <TransactionsTable limit={5} onViewAll={onViewAll} searchQuery={searchQuery} showViewAll />
    </div>
  )
}