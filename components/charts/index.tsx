'use client'

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  TooltipProps,
} from 'recharts'
import { useUIStore } from '@/store/uiStore'
import { MonthlyData, CategoryData } from '@/types'
import { formatCurrency, formatShortMonth } from '@/lib/utils'

// ============================================================
// CUSTOM TOOLTIP
// ============================================================

function CustomTooltip({ active, payload, label }: TooltipProps<number, string>) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl shadow-[var(--shadow-md)] px-4 py-3 text-sm">
      <p className="font-semibold text-[var(--color-text)] mb-2">{label}</p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center gap-2 text-xs">
          <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: entry.color }} />
          <span className="text-[var(--color-text-2)] capitalize">{entry.name}:</span>
          <span className="font-semibold text-[var(--color-text)]">
            {formatCurrency(entry.value as number)}
          </span>
        </div>
      ))}
    </div>
  )
}

// ============================================================
// MONTHLY TREND CHART (Line)
// ============================================================

interface TrendChartProps {
  data: MonthlyData[]
  height?: number
}

export function TrendChart({ data, height = 240 }: TrendChartProps) {
  const { darkMode } = useUIStore()
  const gridColor = darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'
  const axisColor = darkMode ? '#484F58' : '#9CA3AF'

  const chartData = data.map((d) => ({
    ...d,
    name: formatShortMonth(d.month),
  }))

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={chartData} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
        <XAxis
          dataKey="name"
          tick={{ fontSize: 11, fill: axisColor }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 11, fill: axisColor }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => formatCurrency(v, true)}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          formatter={(value) => (
            <span style={{ fontSize: 12, color: axisColor, textTransform: 'capitalize' }}>{value}</span>
          )}
          iconType="circle"
          iconSize={8}
        />
        <Line
          type="monotone"
          dataKey="income"
          name="income"
          stroke="#10B981"
          strokeWidth={2.5}
          dot={{ fill: '#10B981', strokeWidth: 0, r: 4 }}
          activeDot={{ r: 6, strokeWidth: 0 }}
        />
        <Line
          type="monotone"
          dataKey="expense"
          name="expense"
          stroke="#EF4444"
          strokeWidth={2.5}
          dot={{ fill: '#EF4444', strokeWidth: 0, r: 4 }}
          activeDot={{ r: 6, strokeWidth: 0 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}

// ============================================================
// MONTHLY BAR CHART
// ============================================================

export function MonthlyBarChart({ data, height = 240 }: TrendChartProps) {
  const { darkMode } = useUIStore()
  const gridColor = darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'
  const axisColor = darkMode ? '#484F58' : '#9CA3AF'

  const chartData = data.map((d) => ({
    ...d,
    name: formatShortMonth(d.month),
  }))

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={chartData} margin={{ top: 4, right: 4, left: -10, bottom: 0 }} barGap={4}>
        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
        <XAxis
          dataKey="name"
          tick={{ fontSize: 11, fill: axisColor }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 11, fill: axisColor }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => formatCurrency(v, true)}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          formatter={(value) => (
            <span style={{ fontSize: 12, color: axisColor, textTransform: 'capitalize' }}>{value}</span>
          )}
          iconType="square"
          iconSize={8}
        />
        <Bar dataKey="income" name="income" fill="#10B981" radius={[4, 4, 0, 0]} maxBarSize={32} />
        <Bar dataKey="expense" name="expense" fill="#EF4444" radius={[4, 4, 0, 0]} maxBarSize={32} />
      </BarChart>
    </ResponsiveContainer>
  )
}

// ============================================================
// CATEGORY PIE CHART
// ============================================================

interface CategoryChartProps {
  data: CategoryData[]
  height?: number
}

export function CategoryPieChart({ data, height = 220 }: CategoryChartProps) {
  if (!data.length) return (
    <div className="flex items-center justify-center" style={{ height }}>
      <p className="text-sm text-[var(--color-text-3)]">No expense data</p>
    </div>
  )

  return (
    <div>
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={3}
            dataKey="amount"
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.color} strokeWidth={0} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number) => [formatCurrency(value), 'Amount']}
            contentStyle={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: 12,
              fontSize: 12,
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      {/* Legend */}
      <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-2 justify-center">
        {data.slice(0, 6).map((d) => (
          <div key={d.category} className="flex items-center gap-1.5 text-xs text-[var(--color-text-2)]">
            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: d.color }} />
            <span>{d.category}</span>
            <span className="text-[var(--color-text-3)]">{d.percentage}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ============================================================
// CATEGORY HORIZONTAL BAR CHART
// ============================================================

export function CategoryBarChart({ data, height }: { data: CategoryData[]; height?: number }) {
  const { darkMode } = useUIStore()
  const axisColor = darkMode ? '#484F58' : '#9CA3AF'
  const chartHeight = height || Math.max(200, data.length * 44 + 40)

  return (
    <ResponsiveContainer width="100%" height={chartHeight}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 0, right: 12, left: 0, bottom: 0 }}
        barSize={22}
      >
        <XAxis
          type="number"
          tick={{ fontSize: 11, fill: axisColor }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => formatCurrency(v, true)}
        />
        <YAxis
          type="category"
          dataKey="category"
          tick={{ fontSize: 12, fill: axisColor }}
          axisLine={false}
          tickLine={false}
          width={80}
        />
        <Tooltip
          formatter={(value: number) => [formatCurrency(value), 'Amount']}
          contentStyle={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 12,
            fontSize: 12,
          }}
        />
        <Bar dataKey="amount" radius={[0, 6, 6, 0]}>
          {data.map((entry, index) => (
            <Cell key={index} fill={entry.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
