export type BriefPayload = {
  types: string[]
  city: string
  when: string
  audience: number
  name: string
  email: string
  goal: string
}

/**
 * Front-end stub. Replace the body with a real request once the Express API exists, e.g.
 *   const res = await fetch('/api/briefs', { method: 'POST', headers: {...}, body: JSON.stringify(payload) })
 *   if (!res.ok) throw new Error('Could not send brief')
 */
export async function submitBrief(payload: BriefPayload): Promise<void> {
  await new Promise((r) => setTimeout(r, 600))
  console.info('[brief] not sent — API not connected yet', payload)
}
