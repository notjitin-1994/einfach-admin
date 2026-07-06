import { createClient } from "@/lib/supabase/client"
import { Database } from "@/lib/supabase/database.types"

// We can run these queries on the client or server. Let's provide a function that accepts a client.
import { SupabaseClient } from "@supabase/supabase-js"

type Consultation = Database["public"]["Tables"]["consultations"]["Row"]

export async function getAnalyticsData(supabase: SupabaseClient<Database>, startDate: Date, endDate: Date) {
  // We fetch all consultations within the date range, then compute the analytics on the client side,
  // or we can write a complex SQL query via RPC.
  // Given we are using Supabase JS client and have no custom RPC defined, fetching the records and processing them in JS is the standard approach for this scale.

  const { data: consultations, error } = await supabase
    .from("consultations")
    .select("*")
    .gte("created_at", startDate.toISOString())
    .lte("created_at", endDate.toISOString())
    .order("created_at", { ascending: true })

  if (error) {
    console.error("Error fetching consultations for analytics", error)
    return null
  }

  return processAnalyticsData(consultations, startDate, endDate)
}

function processAnalyticsData(consultations: Consultation[], startDate: Date, endDate: Date) {
  // 1. Lead Trend (group by week)
  // Let's use date-fns to group by week or month, or just day.
  // For simplicity, we will group by day and then format for chart.
  const leadsByDate = new Map<string, number>()
  
  // 2. Source Breakdown
  let sourceModal = 0
  let sourceContact = 0

  // 3. Project Type Distribution
  const typeDistribution = new Map<string, number>()

  // 4. Status Funnel
  const statusCounts = {
    new: 0,
    contacted: 0,
    scheduled: 0,
    completed: 0,
    archived: 0,
  }

  // 5. Avg Response Time
  let totalResponseTimeMs = 0
  let respondedCount = 0

  // 6. Conversion Rate
  let convertedCount = 0

  consultations.forEach((c) => {
    // Trend
    const dateStr = new Date(c.created_at).toISOString().split('T')[0]
    leadsByDate.set(dateStr, (leadsByDate.get(dateStr) || 0) + 1)

    // Source
    if (c.source === 'modal') sourceModal++
    else if (c.source === 'contact') sourceContact++
    else {
      // other sources? fallback to contact or modal based on string match
      if (c.source?.toLowerCase().includes('modal')) sourceModal++
      else sourceContact++
    }

    // Type
    if (c.project_type) {
      typeDistribution.set(c.project_type, (typeDistribution.get(c.project_type) || 0) + 1)
    }

    // Status
    const s = c.status.toLowerCase()
    if (s === 'new') statusCounts.new++
    else if (s === 'contacted') statusCounts.contacted++
    else if (s === 'scheduled') statusCounts.scheduled++
    else if (s === 'completed') statusCounts.completed++
    else statusCounts.archived++

    // Response time (approx: updated_at - created_at for anything beyond 'new')
    if (s !== 'new') {
      const created = new Date(c.created_at).getTime()
      const updated = new Date(c.updated_at).getTime()
      if (updated > created) {
        totalResponseTimeMs += (updated - created)
        respondedCount++
      }
    }

    // Conversion rate
    if (s === 'scheduled' || s === 'completed') {
      convertedCount++
    }
  })

  // Format trend data
  const trendData = Array.from(leadsByDate.entries())
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => a.date.localeCompare(b.date))

  const sourceData = [
    { name: 'Modal', value: sourceModal },
    { name: 'Contact Form', value: sourceContact }
  ]

  const typeData = Array.from(typeDistribution.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)

  const funnelData = [
    { name: 'New', count: statusCounts.new },
    { name: 'Contacted', count: statusCounts.contacted },
    { name: 'Scheduled', count: statusCounts.scheduled },
    { name: 'Completed', count: statusCounts.completed },
  ]

  const avgResponseTimeHours = respondedCount > 0 
    ? (totalResponseTimeMs / respondedCount) / (1000 * 60 * 60)
    : 0

  const conversionRate = consultations.length > 0
    ? (convertedCount / consultations.length) * 100
    : 0

  return {
    totalLeads: consultations.length,
    newLeads: statusCounts.new,
    trendData,
    sourceData,
    typeData,
    funnelData,
    avgResponseTimeHours,
    conversionRate,
  }
}
