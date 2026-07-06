"use client"

import { useState, useEffect } from "react"
import { subMonths } from "date-fns"
import { DateRange } from "react-day-picker"
import { Users, UserPlus, Clock, Percent } from "lucide-react"

import { createClient } from "@/lib/supabase/client"
import { getAnalyticsData } from "@/lib/queries/analytics"
import { KPICard } from "@/components/analytics/kpi-card"
import { DateRangePicker } from "@/components/analytics/date-range-picker"
import { LeadTrendChart } from "@/components/analytics/lead-trend-chart"
import { SourceChart } from "@/components/analytics/source-chart"
import { TypeChart } from "@/components/analytics/type-chart"
import { StatusFunnel } from "@/components/analytics/status-funnel"

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: subMonths(new Date(), 6),
    to: new Date()
  })

  const [data, setData] = useState<Awaited<ReturnType<typeof getAnalyticsData>>>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let ignore = false

    async function fetchData() {
      if (!dateRange?.from || !dateRange?.to) return
      setLoading(true)
      const supabase = createClient()
      const result = await getAnalyticsData(supabase, dateRange.from, dateRange.to)
      if (!ignore) {
        setData(result)
        setLoading(false)
      }
    }

    fetchData()
    return () => { ignore = true }
  }, [dateRange])

  return (
    <div className="flex-1 space-y-8 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="font-display text-2xl font-light tracking-tight">Analytics</h2>
        <div className="flex items-center space-x-2">
          <DateRangePicker date={dateRange} setDate={setDateRange} />
        </div>
      </div>

      {data ? (
        <div className={`space-y-8 ${loading ? "opacity-50 pointer-events-none transition-opacity" : ""}`}>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <KPICard
              title="Total Leads"
              value={data.totalLeads}
              icon={Users}
            />
            <KPICard
              title="New Leads"
              value={data.newLeads}
              icon={UserPlus}
            />
            <KPICard
              title="Conversion Rate"
              value={`${data.conversionRate.toFixed(1)}%`}
              icon={Percent}
            />
            <KPICard
              title="Avg Response Time"
              value={data.avgResponseTimeHours > 0 ? `${data.avgResponseTimeHours.toFixed(1)}h` : "N/A"}
              icon={Clock}
            />
          </div>

          <div className="grid gap-4 grid-cols-1">
            <LeadTrendChart data={data.trendData} />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <SourceChart data={data.sourceData} />
            <TypeChart data={data.typeData} />
          </div>

          <div className="grid gap-4 grid-cols-1">
            <StatusFunnel data={data.funnelData} />
          </div>
        </div>
      ) : loading ? (
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Loading analytics...</p>
        </div>
      ) : (
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground text-destructive">Error loading analytics data. Please try again later.</p>
        </div>
      )}
    </div>
  )
}
