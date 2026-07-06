"use client"

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { format, parse } from "date-fns"

interface LeadTrendChartProps {
  data: { date: string; count: number }[]
}

export function LeadTrendChart({ data }: LeadTrendChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Lead Trend</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="date" 
                tickFormatter={(val) => {
                  if (!val) return ''
                  try {
                    return format(parse(val, 'yyyy-MM-dd', new Date()), 'MMM d')
                  } catch (e) {
                    return val
                  }
                }}
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}`}
              />
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <Tooltip 
                labelFormatter={(val) => {
                  if (!val) return ''
                  try {
                    return format(parse(val as string, 'yyyy-MM-dd', new Date()), 'MMM d, yyyy')
                  } catch (e) {
                    return val as string
                  }
                }}
              />
              <Area 
                type="monotone" 
                dataKey="count" 
                stroke="hsl(var(--chart-1))" 
                fillOpacity={1} 
                fill="url(#colorCount)" 
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
