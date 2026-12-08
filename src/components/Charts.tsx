import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { ChartDataPoint } from '../types/dashboard'

interface ChartProps {
  data: ChartDataPoint[]
}

const formatCurrency = (value: number) => `$${value.toLocaleString()}`

const axisTick = {
  fill: 'var(--color-text-secondary)',
  fontSize: 12,
  fontWeight: 500,
}

export function RevenueChart({ data }: ChartProps) {
  return (
    <div className="chart-frame">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="revenueFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--color-chart-revenue)" stopOpacity={0.22} />
              <stop offset="100%" stopColor="var(--color-chart-revenue)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="var(--color-border-subtle)" strokeDasharray="3 5" vertical={false} />
          <XAxis axisLine={false} dataKey="label" tick={axisTick} tickLine={false} tickMargin={12} />
          <YAxis
            axisLine={false}
            tick={axisTick}
            tickFormatter={(value: number) => `$${value / 1000}k`}
            tickLine={false}
            tickMargin={8}
            width={43}
          />
          <Tooltip
            formatter={(value) => [formatCurrency(Number(value)), 'Revenue']}
            contentStyle={{ border: '1px solid var(--color-border)', borderRadius: 10, boxShadow: '0 8px 24px var(--shadow-tooltip)' }}
            labelStyle={{ color: 'var(--color-text-secondary)', fontSize: 12, marginBottom: 4 }}
          />
          <Area dataKey="revenue" fill="url(#revenueFill)" stroke="none" type="monotone" />
          <Line
            activeDot={{ fill: 'var(--color-chart-revenue)', r: 5, stroke: 'var(--color-surface)', strokeWidth: 2 }}
            dataKey="revenue"
            dot={{ fill: 'var(--color-chart-revenue)', r: 3, stroke: 'var(--color-surface)', strokeWidth: 1.5 }}
            stroke="var(--color-chart-revenue)"
            strokeWidth={2.5}
            type="monotone"
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}

export function SalesChart({ data }: ChartProps) {
  return (
    <div className="chart-frame sales-chart-frame">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 10, right: 8, left: -14, bottom: 0 }}>
          <defs>
            <linearGradient id="salesActiveFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--color-chart-sales-active)" stopOpacity={0.9} />
              <stop offset="100%" stopColor="var(--color-chart-sales-active)" stopOpacity={0.65} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="var(--color-border-subtle)" strokeDasharray="3 5" vertical={false} />
          <XAxis axisLine={false} dataKey="label" tick={axisTick} tickLine={false} tickMargin={12} />
          <YAxis axisLine={false} tick={axisTick} tickFormatter={(value: number) => `${value / 1000}k`} tickLine={false} width={40} />
          <Tooltip
            formatter={(value) => [formatCurrency(Number(value)), 'Sales']}
            contentStyle={{ border: '1px solid var(--color-border)', borderRadius: 10, boxShadow: '0 8px 24px var(--shadow-tooltip)' }}
            labelStyle={{ color: 'var(--color-text-secondary)', fontSize: 12, marginBottom: 4 }}
          />
          <Bar
            activeBar={{ fill: 'url(#salesActiveFill)' }}
            dataKey="sales"
            fill="var(--color-chart-sales)"
            maxBarSize={30}
            radius={[5, 5, 0, 0]}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}
