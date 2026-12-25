import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { money, type report } from "./sales"

const chart = { revenue: { label: "Revenue", color: "var(--color-chart-1)" } }

export default function RevenueChart({ rows }: Pick<ReturnType<typeof report>, "rows">) {
  const ticks = rows.filter((_, i) => i % Math.ceil(rows.length / 7) === 0 || i === rows.length - 1)
  return (
    <ChartContainer config={chart} className="aspect-auto h-52 w-full sm:h-60">
      <AreaChart accessibilityLayer aria-label="Daily revenue in June" data={rows} margin={{ top: 10, left: 0, right: 4, bottom: 0 }}>
        <defs>
          <linearGradient id="sales" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--color-revenue)" stopOpacity={0.28} />
            <stop offset="100%" stopColor="var(--color-revenue)" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="4 4" stroke="var(--color-border)" />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={10}
          ticks={ticks.map(row => row.label)}
          minTickGap={20} interval="preserveStartEnd" />
        <YAxis tickLine={false} axisLine={false} width="auto" tickMargin={8}
          ticks={[0, 1000, 2000, 3000]} domain={[0, 3000]} tickFormatter={n => n ? `$${n / 1000}k` : "$0"} />
        <ChartTooltip content={<ChartTooltipContent formatter={value => money(Number(value))} />} />
        <Area type="natural" dataKey="revenue" stroke="var(--color-revenue)" strokeWidth={2.75}
          fill="url(#sales)" isAnimationActive={false} />
      </AreaChart>
    </ChartContainer>
  )
}
