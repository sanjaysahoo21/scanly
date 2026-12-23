import { describe, expect, it } from 'vitest'
import {
  formatCurrency,
  formatDate,
  formatDateTime,
  formatFileSize,
} from './formatters.js'

describe('formatCurrency', () => {
  it('formats a currency amount with two decimal places', () => {
    expect(formatCurrency(1234.5, 'USD')).toContain('1,234.50')
  })

  it('uses a placeholder for a missing amount', () => {
    expect(formatCurrency(null)).toBe('—')
  })
})

describe('date formatters', () => {
  it('uses a placeholder for missing dates', () => {
    expect(formatDate('')).toBe('—')
    expect(formatDateTime(null)).toBe('—')
  })
})

describe('formatFileSize', () => {
  it.each([
    [0, '0 B'],
    [1024, '1.0 KB'],
    [1024 * 1024, '1.0 MB'],
  ])('formats %i bytes as %s', (bytes, expected) => {
    expect(formatFileSize(bytes)).toBe(expected)
  })

  it('uses a placeholder for a missing size', () => {
    expect(formatFileSize(null)).toBe('—')
  })
})
