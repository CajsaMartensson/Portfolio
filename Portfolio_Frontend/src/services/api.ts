import type { OverviewResponse } from '../types/portfolio'

const API_URL = 'https://localhost:7293/api/overview'

export async function getOverview(
  signal?: AbortSignal,
): Promise<OverviewResponse> {
  const response = await fetch(API_URL, { signal })

  if (!response.ok) {
    throw new Error(
      `Backend svarade med ${response.status} ${response.statusText}.`,
    )
  }

  return (await response.json()) as OverviewResponse
}
