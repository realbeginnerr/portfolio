export const workTypes = ['all', 'uxui', 'ui'] as const
export const workSorts = ['recommended', 'newest', 'oldest'] as const
export type WorkType = (typeof workTypes)[number]
export type WorkSort = (typeof workSorts)[number]

export const parseWorkType = (value: string | null): WorkType => workTypes.find(item => item === value) ?? 'all'
export const parseWorkSort = (value: string | null): WorkSort => workSorts.find(item => item === value) ?? 'recommended'

interface Listable { type: string; year?: string; displayOrder: number; detail: { endDate?: string } }

// Newest/oldest compare the end month, then the year. Projects without either stay last in both directions.
const dateKey = (project: Listable) => project.detail.endDate ?? project.year ?? ''

export function listProjects<T extends Listable>(projects: T[], type: WorkType, sort: WorkSort): T[] {
  const filtered = type === 'all' ? [...projects] : projects.filter(project => project.type === type)
  const direction = sort === 'newest' ? -1 : 1
  return filtered.sort((a, b) => (sort === 'recommended' ? 0 : Number(!dateKey(a)) - Number(!dateKey(b)) || direction * dateKey(a).localeCompare(dateKey(b)))
    || a.displayOrder - b.displayOrder)
}
