"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Database } from "@/lib/supabase/database.types"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { StatusBadge } from "./status-badge"
import { formatDistanceToNow } from "date-fns"
import { ArrowUpDown, MoreHorizontal } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu"
import { StatusCell } from "./status-cell"
import { toast } from "sonner"
import { updateConsultationStatus, deleteConsultation } from "@/lib/actions/consultations"
import Link from "next/link"

type Consultation = Database["public"]["Tables"]["consultations"]["Row"]

export const columns: ColumnDef<Consultation>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={table.getIsSomePageRowsSelected()}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
        className="translate-y-[2px]"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
        className="translate-y-[2px]"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "name",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="-ml-4 h-8 data-[state=open]:bg-accent"
        >
          Name
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => {
      return (
        <div className="flex flex-col">
          <span className="font-medium">{row.original.name}</span>
          <span className="text-muted-foreground text-sm">{row.original.email}</span>
        </div>
      )
    },
    filterFn: (row, id, value) => {
      const query = String(value).toLowerCase()
      const name = String(row.original.name || "").toLowerCase()
      const email = String(row.original.email || "").toLowerCase()
      return name.includes(query) || email.includes(query)
    },
  },
  {
    accessorKey: "phone",
    header: "Phone",
    cell: ({ row }) => <div>{row.getValue("phone") || "—"}</div>,
  },
  {
    accessorKey: "source",
    header: "Source",
    cell: ({ row }) => {
      const source = row.getValue("source") as string
      return (
        <Badge variant="secondary" className="rounded-sm font-normal">
          {source}
        </Badge>
      )
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
  },
  {
    accessorKey: "project_type",
    header: "Project Type",
    cell: ({ row }) => <div>{row.getValue("project_type") || "—"}</div>,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusCell consultation={row.original} />,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
  },
  {
    accessorKey: "created_at",
    header: "Date",
    cell: ({ row }) => {
      const date = new Date(row.getValue("created_at"))
      return (
        <div className="text-muted-foreground">
          {formatDistanceToNow(date, { addSuffix: true })}
        </div>
      )
    },
    filterFn: (row, id, value) => {
      if (!value) return true
      const rowDate = new Date(row.getValue(id))
      const { from, to } = value
      if (!from) return true
      
      const rowTime = rowDate.getTime()
      if (!to) {
        return rowTime >= from.getTime()
      }
      
      // Add 1 day to 'to' date to make the range inclusive for the end date
      const toNextDay = new Date(to)
      toNextDay.setDate(toNextDay.getDate() + 1)
      
      return rowTime >= from.getTime() && rowTime < toNextDay.getTime()
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const consultation = row.original

      return (
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="ghost" className="h-8 w-8 p-0" />}>
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Change status</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                {["new", "contacted", "scheduled", "completed", "cancelled"].map((status) => (
                  <DropdownMenuItem
                    key={status}
                    onClick={async () => {
                      try {
                        await updateConsultationStatus(consultation.id, status)
                        toast.success("Status updated")
                      } catch (error) {
                        toast.error("Failed to update status")
                      }
                    }}
                  >
                    <span className="capitalize">{status}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <Link href={`/consultations/${consultation.id}`}>
              <DropdownMenuItem>View details</DropdownMenuItem>
            </Link>
            <DropdownMenuItem 
              className="text-destructive"
              onClick={async () => {
                if (confirm("Are you sure you want to delete this consultation?")) {
                  try {
                    await deleteConsultation(consultation.id)
                    toast.success("Consultation deleted")
                  } catch (error) {
                    toast.error("Failed to delete consultation")
                  }
                }
              }}
            >
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]
