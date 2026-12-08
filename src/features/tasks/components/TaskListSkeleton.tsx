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
    <Card className="overflow-hidden py-0" aria-busy="true">
      <div className="hidden md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="px-3">Task</TableHead>
              <TableHead className="px-3">Status</TableHead>
              <TableHead className="px-3">Priority</TableHead>
              <TableHead className="px-3">Due date</TableHead>
              <TableHead className="hidden px-3 lg:table-cell">
                Assignee
              </TableHead>
              <TableHead className="px-3 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row}>
                <TableCell className="px-3 py-3">
                  <Skeleton className="h-4 w-48 max-w-full" />
                  <Skeleton className="mt-1.5 h-3 w-32" />
                </TableCell>
                <TableCell className="px-3">
                  <Skeleton className="h-5 w-20 rounded-full" />
                </TableCell>
                <TableCell className="px-3">
                  <Skeleton className="h-5 w-16 rounded-full" />
                </TableCell>
                <TableCell className="px-3">
                  <Skeleton className="h-4 w-24" />
                </TableCell>
                <TableCell className="hidden px-3 lg:table-cell">
                  <Skeleton className="h-4 w-24" />
                </TableCell>
                <TableCell className="px-3">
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
      <div className="flex flex-col gap-3 p-3 md:hidden">
        {rows.map((row) => (
          <div key={row} className="rounded-xl px-3 py-3 ring-1 ring-border">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="mt-2 h-3 w-56 max-w-full" />
            <div className="mt-3 flex gap-2">
              <Skeleton className="h-5 w-20 rounded-full" />
              <Skeleton className="h-5 w-16 rounded-full" />
              <Skeleton className="h-5 w-24 rounded-full" />
            </div>
            <Skeleton className="mt-3 h-3 w-24" />
          </div>
        ))}
      </div>
    </Card>
  )
}
