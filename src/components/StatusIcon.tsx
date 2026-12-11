export type StatusTone = 'success' | 'error'

// Status messages never rely on colour alone: the icon shape differs by tone and the text stays in the ink colour.
// Colours come from CSS (.status-icon) so that no colour value is written here.
export default function StatusIcon({ tone }: { tone: StatusTone }) {
  return (
    <svg className={`status-icon is-${tone}`} viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">
      <circle cx="10" cy="10" r="9" fill="currentColor" />
      {tone === 'success'
        ? <path d="M5.8 10.3l2.9 2.9 5.5-5.9" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        : <path d="M10 5.5v5.6M10 14.2v.1" fill="none" strokeWidth="2.2" strokeLinecap="round" />}
    </svg>
  )
}
