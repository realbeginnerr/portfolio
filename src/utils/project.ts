export function durationMonths(start: string, end: string): number | null {
  const pattern = /^(\d{4})-(0[1-9]|1[0-2])$/
  const a = start.match(pattern), b = end.match(pattern)
  if (!a || !b) return null
  const months = (Number(b[1]) - Number(a[1])) * 12 + Number(b[2]) - Number(a[2]) + 1
  return months > 0 ? months : null
}
export function assetUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}
export function safeHref(path: string): string | undefined {
  if (/^(https?:\/\/|mailto:|\/|#)/i.test(path) && !path.startsWith('//')) return path
  return undefined
}
