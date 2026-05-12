// components/dashboard/data-table.tsx
// SaaS-grade DataTable — sorting, pagination, row hover glow, custom cell rendering
"use client"

import * as React from "react"
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table"

import Surface from "@/components/ui/surface"
import { cn } from "@/components/ui/cn"
import { Button } from "@/components/ui/Button"

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  pageSize?: number
  searchable?: boolean
  emptyMessage?: string
  className?: string
}

export function DataTable<TData, TValue>({
  columns,
  data,
  pageSize = 10,
  emptyMessage = "No results found.",
  className,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([])

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: { pageSize },
    },
  })

  const totalRows = data.length
  const { pageIndex } = table.getState().pagination
  const pageCount = table.getPageCount()

  return (
    <Surface variant="card" className={cn("p-6", className)}>
      {/* Table */}
      <div className="rounded-xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            {/* Head */}
            <thead className="bg-white/[0.03]">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    const canSort = header.column.getCanSort()
                    return (
                      <th
                        key={header.id}
                        className={cn(
                          "px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-white/50",
                          canSort && "cursor-pointer select-none hover:text-white/80 transition-colors"
                        )}
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        <div className="flex items-center gap-1.5">
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}

                          {/* Sort indicator */}
                          {canSort && (
                            <span className="text-[var(--neon-purple-light)]">
                              {{
                                asc: "↑",
                                desc: "↓",
                              }[header.column.getIsSorted() as string] ?? (
                                <span className="opacity-30">⇅</span>
                              )}
                            </span>
                          )}
                        </div>
                      </th>
                    )
                  })}
                </tr>
              ))}
            </thead>

            {/* Body */}
            <tbody>
              {table.getRowModel().rows.length > 0 ? (
                table.getRowModel().rows.map((row, i) => (
                  <tr
                    key={row.id}
                    className={cn(
                      "border-t border-white/5 transition-all duration-150",
                      "hover:bg-white/[0.04] hover:shadow-[inset_2px_0_0_var(--neon-purple)]",
                      i % 2 === 1 && "bg-white/[0.01]"
                    )}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td
                        key={cell.id}
                        className="px-4 py-3 text-sm text-[var(--foreground-secondary)] whitespace-nowrap"
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="px-4 py-12 text-center text-white/40"
                  >
                    {emptyMessage}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination footer */}
      {pageCount > 1 && (
        <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/5">
          <div className="text-white/40 text-xs">
            Showing{" "}
            <span className="text-white/70 font-medium">
              {pageIndex * table.getState().pagination.pageSize + 1}
            </span>
            –
            <span className="text-white/70 font-medium">
              {Math.min(
                (pageIndex + 1) * table.getState().pagination.pageSize,
                totalRows
              )}
            </span>{" "}
            of{" "}
            <span className="text-white/70 font-medium">{totalRows}</span>{" "}
            results
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              ← Previous
            </Button>

            {/* Page numbers */}
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(pageCount, 5) }, (_, i) => {
                let pageNum: number
                if (pageCount <= 5) {
                  pageNum = i
                } else if (pageIndex < 3) {
                  pageNum = i
                } else if (pageIndex > pageCount - 4) {
                  pageNum = pageCount - 5 + i
                } else {
                  pageNum = pageIndex - 2 + i
                }

                return (
                  <button
                    key={pageNum}
                    onClick={() => table.setPageIndex(pageNum)}
                    className={cn(
                      "w-8 h-8 rounded-lg text-xs font-medium transition-all duration-150 border-none cursor-pointer",
                      pageNum === pageIndex
                        ? "bg-gradient-to-r from-[var(--neon-purple)] to-[var(--neon-blue)] text-white shadow-[var(--glow-purple)]"
                        : "bg-transparent text-white/50 hover:bg-white/5 hover:text-white/80"
                    )}
                  >
                    {pageNum + 1}
                  </button>
                )
              })}
            </div>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              Next →
            </Button>
          </div>
        </div>
      )}
    </Surface>
  )
}

export default DataTable
