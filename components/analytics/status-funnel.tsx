"use client"

import { Funnel, FunnelChart, LabelList, ResponsiveContainer, Tooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface StatusFunnelProps {
  data: { name: string; count: number }[]
}

export function StatusFunnel({ data }: StatusFunnelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Status Funnel</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <FunnelChart margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
              <Tooltip />
              <Funnel dataKey="count" data={data} isAnimationActive={false} fill="hsl(var(--chart-2))">
                <LabelList position="right" fill="currentColor" stroke="none" dataKey="name" />
              </Funnel>
            </FunnelChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
