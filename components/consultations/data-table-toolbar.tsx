"use client"

import { Table } from "@tanstack/react-table"
import { X, Download } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { DatePickerWithRange } from "@/components/ui/date-picker-with-range"
import { DateRange } from "react-day-picker"

interface DataTableToolbarProps<TData> {
  table: Table<TData>
}

export function DataTableToolbar<TData>({
  table,
}: DataTableToolbarProps<TData>) {
  const isFiltered = table.getState().columnFilters.length > 0

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center space-x-2">
        <Input
          placeholder="Filter by name..."
          value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("name")?.setFilterValue(event.target.value)
          }
          className="h-8 w-[150px] lg:w-[250px]"
        />
        
        {table.getColumn("status") && (
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" size="sm" className="h-8 border-dashed" />}>
              Status
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-[150px]">
              <DropdownMenuLabel>Filter by status</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {["new", "contacted", "scheduled", "completed", "cancelled"].map((status) => {
                const currentFilters = (table.getColumn("status")?.getFilterValue() as string[]) || []
                return (
                  <DropdownMenuCheckboxItem
                    key={status}
                    checked={currentFilters.includes(status)}
                    onCheckedChange={(checked) => {
                      const newFilters = checked
                        ? [...currentFilters, status]
                        : currentFilters.filter((s) => s !== status)
                      table.getColumn("status")?.setFilterValue(newFilters.length ? newFilters : undefined)
                    }}
                  >
                    <span className="capitalize">{status}</span>
                  </DropdownMenuCheckboxItem>
                )
              })}
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        {table.getColumn("source") && (
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" size="sm" className="h-8 border-dashed" />}>
              Source
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-[150px]">
              <DropdownMenuLabel>Filter by source</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {["Modal", "Contact"].map((source) => {
                const currentFilters = (table.getColumn("source")?.getFilterValue() as string[]) || []
                return (
                  <DropdownMenuCheckboxItem
                    key={source}
                    checked={currentFilters.includes(source)}
                    onCheckedChange={(checked) => {
                      const newFilters = checked
                        ? [...currentFilters, source]
                        : currentFilters.filter((s) => s !== source)
                      table.getColumn("source")?.setFilterValue(newFilters.length ? newFilters : undefined)
                    }}
                  >
                    {source}
                  </DropdownMenuCheckboxItem>
                )
              })}
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        {table.getColumn("created_at") && (
          <DatePickerWithRange
            date={table.getColumn("created_at")?.getFilterValue() as DateRange | undefined}
            setDate={(date) => table.getColumn("created_at")?.setFilterValue(date)}
            className="hidden lg:flex"
          />
        )}

        {isFiltered && (
          <Button
            variant="ghost"
            onClick={() => table.resetColumnFilters()}
            className="h-8 px-2 lg:px-3"
          >
            Reset
            <X className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
      
      <div className="flex items-center space-x-2">
        <Button variant="outline" size="sm" className="h-8 hidden lg:flex" onClick={() => {
          const rows = table.getFilteredRowModel().rows;
          const headers = ["Name", "Email", "Phone", "Source", "Project Type", "Status", "Date"];
          const csvContent = [
            headers.join(","),
            ...rows.map(row => {
              const r = row.original as any;
              const escapeCSV = (val: any) => String(val || "").replace(/"/g, '""');
              return `"${escapeCSV(r.name)}","${escapeCSV(r.email)}","${escapeCSV(r.phone)}","${escapeCSV(r.source)}","${escapeCSV(r.project_type)}","${escapeCSV(r.status)}","${escapeCSV(r.created_at)}"`;
            })
          ].join("\n");
          const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
          const link = document.createElement("a");
          const url = URL.createObjectURL(blob);
          link.setAttribute("href", url);
          link.setAttribute("download", "consultations.csv");
          link.style.visibility = "hidden";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }}>
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" size="sm" className="ml-auto h-8 lg:flex" />}>
            Columns
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {table
              .getAllColumns()
              .filter((column) => typeof column.accessorFn !== "undefined" && column.getCanHide())
              .map((column) => {
                return (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    className="capitalize"
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) => column.toggleVisibility(!!value)}
                  >
                    {column.id.replace("_", " ")}
                  </DropdownMenuCheckboxItem>
                )
              })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
