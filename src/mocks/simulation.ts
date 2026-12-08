const MOCK_FAIL_RATE_KEY = 'mock:failRate'
const MOCK_LATENCY_KEY = 'mock:latency'

const MIN_LATENCY = 300
const MAX_LATENCY = 600
const MAX_CONFIGURED_LATENCY = 10_000

function readNumberFlag(key: string): number | null {
  try {
    const raw =
      typeof localStorage === 'undefined' ? null : localStorage.getItem(key)
    if (raw === null) return null

    const value = Number(raw)

    return Number.isFinite(value) ? value : null
  } catch {
    return null
  }
}

function randomBetween(min: number, max: number): number {
  return Math.round(min + Math.random() * (max - min))
}

export async function simulateLatency(): Promise<void> {
  const configured = readNumberFlag(MOCK_LATENCY_KEY)
  const latency =
    configured === null
      ? randomBetween(MIN_LATENCY, MAX_LATENCY)
      : Math.min(Math.max(configured, 0), MAX_CONFIGURED_LATENCY)

  await new Promise((resolve) => setTimeout(resolve, latency))
}

export function shouldSimulateFailure(): boolean {
  const configured = readNumberFlag(MOCK_FAIL_RATE_KEY) ?? 0
  const rate = Math.min(Math.max(configured, 0), 1)

  return Math.random() < rate
}
