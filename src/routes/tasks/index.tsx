import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/components/common/PageHeader'
import { Card, CardContent } from '@/components/ui/card'

export const Route = createFileRoute('/tasks/')({
  component: TasksPage,
})

function TasksPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Tasks"
        description="Track and manage the work your team has in motion."
      />
      <Card>
        <CardContent className="py-12 text-center text-sm text-muted-foreground">
          The task list will appear here.
        </CardContent>
      </Card>
    </div>
  )
}
