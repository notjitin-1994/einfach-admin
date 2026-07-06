"use client"

import * as React from "react"
import { CalendarIcon } from "lucide-react"
import { addDays, format, subDays, startOfYear } from "date-fns"
import { DateRange } from "react-day-picker"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

interface DateRangePickerProps {
  date: DateRange | undefined
  setDate: (date: DateRange | undefined) => void
  className?: string
}

export function DateRangePicker({ date, setDate, className }: DateRangePickerProps) {
  const [isOpen, setIsOpen] = React.useState(false)

  const handlePreset = (preset: '7days' | '30days' | '90days' | 'year') => {
    const today = new Date()
    let from: Date
    let to = today

    switch (preset) {
      case '7days':
        from = subDays(today, 7)
        break
      case '30days':
        from = subDays(today, 30)
        break
      case '90days':
        from = subDays(today, 90)
        break
      case 'year':
        from = startOfYear(today)
        break
    }
    setDate({ from, to })
    setIsOpen(false)
  }

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger render={
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "w-[300px] justify-start text-left font-normal",
              !date && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "LLL dd, y")} -{" "}
                  {format(date.to, "LLL dd, y")}
                </>
              ) : (
                format(date.from, "LLL dd, y")
              )
            ) : (
              <span>Pick a date</span>
            )}
          </Button>
        } />
        <PopoverContent className="w-auto p-0" align="end">
          <div className="flex border-b border-border p-2 gap-2 flex-wrap">
            <Button variant="ghost" size="sm" onClick={() => handlePreset('7days')}>
              Last 7 days
            </Button>
            <Button variant="ghost" size="sm" onClick={() => handlePreset('30days')}>
              Last 30 days
            </Button>
            <Button variant="ghost" size="sm" onClick={() => handlePreset('90days')}>
              Last 90 days
            </Button>
            <Button variant="ghost" size="sm" onClick={() => handlePreset('year')}>
              This year
            </Button>
          </div>
          <Calendar
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={setDate}
            numberOfMonths={2}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}
