import type { Task, TaskFormValues } from '@/features/tasks/types'

const DAY_IN_MS = 24 * 60 * 60 * 1000
const HOUR_IN_MS = 60 * 60 * 1000

interface SeedDefinition extends Omit<TaskFormValues, 'dueDate'> {
  dueInDays: number
}

const seeds: SeedDefinition[] = [
  {
    title: 'Prepare quarterly roadmap',
    description:
      'Collect the committed and exploratory items for the next quarter.',
    status: 'in_progress',
    priority: 'high',
    dueInDays: 5,
    assignedTo: 'Maya Chen',
  },
  {
    title: 'Fix login redirect loop',
    description:
      'Users with an expired session bounce between sign-in and the dashboard.',
    status: 'todo',
    priority: 'high',
    dueInDays: -2,
    assignedTo: 'Jonas Weber',
  },
  {
    title: 'Write onboarding checklist',
    description:
      'Cover local setup, environment variables and the first pull request.',
    status: 'done',
    priority: 'medium',
    dueInDays: -10,
    assignedTo: '',
  },
  {
    title: 'Upgrade database indexes',
    description:
      'The task list query falls back to a sequential scan on larger workspaces.',
    status: 'in_progress',
    priority: 'high',
    dueInDays: 1,
    assignedTo: 'Priya Patel',
  },
  {
    title: 'Design empty states',
    description: 'Cover no tasks yet, no search results and a failed request.',
    status: 'todo',
    priority: 'low',
    dueInDays: 12,
    assignedTo: 'Lena Fischer',
  },
  {
    title: 'Audit dependency licences',
    description:
      'Flag anything that cannot ship with the current licence policy.',
    status: 'todo',
    priority: 'medium',
    dueInDays: 20,
    assignedTo: '',
  },
  {
    title: 'Refactor notification service',
    description:
      'Split delivery channels so email failures do not block in-app notices.',
    status: 'in_progress',
    priority: 'medium',
    dueInDays: -4,
    assignedTo: 'Marcus Reed',
  },
  {
    title: 'Add CSV export',
    description:
      'Export the filtered task list with the same columns as the table.',
    status: 'done',
    priority: 'high',
    dueInDays: -15,
    assignedTo: 'Aiko Tanaka',
  },
  {
    title: 'Review accessibility report',
    description:
      'Triage the findings from the last keyboard and screen reader pass.',
    status: 'todo',
    priority: 'high',
    dueInDays: 3,
    assignedTo: 'Maya Chen',
  },
  {
    title: 'Tune search relevance',
    description:
      'Experiment with title weighting and a narrower description match.',
    status: 'in_progress',
    priority: 'low',
    dueInDays: 9,
    assignedTo: '',
  },
  {
    title: 'Draft release notes',
    description:
      'Summarise the changes for support and the customer newsletter.',
    status: 'done',
    priority: 'low',
    dueInDays: -8,
    assignedTo: 'Jonas Weber',
  },
  {
    title: 'Migrate analytics events',
    description:
      'Move the remaining legacy event names onto the shared schema.',
    status: 'todo',
    priority: 'medium',
    dueInDays: 7,
    assignedTo: 'Priya Patel',
  },
  {
    title: 'Improve error copy',
    description: 'Replace generic failure messages with a clear next step.',
    status: 'in_progress',
    priority: 'low',
    dueInDays: 14,
    assignedTo: 'Lena Fischer',
  },
  {
    title: 'Set up staging alerts',
    description:
      'Page the on-call engineer when the staging smoke test fails twice in a row.',
    status: 'done',
    priority: 'medium',
    dueInDays: -20,
    assignedTo: '',
  },
  {
    title: 'Clean up feature flags',
    description:
      'Remove flags that have been at one hundred percent for more than a month.',
    status: 'todo',
    priority: 'low',
    dueInDays: 30,
    assignedTo: 'Marcus Reed',
  },
  {
    title: 'Ship billing retry logic',
    description:
      'Retry failed charges on the next billing date and notify the owner.',
    status: 'in_progress',
    priority: 'high',
    dueInDays: -1,
    assignedTo: 'Aiko Tanaka',
  },
  {
    title: 'Update API documentation',
    description:
      'Add the new filter parameters and document the error envelope.',
    status: 'todo',
    priority: 'medium',
    dueInDays: 4,
    assignedTo: 'Maya Chen',
  },
  {
    title: 'Investigate slow dashboard query',
    description:
      'The overview takes more than two seconds for workspaces with many tasks.',
    status: 'in_progress',
    priority: 'high',
    dueInDays: 2,
    assignedTo: 'Jonas Weber',
  },
  {
    title: 'Add keyboard shortcuts',
    description:
      'Provide quick actions for creating a task and focusing the search field.',
    status: 'todo',
    priority: 'low',
    dueInDays: 25,
    assignedTo: '',
  },
  {
    title: 'Replace placeholder icons',
    description:
      'Use the final icon set in the sidebar and the task actions menu.',
    status: 'done',
    priority: 'low',
    dueInDays: -12,
    assignedTo: 'Priya Patel',
  },
  {
    title: 'Plan customer interviews',
    description:
      'Schedule six sessions across the three largest customer segments.',
    status: 'todo',
    priority: 'medium',
    dueInDays: 11,
    assignedTo: 'Lena Fischer',
  },
  {
    title: 'Patch timezone handling',
    description:
      'Due dates shift by one day for users east of the server timezone.',
    status: 'in_progress',
    priority: 'high',
    dueInDays: -3,
    assignedTo: 'Marcus Reed',
  },
  {
    title: 'Consolidate email templates',
    description: 'Merge the duplicate invitation and reminder templates.',
    status: 'done',
    priority: 'medium',
    dueInDays: -18,
    assignedTo: 'Aiko Tanaka',
  },
  {
    title: 'Test Safari date picker',
    description:
      'Confirm the native date control keeps its value after a form reset.',
    status: 'todo',
    priority: 'high',
    dueInDays: 6,
    assignedTo: 'Maya Chen',
  },
  {
    title: 'Remove unused CSS',
    description: 'Drop styles left behind by the old settings panel.',
    status: 'done',
    priority: 'low',
    dueInDays: -6,
    assignedTo: '',
  },
  {
    title: 'Document deployment rollback',
    description: 'Describe the fastest safe path back to the previous release.',
    status: 'todo',
    priority: 'medium',
    dueInDays: 16,
    assignedTo: 'Jonas Weber',
  },
  {
    title: 'Add retry feedback to banner',
    description:
      'Show progress while a failed request is retried and confirm when it recovers.',
    status: 'in_progress',
    priority: 'low',
    dueInDays: 8,
    assignedTo: 'Priya Patel',
  },
  {
    title: 'Balance load test traffic',
    description:
      'Spread synthetic requests across regions so one test client is not the bottleneck.',
    status: 'todo',
    priority: 'medium',
    dueInDays: 21,
    assignedTo: 'Lena Fischer',
  },
  {
    title: 'Fix duplicate toast messages',
    description:
      'A single failed save currently produces two identical notices.',
    status: 'done',
    priority: 'high',
    dueInDays: -9,
    assignedTo: 'Marcus Reed',
  },
  {
    title: 'Draft support macros',
    description: 'Write replies for the five most common account questions.',
    status: 'todo',
    priority: 'low',
    dueInDays: 18,
    assignedTo: 'Aiko Tanaka',
  },
  {
    title: 'Verify invoice rounding',
    description:
      'Compare the displayed total with the amount sent to the payment provider.',
    status: 'in_progress',
    priority: 'medium',
    dueInDays: -5,
    assignedTo: 'Maya Chen',
  },
  {
    title: 'Introduce request tracing',
    description:
      'Attach a correlation id to every API call and include it in error reports.',
    status: 'todo',
    priority: 'high',
    dueInDays: 13,
    assignedTo: '',
  },
  {
    title: 'Archive legacy tickets',
    description:
      'Move resolved tickets older than two years into cold storage.',
    status: 'done',
    priority: 'low',
    dueInDays: -25,
    assignedTo: 'Jonas Weber',
  },
  {
    title: 'Polish mobile navigation',
    description:
      'Keep the primary actions reachable with one thumb and a single tap.',
    status: 'in_progress',
    priority: 'medium',
    dueInDays: 10,
    assignedTo: 'Priya Patel',
  },
  {
    title: 'Review data retention policy',
    description:
      'Confirm deletion windows with legal before the audit next month.',
    status: 'todo',
    priority: 'high',
    dueInDays: 28,
    assignedTo: 'Lena Fischer',
  },
  {
    title: 'Shorten build pipeline',
    description:
      'Cache dependencies and skip jobs that are unaffected by the change.',
    status: 'in_progress',
    priority: 'low',
    dueInDays: -7,
    assignedTo: 'Marcus Reed',
  },
  {
    title:
      'Add a long task title that should truncate gracefully in the list without breaking it',
    description:
      'The table and the mobile card must both keep their layout with a title this long.',
    status: 'todo',
    priority: 'medium',
    dueInDays: 15,
    assignedTo: 'Aiko Tanaka',
  },
  {
    title: 'Sync team holidays',
    description:
      'Import the shared calendar so due dates can avoid public holidays.',
    status: 'done',
    priority: 'low',
    dueInDays: -14,
    assignedTo: '',
  },
  {
    title: 'Fix focus ring in dialogs',
    description:
      'The first control loses its visible focus outline after the dialog opens.',
    status: 'todo',
    priority: 'high',
    dueInDays: 2,
    assignedTo: 'Maya Chen',
  },
  {
    title: 'Write API rate limit notes',
    description:
      'Document the current limits and the backoff expected from clients.',
    status: 'in_progress',
    priority: 'medium',
    dueInDays: 5,
    assignedTo: 'Jonas Weber',
  },
]

function formatDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function createSeedTasks(): Task[] {
  const now = Date.now()

  return seeds.map((seed, index) => {
    const { dueInDays, ...values } = seed
    const dueDate = new Date(now)
    dueDate.setDate(dueDate.getDate() + dueInDays)

    const createdAt = new Date(now - (index + 1) * DAY_IN_MS)
    const updatedAt = new Date(
      createdAt.getTime() + ((index % 4) + 1) * HOUR_IN_MS,
    )

    return {
      ...values,
      id: `seed-${String(index + 1).padStart(2, '0')}`,
      dueDate: formatDate(dueDate),
      createdAt: createdAt.toISOString(),
      updatedAt: updatedAt.toISOString(),
    }
  })
}
