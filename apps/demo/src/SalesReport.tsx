import { lazy, Suspense, useState } from "react"
import { ArrowUpRight, Calendar, ChevronDown, Download } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { money, periods, report, type Period } from "./sales"

const RevenueChart = lazy(() => import("./RevenueChart"))

export function SalesReport() {
  const [period, setPeriod] = useState<Period>(30)
  const { rows, total, growth, csv } = report(period)

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-5 sm:mx-2">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-[2.5rem] sm:leading-tight xl:text-[2.75rem]">Sales overview</h1>
          <p className="text-muted-foreground sm:text-lg">Try the filters or export a CSV, then share your feedback.</p>
        </div>
        <div className="flex flex-wrap gap-2 sm:gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" size="lg" />}>
              <Calendar data-icon="inline-start" /> Last {period} days <ChevronDown data-icon="inline-end" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuRadioGroup value={period} onValueChange={setPeriod}>
                {periods.map(days => (
                  <DropdownMenuRadioItem key={days} value={days} closeOnClick>Last {days} days</DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="outline" size="lg" nativeButton={false}
            render={<a download={`sales-${period}-days.csv`} href={`data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`} />}>
            <Download data-icon="inline-start" /> Export CSV
          </Button>
        </div>
      </div>
      <Card className="shadow-xs sm:[--card-spacing:--spacing(6)]">
        <CardHeader>
          <CardDescription>Total revenue</CardDescription>
          <CardAction className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="size-2 rounded-full bg-chart-1" /> Sample data
          </CardAction>
          <CardTitle className="col-span-full flex flex-wrap items-center gap-x-4 gap-y-1" aria-live="polite">
            <span className="text-3xl font-extrabold tracking-tight sm:text-4xl xl:text-[2.5rem]">{money(total)}</span>
            <span className="flex items-center gap-2 text-sm font-normal text-muted-foreground">
              <Badge variant="positive"><ArrowUpRight data-icon="inline-start" /> {growth}%</Badge>
              vs. previous period
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Suspense fallback={<Skeleton className="h-52 w-full sm:h-60" />}>
            <RevenueChart rows={rows} />
          </Suspense>
        </CardContent>
      </Card>
    </>
  )
}
