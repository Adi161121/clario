import { useState } from 'react'
import { ArrowUpRight, Users, MousePointer2, ShoppingCart } from 'lucide-react'
import { RevenueChart, SalesChart } from '../components/Charts'
import { dateRanges, revenueByRange } from '../data/mockData'
import type { DateRange } from '../data/mockData'

function getInitialDateRange(): DateRange {
  const rangeParameter = new URLSearchParams(window.location.search).get('range')
  return dateRanges.find((range) => range.replaceAll(' ', '-') === rangeParameter) ?? '12 months'
}

export function Analytics() {
  const [dateRange] = useState<DateRange>(getInitialDateRange)
  const data = revenueByRange[dateRange].chartData

  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div><div className="eyebrow">Performance</div><h1>Analytics</h1><p>Visitor, conversion, and sales data.</p></div>
        <span className="period-label">Last {dateRange}</span>
      </div>
      <section className="analytics-summary">
        <article className="panel analytics-metric">
          <span className="metric-icon metric-icon--brand"><Users size={18} /></span>
          <span className="metric-label">Unique visitors</span>
          <strong>48,294</strong><span className="metric-change"><ArrowUpRight size={14} /> 12.8% <small>vs. last year</small></span>
        </article>
        <article className="panel analytics-metric">
          <span className="metric-icon metric-icon--neutral"><MousePointer2 size={18} /></span>
          <span className="metric-label">Conversion rate</span>
          <strong>3.64%</strong><span className="metric-change"><ArrowUpRight size={14} /> 0.6% <small>vs. last year</small></span>
        </article>
        <article className="panel analytics-metric">
          <span className="metric-icon metric-icon--green"><ShoppingCart size={18} /></span>
          <span className="metric-label">Total conversions</span>
          <strong>1,758</strong><span className="metric-change"><ArrowUpRight size={14} /> 8.2% <small>vs. last year</small></span>
        </article>
      </section>
      <section className="charts-grid analytics-charts">
        <article className="panel revenue-panel">
          <div className="panel-heading"><div><h2>Revenue trends</h2><p>Revenue over the last {dateRange}</p></div></div>
          <RevenueChart data={data} />
        </article>
        <article className="panel sales-panel">
          <div className="panel-heading"><div><h2>Sales trends</h2><p>Sales over the last {dateRange}</p></div></div>
          <SalesChart data={data} />
        </article>
      </section>
    </div>
  )
}