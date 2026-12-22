import { describe, expect, test } from 'vitest'
import { computeInsights } from '../ai'
import type { Expense } from '../types'

describe('computeInsights', () => {
  test('returns tip when there are no expenses', () => {
    const result = computeInsights([])
    expect(result.insights).toHaveLength(1)
    const tip = result.insights[0]
    expect(tip.type).toBe('tip')
    expect(tip.title).toBe('Add a few expenses to unlock insights')
  })

  test('identifies top category correctly', () => {
    const expenses: Expense[] = [
      {
        id: '1',
        amount: 1000,
        merchant: 'Swiggy',
        note: '',
        category: 'Food',
        date: '2024-01-01',
        createdAt: new Date().toISOString(),
      },
      {
        id: '2',
        amount: 500,
        merchant: 'Metro',
        note: '',
        category: 'Transport',
        date: '2024-01-02',
        createdAt: new Date().toISOString(),
      },
      {
        id: '3',
        amount: 2000,
        merchant: 'Amazon',
        note: '',
        category: 'Shopping',
        date: '2024-01-03',
        createdAt: new Date().toISOString(),
      },
    ]

    const result = computeInsights(expenses, new Date('2024-01-04'))

    // Expect a “top” insight for Shopping (largest total)
    const topInsight = result.insights.find((i) => i.type === 'top')
    expect(topInsight).toBeDefined()
    expect(topInsight?.title).toContain('Shopping')
    expect(topInsight?.detail).toContain('₹2,000')
  })
})
