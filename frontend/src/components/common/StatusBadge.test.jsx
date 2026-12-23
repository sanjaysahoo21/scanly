import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import StatusBadge from './StatusBadge.jsx'

describe('StatusBadge', () => {
  it('renders the label for a known status', () => {
    expect(renderToStaticMarkup(<StatusBadge status="COMPLETED" />))
      .toContain('Completed')
  })

  it('falls back to pending for an unknown status', () => {
    expect(renderToStaticMarkup(<StatusBadge status="UNKNOWN" />))
      .toContain('Pending')
  })

  it('shows a pulsing indicator while processing', () => {
    const markup = renderToStaticMarkup(<StatusBadge status="PROCESSING" />)

    expect(markup).toContain('Processing')
    expect(markup).toContain('badge-dot-pulse')
  })
})
