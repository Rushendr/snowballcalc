import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { MonthlySnapshot } from "../types/debt";
import type { Debt } from "../types/debt";

interface ChartsProps {
  snapshots: MonthlySnapshot[];
  debts: Debt[];
}

const CHART_COLORS = [
  "oklch(0.54 0.18 255)",
  "oklch(0.65 0.22 40)",
  "oklch(0.72 0.15 165)",
  "oklch(0.65 0.18 110)",
  "oklch(0.77 0.19 70)",
  "oklch(0.58 0.20 320)",
  "oklch(0.68 0.18 200)",
];

const formatCurrency = (v: number) =>
  v >= 1000 ? `$${(v / 1000).toFixed(0)}k` : `$${v.toFixed(0)}`;

interface BurndownPoint {
  month: number;
  "Total Balance": number;
}

interface StackedPoint {
  month: number;
  [key: string]: number;
}

export function Charts({ snapshots, debts }: ChartsProps) {
  const burndownData: BurndownPoint[] = snapshots.map((s) => ({
    month: s.month,
    "Total Balance": Math.round(s.totalBalance),
  }));

  const stackedData: StackedPoint[] = snapshots.map((s) => {
    const point: StackedPoint = { month: s.month };
    for (const d of debts) {
      point[d.name] = Math.round(s.debts[d.id] ?? 0);
    }
    return point;
  });

  if (snapshots.length === 0) return null;

  return (
    <div className="space-y-6">
      {/* Burn-Down Chart */}
      <div className="bg-card border border-border rounded-3xl shadow-xs p-6">
        <h3 className="font-bold text-foreground mb-4">📉 Debt Burn-Down</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart
            data={burndownData}
            margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="oklch(0.905 0.02 255 / 0.4)"
            />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: "oklch(0.5 0.02 255)" }}
              label={{
                value: "Month",
                position: "insideBottom",
                offset: -2,
                fontSize: 11,
              }}
            />
            <YAxis
              tickFormatter={formatCurrency}
              tick={{ fontSize: 11, fill: "oklch(0.5 0.02 255)" }}
              width={52}
            />
            <Tooltip
              formatter={(v: number) =>
                v.toLocaleString("en-US", {
                  style: "currency",
                  currency: "USD",
                  maximumFractionDigits: 0,
                })
              }
              labelFormatter={(l) => `Month ${l}`}
              contentStyle={{
                background: "oklch(1.0 0 0)",
                border: "1px solid oklch(0.905 0.02 255)",
                borderRadius: "12px",
                fontSize: "12px",
              }}
            />
            <Line
              type="monotone"
              dataKey="Total Balance"
              stroke="oklch(0.54 0.18 255)"
              strokeWidth={2.5}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Stacked Bar Chart */}
      <div className="bg-card border border-border rounded-3xl shadow-xs p-6">
        <h3 className="font-bold text-foreground mb-4">📊 Per-Debt Progress</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart
            data={stackedData}
            margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="oklch(0.905 0.02 255 / 0.4)"
            />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: "oklch(0.5 0.02 255)" }}
              label={{
                value: "Month",
                position: "insideBottom",
                offset: -2,
                fontSize: 11,
              }}
            />
            <YAxis
              tickFormatter={formatCurrency}
              tick={{ fontSize: 11, fill: "oklch(0.5 0.02 255)" }}
              width={52}
            />
            <Tooltip
              formatter={(v: number) =>
                v.toLocaleString("en-US", {
                  style: "currency",
                  currency: "USD",
                  maximumFractionDigits: 0,
                })
              }
              labelFormatter={(l) => `Month ${l}`}
              contentStyle={{
                background: "oklch(1.0 0 0)",
                border: "1px solid oklch(0.905 0.02 255)",
                borderRadius: "12px",
                fontSize: "12px",
              }}
            />
            <Legend wrapperStyle={{ fontSize: "12px" }} />
            {debts.map((d, i) => (
              <Bar
                key={d.id}
                dataKey={d.name}
                stackId="a"
                fill={CHART_COLORS[i % CHART_COLORS.length]}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
