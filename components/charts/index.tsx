"use client";

import { formatCurrency, formatShortMonth } from "@/lib/utils";
import { useUIStore } from "@/store/uiStore";
import { CategoryData, MonthlyData } from "@/types";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  TooltipProps,
  XAxis,
  YAxis,
} from "recharts";

// ============================================================
// CUSTOM TOOLTIP
// ============================================================

function CustomTooltip({
  active,
  payload,
  label,
}: TooltipProps<number, string>) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl shadow-[var(--shadow-md)] px-4 py-3 text-sm">
      <p className="font-semibold text-[var(--color-text)] mb-2">{label}</p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center gap-2 text-xs">
          <span
            className="w-2.5 h-2.5 rounded-full flex-shrink-0"
            style={{ background: entry.color }}
          />
          <span className="text-[var(--color-text-2)] capitalize">
            {entry.name}:
          </span>
          <span className="font-semibold text-[var(--color-text)]">
            {formatCurrency(entry.value as number)}
          </span>
        </div>
      ))}
    </div>
  );
}

// ============================================================
// MONTHLY TREND CHART (Line)
// ============================================================

interface TrendChartProps {
  data: MonthlyData[];
  height?: number;
}

export function TrendChart({ data, height = 240 }: TrendChartProps) {
  const { darkMode } = useUIStore();
  const gridColor = darkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)";
  const axisColor = darkMode ? "#484F58" : "#9CA3AF";

  const chartData = data.map((d) => ({
    ...d,
    name: formatShortMonth(d.month),
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart
        data={chartData}
        margin={{ top: 4, right: 4, left: -10, bottom: 0 }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          stroke={gridColor}
          vertical={false}
        />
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
            <span
              style={{
                fontSize: 12,
                color: axisColor,
                textTransform: "capitalize",
              }}
            >
              {value}
            </span>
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
          dot={{ fill: "#10B981", strokeWidth: 0, r: 4 }}
          activeDot={{ r: 6, strokeWidth: 0 }}
        />
        <Line
          type="monotone"
          dataKey="expense"
          name="expense"
          stroke="#EF4444"
          strokeWidth={2.5}
          dot={{ fill: "#EF4444", strokeWidth: 0, r: 4 }}
          activeDot={{ r: 6, strokeWidth: 0 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

// ============================================================
// MONTHLY BAR CHART
// ============================================================

export function MonthlyBarChart({ data, height = 240 }: TrendChartProps) {
  const { darkMode } = useUIStore();
  const gridColor = darkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)";
  const axisColor = darkMode ? "#484F58" : "#9CA3AF";

  const chartData = data.map((d) => ({
    ...d,
    name: formatShortMonth(d.month),
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart
        data={chartData}
        margin={{ top: 4, right: 4, left: -10, bottom: 0 }}
        barGap={4}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          stroke={gridColor}
          vertical={false}
        />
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
            <span
              style={{
                fontSize: 12,
                color: axisColor,
                textTransform: "capitalize",
              }}
            >
              {value}
            </span>
          )}
          iconType="square"
          iconSize={8}
        />
        <Bar
          dataKey="income"
          name="income"
          fill="#10B981"
          radius={[4, 4, 0, 0]}
          maxBarSize={32}
        />
        <Bar
          dataKey="expense"
          name="expense"
          fill="#EF4444"
          radius={[4, 4, 0, 0]}
          maxBarSize={32}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

// ============================================================
// CATEGORY PIE CHART
// ============================================================


interface CategoryChartProps {
  data: CategoryData[];
  height?: number;
}

// const CustomTooltip = ({ active, payload }: any) => {
//   if (!active || !payload?.length) return null;
//   const d = payload[0];

//   return (
//     <div
//       className="px-3 py-2 rounded-xl text-xs"
//       style={{
//         background: "var(--color-surface)",
//         border: "1px solid var(--color-border)",
//         boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//       }}
//     >
//       <div className="flex items-center gap-2">
//         <div
//           className="w-2 h-2 rounded-full"
//           style={{ background: d.payload.color }}
//         />
//         <span className="font-semibold text-[var(--color-text-1)]">
//           {d.name}
//         </span>
//       </div>
//       <p className="font-mono font-bold mt-1 text-[var(--color-text-1)]">
//         {formatCurrency(d.value)}
//       </p>
//     </div>
//   );
// };

export function CategoryPieChart({ data, height = 220 }: CategoryChartProps) {
  if (!data.length) {
    return (
      <div className="flex items-center justify-center" style={{ height }}>
        <p className="text-sm text-[var(--color-text-3)]">No expense data</p>
      </div>
    );
  }

  const total = data.reduce((sum, d) => sum + d.amount, 0);
  const topData = data.slice(0, 5);

  return (
    <div className="p-4 rounded-xl bg-[var(--color-surface)]">
      {/* Header */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-[var(--color-text-1)]">
          Spending by Category
        </h3>
        <p className="text-xs text-[var(--color-text-3)]">
          Top expense categories
        </p>
      </div>

      {/* Layout */}
      <div className="flex items-center gap-4">
        {/* Chart */}
        <div className="flex-shrink-0">
          <ResponsiveContainer width={150} height={150}>
            <PieChart>
              <Pie
                data={topData}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={3}
                dataKey="amount"
              >
                {topData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend with progress bars */}
        <div className="flex-1 space-y-3 min-w-0">
          {topData.map((d) => {
            const pct = total > 0 ? ((d.amount / total) * 100).toFixed(1) : "0";

            return (
              <div key={d.category} className="flex gap-2 items-start">
                {/* Dot */}
                <div
                  className="w-2.5 h-2.5 rounded-full mt-1 flex-shrink-0"
                  style={{ background: d.color }}
                />

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-medium truncate text-[var(--color-text-1)]">
                      {d.category}
                    </span>
                    <span className="text-xs font-mono text-[var(--color-text-3)]">
                      {pct}%
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="mt-1 h-1 rounded-full bg-[var(--color-border)] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${pct}%`,
                        background: d.color,
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// CATEGORY HORIZONTAL BAR CHART
// ============================================================

export function CategoryBarChart({
  data,
  height,
}: {
  data: CategoryData[];
  height?: number;
}) {
  const { darkMode } = useUIStore();
  const axisColor = darkMode ? "#484F58" : "#9CA3AF";
  const chartHeight = height || Math.max(200, data.length * 44 + 40);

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
          formatter={(value: number) => [formatCurrency(value), "Amount"]}
          contentStyle={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border)",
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
  );
}
