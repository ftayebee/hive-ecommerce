export const STATUSES = ['new', 'contacted', 'qualified', 'closed', 'spam'] as const
export type SubmissionStatus = (typeof STATUSES)[number]

/** SubmissionResource::toRow. `data` is visitor input: render as text only, never as HTML. */
export interface Submission {
  id: number
  form: string
  status: SubmissionStatus
  notes: string | null
  page: string | null
  data: Record<string, unknown>
  formVersion: number | null
  createdAt: string | null
}

export interface SubmissionDetail extends Submission {
  fieldLabels: Record<string, string>
}

export interface Paginated<T> {
  data: T[]
  meta: { current_page: number; last_page: number; per_page: number; total: number }
}
