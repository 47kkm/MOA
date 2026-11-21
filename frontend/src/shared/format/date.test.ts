import { describe, expect, it } from 'vitest'
import { formatDate } from './date'

describe('날짜 표기', () => {
    it.each([
        ['2026-10-18', '2026-10-18 (일)'],
        ['2026-10-19', '2026-10-19 (월)'],
    ])('formatDate %s → %s', (input, expected) => {
        expect(formatDate(input)).toBe(expected)
    })
})