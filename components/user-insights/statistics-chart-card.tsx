import { Bar, BarChart, XAxis, YAxis, LabelList } from "recharts"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type ChartDataRow = {
  name: string
  count: number
}

export function StatisticChartCard({
  metric,
  chartData,
}: {
  metric: string
  chartData: ChartDataRow[]
}) {
  return (
    <div className="flex-1 rounded-2xl border border-border bg-card p-4">
      <h1 className="pb-3 text-muted-foreground">{metric}</h1>
      <Table>
        <TableHeader>
          <TableRow className="*:text-xs *:text-muted-foreground/70">
            <TableHead className="w-full">Name</TableHead>
            <TableHead className="text-right">Liked</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {chartData.map(({ name, count }) => (
            <TableRow key={name}>
              <TableCell className="text-xs font-light">{name}</TableCell>
              <TableCell className="text-right text-xs">{count}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
