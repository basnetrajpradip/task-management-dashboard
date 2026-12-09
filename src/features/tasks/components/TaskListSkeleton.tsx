import { Card } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { TASK_PAGE_SIZE } from '../api/tasks.api'

const rows = Array.from({ length: TASK_PAGE_SIZE }, (_, index) => index)

export function TaskListSkeleton() {
  return (
    <Card
      className="gap-0 overflow-hidden rounded-2xl py-0 shadow-sm ring-foreground/5"
      aria-busy="true"
    >
      <div className="hidden md:block">
        <Table>
          <TableHeader className="bg-muted/40">
            <TableRow className="border-border/60 hover:bg-transparent">
              <TableHead className="h-11 px-4 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
                Task
              </TableHead>
              <TableHead className="h-11 px-4 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
                Status
              </TableHead>
              <TableHead className="h-11 px-4 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
                Priority
              </TableHead>
              <TableHead className="h-11 px-4 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
                Due date
              </TableHead>
              <TableHead className="hidden h-11 px-4 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase xl:table-cell">
                Assignee
              </TableHead>
              <TableHead className="h-11 px-4 text-right text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row} className="border-border/60">
                <TableCell className="px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <Skeleton className="size-9 shrink-0 rounded-xl" />
                    <div className="min-w-0">
                      <Skeleton className="h-4 w-48 max-w-full" />
                      <Skeleton className="mt-1.5 h-3 w-32" />
                    </div>
                  </div>
                </TableCell>
                <TableCell className="px-4">
                  <Skeleton className="h-5 w-20 rounded-full" />
                </TableCell>
                <TableCell className="px-4">
                  <Skeleton className="h-5 w-16 rounded-full" />
                </TableCell>
                <TableCell className="px-4">
                  <Skeleton className="h-4 w-24" />
                </TableCell>
                <TableCell className="hidden px-4 xl:table-cell">
                  <Skeleton className="h-7 w-24 rounded-full" />
                </TableCell>
                <TableCell className="px-4">
                  <div className="flex justify-end gap-1">
                    <Skeleton className="size-10" />
                    <Skeleton className="size-10" />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <div className="flex flex-col gap-3 bg-muted/30 p-3 md:hidden">
        {rows.map((row) => (
          <div
            key={row}
            className="rounded-xl bg-card px-3 py-3 shadow-sm ring-1 ring-foreground/5"
          >
            <div className="flex items-center gap-3">
              <Skeleton className="size-9 shrink-0 rounded-xl" />
              <div className="min-w-0">
                <Skeleton className="h-4 w-40 max-w-full" />
                <Skeleton className="mt-2 h-3 w-56 max-w-full" />
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <Skeleton className="h-5 w-20 rounded-full" />
              <Skeleton className="h-5 w-16 rounded-full" />
              <Skeleton className="h-5 w-24 rounded-full" />
            </div>
            <Skeleton className="mt-3 h-6 w-24 rounded-full" />
          </div>
        ))}
      </div>
    </Card>
  )
}
