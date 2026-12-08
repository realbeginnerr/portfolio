export const workTypes = ['all', 'web', 'detail', 'app', 'branding'] as const
export const workSorts = ['newest', 'oldest'] as const
export type WorkType = (typeof workTypes)[number]
export type WorkSort = (typeof workSorts)[number]

export const parseWorkType = (value: string | null): WorkType => workTypes.find(item => item === value) ?? 'all'
export const parseWorkSort = (value: string | null): WorkSort => workSorts.find(item => item === value) ?? 'newest'

interface Listable { kind: string; year?: string; displayOrder: number; pinLast?: boolean; detail: { endDate?: string } }

// Projects marked pinLast always come last (both sorts, every chip). Then newest/oldest compare the end month, then the year. Projects without either stay last in both directions.
const dateKey = (project: Listable) => project.detail.endDate ?? project.year ?? ''

export function listProjects<T extends Listable>(projects: T[], type: WorkType, sort: WorkSort): T[] {
  const filtered = type === 'all' ? [...projects] : projects.filter(project => project.kind === type)
  const direction = sort === 'newest' ? -1 : 1
  return filtered.sort((a, b) => Number(!!a.pinLast) - Number(!!b.pinLast) || Number(!dateKey(a)) - Number(!dateKey(b)) || direction * dateKey(a).localeCompare(dateKey(b))
    || a.displayOrder - b.displayOrder)
}
