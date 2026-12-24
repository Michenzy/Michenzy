'use client';

import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';
import type { FlagshipChartDatum } from '@/lib/portfolio-data';

interface CaseStudyChartProps {
  data: FlagshipChartDatum[];
  primaryLabel: string;
  secondaryLabel: string;
  secondaryUnit?: string;
}

export default function CaseStudyChart({
  data,
  primaryLabel,
  secondaryLabel,
  secondaryUnit = '',
}: CaseStudyChartProps) {
  const chartConfig = {
    primary: {
      label: primaryLabel,
      color: 'hsl(var(--chart-1))',
    },
    secondary: {
      label: secondaryLabel,
      color: 'hsl(var(--chart-2))',
    },
  } satisfies ChartConfig;

  return (
    <ChartContainer config={chartConfig} className="h-full w-full aspect-auto">
      <ComposedChart
        data={data}
        margin={{ top: 10, right: 12, bottom: 5, left: -12 }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          vertical={false}
          stroke="hsl(var(--border))"
        />
        <XAxis
          dataKey="name"
          stroke="hsl(var(--muted-foreground))"
          tickLine={false}
          axisLine={false}
          fontSize={12}
        />
        <YAxis
          yAxisId="left"
          orientation="left"
          stroke="hsl(var(--muted-foreground))"
          tickLine={false}
          axisLine={false}
          fontSize={12}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          stroke="hsl(var(--muted-foreground))"
          tickLine={false}
          axisLine={false}
          fontSize={12}
          tickFormatter={(value: number) => `${value}${secondaryUnit}`}
        />
        <Tooltip
          cursor={{ fill: 'hsl(var(--muted) / 0.55)' }}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <Legend
          wrapperStyle={{ paddingTop: '12px', fontSize: '12px' }}
          iconType="circle"
        />
        <Bar
          yAxisId="left"
          dataKey="primary"
          name={primaryLabel}
          fill="var(--color-primary)"
          radius={[6, 6, 0, 0]}
          maxBarSize={52}
        />
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="secondary"
          name={secondaryLabel}
          stroke="var(--color-secondary)"
          strokeWidth={3}
          dot={{ r: 4.5, fill: 'var(--color-secondary)', strokeWidth: 0 }}
          activeDot={{ r: 6.5 }}
        />
      </ComposedChart>
    </ChartContainer>
  );
}
